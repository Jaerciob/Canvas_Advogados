import express, { type Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertMarketingPlanSchema, marketingPlanSchema, canvasSchema, campaignSchema, implementationSchema, evaluationSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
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

  const httpServer = createServer(app);
  return httpServer;
}
