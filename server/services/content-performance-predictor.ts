import { ContentPredictionInput, PerformancePrediction } from '@shared/schemas/content-prediction';
import fetch from 'node-fetch';

// Serviço para predição de performance de conteúdo usando o modelo Qwen-Plus
export async function predictContentPerformance(input: ContentPredictionInput): Promise<PerformancePrediction> {
  try {
    // Verificamos se temos a chave de API
    if (!process.env.OPENAI_API_KEY) {
      throw new Error('API key não configurada');
    }

    // Criamos o prompt para a IA
    const prompt = createPerformancePredictionPrompt(input);

    // Fazemos a chamada para o modelo Qwen-Plus em vez de OpenAI
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-4o', // o modelo mais recente da OpenAI é "gpt-4o" (lançado após 13 de Maio de 2024)
        messages: [
          {
            role: 'system',
            content: `Você é um especialista em marketing digital e analista de dados de mídias sociais. 
            Sua tarefa é analisar dados de conteúdo e prever o desempenho esperado. 
            Responda no formato JSON com os campos específicos descritos.`
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.2,
        response_format: { type: 'json_object' }
      })
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error('Erro na resposta do modelo:', errorData);
      throw new Error(`Erro ao chamar o modelo: ${response.status}`);
    }

    const data = await response.json() as any;
    const predictionText = data.choices[0].message.content;
    
    // Processamos a resposta em JSON
    const prediction = JSON.parse(predictionText) as PerformancePrediction;
    
    // Garantimos que todos os campos estão presentes
    return {
      expectedViews: prediction.expectedViews || "Moderado",
      engagementRate: prediction.engagementRate || "3-5%",
      audienceRetention: prediction.audienceRetention || "Média",
      recommendedTiming: prediction.recommendedTiming || "Entre 18h e 20h",
      recommendedTags: prediction.recommendedTags || ["marketing", "digital"],
      optimizationTips: prediction.optimizationTips || ["Melhore o título para despertar curiosidade"],
      competitivePosition: prediction.competitivePosition || "Intermediário",
      confidenceScore: prediction.confidenceScore || 0.7
    };
  } catch (error) {
    console.error('Erro na predição de performance:', error);
    throw error;
  }
}

// Função para criar o prompt de predição de performance
function createPerformancePredictionPrompt(input: ContentPredictionInput): string {
  let previousPerformanceText = '';
  
  if (input.previousPerformance && input.previousPerformance.length > 0) {
    previousPerformanceText = '\n\nDados de performance anterior:\n';
    input.previousPerformance.forEach((item, index) => {
      previousPerformanceText += `Conteúdo ${index + 1}: ${item.contentType}\n`;
      if (item.views) previousPerformanceText += `Views: ${item.views}\n`;
      if (item.engagement) previousPerformanceText += `Taxa de Engajamento: ${item.engagement}%\n`;
      if (item.description) previousPerformanceText += `Descrição: ${item.description}\n`;
      previousPerformanceText += '\n';
    });
  }

  const targetAudienceText = input.targetAudience ? `\nPúblico-alvo: ${input.targetAudience}` : '';
  
  return `Analise este conteúdo para a plataforma ${input.channel} e preveja seu desempenho:

Tipo de Conteúdo: ${input.contentType}
Título: ${input.contentTitle}
Descrição: ${input.contentDescription || 'N/A'}${targetAudienceText}${previousPerformanceText}

Por favor, preveja o desempenho deste conteúdo e retorne um objeto JSON com os seguintes campos:
- expectedViews: uma estimativa qualitativa do número esperado de visualizações (ex: "Baixo", "Moderado", "Alto")
- engagementRate: taxa estimada de engajamento (ex: "2-3%", "4-6%")
- audienceRetention: retenção estimada da audiência (ex: "Baixa", "Média", "Alta")
- recommendedTiming: horário recomendado para publicação
- recommendedTags: array com 5 hashtags ou palavras-chave recomendadas
- optimizationTips: array com 3-5 dicas específicas para otimizar este conteúdo
- competitivePosition: posição competitiva estimada (ex: "Iniciante", "Intermediário", "Líder")
- confidenceScore: um número entre 0 e 1 representando a confiança nesta predição

Baseie sua análise nas melhores práticas de marketing digital para a plataforma ${input.channel} e para o tipo de conteúdo ${input.contentType}.`;
}
