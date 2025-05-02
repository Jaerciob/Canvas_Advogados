import { storage } from "../storage";
import { nanoid } from "nanoid";

/**
 * Interface para campanhas visuais
 */
export interface VisualCampaign {
  id: string;
  name: string;
  platform: string;
  contentFormat: string;
  prompt?: string;
  imageUrl?: string;
  dimensions?: string;
  style?: string;
  palette?: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * Serviço para gerenciar campanhas visuais
 */
export class VisualCampaignService {
  private campaigns: VisualCampaign[] = [];

  /**
   * Cria uma nova campanha visual
   */
  createCampaign(campaignData: Omit<VisualCampaign, "id" | "createdAt" | "updatedAt">): VisualCampaign {
    const now = new Date().toISOString();
    const newCampaign: VisualCampaign = {
      id: nanoid(),
      ...campaignData,
      createdAt: now,
      updatedAt: now
    };

    this.campaigns.push(newCampaign);
    return newCampaign;
  }

  /**
   * Retorna todas as campanhas visuais
   */
  getAllCampaigns(): VisualCampaign[] {
    return this.campaigns;
  }

  /**
   * Retorna uma campanha visual pelo ID
   */
  getCampaignById(id: string): VisualCampaign | undefined {
    return this.campaigns.find(campaign => campaign.id === id);
  }

  /**
   * Atualiza uma campanha visual
   */
  updateCampaign(id: string, campaignData: Partial<Omit<VisualCampaign, "id" | "createdAt" | "updatedAt">>): VisualCampaign | undefined {
    const campaignIndex = this.campaigns.findIndex(campaign => campaign.id === id);
    if (campaignIndex === -1) return undefined;

    const updatedCampaign: VisualCampaign = {
      ...this.campaigns[campaignIndex],
      ...campaignData,
      updatedAt: new Date().toISOString()
    };

    this.campaigns[campaignIndex] = updatedCampaign;
    return updatedCampaign;
  }

  /**
   * Remove uma campanha visual
   */
  deleteCampaign(id: string): boolean {
    const initialLength = this.campaigns.length;
    this.campaigns = this.campaigns.filter(campaign => campaign.id !== id);
    return initialLength > this.campaigns.length;
  }
}

// Exporta uma instância única do serviço
export const visualCampaignService = new VisualCampaignService();
