import { pgTable, text, serial, integer, boolean, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  xp: integer("xp").notNull().default(0),
  level: integer("level").notNull().default(1),
  learningProgress: jsonb("learning_progress"),
  earnedBadges: jsonb("earned_badges"),
  googleId: text("google_id"),
  avatar: text("avatar"),
  email: text("email"),
  name: text("name")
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
  // Descrição do negócio
  business: z.string().optional(),

  // Campos originais
  personas: z.string().optional(),
  objectives: z.string().optional(),
  channels: z.array(z.string()).optional(),
  content: z.string().optional(),
  differentiator: z.string().optional(),
  metrics: z.string().optional(),
  planObjective: z.string().optional(),

  // Status de conclusão dos blocos
  marketBlockCompleted: z.boolean().default(false),
  objectivesBlockCompleted: z.boolean().default(false),
  strategyBlockCompleted: z.boolean().default(false),

  // Novos campos para o Canvas de Marketing Digital
  // Bloco Mercado
  strengths: z.string().optional(),
  weaknesses: z.string().optional(),
  opportunities: z.string().optional(),
  threats: z.string().optional(),
  mainCompetitors: z.string().optional(),
  competitiveEdge: z.string().optional(),
  personaName: z.string().optional(),
  demographics: z.string().optional(),
  behaviors: z.string().optional(),
  pains: z.string().optional(),

  // Bloco Objetivos
  budget: z.string().optional(),
  awarenessGoals: z.string().optional(),
  considerationGoals: z.string().optional(),
  purchaseGoals: z.string().optional(),
  acquisitionKPIs: z.string().optional(),
  engagementKPIs: z.string().optional(),

  // Bloco Estratégia
  positioning: z.string().optional(),
  mainMessage: z.string().optional(),
  secondaryMessages: z.string().optional(),
  callsToAction: z.string().optional(),
  brandPersonality: z.string().optional(),
  brandLanguage: z.string().optional(),
  brandTone: z.string().optional(),
  brandPurpose: z.string().optional(),

  // Arquétipos da Marca
  primaryArchetype: z.string().optional(),
  secondaryArchetype: z.string().optional(),
  archetypeDescription: z.string().optional(),

  // Bloco Estratégia de Canais
  // Estrutura para cada canal seguindo o modelo MidiaPlanner
  channelStrategies: z.array(z.object({
    channel: z.string(), // instagram, facebook, google, linkedin, youtube, tiktok
    objective: z.string().optional(), // Qual o principal objetivo para este canal
    targetAudience: z.string().optional(), // Público-alvo específico para este canal
    contentStrategy: z.string().optional(), // Linha editorial de conteúdo
    frequency: z.string().optional(), // Frequência de postagens
    formats: z.array(z.string()).optional(), // Formatos de conteúdo (carrossel, reels, stories, etc)
    topics: z.array(z.string()).optional(), // Tópicos prioritários
    metrics: z.array(z.string()).optional(), // Métricas para acompanhamento
    profileAnalysis: z.object({
      followerCount: z.number().optional(),
      engagementRate: z.number().optional(),
      topPerformingContent: z.string().optional(),
      postingFrequency: z.number().optional(),
      strengths: z.array(z.string()).optional(),
      weaknesses: z.array(z.string()).optional()
    }).optional(),
    competitorAnalysis: z.array(z.object({
      name: z.string(),
      insights: z.string().optional(),
      successfulFormats: z.array(z.string()).optional(),
      hashtags: z.array(z.string()).optional()
    })).optional(),
    contentIdeas: z.array(z.object({
      type: z.string(), // post, story, reel, carrossel
      topic: z.string(),
      caption: z.string().optional(),
      hashtags: z.array(z.string()).optional(),
      notes: z.string().optional()
    })).optional(),
    calendar: z.array(z.object({
      date: z.string(),
      topic: z.string(),
      format: z.string(),
      description: z.string().optional(),
      status: z.string().optional(), // draft, scheduled, published
      mediaType: z.string().optional(), // orgânico, pago
      isAd: z.boolean().optional().default(false)
    })).optional(),
    optimalPostingTimes: z.array(z.string()).optional(),
    calendarConfig: z.object({
      frequency: z.string().optional(), // Diariamente, Semanalmente, etc.
      duration: z.number().optional(), // Duração em dias
      contentDistribution: z.object({
        feed: z.number().optional(),
        reels: z.number().optional(),
        stories: z.number().optional(),
        carousel: z.number().optional()
      }).optional(),
      useOptimalTimes: z.boolean().optional(),
      includeWeekends: z.boolean().optional()
    }).optional()
  })).optional(),

  // Rastreamento de aplicação de exemplos
  isExampleApplied: z.boolean().optional(),

  // Análise de marketing gerada pelo Gemini
  marketingAnalysis: z.object({
    analiseGeral: z.object({
      pontosFortesIdentificados: z.array(z.string()).optional(),
      oportunidadesPrioritarias: z.array(z.string()).optional(),
      principaisDesafios: z.array(z.string()).optional(),
      recomendacaoEstrategica: z.string().optional()
    }).optional(),
    recomendacoesCampanhas: z.array(z.object({
      nomeCampanha: z.string().optional(),
      objetivo: z.string().optional(),
      publico: z.string().optional(),
      canaisRecomendados: z.array(z.string()).optional(),
      orcamentoSugerido: z.string().optional(),
      duracaoSugerida: z.string().optional(),
      kpisRecomendados: z.array(z.string()).optional(),
      mensagemPrincipal: z.string().optional(),
      estrategiaConteudo: z.string().optional()
    })).optional(),
    estrategiasCanais: z.record(z.object({
      estrategia: z.string().optional(),
      tiposConteudo: z.array(z.string()).optional(),
      frequenciaPosting: z.string().optional(),
      melhorHorario: z.string().optional(),
      kpisPrioritarios: z.array(z.string()).optional()
    })).optional(),
    cronogramaExecucao: z.object({
      primeiroMes: z.array(z.string()).optional(),
      segundoMes: z.array(z.string()).optional(),
      terceiroMes: z.array(z.string()).optional()
    }).optional(),
    metricas: z.object({
      kpisObrigatorios: z.array(z.string()).optional(),
      ferramentasRecomendadas: z.array(z.string()).optional(),
      frequenciaAnalise: z.string().optional()
    }).optional()
  }).optional(),
});

// Campaign Schema Structure
export const campaignSchema = z.object({
  id: z.string(),
  name: z.string(),
  type: z.string(),
  channel: z.string(),
  audience: z.string(),
  objective: z.string(),
  budget: z.string().optional().nullable(),
  startDate: z.string().optional().nullable(),
  endDate: z.string().optional().nullable(),
  keyMessages: z.array(z.string()).optional().nullable(),
  assets: z.array(z.string()).optional().nullable(),
  status: z.string().optional().nullable(),
  description: z.string().optional().nullable(),
  metrics: z.array(z.any()).optional().nullable(),
  channels: z.array(z.string()).optional(),
  kpis: z.string().optional()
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
  campaigns: z.array(campaignSchema).optional().default([]).nullable(),
  implementation: implementationSchema.optional().default({}).nullable().or(z.literal(null)),
  evaluation: evaluationSchema.optional().default({}).nullable().or(z.literal(null)),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
  googleId: true,
  avatar: true,
  email: true,
  name: true
}).partial({googleId: true, avatar: true, email: true, name: true});

export const insertMarketingPlanSchema = createInsertSchema(marketingPlans).omit({
  id: true,
  createdAt: true, 
  updatedAt: true
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertMarketingPlan = z.infer<typeof insertMarketingPlanSchema>;
export type MarketingPlan = typeof marketingPlans.$inferSelect;

// Badge Schema
export const badgeSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  iconPath: z.string(),
  category: z.enum(["planning", "campaign", "implementation", "evaluation", "special"]),
  requiredXP: z.number().default(0),
  unlockCriteria: z.string(),
  dateEarned: z.string().optional(),
});

// Learning Path Module Schema
export const learningModuleSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  category: z.enum(["planning", "campaign", "implementation", "evaluation", "special"]),
  xpReward: z.number().default(10),
  completed: z.boolean().default(false),
  completedAt: z.string().optional(),
  requiredBadges: z.array(z.string()).optional(),
  content: z.array(
    z.object({
      type: z.enum(["text", "video", "quiz", "exercise", "challenge"]),
      title: z.string(),
      data: z.any(),
      completed: z.boolean().default(false),
    })
  ),
});

// Learning Progress Schema
export const learningProgressSchema = z.object({
  completedModules: z.array(z.string()).default([]),
  currentModule: z.string().optional(),
  quizScores: z.record(z.string(), z.number()).optional(),
  challengesCompleted: z.array(z.string()).default([]),
});

// Channel Strategy Schema
export const channelStrategySchema = z.object({
  channel: z.string(), // instagram, facebook, google, linkedin, youtube, tiktok
  objective: z.string().default(""),
  targetAudience: z.string().default(""),
  contentStrategy: z.string().default(""),
  frequency: z.string().default(""),
  formats: z.array(z.string()).default([]),
  topics: z.array(z.string()).default([]),
  metrics: z.array(z.string()).default([]),
  
  // Perfil e análise
  profileAnalysis: z.object({
    followerCount: z.number().optional(),
    engagementRate: z.number().optional(),
    topPerformingContent: z.string().optional(),
    postingFrequency: z.number().optional(),
    strengths: z.array(z.string()).optional(),
    weaknesses: z.array(z.string()).optional()
  }).optional(),
  
  competitorAnalysis: z.array(z.object({
    name: z.string(),
    insights: z.string().optional(),
    successfulFormats: z.array(z.string()).optional(),
    hashtags: z.array(z.string()).optional()
  })).optional(),
  
  contentIdeas: z.array(z.object({
    type: z.string(), // post, story, reel, carrossel
    topic: z.string(),
    caption: z.string().optional(),
    hashtags: z.array(z.string()).optional(),
    notes: z.string().optional()
  })).optional(),
  
  calendar: z.array(z.object({
    date: z.string(),
    topic: z.string(),
    format: z.string(),
    description: z.string().optional(),
    status: z.string().optional(), // draft, scheduled, published
    mediaType: z.string().optional(), // orgânico, pago
    isAd: z.boolean().optional().default(false)
  })).optional(),
  
  optimalPostingTimes: z.array(z.string()).optional(),
  
  calendarConfig: z.object({
    frequency: z.string().optional(), // Diariamente, Semanalmente, etc.
    duration: z.number().optional(), // Duração em dias
    contentDistribution: z.object({
      feed: z.number().optional(),
      reels: z.number().optional(),
      stories: z.number().optional(),
      carousel: z.number().optional()
    }).optional(),
    useOptimalTimes: z.boolean().optional(),
    includeWeekends: z.boolean().optional()
  }).optional(),
  
  // Campos para campanha paga
  campaignObjective: z.string().optional(),
  kpi: z.string().optional(),
  budget: z.string().optional(),
  campaignDuration: z.string().optional(),
  buyerJourney: z.string().optional(),
  competitors: z.string().optional(),
  swotAnalysis: z.string().optional(),
  product: z.string().optional(),
  valueProposition: z.string().optional(),
  headline: z.string().optional(),
  offerType: z.string().optional(),
  mentalTriggers: z.string().optional(),
  creativeType: z.string().optional(),
  toneOfVoice: z.string().optional(),
  callToAction: z.string().optional(),
  
  // Campos para upload e análise
  adExamples: z.array(z.object({
    name: z.string(),
    size: z.number(),
    type: z.string()
  })).optional(),
  
  adIdeas: z.array(z.object({
    title: z.string(),
    description: z.string(),
    visualSuggestion: z.string(),
    hashtags: z.array(z.string())
  })).optional(),
  
  uploadedReports: z.array(z.object({
    name: z.string(),
    size: z.number(),
    type: z.string(),
    analysisStatus: z.string().optional(),
    analysisResults: z.any().optional()
  })).optional()
});

export type Canvas = z.infer<typeof canvasSchema>;
export type Campaign = z.infer<typeof campaignSchema>;
export type Implementation = z.infer<typeof implementationSchema>;
export type Evaluation = z.infer<typeof evaluationSchema>;
export type Badge = z.infer<typeof badgeSchema>;
export type LearningModule = z.infer<typeof learningModuleSchema>;
export type LearningProgress = z.infer<typeof learningProgressSchema>;
export type ChannelStrategy = z.infer<typeof channelStrategySchema>;