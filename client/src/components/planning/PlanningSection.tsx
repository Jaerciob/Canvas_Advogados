import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useMarketingPlan } from "@/hooks/use-marketing-plan";
import { Canvas } from "@shared/schema";
import { Play, ArrowRight } from "lucide-react";
import CanvasMarketing from "./CanvasMarketing";
import { useToast } from "@/hooks/use-toast";

type PlanningProps = {
  onNextStep: () => void;
};

export default function PlanningSection({ onNextStep }: PlanningProps) {
  const { marketingPlan, saveCanvas, isPlanLoading } = useMarketingPlan();
  const { toast } = useToast();
  
  // Define o nome do plano com fallback
  const planName = "Novo Canvas";
  
  const [canvasData, setCanvasData] = useState<Canvas>({
    marketBlockCompleted: false,
    objectivesBlockCompleted: false,
    strategyBlockCompleted: false,
    personas: "",
    objectives: "",
    channels: [],
    content: "",
    differentiator: "",
    metrics: "",
    opportunities: "",
    threats: "",
    mainCompetitors: "",
    competitiveEdge: "",
    personaName: "",
    demographics: "",
    behaviors: "",
    pains: "",
    budget: "",
    awarenessGoals: "",
    considerationGoals: "",
    purchaseGoals: "",
    acquisitionKPIs: "",
    engagementKPIs: "",
    positioning: "",
    mainMessage: "",
    secondaryMessages: "",
    callsToAction: "",
    brandPersonality: "",
    brandLanguage: "",
    brandTone: "",
    brandPurpose: ""
  });

  useEffect(() => {
    // Só atualiza se não estiver carregando e tiver dados de marketingPlan
    if (!isPlanLoading && marketingPlan) {
      // Garantir que marketingPlan é um objeto e tem a propriedade canvas
      try {
        // @ts-ignore - Ignoramos o erro de TypeScript aqui já que sabemos que a estrutura está correta
        const canvasFromPlan = marketingPlan.canvas;
        if (canvasFromPlan) {
          setCanvasData(canvasFromPlan);
        }
      } catch (error) {
        console.error("Erro ao acessar canvas:", error);
      }
    }
  }, [marketingPlan, isPlanLoading]);

  const handleSaveCanvas = async (updatedCanvas: Canvas) => {
    await saveCanvas(updatedCanvas);
  };
  
  // Exemplos de canvas pré-definidos
  const ecommerceExample: Canvas = {
    // Flags de completude
    marketBlockCompleted: true,
    objectivesBlockCompleted: true,
    strategyBlockCompleted: true,
    
    // Descrição do negócio
    business: "A LookUp é um e-commerce de moda sustentável dedicado a oferecer uma curadoria exclusiva de roupas, acessórios e tendências para pessoas que buscam praticidade, estilo e exclusividade em suas compras. Com materiais eco-friendly e processos de produção responsáveis, a marca prioriza o compromisso ambiental sem abrir mão da qualidade e design. Seu diferencial está no atendimento personalizado, experiência de compra diferenciada e entrega rápida. A LookUp se destaca por valorizar a individualidade dos clientes, promover a autoestima e consciência ecológica, acompanhando as últimas novidades do universo fashion de forma sustentável.",
    
    // SWOT
    strengths: "Marca com presença digital consolidada, variedade de produtos, logística eficiente, atendimento ao cliente diferenciado, parcerias com influenciadores.",
    weaknesses: "Alta competitividade no setor, margens de lucro reduzidas, dependência de plataformas de terceiros, dificuldade em fidelizar clientes.",
    opportunities: "Crescimento do mercado de moda online, aumento do uso de redes sociais para compras, possibilidade de expansão para novos nichos (moda sustentável, plus size), uso de tecnologia para personalização.",
    threats: "Concorrência de grandes marketplaces, mudanças nas tendências de moda, instabilidade econômica, aumento de custos logísticos.",
    
    // Competidores
    mainCompetitors: "Grandes marketplaces (ex: Mercado Livre, Amazon), outros e-commerces de moda (ex: Dafiti, Zattini), lojas físicas com presença online.",
    competitiveEdge: "Curadoria exclusiva de produtos, atendimento personalizado, experiência de compra diferenciada, programas de fidelidade, foco em moda sustentável.",
    
    // Persona
    personas: "Mulheres de 25 a 40 anos, classe média/alta, que valorizam moda sustentável",
    personaName: "Mariana",
    demographics: "Mulher, 28 anos, gerente de marketing, classe média, vive em grandes centros urbanos, conectada digitalmente.",
    behaviors: "Compra online regularmente, segue influenciadores de moda, busca marcas sustentáveis",
    pains: "Busca praticidade na compra, quer se vestir bem gastando pouco, valoriza tendências e exclusividade, procura marcas alinhadas com valores sustentáveis.",
    budget: "R$ 50.000/mês para marketing digital",
    
    // Objetivos
    planObjective: "Aumentar as vendas em 30% nos próximos 12 meses, ampliando a base de clientes recorrentes e fortalecendo a presença digital.",
    objectives: "Aumentar o ticket médio, melhorar a taxa de recompra, expandir o alcance nas redes sociais.",
    
    // Diferenciador
    differentiator: "Curadoria personalizada + compromisso com sustentabilidade + atendimento próximo",
    
    // Funil
    awarenessGoals: "Gerar 10.000 leads/mês, aumentar o tráfego no site, ampliar o alcance nas redes sociais.",
    considerationGoals: "Nutrir leads com conteúdos de moda, dicas de estilo e promoções exclusivas.",
    purchaseGoals: "Converter leads em clientes, aumentar o ticket médio por compra.",
    
    // KPIs
    acquisitionKPIs: "Custo por lead, taxa de conversão, CTR de anúncios.",
    engagementKPIs: "Taxa de abertura de e-mails, tempo de permanência no site, engajamento nas redes sociais.",
    metrics: "Taxa de conversão no site, custo por aquisição, LTV (valor do tempo de vida do cliente).",
    
    // Estratégia
    positioning: "Para pessoas que buscam praticidade e estilo, nosso e-commerce oferece uma curadoria exclusiva de moda, com atendimento personalizado e entrega rápida.",
    mainMessage: "Transforme seu guarda-roupa com praticidade, estilo e exclusividade.",
    secondaryMessages: "Acompanhe as últimas tendências, descubra promoções exclusivas, compre com segurança e receba em casa.",
    callsToAction: "Compre agora, cadastre-se para receber novidades, aproveite o frete grátis na primeira compra.",
    
    // Voz da marca
    brandPersonality: "Moderna, inspiradora, próxima do cliente.",
    brandLanguage: "Descontraída, acessível, motivacional.",
    brandTone: "Amigável e consciente",
    brandPurpose: "Conectar pessoas à moda de forma prática, acessível e sustentável.",
    
    // Arquétipos
    primaryArchetype: "inocente",
    secondaryArchetype: "amante",
    archetypeDescription: "Uma marca que inspira mudanças positivas, valoriza a individualidade e promove a autoestima através da moda. Como Inocente, valoriza a pureza e autenticidade; como Amante, celebra a beleza e conexão emocional com o cliente.",
    
    // Canais
    channels: ["Facebook", "Instagram", "Email", "Google Ads", "SEO"],
    
    // Conteúdo
    content: "Lookbooks semanais, tutoriais de estilo, histórias de tendências, dicas de moda personalizadas"
  };

  const edtechExample: Canvas = {
    // Flags de completude
    marketBlockCompleted: true,
    objectivesBlockCompleted: true,
    strategyBlockCompleted: true,
    
    // Descrição do negócio
    business: "A EduMind é uma plataforma educacional baseada em IA que personaliza a experiência de aprendizado para cada aluno. Nossa tecnologia proprietária analisa o perfil do estudante, seus pontos fortes e fracos, e cria um caminho de aprendizagem adaptativo que maximiza o potencial de cada um. Atendemos escolas e instituições educacionais com um sistema completo que aumenta engajamento, melhora resultados acadêmicos e facilita o trabalho do professor.",
    
    // Personas e público-alvo
    personas: "Professores de 30-50 anos e gestores educacionais",
    personaName: "Professor Carlos",
    demographics: "42 anos, mestrado em educação, escola particular",
    behaviors: "Busca inovação para sala de aula, participa de congressos educacionais",
    pains: "Dificuldade em personalizar o ensino para diferentes alunos",
    budget: "R$ 25.000/mês",
    
    // SWOT
    strengths: "Tecnologia de IA proprietária, equipe de pedagogos especialistas, plataforma intuitiva, dados de desempenho em tempo real",
    weaknesses: "Marca nova no mercado, custo mais alto que alternativas tradicionais, dependência de conexão internet",
    opportunities: "Aumento da adoção de tecnologia nas escolas, educação híbrida, novas leis de modernização do ensino",
    threats: "Concorrentes bem estabelecidos, orçamentos escolares limitados, resistência à mudança",
    
    // Competidores
    mainCompetitors: "EduTech, LearnSmart, ClassPlus",
    competitiveEdge: "IA proprietária e suporte pedagógico especializado",
    
    // Objetivos
    planObjective: "Estabelecer a EduMind como líder em EdTech com tecnologia de personalização",
    objectives: "1. Adquirir 200 novas escolas em 12 meses\n2. Atingir 5.000 usuários ativos mensais\n3. Aumentar retenção para 85%",
    
    // Diferenciador
    differentiator: "Plataforma com IA que personaliza o aprendizado para cada aluno",
    
    // Funil
    awarenessGoals: "Alcançar 70% dos gestores educacionais do segmento-alvo",
    considerationGoals: "Converter 30% dos leads em demonstrações",
    purchaseGoals: "Converter 20% das demonstrações em vendas",
    
    // KPIs
    acquisitionKPIs: "CPL, Taxa de abertura de email, Visualizações de vídeo",
    engagementKPIs: "Taxa de participação em webinars, Downloads de materiais",
    metrics: "CAC, LTV, Taxa de retenção, NPS",
    
    // Estratégia
    positioning: "Para educadores que buscam personalizar o aprendizado, nossa plataforma é a solução educacional que oferece personalização por IA que nenhum outro sistema oferece.",
    mainMessage: "Transforme cada aluno em protagonista do seu aprendizado",
    secondaryMessages: "Resultados comprovados em melhoria de desempenho, Fácil integração com sistemas existentes, Suporte pedagógico especializado",
    callsToAction: "Agende uma demonstração, Participe de um webinar, Baixe o guia gratuito",
    
    // Voz da marca
    brandPersonality: "Inovadora",
    brandLanguage: "Educativa",
    brandTone: "Empático",
    brandPurpose: "Democratizar o acesso à educação personalizada",
    
    // Arquétipos
    primaryArchetype: "sabio",
    secondaryArchetype: "criador",
    archetypeDescription: "Como Sábio, a EduMind valoriza o conhecimento e a verdade, buscando sempre a excelência educacional baseada em evidências. Como Criador, celebra a inovação e soluções originais para os desafios da educação moderna.",
    
    // Canais e Conteúdo
    channels: ["LinkedIn", "YouTube", "Email", "Google Ads", "Webinars"],
    content: "Casos de sucesso, guias práticos, webinars educativos, e-books sobre pedagogia moderna"
  };

  const saasExample: Canvas = {
    // Flags de completude
    marketBlockCompleted: true,
    objectivesBlockCompleted: true,
    strategyBlockCompleted: true,
    
    // Descrição do negócio
    business: "A UniFlow é uma plataforma SaaS de gestão empresarial que oferece um dashboard unificado capaz de integrar todos os sistemas internos de PMEs. Nosso software centraliza dados de finanças, vendas, marketing, RH e operações em uma única interface intuitiva, eliminando a necessidade de alternar entre múltiplos programas. Com implementação rápida em apenas 48 horas e suporte 24/7, ajudamos empresas a economizar tempo, reduzir erros e tomar decisões mais estratégicas.",
    
    // SWOT
    strengths: "Implementação ultra-rápida, integrações nativas com mais de 100 sistemas, interface intuitiva, suporte 24/7, baixa curva de aprendizado",
    weaknesses: "Marca nova no mercado, menos funcionalidades específicas que soluções verticais, preço premium",
    opportunities: "Digitalização acelerada de PMEs, busca por eficiência operacional, tendência de trabalho remoto",
    threats: "Soluções gratuitas, resistência à mudança em organizações tradicionais, grandes players entrando no mercado",
    
    // Competidores
    mainCompetitors: "ManagePro, BusinessFlow, EasySys",
    competitiveEdge: "Implementação em 48h e suporte 24/7",
    
    // Persona
    personas: "Gestores de PMEs de 35-55 anos buscando otimizar processos internos",
    personaName: "Ricardo Gestor",
    demographics: "45 anos, graduado em administração, empresa de 50-200 funcionários",
    behaviors: "Busca eficiência, valoriza dados para tomada de decisão",
    pains: "Perda de tempo com relatórios manuais e sistemas desconectados",
    budget: "R$ 35.000/mês",
    
    // Objetivos
    planObjective: "Posicionar a UniFlow como solução de gestão mais rápida de implementar do mercado",
    objectives: "1. Atingir 500 novos clientes pagantes em 12 meses\n2. Reduzir churn para menos de 5%\n3. Aumentar ARPU em 20%",
    
    // Diferenciador
    differentiator: "Dashboard unificado com integração a todos os sistemas empresariais",
    
    // Funil
    awarenessGoals: "Alcançar 200.000 impressões mensais no LinkedIn",
    considerationGoals: "Obter 5.000 downloads de materiais ricos",
    purchaseGoals: "Converter 3% dos leads qualificados",
    
    // KPIs
    acquisitionKPIs: "CAC por canal, Qualidade de lead (MQL para SQL)",
    engagementKPIs: "Abertura de emails, Tempo no site, Pages por sessão",
    metrics: "CAC, LTV, Churn mensal, Tempo de implementação",
    
    // Estratégia
    positioning: "Para gestores de PMEs que perdem tempo com relatórios manuais, nossa plataforma é o sistema de gestão que oferece integração total e implementação em 48h, ao contrário de outras soluções que exigem meses para configuração.",
    mainMessage: "Gestão integrada que economiza 15h por semana da sua equipe",
    secondaryMessages: "Implementação em apenas 48h, ROI comprovado em 3 meses, Sem necessidade de TI dedicada",
    callsToAction: "Comece seu teste gratuito, Calcule sua economia, Agende uma demonstração",
    
    // Voz da marca
    brandPersonality: "Confiável",
    brandLanguage: "Técnica",
    brandTone: "Profissional",
    brandPurpose: "Facilitar a gestão de negócios para PMEs",
    
    // Arquétipos
    primaryArchetype: "governante",
    secondaryArchetype: "mago",
    archetypeDescription: "Como Governante, a UniFlow oferece controle e eficiência para o ambiente empresarial. Como Mago, transforma a complexidade em soluções simples e eficazes, mudando a forma como as PMEs gerenciam seus negócios.",
    
    // Canais e Conteúdo
    channels: ["LinkedIn", "Content Marketing", "Email", "Parcerias Estratégicas"],
    content: "White papers, webinars técnicos, calculadoras de ROI, guias de implementação"
  };
  
  // Função melhorada para aplicar exemplo ao canvas atual
  const applyExample = (example: Canvas) => {
    try {
      console.log("Aplicando exemplo:", example);
      
      // Certifique-se de que os dados do exemplo estão completos
      if (!example) {
        console.error("Dados de exemplo inválidos");
        alert("Erro ao aplicar exemplo: dados inválidos");
        return;
      }
      
      // Copiar profundamente o exemplo para garantir que não há referências compartilhadas
      const exampleCopy = JSON.parse(JSON.stringify(example));
      
      // Marcar como exemplo aplicado para que o botão mude o texto
      exampleCopy.isExampleApplied = true;
      
      // Atualizar o estado local
      setCanvasData(exampleCopy);
      
      // Salvar os dados no servidor após a atualização do estado
      // Usar um timeout mais longo para garantir que o estado já foi atualizado
      setTimeout(async () => {
        try {
          await handleSaveCanvas(exampleCopy);
          console.log("Canvas salvo com sucesso após aplicar exemplo");
        } catch (error) {
          console.error("Erro ao salvar canvas após aplicar exemplo:", error);
          alert("O exemplo foi aplicado ao canvas, mas houve um erro ao salvá-lo no servidor.");
        }
      }, 300);
      
      // Feedback ao usuário
      toast({
        title: "Exemplo aplicado",
        description: "Os dados de exemplo foram aplicados ao seu canvas.",
      });
    } catch (error) {
      console.error("Erro ao aplicar exemplo:", error);
      alert("Ocorreu um erro ao aplicar o exemplo. Tente novamente.");
    }
  };
  
  // Renderiza o componente
  return (
    <div className="max-w-7xl mx-auto py-6 space-y-10">
      <div className="border-b border-neutral-200 pb-4">
        <h1 className="text-3xl font-bold text-neutral-900">Planejamento de Marketing</h1>
        <p className="text-neutral-500 mt-2">
          Crie sua estratégia de marketing usando o Canvas de Marketing Digital.
        </p>
      </div>
      
      <div className="space-y-6">
        <div className="bg-white p-6 rounded-lg border border-neutral-200 shadow-sm">
          <h2 className="text-xl font-semibold text-[#0367A6] mb-4">
            {canvasData?.isExampleApplied 
              ? "Preencha o Canvas do seu Negócio" 
              : "Completar o Canvas com IAM"}
          </h2>
          
          <p className="text-neutral-600 mb-6">
            Use o Canvas de Marketing Digital para planejar sua estratégia. Preencha todas as seções com informações sobre seu negócio, objetivos, público-alvo e estratégias.
          </p>
          
          <h3 className="flex items-center text-lg font-medium text-neutral-800 mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#F2A007] mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            Precisa de inspiração? Use um dos nossos exemplos:
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex bg-white rounded-lg border border-[#0367A6]/30 shadow-sm hover:shadow-md hover:border-[#0367A6]/80 transition-all h-full">
              <Button 
                className="p-6 h-full w-full flex flex-col items-center justify-center bg-transparent hover:bg-blue-50/50 text-[#0367A6] rounded-lg"
                variant="ghost"
                onClick={() => applyExample(ecommerceExample)}
              >
                <div className="w-12 h-12 bg-[#0367A6]/10 rounded-full flex items-center justify-center mb-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#0367A6]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                </div>
                <h4 className="font-medium text-[#0367A6] mb-2">E-commerce de Moda</h4>
                <p className="text-sm text-gray-600 text-center line-clamp-2">Canvas para uma marca de moda sustentável que busca expandir vendas online.</p>
              </Button>
            </div>
            
            <div className="flex bg-white rounded-lg border border-[#0367A6]/30 shadow-sm hover:shadow-md hover:border-[#0367A6]/80 transition-all h-full">
              <Button 
                className="p-6 h-full w-full flex flex-col items-center justify-center bg-transparent hover:bg-blue-50/50 text-[#0367A6] rounded-lg"
                variant="ghost"
                onClick={() => applyExample(edtechExample)}
              >
                <div className="w-12 h-12 bg-[#0367A6]/10 rounded-full flex items-center justify-center mb-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#0367A6]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path d="M12 14l9-5-9-5-9 5 9 5z" />
                    <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998a12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                  </svg>
                </div>
                <h4 className="font-medium text-[#0367A6] mb-2">Startup de EdTech</h4>
                <p className="text-sm text-gray-600 text-center line-clamp-2">Canvas para uma plataforma de ensino que personaliza o aprendizado com IA.</p>
              </Button>
            </div>
            
            <div className="flex bg-white rounded-lg border border-[#0367A6]/30 shadow-sm hover:shadow-md hover:border-[#0367A6]/80 transition-all h-full">
              <Button 
                className="p-6 h-full w-full flex flex-col items-center justify-center bg-transparent hover:bg-blue-50/50 text-[#0367A6] rounded-lg"
                variant="ghost"
                onClick={() => applyExample(saasExample)}
              >
                <div className="w-12 h-12 bg-[#0367A6]/10 rounded-full flex items-center justify-center mb-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#0367A6]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h4 className="font-medium text-[#0367A6] mb-2">SaaS de Gestão</h4>
                <p className="text-sm text-gray-600 text-center line-clamp-2">Canvas para um software de gestão que otimiza processos para PMEs.</p>
              </Button>
            </div>
          </div>
        </div>
        
        {/* Novo Canvas de Marketing Digital */}
        <CanvasMarketing 
          canvasData={canvasData}
          onSave={handleSaveCanvas}
        />
      </div>
      
      <div className="flex justify-between mt-8">
        <Button variant="outline" className="flex items-center gap-2" disabled>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Voltar
        </Button>
        <Button 
          onClick={() => {
            handleSaveCanvas(canvasData);
            onNextStep();
          }}
          className="flex items-center gap-2"
        >
          Próximo: Construção de Campanhas
          <ArrowRight className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );
}