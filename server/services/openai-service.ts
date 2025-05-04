import OpenAI from "openai";
import * as dotenv from 'dotenv';

// Carrega variáveis de ambiente
dotenv.config();

// Configuração do cliente OpenAI
// o modelo mais recente da OpenAI é "gpt-4o" que foi lançado em 13 de maio de 2024. Não mude isso a menos que explicitamente solicitado pelo usuário
const MODEL = "gpt-4o";

// Função para testar a conexão com a API OpenAI
export async function testOpenAIConnection() {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return {
        success: false,
        message: 'Chave da API não encontrada. Verifique as variáveis de ambiente.'
      };
    }
    
    console.log('Testando conexão com OpenAI API...');
    console.log('API Key length:', process.env.OPENAI_API_KEY.length);
    console.log('Modelo:', MODEL);
    
    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    
    const response = await openai.chat.completions.create({
      model: MODEL,
      messages: [
        { role: "user", content: "Olá! Teste de conexão com a API OpenAI." }
      ],
    });
    
    if (response && response.choices && response.choices[0].message.content) {
      return {
        success: true,
        message: 'Conexão com a API OpenAI estabelecida com sucesso. Resposta: ' + response.choices[0].message.content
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
      message: `Falha na conexão com a API OpenAI: ${error.message || 'Erro desconhecido'}`
    };
  }
}

class OpenAIService {
  /**
   * Gera texto usando o modelo GPT-4o
   * @param prompt Prompt de texto para geração
   * @param maxTokens Número máximo de tokens a serem gerados
   * @returns Texto gerado
   */
  async generateText(prompt: string, maxTokens: number = 1000): Promise<string> {
    try {
      if (!process.env.OPENAI_API_KEY) {
        throw new Error('Chave da API não encontrada. Verifique as variáveis de ambiente.');
      }
      
      const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
      
      const response = await openai.chat.completions.create({
        model: MODEL,
        messages: [{ role: "user", content: prompt }],
        max_tokens: maxTokens,
      });
      
      if (!response.choices[0].message.content) {
        throw new Error('Resposta inválida da API: ' + JSON.stringify(response));
      }
      
      return response.choices[0].message.content;
    } catch (error: any) {
      console.error('Erro ao gerar texto com OpenAI:', error);
      throw new Error(`Falha ao gerar texto: ${error.message || 'Erro desconhecido'}`);
    }
  }
  
  /**
   * Gera texto estruturado em JSON usando o modelo GPT-4o
   * @param prompt Prompt de texto para geração
   * @param maxTokens Número máximo de tokens a serem gerados
   * @returns Texto gerado em formato JSON
   */
  async generateStructuredJSON(prompt: string, maxTokens: number = 1000): Promise<any> {
    try {
      if (!process.env.OPENAI_API_KEY) {
        throw new Error('Chave da API não encontrada. Verifique as variáveis de ambiente.');
      }
      
      const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
      
      const response = await openai.chat.completions.create({
        model: MODEL,
        messages: [{ role: "user", content: prompt }],
        max_tokens: maxTokens,
        response_format: { type: "json_object" },
      });
      
      if (!response.choices[0].message.content) {
        throw new Error('Resposta inválida da API: ' + JSON.stringify(response));
      }
      
      return JSON.parse(response.choices[0].message.content);
    } catch (error: any) {
      console.error('Erro ao gerar JSON com OpenAI:', error);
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
    
    As ideias devem ser adaptadas ao formato do canal e às preferências do público-alvo. 
    Para cada ideia, forneça um título breve, descrição do conteúdo e hashtags relevantes.`;
    
    return this.generateText(prompt, 1500);
  }
  
  /**
   * Analisa concorrentes e fornece insights
   * @param competitors Lista de concorrentes para análise
   * @param channel Canal social a ser analisado
   * @returns Análise dos concorrentes
   */
  async analyzeCompetitors(competitors: string[], channel: string): Promise<string> {
    const competitorsList = competitors.join(', ');
    const prompt = `Analise os seguintes concorrentes no ${channel}: ${competitorsList}.
    
    Forneça uma análise detalhada sobre:
    1. Pontos fortes de cada concorrente
    2. Estratégias de conteúdo utilizadas
    3. Frequência de postagem ideal
    4. Tipos de conteúdo que geram mais engajamento
    5. Hashtags populares que eles usam
    6. Oportunidades para se destacar da concorrência`;
    
    return this.generateText(prompt, 2000);
  }
  
  /**
   * Gera uma estratégia para um canal específico
   * @param channel Nome do canal
   * @param objective Objetivo da estratégia
   * @param businessType Tipo de negócio
   * @returns Estratégia detalhada para o canal
   */
  async generateChannelStrategy(channel: string, objective: string, businessType: string): Promise<string> {
    const prompt = `Desenvolva uma estratégia detalhada para ${channel}.
    Objetivo principal: ${objective}
    Tipo de negócio: ${businessType}
    
    A estratégia deve incluir:
    1. Melhores tipos de conteúdo para alcançar o objetivo
    2. Frequência de postagem recomendada
    3. Métricas-chave para acompanhar
    4. Táticas para aumentar engajamento
    5. Práticas recomendadas específicas para esse canal
    6. Exemplos de conteúdo que funcionariam bem`;
    
    return this.generateText(prompt, 2000);
  }
  
  /**
   * Gera descrição para uma imagem a ser criada com IA
   * @param brief Descrição breve do que se deseja
   * @param channel Canal onde a imagem será usada
   * @returns Prompt detalhado para geração de imagem
   */
  async generateImagePrompt(brief: string, channel: string): Promise<string> {
    const prompt = `Crie um prompt detalhado para gerar uma imagem para ${channel} baseado na seguinte descrição: "${brief}".
    
    O prompt deve ser detalhado e específico, incluindo:
    - Estilo visual (fotorrealismo, ilustração, minimalista, etc.)
    - Elementos principais a serem incluídos
    - Cores predominantes e mood
    - Composição e enquadramento
    - Iluminação
    - Qualquer detalhe específico importante
    
    Forneça apenas o prompt final, sem explicações adicionais.`;
    
    return this.generateText(prompt, 500);
  }
  
  /**
   * Sugere hashtags para um post
   * @param content Conteúdo do post
   * @param channel Canal onde será postado
   * @param count Número de hashtags a serem sugeridas
   * @returns Lista de hashtags sugeridas
   */
  async suggestHashtags(content: string, channel: string, count: number = 10): Promise<string[]> {
    const prompt = `Sugira ${count} hashtags relevantes e populares para o seguinte conteúdo que será publicado no ${channel}:
    
    "${content}"
    
    Forneça apenas as hashtags, sem o símbolo #, uma por linha.`;
    
    const result = await this.generateText(prompt, 500);
    return result
      .split('\n')
      .map(tag => tag.trim())
      .filter(tag => tag && !tag.includes('#'))
      .map(tag => tag.startsWith('#') ? tag.substring(1) : tag);
  }
  
  /**
   * Otimiza um texto para um canal específico
   * @param originalText Texto original
   * @param channel Canal onde será postado
   * @returns Texto otimizado
   */
  async optimizeForChannel(originalText: string, channel: string): Promise<string> {
    const prompt = `Otimize o seguinte texto para publicação no ${channel}, mantendo a mensagem principal mas adaptando o estilo, tom e formato para funcionar melhor nesta plataforma:
    
    "${originalText}"
    
    Forneça apenas o texto otimizado.`;
    
    return this.generateText(prompt, 1000);
  }
  
  /**
   * Sugere os melhores horários para postar em um canal
   * @param channel Canal social
   * @param audience Descrição do público-alvo
   * @returns Recomendações de horários
   */
  async suggestPostingTimes(channel: string, audience: string): Promise<string> {
    const prompt = `Recomende os melhores horários para postar no ${channel} para alcançar um público descrito como: "${audience}".
    
    Considere:
    - Dias da semana vs. fim de semana
    - Horários específicos durante o dia
    - Frequência de postagem recomendada
    - Qualquer variação com base em fusos horários ou características demográficas`;
    
    return this.generateText(prompt, 800);
  }
  
  /**
   * Gera um calendário de conteúdo para um período
   * @param channel Canal social
   * @param period Período (em dias)
   * @param frequency Frequência de postagem
   * @param contentTypes Tipos de conteúdo a incluir
   * @returns Calendário de conteúdo formatado
   */
  async generateContentCalendar(channel: string, period: number, frequency: string, contentTypes: string[]): Promise<string> {
    const contentTypesList = contentTypes.join(', ');
    const prompt = `Crie um calendário de conteúdo para ${channel} para os próximos ${period} dias, com frequência ${frequency}, incluindo os seguintes tipos de conteúdo: ${contentTypesList}.
    
    Para cada post, inclua:
    - Data sugerida
    - Tipo de conteúdo
    - Título/tema principal
    - Breve descrição
    - Objetivo do post (engajamento, informação, conversão, etc.)
    
    Formate como uma tabela de texto simples.`;
    
    return this.generateText(prompt, 2500);
  }

  /**
   * Gera uma imagem usando o modelo DALL-E 3
   * @param prompt Descrição da imagem a ser gerada
   * @returns URL da imagem gerada
   */
  async generateImage(prompt: string): Promise<string> {
    try {
      if (!process.env.OPENAI_API_KEY) {
        throw new Error('Chave da API não encontrada. Verifique as variáveis de ambiente.');
      }
      
      const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
      
      const response = await openai.images.generate({
        model: "dall-e-3",
        prompt: prompt,
        n: 1,
        size: "1024x1024",
        quality: "standard",
      });
      
      if (!response.data || !response.data[0] || !response.data[0].url) {
        throw new Error('Resposta inválida da API: ' + JSON.stringify(response));
      }
      
      return response.data[0].url;
    } catch (error: any) {
      console.error('Erro ao gerar imagem com DALL-E:', error);
      throw new Error(`Falha ao gerar imagem: ${error.message || 'Erro desconhecido'}`);
    }
  }
}

export default new OpenAIService();
