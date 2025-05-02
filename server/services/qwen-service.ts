import { Canvas } from '@shared/schema';
import fetch from 'node-fetch';

// Configurando a API key da DashScope (Qwen)
const dashscopeApiKey = process.env.DASHSCOPE_API_KEY;

// Tipos para a API DashScope
interface DashScopeResponse {
  output: {
    text: string;
  };
  usage: {
    input_tokens: number;
    output_tokens: number;
    total_tokens: number;
  };
  request_id: string;
}

// Modelos de interface para API do ChatCompletion API (similar ao OpenAI)
interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

interface ChatCompletionOptions {
  messages: ChatMessage[];
  temperature?: number;
  top_p?: number;
  max_tokens?: number;
  response_format?: { type: 'text' | 'json_object' };
}

interface ChatCompletionResponse {
  id: string;
  object: string;
  created: number;
  model: string;
  choices: {
    index: number;
    message: {
      role: string;
      content: string;
    };
    finish_reason: string;
  }[];
  usage: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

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

    // Verificar se a chave da API está disponível
    if (!dashscopeApiKey) {
      throw new Error('Chave API da DashScope não encontrada nas variáveis de ambiente');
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

    // Chamar a API REST da DashScope diretamente
    const response = await fetch('https://dashscope.aliyuncs.com/api/v1/services/aigc/text-generation/generation', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${dashscopeApiKey}`,
        'X-DashScope-SSE': 'disable'
      },
      body: JSON.stringify({
        model: 'qwen-turbo',  // Modelo qwen-turbo da Alibaba
        input: {
          prompt: prompt
        },
        parameters: {
          temperature: 0.7,
          result_format: 'text'
        }
      })
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`Erro na API da DashScope: ${response.status} - ${errorData}`);
    }

    const responseData = await response.json() as DashScopeResponse;
    
    // Extrair o conteúdo da resposta conforme a estrutura da API da DashScope
    const content = responseData.output?.text;
    
    if (!content) {
      throw new Error('A API da DashScope retornou uma resposta vazia');
    }

    console.log('Resposta da API DashScope:', content);
    
    // Analisar a resposta JSON - precisamos garantir que é um JSON válido
    let parsedResponse;
    try {
      // Tenta extrair a parte JSON da resposta (caso venha com texto adicional)
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      const jsonStr = jsonMatch ? jsonMatch[0] : content;
      parsedResponse = JSON.parse(jsonStr);
    } catch (parseError) {
      console.error('Erro ao analisar resposta JSON:', parseError);
      console.log('Conteúdo que não pode ser analisado:', content);
      throw new Error('Não foi possível analisar a resposta da API como JSON válido');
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
      secondaryMessages: parsedResponse.secondaryMessages || '',
      callsToAction: parsedResponse.callsToAction || '',
      
      primaryArchetype: parsedResponse.primaryArchetype || '',
      secondaryArchetype: parsedResponse.secondaryArchetype || '',
      archetypeDescription: parsedResponse.archetypeDescription || '',
      
      brandPersonality: parsedResponse.brandPersonality || '',
      brandLanguage: parsedResponse.brandLanguage || '',
      brandTone: parsedResponse.brandTone || '',
      brandPurpose: parsedResponse.brandPurpose || ''
    };

    return { canvas };
  } catch (error) {
    console.error('Erro ao gerar Canvas com Qwen:', error);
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

// Implementação de interface similar à OpenAI para uso com Qwen
export async function qwenPlusRequest(options: ChatCompletionOptions): Promise<ChatCompletionResponse> {
  try {
    // Verificar se a chave da API está disponível
    if (!dashscopeApiKey) {
      throw new Error('Chave API da DashScope não encontrada nas variáveis de ambiente');
    }

    // Preparar mensagens no formato que a API espera
    const messages = options.messages;
    const systemMessage = messages.find(msg => msg.role === 'system');
    const userMessages = messages.filter(msg => msg.role === 'user');
    
    // O último user message será o prompt principal
    const lastUserMessage = userMessages[userMessages.length - 1].content;
    
    // Se houver system message, vamos incluí-lo como contexto
    const systemPrefix = systemMessage ? `${systemMessage.content}\n\n` : '';
    
    // Construir o prompt completo
    const prompt = `${systemPrefix}${lastUserMessage}`;
    
    // Verificar se queremos resposta em formato JSON
    const isJsonResponse = options.response_format?.type === 'json_object';
    
    // Fazer a chamada para a API da DashScope
    const response = await fetch('https://dashscope.aliyuncs.com/api/v1/services/aigc/text-generation/generation', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${dashscopeApiKey}`,
        'X-DashScope-SSE': 'disable'
      },
      body: JSON.stringify({
        model: 'qwen-plus', // Modelo mais avançado da Alibaba
        input: {
          prompt: prompt
        },
        parameters: {
          temperature: options.temperature || 0.7,
          top_p: options.top_p || 0.8,
          max_tokens: options.max_tokens || 2000,
          result_format: isJsonResponse ? 'json' : 'text'
        }
      })
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`Erro na API da DashScope: ${response.status} - ${errorData}`);
    }

    const responseData = await response.json() as DashScopeResponse;
    
    // Extrair o conteúdo da resposta conforme a estrutura da API da DashScope
    const content = responseData.output?.text;
    
    if (!content) {
      throw new Error('A API da DashScope retornou uma resposta vazia');
    }
    
    // Vamos formatar a resposta para seguir o padrão da OpenAI
    return {
      id: responseData.request_id,
      object: 'chat.completion',
      created: Date.now(),
      model: 'qwen-plus',
      choices: [
        {
          index: 0,
          message: {
            role: 'assistant',
            content: content
          },
          finish_reason: 'stop'
        }
      ],
      usage: {
        prompt_tokens: responseData.usage.input_tokens,
        completion_tokens: responseData.usage.output_tokens,
        total_tokens: responseData.usage.total_tokens
      }
    };
  } catch (error) {
    console.error('Erro ao fazer requisição para Qwen-Plus:', error);
    throw error;
  }
}

// Função para testar a conexão com a API Qwen
export async function testQwenConnection(): Promise<{success: boolean, message: string}> {
  try {
    // Verificar se a chave da API está disponível
    if (!dashscopeApiKey) {
      return {
        success: false,
        message: 'Chave API da DashScope não encontrada nas variáveis de ambiente'
      };
    }

    // Fazer uma requisição simples para testar a conexão
    const testPrompt = "Teste de conexão com a API Qwen";
    
    const response = await fetch('https://dashscope.aliyuncs.com/api/v1/services/aigc/text-generation/generation', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${dashscopeApiKey}`,
        'X-DashScope-SSE': 'disable'
      },
      body: JSON.stringify({
        model: 'qwen-turbo',
        input: {
          prompt: testPrompt
        },
        parameters: {
          temperature: 0.7,
          result_format: 'text'
        }
      })
    });

    if (!response.ok) {
      const errorData = await response.text();
      return {
        success: false,
        message: `Erro na API da DashScope: ${response.status} - ${errorData}`
      };
    }

    const responseData = await response.json() as DashScopeResponse;
    return {
      success: true,
      message: `Conexão com a API Qwen bem-sucedida. Request ID: ${responseData.request_id}`
    };
  } catch (error) {
    return {
      success: false,
      message: `Erro ao testar conexão com a API Qwen: ${error instanceof Error ? error.message : String(error)}`
    };
  }
}
