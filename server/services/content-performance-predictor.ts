import { z } from 'zod';
import { qwenPlusRequest } from './qwen-service';

// Schema para validação dos dados de entrada
export const contentPredictionSchema = z.object({
  channel: z.string(),
  contentType: z.string(),
  contentTitle: z.string().min(1, 'Título é obrigatório'),
  contentDescription: z.string().optional(),
  targetAudience: z.string().optional(),
  previousPerformance: z.array(
    z.object({
      contentType: z.string(),
      views: z.number().optional(),
      engagement: z.number().optional(),
      description: z.string().optional()
    })
  ).optional()
});

type ContentPredictionInput = z.infer<typeof contentPredictionSchema>;

export interface PerformancePrediction {
  expectedViews: string; // Faixa estimada de visualizações (ex: "5.000-10.000")
  engagementRate: string; // Taxa estimada de engajamento (ex: "3.5-4.2%")
  audienceRetention: string; // Estimativa de retenção (ex: "Média (45-60%)")
  recommendedTiming: string; // Melhor horário para publicação
  recommendedTags: string[]; // Tags recomendadas
  optimizationTips: string[]; // Dicas para melhorar desempenho
  competitivePosition: string; // Posicionamento competitivo estimado
  confidenceScore: number; // Nível de confiança da predição (0-1)
}

/**
 * Prediz o desempenho do conteúdo com base nos parâmetros fornecidos
 * utilizando a API do Qwen para análise preditiva
 */
export async function predictContentPerformance(
  input: ContentPredictionInput
): Promise<PerformancePrediction> {
  try {
    // Constrói o prompt para o modelo Qwen-Plus com contexto para previsão
    const prompt = generatePredictionPrompt(input);

    // Faz a requisição ao modelo
    const response = await qwenPlusRequest({
      messages: [
        {
          role: 'system',
          content: 'Você é um especialista em marketing digital com amplo conhecimento em tendências e métricas de desempenho nas redes sociais. Sua tarefa é analisar e prever o desempenho de conteúdo com base em dados históricos e tendências atuais.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      response_format: { type: 'json_object' }
    });

    // Processa a resposta da API
    const responseContent = JSON.parse(response.choices[0].message.content);
    
    // Normaliza os dados para o formato de retorno esperado
    return {
      expectedViews: responseContent.expectedViews || 'Não foi possível estimar',
      engagementRate: responseContent.engagementRate || 'Não foi possível estimar',
      audienceRetention: responseContent.audienceRetention || 'Não foi possível estimar',
      recommendedTiming: responseContent.recommendedTiming || 'Não foi possível estimar',
      recommendedTags: responseContent.recommendedTags || [],
      optimizationTips: responseContent.optimizationTips || [],
      competitivePosition: responseContent.competitivePosition || 'Médio',
      confidenceScore: responseContent.confidenceScore || 0.5
    };
  } catch (error) {
    console.error('Erro ao prever desempenho de conteúdo:', error);
    throw new Error('Falha ao gerar previsão de desempenho. Por favor, tente novamente.');
  }
}

/**
 * Gera o prompt para a API Qwen com base nos dados de entrada
 */
function generatePredictionPrompt(input: ContentPredictionInput): string {
  // Dados do histórico de performance, se disponíveis
  const previousPerformanceText = input.previousPerformance?.length
    ? `\nHistórico de desempenho prévio:\n${input.previousPerformance
        .map(
          (item) =>
            `- ${item.contentType}: ${item.views || 'N/A'} visualizações, ${item.engagement || 'N/A'}% engajamento. ${item.description ? `Descrição: ${item.description}` : ''}`
        )
        .join('\n')}`
    : '';

  // Público-alvo, se informado
  const targetAudienceText = input.targetAudience
    ? `\nPúblico-alvo: ${input.targetAudience}`
    : '';

  // Descrição do conteúdo, se informada
  const descriptionText = input.contentDescription
    ? `\nDescrição do conteúdo: ${input.contentDescription}`
    : '';

  // Constrói o prompt completo
  return `Analise e preveja o desempenho do seguinte conteúdo para ${input.channel}:\n\nTipo de conteúdo: ${input.contentType}\nTítulo: ${input.contentTitle}${descriptionText}${targetAudienceText}${previousPerformanceText}\n\nCom base nesses dados, forneça uma previsão detalhada do desempenho esperado incluindo:\n1. Faixa estimada de visualizações\n2. Taxa estimada de engajamento\n3. Estimativa de retenção de audiência\n4. Melhor horário para publicação\n5. Tags recomendadas (lista de 5-7 tags)\n6. Dicas de otimização para melhorar o desempenho\n7. Posicionamento competitivo estimado (Alto, Médio ou Baixo)\n8. Nível de confiança da predição (0-1)\n\nResponda usando apenas um objeto JSON com os seguintes campos: expectedViews, engagementRate, audienceRetention, recommendedTiming, recommendedTags (array), optimizationTips (array), competitivePosition, confidenceScore.`;
}
