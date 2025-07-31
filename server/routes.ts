import express, { type Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertMarketingPlanSchema, 
  marketingPlanSchema, 
  canvasSchema, 
  insertUserSchema,
  badgeSchema,
  learningModuleSchema,
  learningProgressSchema
} from "@shared/schema";
import { z } from "zod";
import session from "express-session";
import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import MemoryStore from "memorystore";
import { nanoid } from "nanoid";
import dotenv from "dotenv";
// import { QwenImageService } from "./services/qwen-image-service"; // Removido - usando Gemini agora
import { fileTypeFromBuffer } from 'file-type';
import path from 'path';
import fs from 'fs';
import { v4 as uuidv4 } from 'uuid';
// Usando o novo serviço AI que utiliza OpenAI internamente
import { generateCanvasFromDescription as generateCanvasWithAI } from "./services/ai-service";
// Serviço mock apenas para desenvolvimento
import { generateCanvasFromDescription as generateCanvasWithMock } from "./services/mock-service";
import { generateContent, generateHashtags } from "./services/content-service";
import { contentPredictionSchema } from "@shared/schemas/content-prediction";
import { predictContentPerformance } from "./services/content-performance-predictor";
import { visualCampaignService, VisualCampaign } from "./services/visual-campaign-service";
// Importando os serviços de teste para Qwen e OpenAI
import { testQwenConnection } from "./services/qwen-service";
import { testGeminiConnection } from "./services/gemini-service";
// Importando o serviço Gemini diretamente
import geminiService from "./services/gemini-service";

// Função para unificar a geração usando Gemini, sem fallback para mock
async function generateCanvasFromDescription(description: string) {
  console.log('Usando Gemini para geração de canvas - descrição:', description);
  return await generateCanvasWithAI(description); // Função que usa exclusivamente o serviço Gemini
}

// Carrega as variáveis de ambiente
dotenv.config();

export async function registerRoutes(app: Express): Promise<Server> {
  // Configuração do session store
  const SessionStore = MemoryStore(session);
  
  // Configuração da sessão
  const isProduction = process.env.NODE_ENV === 'production';
  
  app.use(session({
    secret: process.env.SESSION_SECRET || 'marketing-pro-secret',
    resave: false,
    saveUninitialized: false,
    store: new SessionStore({
      checkPeriod: 86400000 // prune expired entries every 24h
    }),
    cookie: {
      maxAge: 24 * 60 * 60 * 1000, // 24 horas
      secure: false,
      httpOnly: true
    }
  }));
  
  // Inicialização do Passport
  app.use(passport.initialize());
  app.use(passport.session());

  // Adicionar logs para debug de sessão
  app.use((req, res, next) => {
    console.log(`[Session] isAuthenticated: ${req.isAuthenticated ? req.isAuthenticated() : 'undefined'}, sessionID: ${req.sessionID?.substr(0, 8) || 'undefined'}...`);
    next();
  });
  
  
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
  
  // Estratégia do Google removida
  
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
  
  // Middleware para verificar se o usuário está autenticado (removido - sem necessidade de login)
  const isAuthenticated = (req: Request, res: Response, next: NextFunction) => {
    // Permitir acesso sem autenticação
    return next();
  };
  
  // Rota de registro
  app.post('/api/auth/register', async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      
      // Verificar se o usuário já existe
      const existingUser = await storage.getUserByUsername(userData.username);
      if (existingUser) {
        return res.status(400).json({ 
          message: 'Nome de usuário já existe',
          code: 'USER_EXISTS',
          suggestion: 'Este usuário já está cadastrado. Tente fazer login ou escolha outro nome de usuário.'
        });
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
  
  // Rota para testar a conexão com a API Qwen
  app.get('/api/test-qwen-connection', async (req, res) => {
    try {
      // Executar o teste usando a função importada diretamente
      const result = await testQwenConnection();
      
      if (result.success) {
        res.json({ success: true, message: result.message });
      } else {
        res.status(500).json({ success: false, message: result.message });
      }
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: `Erro ao testar conexão: ${error instanceof Error ? error.message : String(error)}` 
      });
    }
  });
  
  // Rota para testar a conexão com a API Google Gemini
  app.get('/api/test-gemini-connection', async (req, res) => {
    try {
      // Executar o teste da API Gemini
      const result = await testGeminiConnection();
      
      if (result.success) {
        res.json({ success: true, message: result.message });
      } else {
        res.status(500).json({ success: false, message: result.message });
      }
    } catch (error) {
      console.error('Erro ao testar conexão com Gemini:', error);
      res.status(500).json({ 
        success: false, 
        message: `Erro ao testar conexão com Gemini: ${error instanceof Error ? error.message : String(error)}` 
      });
    }
  });
  
  // Rota para gerar Canvas usando diretamente a Gemini (sem fallbacks)
  app.post('/api/gemini-generate-canvas', async (req, res) => {
    try {
      const { description } = req.body;
      
      if (!description || typeof description !== 'string') {
        return res.status(400).json({ error: "A descrição do negócio é obrigatória" });
      }
      
      console.log('Gerando canvas com Gemini para descrição:', description);
      
      try {
        // Gerar o Canvas usando Gemini
        const result = await generateCanvasFromDescription(description);
        
        if (result.error) {
          throw new Error(result.error);
        }
        
        res.json(result.canvas);
      } catch (aiError) {
        console.error('Erro ao gerar Canvas com Gemini:', aiError);
        return res.status(500).json({ 
          error: "Falha ao gerar Canvas com Gemini", 
          message: aiError instanceof Error ? aiError.message : 'Erro desconhecido' 
        });
      }
    } catch (error) {
      console.error('Erro na rota de geração de Canvas com Gemini:', error);
      res.status(500).json({ 
        error: "Falha na rota de geração de Canvas", 
        message: error instanceof Error ? error.message : 'Erro desconhecido' 
      });
    }
  });

  // Rota para analisar canvas e gerar recomendações com Gemini
  app.post('/api/analyze-canvas', isAuthenticated, async (req, res) => {
    try {
      const canvasData = req.body;
      
      if (!canvasData || !canvasData.business) {
        return res.status(400).json({ error: "Dados do canvas são obrigatórios" });
      }
      
      console.log('Analisando canvas com Gemini para negócio:', canvasData.business.substring(0, 50) + '...');
      
      // Importar a função de análise
      const { analyzeCanvasAndGenerateRecommendations } = await import('./services/ai-service');
      
      // Gerar análise usando Gemini
      const analysis = await analyzeCanvasAndGenerateRecommendations(canvasData);
      
      res.json(analysis);
    } catch (error) {
      console.error('Erro ao analisar canvas:', error);
      res.status(500).json({ 
        error: "Falha ao analisar canvas", 
        message: error instanceof Error ? error.message : 'Erro desconhecido' 
      });
    }
  });

  // Rota específica para análise de marketing do canvas
  app.post('/api/analyze-canvas-marketing', isAuthenticated, async (req, res) => {
    try {
      const canvasData = req.body;
      
      if (!canvasData || !canvasData.business) {
        return res.status(400).json({ error: "Dados do canvas são obrigatórios" });
      }
      
      console.log('Analisando canvas para marketing com Gemini:', canvasData.business?.substring(0, 50) + '...');
      
      // Usar o serviço Gemini diretamente para análise de marketing
      const analysis = await geminiService.analyzeCanvasForMarketing(canvasData);
      console.log('Análise gerada pelo Gemini:', JSON.stringify(analysis, null, 2));
      
      res.json(analysis);
    } catch (error) {
      console.error('Erro ao analisar canvas para marketing:', error);
      res.status(500).json({ 
        error: "Falha ao analisar canvas para marketing", 
        message: error instanceof Error ? error.message : 'Erro desconhecido' 
      });
    }
  });
  
  // Rota de login
  app.post('/api/auth/login', (req, res, next) => {
    console.log('[Auth] Tentativa de login para:', req.body.username);
    
    passport.authenticate('local', (err: any, user: any, info: { message: string }) => {
      if (err) {
        console.error('[Auth] Erro na autenticação:', err);
        return next(err);
      }
      
      if (!user) {
        console.log('[Auth] Login falhou:', info.message);
        return res.status(401).json({ message: info.message });
      }
      
      req.logIn(user, (loginErr: any) => {
        if (loginErr) {
          console.error('[Auth] Erro no login:', loginErr);
          return next(loginErr);
        }
        
        // Remover a senha da resposta
        const { password, ...userWithoutPassword } = user;
        
        console.log('[Auth] Login bem sucedido para:', user.username, 'SessionID:', req.sessionID?.substr(0, 8));
        return res.json(userWithoutPassword);
      });
    })(req, res, next);
  });
  
  // Adicionar uma rota para debugar as informações da sessão
  app.get('/api/debug-session', (req, res) => {
    const sessionInfo = {
      isAuthenticated: req.isAuthenticated(),
      sessionID: req.sessionID?.substr(0, 8) + '...',
      user: req.user ? `ID: ${(req.user as any).id}, Username: ${(req.user as any).username}` : 'None',
      cookies: req.headers.cookie
    };
    
    res.json(sessionInfo);
  });
  
  // Rota de logout
  app.post('/api/auth/logout', (req, res) => {
    // Capturar informações do usuário antes de fazer logout
    const isAuth = req.isAuthenticated();
    const userInfo = req.user ? `ID: ${(req.user as any).id}, Username: ${(req.user as any).username}` : 'None';
    const sessionID = req.sessionID?.substr(0, 8);
    
    console.log(`[Auth] Tentativa de logout - isAuthenticated: ${isAuth}, User: ${userInfo}, SessionID: ${sessionID}`);
    
    req.logout((err: any) => {
      if (err) {
        console.error('[Auth] Erro ao fazer logout:', err);
        return res.status(500).json({ message: 'Erro ao fazer logout' });
      }
      console.log('[Auth] Logout realizado com sucesso');
      res.json({ message: 'Logout realizado com sucesso' });
    });
  });
  
  // Rota para verificar se o usuário está autenticado
  app.get('/api/auth/status', (req, res) => {
    const sessionID = req.sessionID?.substr(0, 8) || 'undefined';
    
    if (req.isAuthenticated()) {
      // Remover a senha da resposta
      const { password, ...userWithoutPassword } = req.user as any;
      console.log(`[Auth] Status - Autenticado, User: ID ${userWithoutPassword.id}, Username: ${userWithoutPassword.username}, SessionID: ${sessionID}`);
      return res.json(userWithoutPassword);
    }
    
    console.log(`[Auth] Status - Não autenticado, SessionID: ${sessionID}`);
    res.status(401).json({ message: 'Usuário não autenticado' });
  });
  
  // Rotas para autenticação com Google removidas
  
  // Rota para gerar análise SWOT
  app.post("/api/generate-swot", async (req, res) => {
    try {
      const { company, competitors } = req.body;
      
      if (!company || typeof company !== 'string') {
        return res.status(400).json({ error: "A descrição da empresa é obrigatória" });
      }
      
      // Importamos o serviço de análise SWOT
      const { generateSwotAnalysis } = await import('./services/swot-service');
      
      // Geramos a análise SWOT
      const result = await generateSwotAnalysis({ company, competitors: competitors || [] });
      
      if (result.error) {
        return res.status(400).json({ error: result.error });
      }
      
      // Simulamos uma pequena espera para dar impressão de processamento
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      res.json({
        choices: [{
          message: {
            content: JSON.stringify({
              strengths: result.strengths,
              weaknesses: result.weaknesses,
              opportunities: result.opportunities,
              threats: result.threats
            })
          }
        }]
      });
    } catch (error) {
      console.error('Erro ao gerar análise SWOT:', error);
      res.status(500).json({ error: "Falha ao gerar análise SWOT" });
    }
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
  
  // Rota para gerar Canvas com IA
  app.post("/api/generate-canvas", async (req, res) => {
    try {
      const { description } = req.body;
      
      if (!description || typeof description !== 'string') {
        return res.status(400).json({ error: "A descrição do negócio é obrigatória" });
      }
      
      const result = await generateCanvasFromDescription(description);
      
      if (result.error) {
        return res.status(400).json({ error: result.error });
      }
      
      res.json(result.canvas);
    } catch (error) {
      console.error('Erro ao gerar canvas:', error);
      res.status(500).json({ error: "Falha ao gerar canvas com IA" });
    }
  });
  
  // Rota para predizer performance de conteúdo com IA
  app.post("/api/predict-content-performance", async (req, res) => {
    try {
      // Validar dados de entrada
      const predictionData = contentPredictionSchema.parse(req.body);
      
      // Chamar o serviço de predição
      const prediction = await predictContentPerformance(predictionData);
      
      // Retornar os resultados
      res.json(prediction);
    } catch (error) {
      console.error('Erro ao prever performance de conteúdo:', error);
      
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          error: "Dados de entrada inválidos", 
          details: error.errors 
        });
      }
      
      res.status(500).json({ 
        error: "Falha ao prever performance de conteúdo",
        message: error instanceof Error ? error.message : "Erro desconhecido"
      });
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

  // Rotas para sistema de badges e gamificação
  
  // Obter todas as badges
  app.get("/api/badges", async (req, res) => {
    try {
      const badges = await storage.getAllBadges();
      res.json(badges);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Falha ao obter badges" });
    }
  });
  
  // Obter uma badge específica
  app.get("/api/badges/:id", async (req, res) => {
    try {
      const badgeId = req.params.id;
      const badge = await storage.getBadge(badgeId);
      
      if (!badge) {
        return res.status(404).json({ error: "Badge não encontrada" });
      }
      
      res.json(badge);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Falha ao obter badge" });
    }
  });
  
  // Obter badges de um usuário
  app.get("/api/users/:id/badges", isAuthenticated, async (req, res) => {
    try {
      const userId = parseInt(req.params.id);
      
      // Verificar se o usuário está acessando seus próprios dados
      if ((req.user as any).id !== userId) {
        return res.status(403).json({ error: "Não autorizado a acessar badges de outro usuário" });
      }
      
      const badges = await storage.getUserBadges(userId);
      res.json(badges);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Falha ao obter badges do usuário" });
    }
  });
  
  // Conceder uma badge a um usuário (uso administrativo)
  app.post("/api/users/:id/badges", isAuthenticated, async (req, res) => {
    try {
      const userId = parseInt(req.params.id);
      const { badgeId } = z.object({ badgeId: z.string() }).parse(req.body);
      
      // Verificar se o usuário está acessando seus próprios dados (em uma aplicação real, verificaria permissão admin)
      if ((req.user as any).id !== userId) {
        return res.status(403).json({ error: "Não autorizado a modificar badges de outro usuário" });
      }
      
      const badge = await storage.awardBadge(userId, badgeId);
      
      if (!badge) {
        return res.status(404).json({ error: "Badge não encontrada ou usuário inválido" });
      }
      
      res.status(201).json(badge);
    } catch (error) {
      console.error(error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.message });
      }
      res.status(500).json({ error: "Falha ao conceder badge" });
    }
  });
  
  // Rotas para caminho de aprendizado
  
  // Obter todos os módulos de aprendizado
  app.get("/api/learning-modules", async (req, res) => {
    try {
      const modules = await storage.getAllLearningModules();
      res.json(modules);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Falha ao obter módulos de aprendizado" });
    }
  });
  
  // Obter um módulo específico
  app.get("/api/learning-modules/:id", async (req, res) => {
    try {
      const moduleId = req.params.id;
      const learningModule = await storage.getLearningModule(moduleId);
      
      if (!learningModule) {
        return res.status(404).json({ error: "Módulo não encontrado" });
      }
      
      res.json(learningModule);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Falha ao obter módulo de aprendizado" });
    }
  });
  
  // Obter progresso de aprendizado do usuário
  app.get("/api/users/:id/learning-progress", isAuthenticated, async (req, res) => {
    try {
      const userId = parseInt(req.params.id);
      
      // Verificar se o usuário está acessando seus próprios dados
      if ((req.user as any).id !== userId) {
        return res.status(403).json({ error: "Não autorizado a acessar progresso de outro usuário" });
      }
      
      const progress = await storage.getUserLearningProgress(userId);
      
      if (!progress) {
        return res.status(404).json({ error: "Progresso não encontrado" });
      }
      
      res.json(progress);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Falha ao obter progresso de aprendizado" });
    }
  });
  
  // Atualizar progresso de aprendizado
  app.patch("/api/users/:id/learning-progress", isAuthenticated, async (req, res) => {
    try {
      const userId = parseInt(req.params.id);
      const updates = learningProgressSchema.partial().parse(req.body);
      
      // Verificar se o usuário está acessando seus próprios dados
      if ((req.user as any).id !== userId) {
        return res.status(403).json({ error: "Não autorizado a modificar progresso de outro usuário" });
      }
      
      const progress = await storage.updateUserLearningProgress(userId, updates);
      
      if (!progress) {
        return res.status(404).json({ error: "Usuário não encontrado" });
      }
      
      res.json(progress);
    } catch (error) {
      console.error(error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.message });
      }
      res.status(500).json({ error: "Falha ao atualizar progresso de aprendizado" });
    }
  });
  
  // Marcar módulo como concluído
  app.post("/api/users/:id/complete-module/:moduleId", isAuthenticated, async (req, res) => {
    try {
      const userId = parseInt(req.params.id);
      const moduleId = req.params.moduleId;
      
      // Verificar se o usuário está acessando seus próprios dados
      if ((req.user as any).id !== userId) {
        return res.status(403).json({ error: "Não autorizado a modificar progresso de outro usuário" });
      }
      
      const progress = await storage.completeModule(userId, moduleId);
      
      if (!progress) {
        return res.status(404).json({ error: "Usuário ou módulo não encontrado" });
      }
      
      // Obter o usuário atualizado para retornar XP e nível atual
      const user = await storage.getUser(userId);
      
      res.json({
        progress,
        xp: user?.xp,
        level: user?.level
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Falha ao completar módulo" });
    }
  });
  
  // Adicionar XP ao usuário
  app.post("/api/users/:id/add-xp", isAuthenticated, async (req, res) => {
    try {
      const userId = parseInt(req.params.id);
      const { xpAmount } = z.object({ xpAmount: z.number().positive() }).parse(req.body);
      
      // Verificar se o usuário está acessando seus próprios dados (em uma aplicação real, verificaria permissão admin)
      if ((req.user as any).id !== userId) {
        return res.status(403).json({ error: "Não autorizado a modificar XP de outro usuário" });
      }
      
      const updatedUser = await storage.addUserXP(userId, xpAmount);
      
      if (!updatedUser) {
        return res.status(404).json({ error: "Usuário não encontrado" });
      }
      
      // Remover a senha da resposta
      const { password, ...userWithoutPassword } = updatedUser;
      
      res.json(userWithoutPassword);
    } catch (error) {
      console.error(error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.message });
      }
      res.status(500).json({ error: "Falha ao adicionar XP" });
    }
  });

  // Rota para gerar conteúdo com IA (Instagram ou outros tipos)
  app.post("/api/generate-content", async (req, res) => {
    try {
      const { contentType, topic, strategyType, brandVoice, prompt } = req.body;
      
      // Se for um prompt direto, usar o serviço Gemini
      if (prompt) {
        console.log('Gerando conteúdo com Gemini usando prompt direto');
        const content = await geminiService.generateText(prompt);
        return res.json({ content });
      }
      
      // Se não for prompt direto, usar o serviço de geração de conteúdo Instagram
      if (!contentType || !topic) {
        return res.status(400).json({ error: "Tipo de conteúdo e tópico são obrigatórios" });
      }
      
      // Chamar o serviço de geração de conteúdo
      const result = await generateContent({
        contentType,
        topic,
        strategyType: strategyType || 'organic',
        brandVoice
      });
      
      if (result.error) {
        return res.status(400).json({ error: result.error });
      }
      
      res.json(result);
    } catch (error) {
      console.error('Erro ao gerar conteúdo:', error);
      res.status(500).json({ error: "Falha ao gerar conteúdo" });
    }
  });
  
  // Rota para gerar hashtags para Instagram
  app.post("/api/generate-hashtags", async (req, res) => {
    try {
      const { nicho, strategyType } = req.body;
      
      if (!nicho) {
        return res.status(400).json({ error: "Descrição do nicho é obrigatória" });
      }
      
      // Chamar o serviço de geração de hashtags
      const result = await generateHashtags({
        nicho,
        strategyType: strategyType || 'organic'
      });
      
      if (result.error) {
        return res.status(400).json({ error: result.error });
      }
      
      // Converter hashtags para incluir o símbolo #
      const hashtagsWithSymbol = result.hashtags.map(tag => `#${tag}`);
      
      res.json({
        hashtags: hashtagsWithSymbol
      });
    } catch (error) {
      console.error('Erro ao gerar hashtags:', error);
      res.status(500).json({ error: "Falha ao gerar hashtags" });
    }
  });

  // Rota para gerar imagens com IA usando Google Gemini
  app.post("/api/generate-image", async (req, res) => {
    try {
      const { prompt } = req.body;
      
      if (!prompt || typeof prompt !== 'string') {
        return res.status(400).json({ error: "Prompt da imagem é obrigatório" });
      }
      
      console.log('Gerando imagem com Gemini para:', prompt);
      
      // Gerar imagem usando Gemini
      const imageData = await geminiService.generateImage(prompt);
      
      res.json({ 
        success: true,
        imageUrl: imageData,
        url: imageData // Compatibilidade com código existente
      });
    } catch (error) {
      console.error('Erro ao gerar imagem:', error);
      res.status(500).json({ 
        success: false,
        error: "Falha ao gerar imagem", 
        message: error instanceof Error ? error.message : 'Erro desconhecido' 
      });
    }
  });
  
  // Rota para realizar upload de imagens
  app.post("/api/upload-image", express.raw({ type: 'image/*', limit: '10mb' }), async (req, res) => {
    try {
      const contentType = req.headers['content-type'];
      
      if (!contentType || !contentType.startsWith('image/')) {
        return res.status(400).json({ success: false, error: "Tipo de arquivo inválido" });
      }
      
      const buffer = req.body;
      if (!buffer || buffer.length === 0) {
        return res.status(400).json({ success: false, error: "Nenhum dado de imagem recebido" });
      }
      
      // Detecta o tipo de arquivo
      const fileType = await fileTypeFromBuffer(buffer);
      if (!fileType || !fileType.mime.startsWith('image/')) {
        return res.status(400).json({ success: false, error: "Formato de imagem inválido" });
      }
      
      // Gera um nome de arquivo único
      const filename = `upload-${uuidv4()}.${fileType.ext}`;
      const uploadDir = path.join(process.cwd(), 'public/templates/uploads');
      
      // Garante que o diretório existe
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }
      
      // Salva o arquivo
      const filePath = path.join(uploadDir, filename);
      fs.writeFileSync(filePath, buffer);
      
      // Retorna o caminho relativo para servir a imagem
      res.json({
        success: true,
        imageUrl: `/templates/uploads/${filename}`,
        filename
      });
    } catch (error) {
      console.error('Erro ao fazer upload de imagem:', error);
      res.status(500).json({ 
        success: false,
        error: error instanceof Error ? error.message : 'Falha ao processar upload'
      });
    }
  });

  // API de Campanhas Visuais
  
  // Criar uma campanha visual
  app.post("/api/visual-campaigns", async (req, res) => {
    try {
      const campaignData = req.body;
      
      // Validação básica
      if (!campaignData.name || !campaignData.platform) {
        return res.status(400).json({ error: "Nome e plataforma são obrigatórios" });
      }
      
      const newCampaign = visualCampaignService.createCampaign(campaignData);
      res.status(201).json(newCampaign);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Falha ao criar campanha visual" });
    }
  });
  
  // Obter todas as campanhas visuais
  app.get("/api/visual-campaigns", async (req, res) => {
    try {
      const campaigns = visualCampaignService.getAllCampaigns();
      res.json(campaigns);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Falha ao obter campanhas visuais" });
    }
  });
  
  // Obter uma campanha visual específica
  app.get("/api/visual-campaigns/:id", async (req, res) => {
    try {
      const id = req.params.id;
      const campaign = visualCampaignService.getCampaignById(id);
      
      if (!campaign) {
        return res.status(404).json({ error: "Campanha visual não encontrada" });
      }
      
      res.json(campaign);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Falha ao obter campanha visual" });
    }
  });
  
  // Atualizar uma campanha visual
  app.put("/api/visual-campaigns/:id", async (req, res) => {
    try {
      const id = req.params.id;
      const campaignData = req.body;
      
      // Validação básica
      if (!campaignData.name || !campaignData.platform) {
        return res.status(400).json({ error: "Nome e plataforma são obrigatórios" });
      }
      
      const updatedCampaign = visualCampaignService.updateCampaign(id, campaignData);
      
      if (!updatedCampaign) {
        return res.status(404).json({ error: "Campanha visual não encontrada" });
      }
      
      res.json(updatedCampaign);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Falha ao atualizar campanha visual" });
    }
  });
  
  // Excluir uma campanha visual
  app.delete("/api/visual-campaigns/:id", async (req, res) => {
    try {
      const id = req.params.id;
      const success = visualCampaignService.deleteCampaign(id);
      
      if (!success) {
        return res.status(404).json({ error: "Campanha visual não encontrada" });
      }
      
      res.status(204).send();
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Falha ao excluir campanha visual" });
    }
  });
  
  // Rota para gerar conteúdo de campanha usando Gemini
  app.post('/api/generate-campaign-content', async (req, res) => {
    try {
      const { platform, campaignType, audience, objective, keyMessages } = req.body;
      
      if (!platform || !campaignType || !audience || !objective) {
        return res.status(400).json({ error: "Todos os campos obrigatórios devem ser preenchidos" });
      }
      
      console.log('Gerando conteúdo de campanha com Gemini:', { platform, campaignType, audience, objective });
      
      // Gerar conteúdo usando Gemini
      const content = await geminiService.generatePostContent({
        platform,
        campaignType,
        audience,
        objective,
        keyMessages: keyMessages || []
      });
      
      res.json({ content });
    } catch (error) {
      console.error('Erro ao gerar conteúdo de campanha:', error);
      res.status(500).json({ 
        error: "Falha ao gerar conteúdo", 
        message: error instanceof Error ? error.message : 'Erro desconhecido' 
      });
    }
  });


  const httpServer = createServer(app);
  return httpServer;
}
