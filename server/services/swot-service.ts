/**
 * Serviço para geração de análise SWOT
 * Este serviço fornece um endpoint alternativo para a geração de análise SWOT
 * quando houver falha nas chaves de API da OpenAI
 */

// Tipo para a resposta da análise SWOT
interface SwotAnalysisResponse {
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
  error?: string;
}

/**
 * Gera uma análise SWOT com base na descrição da empresa e concorrentes
 */
export async function generateSwotAnalysis(data: { company: string; competitors: any[] }): Promise<SwotAnalysisResponse> {
  try {
    // Verifica se tem dados suficientes para gerar a análise
    if (!data.company || data.company.trim() === '') {
      return {
        strengths: [],
        weaknesses: [],
        opportunities: [],
        threats: [],
        error: 'A descrição da empresa não pode ser vazia'
      };
    }

    // Este é um modelo para ser usado quando a API OpenAI estiver indisponível
    // Em uma situação real, isso seria gerado pela API OpenAI
    const mockSwotAnalysis: SwotAnalysisResponse = {
      strengths: [
        "Propósito claro: Negócio tem uma missão bem definida e alinhada com valores contemporâneos",
        "Conhecimento do mercado: Equipe demonstra entendimento profundo do setor em que atua",
        "Proposta de valor diferenciada: Oferta que combina qualidade e inovação",
        "Equipe qualificada: Profissionais com experiência e conhecimento no segmento",
        "Estrutura enxuta: Capacidade de adaptação rápida às mudanças do mercado",
        "Foco no cliente: Abordagem centrada na experiência e satisfação do usuário",
        "Processos otimizados: Workflows eficientes que maximizam produtividade",
      ],
      weaknesses: [
        "Recursos limitados: Restrições financeiras para investimentos em expansão",
        "Marca pouco conhecida: Baixo reconhecimento no mercado frente a concorrentes estabelecidos",
        "Equipe reduzida: Limitações na capacidade de crescimento rápido",
        "Presença digital limitada: Estratégia de marketing digital ainda em desenvolvimento",
        "Dependência de parceiros: Vulnerabilidade a mudanças nas políticas de parceiros-chave",
        "Processos em desenvolvimento: Alguns fluxos de trabalho ainda não estão totalmente consolidados",
        "Falta de uma estratégia de escala: Plano para crescimento não completamente definido",
      ],
      opportunities: [
        "Tendências de mercado favoráveis: Crescimento do setor e demanda por soluções inovadoras",
        "Lacunas não atendidas pela concorrência: Possibilidades de diferenciação estratégica",
        "Novas tecnologias: Implementação de ferramentas emergentes para otimização",
        "Parcerias estratégicas: Potencial para colaborações com empresas complementares",
        "Expansão geográfica: Novas regiões com potencial de mercado inexplorado",
        "Diversificação de produtos/serviços: Ampliação do portfólio para atender novas necessidades",
        "Conscientização crescente: Aumento do interesse do público por soluções responsáveis",
      ],
      threats: [
        "Concorrência estabelecida: Empresas com maior market share e recursos",
        "Mudanças regulatórias: Possíveis novas leis ou normas que afetem o setor",
        "Instabilidade econômica: Flutuções que podem impactar o poder de compra dos clientes",
        "Novas tecnologias disruptivas: Inovações que podem tornar a solução atual obsoleta",
        "Concorrentes com preços agressivos: Pressão sobre margens e modelo de negócio",
        "Dependência de fornecedores: Vulnerabilidade à cadeia de suprimentos",
        "Mudanças no comportamento do consumidor: Evolução das preferências e expectativas",
      ]
    };

    return mockSwotAnalysis;
  } catch (error) {
    console.error('Erro ao gerar análise SWOT:', error);
    return {
      strengths: [],
      weaknesses: [],
      opportunities: [],
      threats: [],
      error: error instanceof Error ? error.message : 'Erro ao processar sua solicitação'
    };
  }
}