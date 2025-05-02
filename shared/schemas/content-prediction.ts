import { z } from 'zod';

// Schema para o objeto de dados de entrada da predição
export const contentPredictionSchema = z.object({
  channel: z.string().min(1, { message: 'A plataforma é obrigatória' }),
  contentType: z.string().min(1, { message: 'O tipo de conteúdo é obrigatório' }),
  contentTitle: z.string().min(1, { message: 'O título do conteúdo é obrigatório' }),
  contentDescription: z.string().optional(),
  targetAudience: z.string().optional(),
  previousPerformance: z.array(
    z.object({
      contentType: z.string(),
      views: z.number().optional(),
      engagement: z.number().optional(),
      description: z.string().optional(),
    })
  ).optional(),
});

// Schema para o objeto de resposta da predição
export const performancePredictionSchema = z.object({
  expectedViews: z.string(),
  engagementRate: z.string(),
  audienceRetention: z.string(),
  recommendedTiming: z.string(),
  recommendedTags: z.array(z.string()),
  optimizationTips: z.array(z.string()),
  competitivePosition: z.string(),
  confidenceScore: z.number().min(0).max(1),
});

// Tipos de dados baseados nos schemas
export type ContentPredictionInput = z.infer<typeof contentPredictionSchema>;
export type PerformancePrediction = z.infer<typeof performancePredictionSchema>;
