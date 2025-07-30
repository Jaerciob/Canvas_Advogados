import { Canvas } from '@shared/schema';

interface CanvasGenerationResponse {
  canvas: Canvas;
  error?: string;
}

/**
 * Este serviço é apenas um fallback temporário para quando as APIs de IA não estiverem disponíveis
 * Deve ser usado apenas em último caso, quando nem a API Qwen nem a OpenAI estiverem funcionando
 */
export async function generateCanvasFromDescription(description: string): Promise<CanvasGenerationResponse> {
  console.log('Usando serviço MOCK para geração de canvas - apenas temporário');
  
  // Cria um template simples baseado na descrição fornecida
  const canvas: Canvas = {
    business: description, // Guardar a descrição original
    
    // Status de blocos
    marketBlockCompleted: true,
    objectivesBlockCompleted: true,
    strategyBlockCompleted: true,
    
    // Indicar que é um canvas gerado pela IAM
    isExampleApplied: true,
    
    // Bloco de Mercado
    personaName: 'Cliente Ideal',
    demographics: 'Adultos 25-45 anos, classe média e alta, familiarizados com tecnologia',
    behaviors: 'Busca por soluções práticas, valoriza qualidade e sustentabilidade, pesquisa online antes de comprar',
    pains: 'Falta de tempo, preocupação com qualidade, desejo por produtos que reflitam seus valores',
    
    strengths: 'Qualidade do produto/serviço, atendimento personalizado, conhecimento do mercado',
    weaknesses: 'Limitações de recursos, escalabilidade, notoriedade da marca',
    opportunities: 'Crescimento do mercado, novas tecnologias, parcerias estratégicas',
    threats: 'Concorrentes estabelecidos, mudanças regulatórias, instabilidade econômica',
    
    mainCompetitors: 'Empresas similares no segmento, líderes de mercado, soluções alternativas',
    competitiveEdge: 'Qualidade superior, atendimento diferenciado, foco no cliente',
    
    // Bloco de Objetivos
    objectives: 'Aumentar reconhecimento da marca, expandir base de clientes, melhorar taxa de conversão',
    awarenessGoals: 'Aumentar tráfego do site, melhorar engajamento nas redes sociais, ampliar alcance',
    considerationGoals: 'Reduzir taxa de rejeição, aumentar tempo no site, melhorar qualificação de leads',
    purchaseGoals: 'Aumentar taxa de conversão, reduzir abandono de carrinho, aumentar valor médio',
    
    acquisitionKPIs: 'Custo por aquisição, taxa de conversão de leads, ROI das campanhas',
    engagementKPIs: 'Taxa de abertura de emails, tempo no site, interações nas redes sociais',
    
    // Bloco de Estratégia
    positioning: 'Solução premium que entrega valor superior com foco em qualidade e experiência',
    mainMessage: 'Transforme sua experiência com nossos produtos/serviços de alta qualidade',
    // Garantir que estamos usando strings, mesmo se o modelo original estiver usando arrays
    secondaryMessages: Array.isArray(['Compromisso com qualidade', 'Atendimento excepcional', 'Resultados comprovados']) 
      ? ['Compromisso com qualidade', 'Atendimento excepcional', 'Resultados comprovados'].join(', ')
      : 'Compromisso com qualidade, Atendimento excepcional, Resultados comprovados',
    callsToAction: Array.isArray(['Experimente agora', 'Solicite uma demonstração', 'Fale com um especialista'])
      ? ['Experimente agora', 'Solicite uma demonstração', 'Fale com um especialista'].join(', ')
      : 'Experimente agora, Solicite uma demonstração, Fale com um especialista',
    
    primaryArchetype: 'Criador',
    secondaryArchetype: 'Sábio',
    archetypeDescription: 'Como Criador, a marca valoriza inovação e originalidade. Como Sábio, demonstra conhecimento e expertise.',
    
    brandPersonality: 'Inovadora, confiável, acessível, profissional, orientada para resultados',
    brandLanguage: 'Clara, direta, inspiradora, informativa, com uso moderado de termos técnicos',
    brandTone: 'Profissional mas amigável, confiante sem ser arrogante, especialista mas acessível',
    brandPurpose: 'Facilitar o sucesso dos clientes através de soluções de qualidade que geram valor real',
  };

  return { canvas };
}