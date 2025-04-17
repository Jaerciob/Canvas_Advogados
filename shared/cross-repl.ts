
import fetch from 'node-fetch';

export interface CrossReplConfig {
  targetReplUrl: string;
  apiKey?: string; // Para autenticação opcional
}

export class CrossReplService {
  private config: CrossReplConfig;

  constructor(config: CrossReplConfig) {
    this.config = config;
  }

  /**
   * Envia dados para outro Repl
   */
  async sendData(endpoint: string, data: any): Promise<any> {
    try {
      const url = `${this.config.targetReplUrl}${endpoint}`;
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };
      
      if (this.config.apiKey) {
        headers['Authorization'] = `Bearer ${this.config.apiKey}`;
      }

      const response = await fetch(url, {
        method: 'POST',
        headers,
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error(`Erro na comunicação entre Repls: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Erro ao se comunicar com outro Repl:', error);
      throw error;
    }
  }

  /**
   * Obtém dados de outro Repl
   */
  async getData(endpoint: string): Promise<any> {
    try {
      const url = `${this.config.targetReplUrl}${endpoint}`;
      const headers: Record<string, string> = {};
      
      if (this.config.apiKey) {
        headers['Authorization'] = `Bearer ${this.config.apiKey}`;
      }

      const response = await fetch(url, {
        method: 'GET',
        headers,
      });

      if (!response.ok) {
        throw new Error(`Erro na comunicação entre Repls: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Erro ao se comunicar com outro Repl:', error);
      throw error;
    }
  }
}
