import { Canvas } from '@shared/schema';
import geminiService from './gemini-service';

interface CanvasGenerationResponse {
  canvas: Canvas;
  error?: string;
}

export async function generateCanvasFromDescription(description: string): Promise<CanvasGenerationResponse> {
  try {
    if (!description || description.trim() === '') {
      return { 
        canvas: getEmptyCanvas(),
        error: 'A descrição do negócio não pode ser vazia'
      };
    }

    const prompt = `
Como uma IA de marketing, analise esta descrição de negócio e preencha um Canvas de Marketing com informações relevantes. Responda apenas em formato JSON:

${description}

Gere um objeto JSON com a seguinte estrutura para o Canvas de Marketing:
{
  "business": "Esta é a descrição do negócio que você me forneceu",
  "personaName": "Nome da persona principal",
  "demographics": "Dados demográficos da persona",
  "behaviors": "Comportamentos da persona",
  "pains": "Dores e necessidades da persona",
  
  "strengths": "Pontos fortes do negócio",
  "weaknesses": "Pontos fracos do negócio",
  "opportunities": "Oportunidades de mercado",
  "threats": "Ameaças do mercado",
  
  "mainCompetitors": "Principais concorrentes",
  "competitiveEdge": "Diferenciais competitivos",
  
  "objectives": "Objetivos gerais de marketing",
  "awarenessGoals": "Metas para a fase de conscientização",
  "considerationGoals": "Metas para a fase de consideração",
  "purchaseGoals": "Metas para a fase de conversão/compra",
  
  "acquisitionKPIs": "KPIs para aquisição de clientes",
  "engagementKPIs": "KPIs para engajamento",
  
  "positioning": "Posicionamento de mercado",
  "mainMessage": "Mensagem principal da marca",
  "secondaryMessages": "Mensagens secundárias",
  "callsToAction": "Chamadas para ação",
  
  "primaryArchetype": "Arquétipo principal da marca",
  "secondaryArchetype": "Arquétipo secundário da marca",
  "archetypeDescription": "Descrição dos arquétipos e como se aplicam à marca",
  
  "brandPersonality": "Personalidade da marca",
  "brandLanguage": "Linguagem da marca",
  "brandTone": "Tom de voz da marca",
  "brandPurpose": "Propósito da marca"
}

Certifique-se de que a resposta seja um JSON válido sem explicações adicionais.
`;

    // Chamar o serviço Gemini
    const parsedResponse = await geminiService.generateJson(prompt, 2000);
    if (!parsedResponse) {
      throw new Error('A API Gemini retornou uma resposta vazia');
    }
    
    // Converter para o formato Canvas
    const canvas: Canvas = {
      business: description, // Guardar a descrição original
      
      // Status de blocos
      marketBlockCompleted: true,
      objectivesBlockCompleted: true,
      strategyBlockCompleted: true,
      
      // Indicar que é um canvas gerado pela IAM
      isExampleApplied: true,
      
      // Bloco de Mercado
      personaName: parsedResponse.personaName || '',
      demographics: parsedResponse.demographics || '',
      behaviors: parsedResponse.behaviors || '',
      pains: parsedResponse.pains || '',
      
      strengths: parsedResponse.strengths || '',
      weaknesses: parsedResponse.weaknesses || '',
      opportunities: parsedResponse.opportunities || '',
      threats: parsedResponse.threats || '',
      
      mainCompetitors: parsedResponse.mainCompetitors || '',
      competitiveEdge: parsedResponse.competitiveEdge || '',
      
      // Bloco de Objetivos
      objectives: parsedResponse.objectives || '',
      awarenessGoals: parsedResponse.awarenessGoals || '',
      considerationGoals: parsedResponse.considerationGoals || '',
      purchaseGoals: parsedResponse.purchaseGoals || '',
      
      acquisitionKPIs: parsedResponse.acquisitionKPIs || '',
      engagementKPIs: parsedResponse.engagementKPIs || '',
      
      // Bloco de Estratégia
      positioning: parsedResponse.positioning || '',
      mainMessage: parsedResponse.mainMessage || '',
      // Garantir que secondaryMessages e callsToAction sejam strings, mesmo se retornados como arrays
      secondaryMessages: Array.isArray(parsedResponse.secondaryMessages) 
        ? parsedResponse.secondaryMessages.join(', ') 
        : (parsedResponse.secondaryMessages || ''),
      callsToAction: Array.isArray(parsedResponse.callsToAction) 
        ? parsedResponse.callsToAction.join(', ') 
        : (parsedResponse.callsToAction || ''),
      
      primaryArchetype: parsedResponse.primaryArchetype || '',
      secondaryArchetype: parsedResponse.secondaryArchetype || '',
      archetypeDescription: parsedResponse.archetypeDescription || '',
      
      brandPersonality: parsedResponse.brandPersonality || '',
      brandLanguage: parsedResponse.brandLanguage || '',
      brandTone: parsedResponse.brandTone || '',
      brandPurpose: parsedResponse.brandPurpose || '',
    };

    return { canvas };
  } catch (error) {
    console.error('Erro ao gerar Canvas com OpenAI:', error);
    return {
      canvas: getEmptyCanvas(),
      error: error instanceof Error ? error.message : 'Erro ao processar sua solicitação'
    };
  }
}

// Função auxiliar para criar um Canvas vazio
function getEmptyCanvas(): Canvas {
  return {
    business: '',
    marketBlockCompleted: false,
    objectivesBlockCompleted: false,
    strategyBlockCompleted: false,
  };
}

/**
 * Gera estratégia para um canal específico usando o modelo Gemini
 */
export async function generateChannelStrategy(channel: string, objective: string, businessType: string): Promise<string> {
  try {
    return await geminiService.generateChannelStrategy(channel, objective, businessType);
  } catch (error: any) {
    console.error('Erro ao gerar estratégia de canal com Gemini:', error);
    throw new Error(`Falha ao gerar estratégia: ${error.message || 'Erro desconhecido'}`);
  }
}

/**
 * Gera ideias de conteúdo para um canal específico
 */
export async function generateContentIdeas(channel: string, businessType: string, audience: string, count: number = 5): Promise<string> {
  try {
    return await geminiService.generateContentIdeas(channel, businessType, audience, count);
  } catch (error: any) {
    console.error('Erro ao gerar ideias de conteúdo com Gemini:', error);
    throw new Error(`Falha ao gerar ideias de conteúdo: ${error.message || 'Erro desconhecido'}`);
  }
}

/**
 * Analisa concorrentes e fornece insights
 */
export async function analyzeCompetitors(competitors: string[], channel: string): Promise<string> {
  try {
    return await geminiService.analyzeCompetitors(competitors, channel);
  } catch (error: any) {
    console.error('Erro ao analisar concorrentes com Gemini:', error);
    throw new Error(`Falha ao analisar concorrentes: ${error.message || 'Erro desconhecido'}`);
  }
}

/**
 * Gera prompt de imagem para IA baseado em uma descrição
 */
export async function generateImagePrompt(brief: string, channel: string): Promise<string> {
  try {
    return await geminiService.generateImagePrompt(brief, channel);
  } catch (error: any) {
    console.error('Erro ao gerar prompt de imagem com Gemini:', error);
    throw new Error(`Falha ao gerar prompt de imagem: ${error.message || 'Erro desconhecido'}`);
  }
}

/**
 * Sugere hashtags para um post
 */
export async function suggestHashtags(content: string, channel: string, count: number = 10): Promise<string[]> {
  try {
    return await geminiService.suggestHashtags(content, channel, count);
  } catch (error: any) {
    console.error('Erro ao sugerir hashtags com Gemini:', error);
    throw new Error(`Falha ao sugerir hashtags: ${error.message || 'Erro desconhecido'}`);
  }
}

/**
 * Analisa dados do canvas e gera recomendações de campanhas e estratégias de marketing
 */
export async function analyzeCanvasAndGenerateRecommendations(canvasData: any): Promise<any> {
  try {
    return await geminiService.analyzeCanvasAndGenerateRecommendations(canvasData);
  } catch (error: any) {
    console.error('Erro ao analisar canvas com Gemini:', error);
    throw new Error(`Falha ao analisar canvas: ${error.message || 'Erro desconhecido'}`);
  }
}

/**
 * Gera uma imagem usando Gemini Image Generation
 */
export async function generateImage(prompt: string): Promise<string> {
  try {
    return await geminiService.generateImage(prompt);
  } catch (error: any) {
    console.error('Erro ao gerar imagem com Gemini:', error);
    throw new Error(`Falha ao gerar imagem: ${error.message || 'Erro desconhecido'}`);
  }
}
