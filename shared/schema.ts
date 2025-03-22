import { pgTable, text, serial, integer, boolean, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const marketingPlans = pgTable("marketing_plans", {
  id: serial("id").primaryKey(),
  userId: integer("user_id"),
  name: text("name").notNull(),
  currentStep: integer("current_step").notNull().default(1),
  canvas: jsonb("canvas").notNull(),
  campaigns: jsonb("campaigns"),
  implementation: jsonb("implementation"),
  evaluation: jsonb("evaluation"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// Canvas Schema Structure
export const canvasSchema = z.object({
  personas: z.string().optional(),
  objectives: z.string().optional(),
  channels: z.array(z.string()).optional(),
  content: z.string().optional(),
  differentiator: z.string().optional(),
  metrics: z.string().optional(),
});

// Campaign Schema Structure
export const campaignSchema = z.object({
  id: z.string(),
  name: z.string(),
  type: z.string(),
  channel: z.string(),
  audience: z.string(),
  objective: z.string(),
  budget: z.string().optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  keyMessages: z.array(z.string()).optional(),
  assets: z.array(z.string()).optional(),
});

// Implementation Schema Structure
export const implementationSchema = z.object({
  checklistItems: z.array(
    z.object({
      id: z.string(),
      text: z.string(),
      isCompleted: z.boolean().default(false),
    })
  ).optional(),
  notes: z.string().optional(),
});

// Evaluation Schema Structure
export const evaluationSchema = z.object({
  metrics: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      target: z.string(),
      actual: z.string().optional(),
    })
  ).optional(),
  insights: z.string().optional(),
  nextSteps: z.string().optional(),
});

// Marketing Plan Schema
export const marketingPlanSchema = z.object({
  id: z.number().optional(),
  name: z.string().min(1, "O nome do plano é obrigatório"),
  currentStep: z.number().min(1).max(4).default(1),
  canvas: canvasSchema,
  campaigns: z.array(campaignSchema).optional().default([]),
  implementation: implementationSchema.optional().default({}),
  evaluation: evaluationSchema.optional().default({}),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertMarketingPlanSchema = createInsertSchema(marketingPlans).omit({
  id: true,
  createdAt: true, 
  updatedAt: true
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertMarketingPlan = z.infer<typeof insertMarketingPlanSchema>;
export type MarketingPlan = typeof marketingPlans.$inferSelect;

export type Canvas = z.infer<typeof canvasSchema>;
export type Campaign = z.infer<typeof campaignSchema>;
export type Implementation = z.infer<typeof implementationSchema>;
export type Evaluation = z.infer<typeof evaluationSchema>;
