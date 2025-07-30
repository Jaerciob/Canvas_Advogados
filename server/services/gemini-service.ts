import { GoogleGenAI, Modality } from "@google/genai";
import * as dotenv from 'dotenv';
import * as fs from "fs";

// Carrega variáveis de ambiente
dotenv.config();

// Configuração do cliente Google Gemini
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

// Função para testar a conexão com a API Google Gemini
export async function testGeminiConnection() {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return {
        success: false,
        message: 'Chave da API não encontrada. Verifique as variáveis de ambiente.'
      };
    }
    
    console.log('Testando conexão com Google Gemini API...');
    console.log('API Key length:', process.env.GEMINI_API_KEY.length);
    
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "Olá! Teste de conexão com a API Google Gemini.",
    });

    if (response && response.text) {
      return {
        success: true,
        message: 'Conexão com a API Google Gemini estabelecida com sucesso. Resposta: ' + response.text
      };
    } else {
      return {
        success: false,
        message: `Resposta inválida da API: ${JSON.stringify(response)}`,
      };
    }
  } catch (error: any) {
    console.error('Erro detalhado:', error);
    return {
      success: false,
      message: `Falha na conexão com a API Google Gemini: ${error.message || 'Erro desconhecido'}`
    };
  }
}

class GeminiService {
  /**
   * Gera texto usando o modelo Gemini
   * @param prompt Prompt para geração de texto
   * @param maxTokens Número máximo de tokens (não usado diretamente no Gemini)
   * @returns Texto gerado
   */
  async generateText(prompt: string, maxTokens: number = 1000): Promise<string> {
    try {
      if (!process.env.GEMINI_API_KEY) {
        throw new Error('Chave da API não encontrada. Verifique as variáveis de ambiente.');
      }
      
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });
      
      if (!response.text) {
        throw new Error('Resposta inválida da API: ' + JSON.stringify(response));
      }
      
      return response.text;
    } catch (error: any) {
      console.error('Erro ao gerar texto com Gemini:', error);
      throw new Error(`Falha ao gerar texto: ${error.message || 'Erro desconhecido'}`);
    }
  }

  /**
   * Gera resposta JSON estruturada usando o modelo Gemini
   * @param prompt Prompt para geração de JSON
   * @param maxTokens Número máximo de tokens
   * @returns Objeto JSON parseado
   */
  async generateJson(prompt: string, maxTokens: number = 1000): Promise<any> {
    try {
      if (!process.env.GEMINI_API_KEY) {
        throw new Error('Chave da API não encontrada. Verifique as variáveis de ambiente.');
      }
      
      const response = await ai.models.generateContent({
        model: "gemini-2.5-pro",
        config: {
          responseMimeType: "application/json",
        },
        contents: prompt,
      });
      
      if (!response.text) {
        throw new Error('Resposta inválida da API: ' + JSON.stringify(response));
      }
      
      return JSON.parse(response.text);
    } catch (error: any) {
      console.error('Erro ao gerar JSON com Gemini:', error);
      throw new Error(`Falha ao gerar JSON: ${error.message || 'Erro desconhecido'}`);
    }
  }

  /**
   * Gera ideias de conteúdo para um canal específico
   * @param channel Nome do canal social
   * @param businessType Tipo de negócio
   * @param audience Público-alvo
   * @param count Número de ideias a serem geradas
   * @returns Texto formatado com ideias de conteúdo
   */
  async generateContentIdeas(channel: string, businessType: string, audience: string, count: number = 5): Promise<string> {
    const prompt = `Gere ${count} ideias de conteúdo atraentes para ${channel}. 
    Tipo de negócio: ${businessType}
    Público-alvo: ${audience}
    
    As ideias devem ser adaptadas ao formato do canal ${channel} e incluir:
    - Título/tema da postagem
    - Breve descrição do conteúdo
    - Objetivo (ex: engajamento, educação, entretenimento, conversão, etc.)
    
    Formate como uma tabela de texto simples.`;
    
    return this.generateText(prompt, 2500);
  }

  /**
   * Gera uma imagem usando o modelo Gemini Image Generation
   * @param prompt Descrição da imagem a ser gerada
   * @returns URL da imagem gerada (base64)
   */
  async generateImage(prompt: string): Promise<string> {
    try {
      if (!process.env.GEMINI_API_KEY) {
        throw new Error('Chave da API não encontrada. Verifique as variáveis de ambiente.');
      }
      
      // IMPORTANTE: apenas este modelo gemini suporta geração de imagem
      const response = await ai.models.generateContent({
        model: "gemini-2.0-flash-preview-image-generation",
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        config: {
          responseModalities: [Modality.TEXT, Modality.IMAGE],
        },
      });

      const candidates = response.candidates;
      if (!candidates || candidates.length === 0) {
        throw new Error('Nenhuma imagem foi gerada');
      }

      const content = candidates[0].content;
      if (!content || !content.parts) {
        throw new Error('Conteúdo inválido na resposta');
      }

      // Procura pela parte com dados de imagem
      for (const part of content.parts) {
        if (part.inlineData && part.inlineData.data) {
          // Retorna a imagem em base64
          return `data:${part.inlineData.mimeType || 'image/jpeg'};base64,${part.inlineData.data}`;
        }
      }
      
      throw new Error('Nenhuma imagem encontrada na resposta');
    } catch (error: any) {
      console.error('Erro ao gerar imagem com Gemini:', error);
      throw new Error(`Falha ao gerar imagem: ${error.message || 'Erro desconhecido'}`);
    }
  }

  /**
   * Gera estratégia para um canal específico
   * @param channel Canal social
   * @param objective Objetivo da campanha
   * @param businessType Tipo de negócio
   * @returns Estratégia formatada
   */
  async generateChannelStrategy(channel: string, objective: string, businessType: string): Promise<string> {
    const prompt = `Crie uma estratégia detalhada para ${channel} com os seguintes parâmetros:
    - Canal: ${channel}
    - Objetivo: ${objective}
    - Tipo de negócio: ${businessType}
    
    A estratégia deve incluir:
    1. Posicionamento no canal
    2. Tipos de conteúdo recomendados
    3. Frequência de postagens
    4. Melhores práticas específicas do canal
    5. Métricas de sucesso a acompanhar
    
    Formate de forma clara e organizada.`;
    
    return this.generateText(prompt, 2000);
  }

  /**
   * Analisa concorrentes e fornece insights
   * @param competitors Lista de concorrentes
   * @param channel Canal para análise
   * @returns Análise competitiva
   */
  async analyzeCompetitors(competitors: string[], channel: string): Promise<string> {
    const prompt = `Realize uma análise competitiva para ${channel} considerando os seguintes concorrentes:
    ${competitors.map((comp, index) => `${index + 1}. ${comp}`).join('\n')}
    
    Para cada concorrente, analise:
    - Estratégia de conteúdo
    - Pontos fortes e fracos
    - Oportunidades identificadas
    - Diferenciação possível
    
    Forneça insights acionáveis e recomendações estratégicas.`;
    
    return this.generateText(prompt, 2500);
  }

  /**
   * Gera prompt de imagem para IA baseado em uma descrição
   * @param brief Descrição do briefing
   * @param channel Canal de destino
   * @returns Prompt otimizado para geração de imagem
   */
  async generateImagePrompt(brief: string, channel: string): Promise<string> {
    const prompt = `Baseado no seguinte briefing: "${brief}" e destinado ao canal ${channel}, 
    crie um prompt detalhado e otimizado para geração de imagem que inclua:
    - Descrição visual clara
    - Estilo artístico apropriado
    - Elementos específicos para ${channel}
    - Composição e enquadramento
    - Cores e mood
    
    Retorne apenas o prompt final, sem explicações adicionais.`;
    
    return this.generateText(prompt, 500);
  }

  /**
   * Sugere hashtags para um post
   * @param content Conteúdo do post
   * @param channel Canal de destino
   * @param count Número de hashtags
   * @returns Array de hashtags
   */
  async suggestHashtags(content: string, channel: string, count: number = 10): Promise<string[]> {
    const prompt = `Para o seguinte conteúdo: "${content}" destinado ao ${channel}, 
    sugira ${count} hashtags relevantes e populares. 
    
    Retorne apenas as hashtags em formato JSON como um array de strings, sem explicações.
    Exemplo: ["#marketing", "#digital", "#estrategia"]`;
    
    const response = await this.generateJson(prompt, 300);
    return Array.isArray(response) ? response : [];
  }

  /**
   * Gera conteúdo de post com base em parâmetros
   * @param params Parâmetros da campanha
   * @returns Conteúdo do post
   */
  async generatePostContent(params: {
    platform: string;
    campaignType: string;
    audience: string;
    objective: string;
    keyMessages: string[];
  }): Promise<string> {
    const { platform, campaignType, audience, objective, keyMessages } = params;
    
    const prompt = `Crie um conteúdo de post para ${platform} com os seguintes parâmetros:
    - Tipo de campanha: ${campaignType}
    - Público-alvo: ${audience}
    - Objetivo: ${objective}
    - Mensagens-chave: ${keyMessages.join(', ')}
    
    O conteúdo deve ser:
    - Apropriado para o formato ${platform}
    - Engajante e relevante para o público
    - Alinhado com o objetivo da campanha
    - Incluir call-to-action quando apropriado
    
    Retorne apenas o texto do post, sem explicações adicionais.`;
    
    return this.generateText(prompt, 800);
  }

  /**
   * Analisa dados do canvas e gera recomendações de campanhas e estratégias de marketing
   * @param canvasData Dados completos do canvas
   * @returns Análise estruturada com recomendações
   */
  async analyzeCanvasAndGenerateRecommendations(canvasData: any): Promise<any> {
    const prompt = `Com base no seguinte Canvas de Marketing Digital, analise e gere recomendações estratégicas detalhadas:

INFORMAÇÕES DO NEGÓCIO:
Descrição: ${canvasData.business || 'Não informado'}

ANÁLISE DE MERCADO:
- Persona: ${canvasData.personaName || 'Não definida'}
- Demografia: ${canvasData.demographics || 'Não informada'}
- Comportamentos: ${canvasData.behaviors || 'Não informados'}
- Dores: ${canvasData.pains || 'Não informadas'}

ANÁLISE SWOT:
- Forças: ${canvasData.strengths || 'Não informadas'}
- Fraquezas: ${canvasData.weaknesses || 'Não informadas'}
- Oportunidades: ${canvasData.opportunities || 'Não informadas'}
- Ameaças: ${canvasData.threats || 'Não informadas'}

COMPETIDORES:
- Principais: ${canvasData.mainCompetitors || 'Não informados'}
- Diferencial competitivo: ${canvasData.competitiveEdge || 'Não informado'}

OBJETIVOS:
- Objetivo principal: ${canvasData.planObjective || 'Não informado'}
- Objetivos gerais: ${canvasData.objectives || 'Não informados'}
- Metas de consciência: ${canvasData.awarenessGoals || 'Não informadas'}
- Metas de consideração: ${canvasData.considerationGoals || 'Não informadas'}
- Metas de compra: ${canvasData.purchaseGoals || 'Não informadas'}

ESTRATÉGIA:
- Posicionamento: ${canvasData.positioning || 'Não informado'}
- Mensagem principal: ${canvasData.mainMessage || 'Não informada'}
- Mensagens secundárias: ${canvasData.secondaryMessages || 'Não informadas'}
- Canais selecionados: ${canvasData.channels?.join(', ') || 'Nenhum canal selecionado'}
- Diferenciador: ${canvasData.differentiator || 'Não informado'}
- Arquétipo primário: ${canvasData.primaryArchetype || 'Não informado'}

KPIs:
- Aquisição: ${canvasData.acquisitionKPIs || 'Não informados'}
- Engajamento: ${canvasData.engagementKPIs || 'Não informados'}

Gere uma análise estratégica completa em formato JSON seguindo esta estrutura:

{
  "analiseGeral": {
    "pontosFortesIdentificados": [],
    "oportunidadesPrioritarias": [],
    "principaisDesafios": [],
    "recomendacaoEstrategica": ""
  },
  "recomendacoesCampanhas": [
    {
      "nomeCampanha": "",
      "objetivo": "",
      "publico": "",
      "canaisRecomendados": [],
      "orcamentoSugerido": "",
      "duracaoSugerida": "",
      "kpisRecomendados": [],
      "mensagemPrincipal": "",
      "estrategiaConteudo": ""
    }
  ],
  "estrategiasCanais": {
    "instagram": {
      "estrategia": "",
      "tiposConteudo": [],
      "frequenciaPosting": "",
      "melhorHorario": "",
      "kpisPrioritarios": []
    },
    "facebook": {
      "estrategia": "",
      "tiposConteudo": [],
      "frequenciaPosting": "",
      "melhorHorario": "",
      "kpisPrioritarios": []
    },
    "linkedin": {
      "estrategia": "",
      "tiposConteudo": [],
      "frequenciaPosting": "",
      "melhorHorario": "",
      "kpisPrioritarios": []
    },
    "youtube": {
      "estrategia": "",
      "tiposConteudo": [],
      "frequenciaPosting": "",
      "melhorHorario": "",
      "kpisPrioritarios": []
    },
    "tiktok": {
      "estrategia": "",
      "tiposConteudo": [],
      "frequenciaPosting": "",
      "melhorHorario": "",
      "kpisPrioritarios": []
    }
  },
  "cronogramaExecucao": {
    "primeiroMes": [],
    "segundoMes": [],
    "terceiroMes": []
  },
  "metricas": {
    "kpisObrigatorios": [],
    "ferramentasRecomendadas": [],
    "frequenciaAnalise": ""
  }
}

Retorne apenas o JSON válido, sem explicações adicionais.`;

    return this.generateJson(prompt, 4000);
  }

  /**
   * Analisa um canvas de marketing e gera recomendações estruturadas
   * @param canvasData Dados do canvas de marketing
   * @returns Análise estruturada com campanhas, canais e estratégias
   */
  async analyzeCanvasForMarketing(canvasData: any): Promise<any> {
    const prompt = `Analise o seguinte canvas de marketing e gere recomendações estratégicas estruturadas:

**Dados do Canvas:**
- Negócio: ${canvasData.business || 'Não especificado'}
- Setor: ${canvasData.industry || 'Não especificado'}
- Objetivo do Plano: ${canvasData.planObjective || 'Não especificado'}
- Personas: ${canvasData.personas || 'Não especificado'}
- Objetivos: ${canvasData.objectives || 'Não especificado'}
- Conteúdo: ${canvasData.content || 'Não especificado'}
- Diferencial: ${canvasData.differentiator || 'Não especificado'}
- Métricas: ${canvasData.metrics || 'Não especificado'}
- Posicionamento: ${canvasData.positioning || 'Não especificado'}
- Mensagem Principal: ${canvasData.mainMessage || 'Não especificado'}
- Arquétipo Principal: ${canvasData.primaryArchetype || 'Não especificado'}

Com base nessa análise, gere um JSON estruturado com as seguintes seções:

{
  "campaigns": [
    {
      "name": "Nome da Campanha",
      "description": "Descrição breve da campanha",
      "channels": ["instagram", "facebook", "linkedin"],
      "objectives": ["reconhecimento", "conversão", "engajamento"],
      "duration": "30 dias"
    }
  ],
  "channels": [
    {
      "name": "instagram",
      "priority": "alta",
      "reasoning": "Justificativa para escolha do canal"
    }
  ],
  "strategies": [
    {
      "type": "Conteúdo Educativo",
      "description": "Descrição da estratégia",
      "tactics": ["Criar posts informativos", "Desenvolver tutoriais"]
    }
  ]
}

Gere 3-4 campanhas, 4-5 canais recomendados e 3-4 estratégias de conteúdo. Seja específico e baseie as recomendações nos dados fornecidos do canvas.

Retorne apenas o JSON válido, sem explicações adicionais.`;

    return this.generateJson(prompt, 4000);
  }
}

// Exporta uma instância única do serviço
const geminiService = new GeminiService();
export default geminiService;