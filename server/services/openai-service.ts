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
  "mercado": {
    "segmento": "Descreva o segmento de mercado principal",
    "ameacas": "Liste as principais ameaças e oportunidades no mercado",
    "competidores": "Analise os principais competidores e elementos diferenciadores",
    "parceiros": "Sugira potenciais parceiros estratégicos"
  },
  "objetivos": {
    "definicao": "Estabeleça objetivos SMART para o marketing",
    "principais": "Liste os principais objetivos em ordem de prioridade",
    "funil": "Descreva as etapas do funil de vendas para este negócio",
    "indicadores": "Sugira KPIs relevantes para monitorar o progresso"
  },
  "estrategia": {
    "posicionamento": "Elabore o posicionamento ideal para este negócio",
    "mensagem": "Crie a mensagem principal que deve ser comunicada",
    "canais": "Indique os canais mais adequados para comunicação",
    "arquetipo": "Sugira um arquétipo de marca que mais se adequa ao negócio"
  }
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
      mercado: {
        segmento: parsedResponse.mercado.segmento || '',
        ameacas: parsedResponse.mercado.ameacas || '',
        competidores: parsedResponse.mercado.competidores || '',
        parceiros: parsedResponse.mercado.parceiros || ''
      },
      objetivos: {
        definicao: parsedResponse.objetivos.definicao || '',
        principais: parsedResponse.objetivos.principais || '',
        funil: parsedResponse.objetivos.funil || '',
        indicadores: parsedResponse.objetivos.indicadores || ''
      },
      estrategia: {
        posicionamento: parsedResponse.estrategia.posicionamento || '',
        mensagem: parsedResponse.estrategia.mensagem || '',
        canais: parsedResponse.estrategia.canais || '',
        arquetipo: parsedResponse.estrategia.arquetipo || ''
      }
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
    mercado: {
      segmento: '',
      ameacas: '',
      competidores: '',
      parceiros: ''
    },
    objetivos: {
      definicao: '',
      principais: '',
      funil: '',
      indicadores: ''
    },
    estrategia: {
      posicionamento: '',
      mensagem: '',
      canais: '',
      arquetipo: ''
    }
  };
}
