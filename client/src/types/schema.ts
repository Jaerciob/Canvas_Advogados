// Este arquivo serve como uma ponte para importar tipos do schema compartilhado
// Resolver problemas de importação entre client e shared

import { z } from "zod";

// Definição do tipo Canvas para uso no client
export type Canvas = {
  business?: string;
  personas?: string;
  objectives?: string;
  channels?: string[];
  content?: string;
  differentiator?: string;
  metrics?: string;
  planObjective?: string;
  marketBlockCompleted?: boolean;
  objectivesBlockCompleted?: boolean;
  strategyBlockCompleted?: boolean;
  
  // SWOT
  strengths?: string;
  weaknesses?: string;
  opportunities?: string;
  threats?: string;
  swotBlockCompleted?: boolean;
  
  // Proposta de Valor
  valueProposition?: string;
  valueBlockCompleted?: boolean;
  
  // Arquétipos da Marca
  primaryArchetype?: string;
  secondaryArchetype?: string;
  archetypeDescription?: string;
  archetypeBlockCompleted?: boolean;
  
  // Propósito da Marca
  brandPurpose?: string;
  purposeBlockCompleted?: boolean;
  
  // Estratégia de Canais
  channelStrategies?: ChannelStrategy[];
};

// Definição do tipo ChannelStrategy
export interface ChannelStrategy {
  channel: string;
  objective: string;
  targetAudience?: string;
  contentStrategy: string;
  frequency: string;
  formats: string[];
  topics: string[];
  metrics: string[];
  profileAnalysis?: {
    followerCount?: number;
    engagementRate?: number;
    topPerformingContent?: string;
    postingFrequency?: number;
    strengths?: string[];
    weaknesses?: string[];
  };
  competitorAnalysis?: {
    name: string;
    insights?: string;
    successfulFormats?: string[];
    hashtags?: string[];
  }[];
  contentIdeas?: {
    type: string;
    topic: string;
    caption?: string;
    hashtags?: string[];
    notes?: string;
  }[];
  calendar?: CalendarItem[];
  optimalPostingTimes?: string[];
  calendarConfig?: {
    frequency?: string;
    duration?: number;
    contentDistribution?: {
      feed?: number;
      reels?: number;
      stories?: number;
      carousel?: number;
    };
    useOptimalTimes?: boolean;
    includeWeekends?: boolean;
  };
}

// Definição do tipo CalendarItem
export interface CalendarItem {
  date: string;
  topic: string;
  format: string;
  description?: string;
  status?: string;
  mediaType?: string;
  isAd?: boolean;
}

// Tipo para MarketingPlan
export interface MarketingPlan {
  id: number;
  userId?: number;
  name: string;
  currentStep: number;
  canvas: Canvas;
  campaigns?: any; // Definir conforme necessário
  implementation?: any; // Definir conforme necessário
  evaluation?: any; // Definir conforme necessário
  createdAt?: string;
  updatedAt?: string;
}
