import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useMarketingPlan } from "@/hooks/use-marketing-plan";
import { Canvas } from "@shared/schema";
import { Play, ArrowRight } from "lucide-react";
import CanvasMarketing from "./CanvasMarketing";

type PlanningProps = {
  onNextStep: () => void;
};

export default function PlanningSection({ onNextStep }: PlanningProps) {
  const { marketingPlan, saveCanvas, isPlanLoading } = useMarketingPlan();
  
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
    marketBlockCompleted: true,
    objectivesBlockCompleted: true,
    strategyBlockCompleted: true,
    personas: "Mulheres de 25-40 anos, classe A/B, interessadas em moda sustentável",
    objectives: "1. Aumentar vendas online em 30% nos próximos 6 meses\n2. Expandir base de clientes em 20%\n3. Aumentar ticket médio em 15%",
    channels: ["Facebook", "Instagram", "Email", "Google Ads"],
    content: "Lookbooks semanais, tutoriais de estilo, histórias de sustentabilidade",
    differentiator: "Moda sustentável com materiais reciclados e produção local",
    metrics: "Taxa de conversão, ROI, Custo por aquisição",
    opportunities: "Crescimento do mercado de moda sustentável, aumento da conscientização ambiental",
    threats: "Grandes varejistas entrando no segmento, pressão de preços do mercado",
    mainCompetitors: "FashionEco, GreenWear, SustainStyle",
    competitiveEdge: "Design exclusivo e certificação de sustentabilidade",
    personaName: "Maria Consciente",
    demographics: "32 anos, casada, renda alta, mora em grandes centros urbanos",
    behaviors: "Busca conteúdo sobre sustentabilidade, valoriza qualidade, compra online",
    pains: "Dificuldade em encontrar roupas sustentáveis com bom design",
    budget: "R$ 15.000/mês",
    awarenessGoals: "Aumentar reconhecimento da marca em 40%",
    considerationGoals: "Aumentar interações em 25%, ampliar tempo no site",
    purchaseGoals: "Converter 3% dos visitantes em clientes",
    acquisitionKPIs: "CTR, CPC, CPL",
    engagementKPIs: "Tempo no site, taxa de abertura, taxa de cliques",
    positioning: "Para mulheres preocupadas com moda e sustentabilidade, nossa marca é a opção de vestuário que oferece design exclusivo e produção responsável.",
    mainMessage: "Moda que respeita o planeta sem abrir mão do estilo",
    secondaryMessages: "Peças únicas e duráveis, Produção local sustentável, Transparência em todo o processo",
    callsToAction: "Compre consciente, Conheça nossa coleção, Descubra nossa história",
    brandPersonality: "Autêntica",
    brandLanguage: "Simples",
    brandTone: "Inspirador",
    brandPurpose: "Promover moda sustentável e acessível"
  };

  const edtechExample: Canvas = {
    marketBlockCompleted: true,
    objectivesBlockCompleted: true,
    strategyBlockCompleted: true,
    personas: "Professores de 30-50 anos e gestores educacionais",
    objectives: "1. Adquirir 200 novas escolas em 12 meses\n2. Atingir 5.000 usuários ativos mensais\n3. Aumentar retenção para 85%",
    channels: ["LinkedIn", "YouTube", "Email", "Google Ads", "Webinars"],
    content: "Casos de sucesso, guias práticos, webinars educativos",
    differentiator: "Plataforma com IA que personaliza o aprendizado para cada aluno",
    metrics: "CAC, LTV, Taxa de retenção, NPS",
    opportunities: "Aumento da adoção de tecnologia nas escolas, educação híbrida",
    threats: "Concorrentes bem estabelecidos, orçamentos escolares limitados",
    mainCompetitors: "EduTech, LearnSmart, ClassPlus",
    competitiveEdge: "IA proprietária e suporte pedagógico especializado",
    personaName: "Professor Carlos",
    demographics: "42 anos, mestrado em educação, escola particular",
    behaviors: "Busca inovação para sala de aula, participa de congressos educacionais",
    pains: "Dificuldade em personalizar o ensino para diferentes alunos",
    budget: "R$ 25.000/mês",
    awarenessGoals: "Alcançar 70% dos gestores educacionais do segmento-alvo",
    considerationGoals: "Converter 30% dos leads em demonstrações",
    purchaseGoals: "Converter 20% das demonstrações em vendas",
    acquisitionKPIs: "CPL, Taxa de abertura de email, Visualizações de vídeo",
    engagementKPIs: "Taxa de participação em webinars, Downloads de materiais",
    positioning: "Para educadores que buscam personalizar o aprendizado, nossa plataforma é a solução educacional que oferece personalização por IA que nenhum outro sistema oferece.",
    mainMessage: "Transforme cada aluno em protagonista do seu aprendizado",
    secondaryMessages: "Resultados comprovados em melhoria de desempenho, Fácil integração com sistemas existentes, Suporte pedagógico especializado",
    callsToAction: "Agende uma demonstração, Participe de um webinar, Baixe o guia gratuito",
    brandPersonality: "Inovadora",
    brandLanguage: "Educativa",
    brandTone: "Empático",
    brandPurpose: "Democratizar o acesso à educação personalizada"
  };

  const saasExample: Canvas = {
    marketBlockCompleted: true,
    objectivesBlockCompleted: true,
    strategyBlockCompleted: true,
    personas: "Gestores de PMEs de 35-55 anos buscando otimizar processos internos",
    objectives: "1. Atingir 500 novos clientes pagantes em 12 meses\n2. Reduzir churn para menos de 5%\n3. Aumentar ARPU em 20%",
    channels: ["LinkedIn", "Content Marketing", "Email", "Parcerias Estratégicas"],
    content: "White papers, webinars técnicos, calculadoras de ROI",
    differentiator: "Dashboard unificado com integração a todos os sistemas empresariais",
    metrics: "CAC, LTV, Churn mensal, Tempo de implementação",
    opportunities: "Digitalização acelerada de PMEs, busca por eficiência operacional",
    threats: "Soluções gratuitas, resistência à mudança em organizações tradicionais",
    mainCompetitors: "ManagePro, BusinessFlow, EasySys",
    competitiveEdge: "Implementação em 48h e suporte 24/7",
    personaName: "Ricardo Gestor",
    demographics: "45 anos, graduado em administração, empresa de 50-200 funcionários",
    behaviors: "Busca eficiência, valoriza dados para tomada de decisão",
    pains: "Perda de tempo com relatórios manuais e sistemas desconectados",
    budget: "R$ 35.000/mês",
    awarenessGoals: "Alcançar 200.000 impressões mensais no LinkedIn",
    considerationGoals: "Obter 5.000 downloads de materiais ricos",
    purchaseGoals: "Converter 3% dos leads qualificados",
    acquisitionKPIs: "CAC por canal, Qualidade de lead (MQL para SQL)",
    engagementKPIs: "Abertura de emails, Tempo no site, Pages por sessão",
    positioning: "Para gestores de PMEs que perdem tempo com relatórios manuais, nossa plataforma é o sistema de gestão que oferece integração total e implementação em 48h, ao contrário de outras soluções que exigem meses para configuração.",
    mainMessage: "Gestão integrada que economiza 15h por semana da sua equipe",
    secondaryMessages: "Implementação em apenas 48h, ROI comprovado em 3 meses, Sem necessidade de TI dedicada",
    callsToAction: "Comece seu teste gratuito, Calcule sua economia, Agende uma demonstração",
    brandPersonality: "Confiável",
    brandLanguage: "Técnica",
    brandTone: "Profissional",
    brandPurpose: "Facilitar a gestão de negócios para PMEs"
  };
  
  // Função para aplicar exemplo ao canvas atual
  const applyExample = (example: Canvas) => {
    setCanvasData(example);
  };

  return (
    <div className="mb-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-neutral-800">
          1. Planejamento com Canvas de Marketing Exponencial - {marketingPlan?.name || "Novo Canvas"}
        </h2>
      </div>
      
      <div className="bg-white shadow-sm rounded-lg p-6 mb-6">
        <blockquote className="border-l-4 border-[#F2A007] pl-4 italic text-gray-700 mb-4">
          "Se você não planeja, está planejando falhar" - Benjamin Franklin
        </blockquote>
        
        <p className="text-neutral-600 mb-4">
          O Canvas de Marketing Digital é uma ferramenta visual que organiza de forma clara as análises, 
          estratégias e ações de marketing. Ele ajuda a definir público, canais, conteúdos e métricas, 
          proporcionando mais foco e alinhamento. Ao planejar com o Canvas, surgem insights, oportunidades 
          e melhorias que aumentam a eficácia e os resultados das ações.
        </p>
        
        <div className="bg-[#0367A6] bg-opacity-10 rounded-lg p-6 mb-6">
          <h3 className="font-medium text-[#0367A6] mb-4">Precisa de inspiração? Use um dos nossos exemplos:</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button 
              className="p-6 h-auto flex flex-col items-center justify-center bg-white hover:bg-blue-50 border border-[#0367A6] text-[#0367A6]"
              variant="outline"
              onClick={() => applyExample(ecommerceExample)}
            >
              <h4 className="font-medium mb-2">E-commerce de Moda</h4>
              <p className="text-sm text-gray-600 text-center">Canvas para uma marca de moda sustentável que busca expandir vendas online.</p>
            </Button>
            
            <Button 
              className="p-6 h-auto flex flex-col items-center justify-center bg-white hover:bg-blue-50 border border-[#0367A6] text-[#0367A6]"
              variant="outline"
              onClick={() => applyExample(edtechExample)}
            >
              <h4 className="font-medium mb-2">Startup de EdTech</h4>
              <p className="text-sm text-gray-600 text-center">Canvas para uma plataforma de ensino que personaliza o aprendizado com IA.</p>
            </Button>
            
            <Button 
              className="p-6 h-auto flex flex-col items-center justify-center bg-white hover:bg-blue-50 border border-[#0367A6] text-[#0367A6]"
              variant="outline"
              onClick={() => applyExample(saasExample)}
            >
              <h4 className="font-medium mb-2">SaaS de Gestão</h4>
              <p className="text-sm text-gray-600 text-center">Canvas para um software de gestão que otimiza processos para PMEs.</p>
            </Button>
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
