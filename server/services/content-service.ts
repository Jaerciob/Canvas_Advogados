import fetch from "node-fetch";
import dotenv from "dotenv";

// Carrega as variáveis de ambiente
dotenv.config();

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

// Interface para geração de conteúdo
export interface ContentGenerationRequest {
  contentType: string; // post, reel, story, carousel, ad
  topic: string;
  strategyType: 'organic' | 'paid';
  brandVoice?: string; // Opcional: características da voz da marca
}

export interface ContentGenerationResponse {
  caption: string;
  hashtags: string[];
  notes: string;
  error?: string;
}

// Interface para geração de hashtags
export interface HashtagGenerationRequest {
  nicho: string;
  strategyType: 'organic' | 'paid';
}

export interface HashtagGenerationResponse {
  hashtags: string[];
  error?: string;
}

/**
 * Gera ideias de conteúdo para o Instagram baseado no tipo e tópico
 */
export async function generateContent(request: ContentGenerationRequest): Promise<ContentGenerationResponse> {
  try {
    // Valida campos obrigatórios
    if (!request.contentType || !request.topic) {
      return {
        caption: "",
        hashtags: [],
        notes: "",
        error: "Tipo de conteúdo e tópico são obrigatórios"
      };
    }

    // Constrói o prompt baseado no tipo de conteúdo e estratégia
    let systemPrompt = `Você é um especialista em marketing digital e estratégias de conteúdo para Instagram. `;
    
    if (request.strategyType === 'paid') {
      systemPrompt += `Gere uma ideia de campanha paga para Instagram sobre o tema: ${request.topic}. `;
    } else {
      systemPrompt += `Gere uma ideia de conteúdo orgânico para Instagram sobre o tema: ${request.topic}. `;
    }
    
    systemPrompt += `O formato solicitado é: ${request.contentType}. `;
    
    if (request.brandVoice) {
      systemPrompt += `Considere a seguinte voz da marca: ${request.brandVoice}`;
    }
    
    systemPrompt += `\n\nResponda com um JSON contendo:\n- caption: uma legenda atraente e envolvente\n- hashtags: um array com 10-15 hashtags relevantes (apenas os termos, sem o símbolo #)\n- notes: dicas adicionais para produção deste conteúdo`;

    // Verificar se a chave da API Qwen está disponível
    if (!dashscopeApiKey) {
      return {
        caption: "",
        hashtags: [],
        notes: "",
        error: "Chave API da DashScope não encontrada nas variáveis de ambiente"
      };
    }

    // Criar o prompt completo para a API Qwen
    const promptText = `${systemPrompt}\n\nCrie uma sugestão de conteúdo para ${request.contentType} sobre ${request.topic}`;
    
    // Chamar a API REST da DashScope
    const response = await fetch('https://dashscope.aliyuncs.com/api/v1/services/aigc/text-generation/generation', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${dashscopeApiKey}`,
        'X-DashScope-SSE': 'disable'
      },
      body: JSON.stringify({
        model: 'qwen-plus',  // Usando o modelo Qwen-Plus conforme solicitado
        input: {
          prompt: promptText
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
    
    // Extrair o conteúdo da resposta
    const responseText = responseData.output?.text;
    if (!responseText) {
      throw new Error('A API da DashScope retornou uma resposta vazia');
    }
    
    // Tentar extrair o JSON da resposta
    try {
      // Tenta extrair a parte JSON da resposta (caso venha com texto adicional)
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      const jsonStr = jsonMatch ? jsonMatch[0] : responseText;
      const content = JSON.parse(jsonStr);
      
      return {
        caption: content.caption || "",
        hashtags: content.hashtags || [],
        notes: content.notes || ""
      };
    } catch (parseError) {
      console.error("Erro ao analisar JSON da resposta:", parseError);
      throw new Error("Formato de resposta inválido da API");
    }
  } catch (error) {
    console.error("Erro ao gerar conteúdo:", error);
    return {
      caption: "",
      hashtags: [],
      notes: "",
      error: error instanceof Error ? error.message : "Erro desconhecido ao gerar conteúdo"
    };
  }
}

/**
 * Gera hashtags personalizadas para um nicho específico no Instagram
 */
export async function generateHashtags(request: HashtagGenerationRequest): Promise<HashtagGenerationResponse> {
  try {
    // Valida campos obrigatórios
    if (!request.nicho) {
      return {
        hashtags: [],
        error: "Descrição do nicho é obrigatória"
      };
    }

    // Constrói o prompt
    const systemPrompt = `Você é um especialista em marketing digital e estratégias de hashtags para Instagram.
    Gere hashtags relevantes e otimizadas para o seguinte nicho: ${request.nicho}.
    ${request.strategyType === 'paid' ? 'Estas hashtags serão usadas para campanhas pagas.' : 'Estas hashtags serão usadas para conteúdo orgânico.'}
    
    Responda com um JSON contendo um array 'hashtags' com 20-25 hashtags relevantes (apenas os termos, sem o símbolo #). 
    Inclua uma mistura de hashtags populares de alto volume e hashtags de nicho mais específicas.`;

    // Verificar se a chave da API Qwen está disponível
    if (!dashscopeApiKey) {
      return {
        hashtags: [],
        error: "Chave API da DashScope não encontrada nas variáveis de ambiente"
      };
    }

    // Criar o prompt completo para a API Qwen
    const promptText = `${systemPrompt}\n\nGere hashtags relevantes para o nicho: ${request.nicho}`;
    
    // Chamar a API REST da DashScope
    const response = await fetch('https://dashscope.aliyuncs.com/api/v1/services/aigc/text-generation/generation', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${dashscopeApiKey}`,
        'X-DashScope-SSE': 'disable'
      },
      body: JSON.stringify({
        model: 'qwen-plus',  // Usando o modelo Qwen-Plus conforme solicitado
        input: {
          prompt: promptText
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
    
    // Extrair o conteúdo da resposta
    const responseText = responseData.output?.text;
    if (!responseText) {
      throw new Error('A API da DashScope retornou uma resposta vazia');
    }
    
    // Tentar extrair o JSON da resposta
    try {
      // Tenta extrair a parte JSON da resposta (caso venha com texto adicional)
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      const jsonStr = jsonMatch ? jsonMatch[0] : responseText;
      const content = JSON.parse(jsonStr);
      
      return {
        hashtags: Array.isArray(content.hashtags) ? content.hashtags.map((tag: string) => tag.replace(/^#/, '')) : []
      };
    } catch (parseError) {
      console.error("Erro ao analisar JSON da resposta:", parseError);
      throw new Error("Formato de resposta inválido da API");
    }
  } catch (error) {
    console.error("Erro ao gerar hashtags:", error);
    return {
      hashtags: [],
      error: error instanceof Error ? error.message : "Erro desconhecido ao gerar hashtags"
    };
  }
}