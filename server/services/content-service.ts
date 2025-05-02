import OpenAI from "openai";
import dotenv from "dotenv";

// Carrega as variáveis de ambiente
dotenv.config();

// Configura cliente da OpenAI
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY || '' });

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

    // Faz a chamada para a API da OpenAI
    // the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: `Crie uma sugestão de conteúdo para ${request.contentType} sobre ${request.topic}` }
      ],
      response_format: { type: "json_object" }
    });

    // Processa a resposta
    const contentText = response.choices[0].message.content || '{}';
    const content = JSON.parse(contentText);
    
    return {
      caption: content.caption || "",
      hashtags: content.hashtags || [],
      notes: content.notes || ""
    };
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

    // Faz a chamada para a API da OpenAI
    // the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: `Gere hashtags relevantes para o nicho: ${request.nicho}` }
      ],
      response_format: { type: "json_object" }
    });

    // Processa a resposta
    const contentText = response.choices[0].message.content || '{}';
    const content = JSON.parse(contentText);
    
    return {
      hashtags: Array.isArray(content.hashtags) ? content.hashtags.map((tag: string) => tag.replace(/^#/, '')) : []
    };
  } catch (error) {
    console.error("Erro ao gerar hashtags:", error);
    return {
      hashtags: [],
      error: error instanceof Error ? error.message : "Erro desconhecido ao gerar hashtags"
    };
  }
}
