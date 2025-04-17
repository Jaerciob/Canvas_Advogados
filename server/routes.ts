import express, { type Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertMarketingPlanSchema, marketingPlanSchema, canvasSchema, insertUserSchema } from "@shared/schema";
import { z } from "zod";
import session from "express-session";
import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import MemoryStore from "memorystore";
import { nanoid } from "nanoid";

export async function registerRoutes(app: Express): Promise<Server> {
  // Configuração do session store
  const SessionStore = MemoryStore(session);
  
  // Configuração da sessão
  app.use(session({
    secret: process.env.SESSION_SECRET || 'marketing-pro-secret',
    resave: false,
    saveUninitialized: false,
    store: new SessionStore({
      checkPeriod: 86400000 // prune expired entries every 24h
    }),
    cookie: {
      maxAge: 24 * 60 * 60 * 1000, // 24 horas
      secure: process.env.NODE_ENV === 'production',
      httpOnly: true
    }
  }));
  
  // Inicialização do Passport
  app.use(passport.initialize());
  app.use(passport.session());
  
  // Estratégia local do Passport
  passport.use(new LocalStrategy(async (username, password, done) => {
    try {
      const user = await storage.getUserByUsername(username);
      
      if (!user) {
        return done(null, false, { message: 'Usuário não encontrado' });
      }
      
      // Em uma aplicação real, você deve usar bcrypt para comparar senhas
      if (user.password !== password) {
        return done(null, false, { message: 'Senha incorreta' });
      }
      
      return done(null, user);
    } catch (error) {
      return done(error);
    }
  }));
  
  // Serialização e deserialização do usuário para a sessão
  passport.serializeUser((user: any, done) => {
    done(null, user.id);
  });
  
  passport.deserializeUser(async (id: number, done) => {
    try {
      const user = await storage.getUser(id);
      done(null, user);
    } catch (error) {
      done(error);
    }
  });
  
  // Middleware para verificar se o usuário está autenticado
  const isAuthenticated = (req: Request, res: Response, next: NextFunction) => {
    if (req.isAuthenticated()) {
      return next();
    }
    res.status(401).json({ message: 'Usuário não autenticado' });
  };
  
  // Rota de registro
  app.post('/api/auth/register', async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      
      // Verificar se o usuário já existe
      const existingUser = await storage.getUserByUsername(userData.username);
      if (existingUser) {
        return res.status(400).json({ message: 'Nome de usuário já existe' });
      }
      
      // Em uma aplicação real, você deve fazer hash da senha com bcrypt
      const user = await storage.createUser(userData);
      
      // Remover a senha da resposta
      const { password, ...userWithoutPassword } = user;
      
      res.status(201).json(userWithoutPassword);
    } catch (error) {
      console.error(error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: error.message });
      }
      res.status(500).json({ message: 'Erro ao registrar usuário' });
    }
  });
  
  // Rota de login
  app.post('/api/auth/login', (req, res, next) => {
    passport.authenticate('local', (err: any, user: any, info: { message: string }) => {
      if (err) {
        return next(err);
      }
      
      if (!user) {
        return res.status(401).json({ message: info.message });
      }
      
      req.logIn(user, (loginErr: any) => {
        if (loginErr) {
          return next(loginErr);
        }
        
        // Remover a senha da resposta
        const { password, ...userWithoutPassword } = user;
        
        return res.json(userWithoutPassword);
      });
    })(req, res, next);
  });
  
  // Rota de logout
  app.post('/api/auth/logout', (req, res) => {
    req.logout((err: any) => {
      if (err) {
        return res.status(500).json({ message: 'Erro ao fazer logout' });
      }
      res.json({ message: 'Logout realizado com sucesso' });
    });
  });
  
  // Rota para verificar se o usuário está autenticado
  app.get('/api/auth/status', (req, res) => {
    if (req.isAuthenticated()) {
      // Remover a senha da resposta
      const { password, ...userWithoutPassword } = req.user as any;
      return res.json(userWithoutPassword);
    }
    res.status(401).json({ message: 'Usuário não autenticado' });
  });
  
  // Create a new marketing plan
  app.post("/api/marketing-plans", async (req, res) => {
    try {
      const data = insertMarketingPlanSchema.parse(req.body);
      const plan = await storage.createMarketingPlan(data);
      res.status(201).json(plan);
    } catch (error: any) {
      console.error(error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.message });
      }
      res.status(500).json({ error: "Failed to create marketing plan" });
    }
  });

  // Get all marketing plans
  app.get("/api/marketing-plans", async (req, res) => {
    try {
      const plans = await storage.getAllMarketingPlans();
      res.json(plans);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to retrieve marketing plans" });
    }
  });

  // Get a specific marketing plan
  app.get("/api/marketing-plans/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const plan = await storage.getMarketingPlan(id);
      
      if (!plan) {
        return res.status(404).json({ error: "Marketing plan not found" });
      }
      
      res.json(plan);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to retrieve marketing plan" });
    }
  });

  // Update marketing plan
  app.put("/api/marketing-plans/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const updates = marketingPlanSchema.parse(req.body);
      
      const plan = await storage.updateMarketingPlan(id, updates);
      
      if (!plan) {
        return res.status(404).json({ error: "Marketing plan not found" });
      }
      
      res.json(plan);
    } catch (error) {
      console.error(error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.message });
      }
      res.status(500).json({ error: "Failed to update marketing plan" });
    }
  });

  // Update canvas only
  app.patch("/api/marketing-plans/:id/canvas", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const canvasData = canvasSchema.parse(req.body);
      
      const plan = await storage.updateCanvas(id, canvasData);
      
      if (!plan) {
        return res.status(404).json({ error: "Marketing plan not found" });
      }
      
      res.json(plan);
    } catch (error) {
      console.error(error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.message });
      }
      res.status(500).json({ error: "Failed to update canvas" });
    }
  });

  // Update current step
  app.patch("/api/marketing-plans/:id/step", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const { step } = z.object({ step: z.number().min(1).max(4) }).parse(req.body);
      
      const plan = await storage.updateStep(id, step);
      
      if (!plan) {
        return res.status(404).json({ error: "Marketing plan not found" });
      }
      
      res.json(plan);
    } catch (error) {
      console.error(error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.message });
      }
      res.status(500).json({ error: "Failed to update step" });
    }
  });

  // Delete a marketing plan
  app.delete("/api/marketing-plans/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      await storage.deleteMarketingPlan(id);
      res.status(204).send();
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to delete marketing plan" });
    }
  });

  // Rotas para gerenciamento de secrets da API
  app.post("/api/check-secrets", (req, res) => {
    try {
      const { secretKeys } = req.body;
      
      if (!Array.isArray(secretKeys)) {
        return res.status(400).json({ error: "secretKeys must be an array" });
      }
      
      const result: Record<string, boolean> = {};
      
      // Verificar cada chave no array
      secretKeys.forEach(key => {
        result[key] = process.env[key] !== undefined;
      });
      
      res.json(result);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to check secrets" });
    }
  });

  app.post("/api/ask-secrets", (req, res) => {
    try {
      const { secretKeys, message } = req.body;
      
      if (!Array.isArray(secretKeys)) {
        return res.status(400).json({ error: "secretKeys must be an array" });
      }

      if (typeof message !== 'string') {
        return res.status(400).json({ error: "message must be a string" });
      }
      
      // Em um ambiente real, esta rota apresentaria uma interface para o usuário
      // inserir os secrets ou redirecionaria para configuração de secrets
      
      // Para esta simulação, apenas retornamos sucesso
      res.status(200).json({ success: true, message: "Secrets requested successfully" });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to request secrets" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}



  // Rotas para comunicação entre Repls
  app.post("/api/cross-repl/receive", (req, res) => {
    try {
      const data = req.body;
      
      // Aqui você pode processar os dados recebidos do outro Repl
      // Exemplo: armazenar em banco de dados, enviar para um serviço, etc.
      console.log("Dados recebidos de outro Repl:", data);
      
      res.status(200).json({ success: true, message: "Dados recebidos com sucesso" });
    } catch (error) {
      console.error("Erro ao processar dados de outro Repl:", error);
      res.status(500).json({ error: "Falha ao processar dados do outro Repl" });
    }
  });

  app.get("/api/cross-repl/data", (req, res) => {
    try {
      // Aqui você pode retornar dados específicos para o outro Repl
      // Por exemplo, informações de marketing ou análises
      const dataToShare = {
        marketingData: "Dados de marketing",
        timestamp: new Date().toISOString()
      };
      
      res.json(dataToShare);
    } catch (error) {
      console.error("Erro ao fornecer dados para outro Repl:", error);
      res.status(500).json({ error: "Falha ao fornecer dados" });
    }
  });
