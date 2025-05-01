import OpenAI from 'openai';
import { Canvas } from '@shared/schema';

// Inicializar o cliente da OpenAI com a chave da API
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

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
`;

    // Chamar a API da OpenAI
    const response = await openai.chat.completions.create({
      model: "gpt-4o", // o modelo mais recente da OpenAI é "gpt-4o" que foi lançado em maio de 2024
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" },
      temperature: 0.7,
    });

    const content = response.choices[0].message.content;
    if (!content) {
      throw new Error('A API da OpenAI retornou uma resposta vazia');
    }

    // Analisar a resposta JSON
    const parsedResponse = JSON.parse(content);
    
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
      secondaryMessages: parsedResponse.secondaryMessages || '',
      callsToAction: parsedResponse.callsToAction || '',
      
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
