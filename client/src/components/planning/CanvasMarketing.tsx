import { useState, useEffect, useRef } from "react";
import { useMarketingPlan } from "@/hooks/use-marketing-plan";
import { useCrossRepl } from "@/hooks/use-cross-repl";
import { Canvas } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { exportToPdf } from "@/utils/pdf-export";
import {
  Save,
  PlusCircle,
  Download,
  Info,
  TrendingUp,
  Trophy,
  LayoutGrid,
  LayoutList,
  ChevronRight
} from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
  faChartLine, 
  faTrophy, 
  faChartBar,
  faComment,
  faPlay,
  faChartPie,
  faUser
} from "@fortawesome/free-solid-svg-icons";
import { faInstagram } from "@fortawesome/free-brands-svg-icons";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Checkbox } from "@/components/ui/checkbox";
import { ProfileModal } from "@/components/ui/profile-modal";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

// Estilos CSS específicos para o componente
import "./CanvasMarketing.css";

type CanvasMarketingProps = {
  onSave: (canvas: Canvas) => void;
  canvasData: Canvas;
};

export default function CanvasMarketing({ onSave, canvasData }: CanvasMarketingProps) {
  const { toast } = useToast();
  const canvasRef = useRef<HTMLDivElement>(null);
  const [localCanvas, setLocalCanvas] = useState<Canvas>(canvasData);
  const [brandPersonality, setBrandPersonality] = useState<string>("");
  const [brandLanguage, setBrandLanguage] = useState<string>("");
  const [brandTone, setBrandTone] = useState<string>("");
  const [viewMode, setViewMode] = useState<"parallel" | "vertical">("parallel");
  
  // Integração com o xGram
  const { 
    crossReplService, 
    profileModalState, 
    openProfileModal, 
    closeProfileModal 
  } = useCrossRepl();
  
  // Estados para os checkboxes dos subitens
  const [swotCompleted, setSwotCompleted] = useState<boolean>(false);
  const [competitorsCompleted, setCompetitorsCompleted] = useState<boolean>(false);
  const [personaCompleted, setPersonaCompleted] = useState<boolean>(false);
  const [planObjectiveCompleted, setPlanObjectiveCompleted] = useState<boolean>(false);
  const [mainObjectivesCompleted, setMainObjectivesCompleted] = useState<boolean>(false);
  const [funnelCompleted, setFunnelCompleted] = useState<boolean>(false);
  const [kpisCompleted, setKpisCompleted] = useState<boolean>(false);
  const [positioningCompleted, setPositioningCompleted] = useState<boolean>(false);
  const [messagesCompleted, setMessagesCompleted] = useState<boolean>(false);
  const [brandVoiceCompleted, setBrandVoiceCompleted] = useState<boolean>(false);
  const [archetypesCompleted, setArchetypesCompleted] = useState<boolean>(false);
  const [channelsCompleted, setChannelsCompleted] = useState<boolean>(false);
  
  // Lista de canais disponíveis
  const [availableChannels, setAvailableChannels] = useState<string[]>([
    "Facebook", 
    "LinkedIn", 
    "YouTube", 
    "TikTok", 
    "Email", 
    "Google Ads",
    "SEO",
    "Blog"
  ]);
  
  // Estado para mostrar/esconder dropdown de canais
  const [showChannelDropdown, setShowChannelDropdown] = useState(false);
  
  // Canais atualmente adicionados
  const [selectedChannels, setSelectedChannels] = useState<string[]>(
    canvasData.channels || []
  );

  useEffect(() => {
    // Atualizar canais no estado local do canvas
    setLocalCanvas(prev => ({
      ...prev,
      channels: selectedChannels
    }));
  }, [selectedChannels]);

  const handleTextChange = (field: keyof Canvas, value: string) => {
    setLocalCanvas(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleToggleChannel = (channel: string) => {
    setSelectedChannels(prev => {
      if (prev.includes(channel)) {
        return prev.filter(c => c !== channel);
      } else {
        return [...prev, channel];
      }
    });
  };

  const handleCustomChannelAdd = (channel: string) => {
    if (!availableChannels.includes(channel)) {
      setAvailableChannels(prev => [...prev, channel]);
    }
    handleToggleChannel(channel);
    setShowChannelDropdown(false);
  };

  const handleExportPdf = async () => {
    if (canvasRef.current) {
      await exportToPdf(
        "canvas-marketing-digital",
        "Canvas de Marketing Exponencial"
      );
      
      toast({
        title: "PDF gerado com sucesso!",
        description: "O Canvas de Marketing Exponencial foi exportado como PDF.",
      });
    }
  };

  // Funções para calcular o progresso de cada bloco
  const getMarketBlockProgress = () => {
    let completedItems = 0;
    let totalItems = 6; // SWOT (4), Competidores, Personas
    
    if (localCanvas.strengths && localCanvas.strengths.trim() !== '') completedItems++;
    if (localCanvas.weaknesses && localCanvas.weaknesses.trim() !== '') completedItems++;
    if (localCanvas.opportunities && localCanvas.opportunities.trim() !== '') completedItems++;
    if (localCanvas.threats && localCanvas.threats.trim() !== '') completedItems++;
    if (localCanvas.mainCompetitors && localCanvas.mainCompetitors.trim() !== '') completedItems++;
    if (localCanvas.personaName && localCanvas.personaName.trim() !== '') completedItems++;
    
    return Math.round((completedItems / totalItems) * 100);
  };
  
  const getObjectivesBlockProgress = () => {
    let completedItems = 0;
    let totalItems = 4; // Objetivos do Plano, Objetivos Principais, Metas de Funil, KPIs
    
    if (localCanvas.planObjective && localCanvas.planObjective.trim() !== '') completedItems++;
    if (localCanvas.objectives && localCanvas.objectives.trim() !== '') completedItems++;
    if ((localCanvas.awarenessGoals && localCanvas.awarenessGoals.trim() !== '') || 
        (localCanvas.considerationGoals && localCanvas.considerationGoals.trim() !== '') || 
        (localCanvas.purchaseGoals && localCanvas.purchaseGoals.trim() !== '')) completedItems++;
    if ((localCanvas.acquisitionKPIs && localCanvas.acquisitionKPIs.trim() !== '') || 
        (localCanvas.engagementKPIs && localCanvas.engagementKPIs.trim() !== '') || 
        (localCanvas.metrics && localCanvas.metrics.trim() !== '')) completedItems++;
    
    return Math.round((completedItems / totalItems) * 100);
  };
  
  const getStrategyBlockProgress = () => {
    let completedItems = 0;
    let totalItems = 6; // Posicionamento, Mensagens, Canais, Conteúdo, Diferencial, Arquétipos
    
    if (localCanvas.positioning && localCanvas.positioning.trim() !== '') completedItems++;
    if ((localCanvas.mainMessage && localCanvas.mainMessage.trim() !== '') || 
        (localCanvas.secondaryMessages && localCanvas.secondaryMessages.trim() !== '')) completedItems++;
    if (localCanvas.channels && localCanvas.channels.length > 0) completedItems++;
    if (localCanvas.content && localCanvas.content.trim() !== '') completedItems++;
    if (localCanvas.differentiator && localCanvas.differentiator.trim() !== '') completedItems++;
    if (localCanvas.primaryArchetype) completedItems++;
    
    return Math.round((completedItems / totalItems) * 100);
  };

  const handleSaveCanvas = () => {
    onSave(localCanvas);
    toast({
      title: "Canvas salvo com sucesso!",
      description: "Seu Canvas de Marketing Exponencial foi salvo.",
    });
  };

  return (
    <div className="canvas-marketing-wrapper" ref={canvasRef}>
      <div className="canvas-actions mb-6 flex flex-col space-y-4 sm:space-y-0 sm:flex-row sm:justify-between sm:items-center">
        <div>
          <h2 className="text-2xl font-bold text-primary">Canvas de Marketing Exponencial</h2>
          
          {/* Passos da Metodologia */}
          <div className="mt-2 flex items-center text-sm">
            <div className="step-indicator flex">
              <div className="step active flex items-center">
                <span className="step-number bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs mr-1">1</span>
                <span className="step-name font-medium">Planeje</span>
              </div>
              <div className="separator mx-2 border-t-2 w-8 border-gray-300"></div>
              <div className="step flex items-center">
                <span className="step-number bg-gray-300 text-gray-700 rounded-full w-6 h-6 flex items-center justify-center text-xs mr-1">2</span>
                <span className="step-name text-gray-600">Campanhas</span>
              </div>
              <div className="separator mx-2 border-t-2 w-8 border-gray-300"></div>
              <div className="step flex items-center">
                <span className="step-number bg-gray-300 text-gray-700 rounded-full w-6 h-6 flex items-center justify-center text-xs mr-1">3</span>
                <span className="step-name text-gray-600">Implemente</span>
              </div>
              <div className="separator mx-2 border-t-2 w-8 border-gray-300"></div>
              <div className="step flex items-center">
                <span className="step-number bg-gray-300 text-gray-700 rounded-full w-6 h-6 flex items-center justify-center text-xs mr-1">4</span>
                <span className="step-name text-gray-600">Avalie</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {/* Alternância de visualização */}
          <div className="bg-neutral-100 rounded-md p-1 flex">
            <Button 
              variant={viewMode === "parallel" ? "default" : "ghost"} 
              size="sm"
              className="flex items-center gap-1"
              onClick={() => setViewMode("parallel")}
            >
              <LayoutGrid className="h-4 w-4" />
              Paralelo
            </Button>
            <Button 
              variant={viewMode === "vertical" ? "default" : "ghost"} 
              size="sm"
              className="flex items-center gap-1"
              onClick={() => setViewMode("vertical")}
            >
              <LayoutList className="h-4 w-4" />
              Vertical
            </Button>
          </div>
          
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="flex items-center gap-1"
                  onClick={handleExportPdf}
                >
                  <Download className="h-4 w-4" />
                  Exportar PDF
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Exportar o canvas como PDF</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
          
          <Button 
            variant="default" 
            size="sm"
            className="flex items-center gap-1"
            onClick={handleSaveCanvas}
          >
            <Save className="h-4 w-4" />
            Salvar Canvas
          </Button>
        </div>
      </div>

      {/* Blocos principais - layout adaptável baseado no modo de visualização */}
      <div 
        id="canvas-marketing-digital" 
        className={`blocks-container ${viewMode === "vertical" ? "flex-col" : ""}`}>

        {/* BLOCO 1: MERCADO */}
        <div className="block market-block">
          <div className="block-header">
            <div className="flex items-center justify-between w-full pr-4">
              <div>
                <h3>Mercado</h3>
                <div className="block-subtitle">Entenda o Mercado</div>
              </div>
              <div className="flex flex-col items-end">

                {/* Barra de progresso do bloco de Mercado */}
                <div className="w-40 mt-1">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span>Progresso</span>
                    <span>{getMarketBlockProgress()}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-500 h-2 rounded-full" 
                      style={{ width: `${getMarketBlockProgress()}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="block-content">
            {/* Matriz SWOT */}
            <div className="card">
              <div className="card-header">
                <span className="icon">
                  <FontAwesomeIcon icon={faChartLine} />
                </span>
                <h4>Matriz SWOT</h4>
              </div>
              <div className="flex justify-between items-center mb-3">
                <div className="flex-1">
                  <Label>Análise SWOT (Forças, Fraquezas, Oportunidades e Ameaças)</Label>
                </div>
                <div className="flex items-center gap-2">
                  
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm"
                    className="flex items-center gap-1"
                    onClick={() => openProfileModal('mercado')}
                  >
                    <FontAwesomeIcon icon={faPlay} className="h-3 w-3" />
                    Aprenda
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm"
                    className="flex items-center gap-1"
                    onClick={() => window.open('/swot-analysis', '_blank')}
                  >
                    <FontAwesomeIcon icon={faChartPie} className="h-3 w-3" />
                    Aplique
                  </Button>
                </div>
              </div>

              <Label>Forças (Strengths):</Label>
              <Textarea
                value={localCanvas.strengths || ""}
                onChange={(e) => handleTextChange("strengths", e.target.value)}
                placeholder="Ex: Equipe qualificada, tecnologia proprietária, base de clientes fiel"
                className="mt-1 mb-2"
              />
              <Label>Fraquezas (Weaknesses):</Label>
              <Textarea
                value={localCanvas.weaknesses || ""}
                onChange={(e) => handleTextChange("weaknesses", e.target.value)}
                placeholder="Ex: Recursos limitados, baixa presença digital, processos manuais"
                className="mt-1 mb-2"
              />
              <Label>Oportunidades (Opportunities):</Label>
              <Textarea
                value={localCanvas.opportunities || ""}
                onChange={(e) => handleTextChange("opportunities", e.target.value)}
                placeholder="Ex: Crescimento do mercado digital, novas tecnologias emergentes, demanda por soluções personalizadas"
                className="mt-1 mb-2"
              />
              <Label>Ameaças (Threats):</Label>
              <Textarea
                value={localCanvas.threats || ""}
                onChange={(e) => handleTextChange("threats", e.target.value)}
                placeholder="Ex: Aumento da concorrência, mudanças regulatórias, instabilidade econômica"
                className="mt-1"
              />
            </div>

            {/* Principal Competidor e Diferenciais */}
            <div className="card">
              <div className="card-header">
                <span className="icon">
                  <FontAwesomeIcon icon={faTrophy} />
                </span>
                <h4>Competidores e Diferenciais</h4>
              </div>
              <div className="flex justify-between items-center mb-3">
                <div className="flex-1">
                  <Label>Competidores e Diferenciais</Label>
                </div>
                <div className="flex items-center gap-2">
                  
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm"
                    className="flex items-center gap-1"
                    onClick={() => openProfileModal('mercado')}
                  >
                    <FontAwesomeIcon icon={faPlay} className="h-3 w-3" />
                    Aprenda
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm"
                    className="flex items-center gap-1"
                    onClick={() => window.open('/competitor-analysis', '_blank')}
                  >
                    <FontAwesomeIcon icon={faChartBar} className="h-3 w-3" />
                    Aplique
                  </Button>
                </div>
              </div>

              <Label>Principais Competidores:</Label>
              <Textarea
                value={localCanvas.mainCompetitors || ""}
                onChange={(e) => handleTextChange("mainCompetitors", e.target.value)}
                placeholder="Ex: Concorrente A, Concorrente B, Concorrente C..."
                className="mt-1 mb-2"
              />
              
              <Label>Diferenciais Competitivos:</Label>
              <Textarea
                value={localCanvas.differentiator || ""}
                onChange={(e) => handleTextChange("differentiator", e.target.value)}
                placeholder="Ex: Tecnologia exclusiva, atendimento personalizado, entrega mais rápida..."
                className="mt-1"
              />
            </div>

            {/* Persona */}
            <div className="card">
              <div className="card-header">
                <span className="icon">
                  <FontAwesomeIcon icon={faUser} />
                </span>
                <h4>Persona</h4>
              </div>
              <div className="flex justify-between items-center mb-3">
                <div className="flex-1">
                  <Label>Persona (Cliente Ideal)</Label>
                </div>
                <div className="flex items-center gap-2">
                  
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm"
                    className="flex items-center gap-1"
                    onClick={() => openProfileModal('mercado')}
                  >
                    <FontAwesomeIcon icon={faPlay} className="h-3 w-3" />
                    Aprenda
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm"
                    className="flex items-center gap-1"
                    onClick={() => window.open('/persona-generator', '_blank')}
                  >
                    <FontAwesomeIcon icon={faUser} className="h-3 w-3" />
                    Aplique
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <Label>Nome da Persona:</Label>
                  <Textarea
                    value={localCanvas.personaName || ""}
                    onChange={(e) => handleTextChange("personaName", e.target.value)}
                    placeholder="Ex: João Silva"
                    className="mt-1 mb-2"
                  />
                  
                  <Label>Perfil Demográfico:</Label>
                  <Textarea
                    value={localCanvas.personaDemographics || ""}
                    onChange={(e) => handleTextChange("personaDemographics", e.target.value)}
                    placeholder="Ex: Homem, 35 anos, casado, renda média-alta, morador de grandes centros urbanos"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label>Desafios e Dores:</Label>
                  <Textarea
                    value={localCanvas.personaChallenges || ""}
                    onChange={(e) => handleTextChange("personaChallenges", e.target.value)}
                    placeholder="Ex: Falta de tempo, dificuldade em encontrar soluções confiáveis, preço elevado..."
                    className="mt-1 mb-2"
                  />
                  
                  <Label>Objetivos e Aspirações:</Label>
                  <Textarea
                    value={localCanvas.personaGoals || ""}
                    onChange={(e) => handleTextChange("personaGoals", e.target.value)}
                    placeholder="Ex: Otimizar processos, reduzir custos, melhorar qualidade de vida..."
                    className="mt-1"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* BLOCO 2: OBJETIVOS */}
        <div className="block objectives-block">
          <div className="block-header">
            <div className="flex items-center justify-between w-full pr-4">
              <div>
                <h3>Objetivos</h3>
                <div className="block-subtitle">Defina Seus Objetivos</div>
              </div>
              <div className="flex flex-col items-end">
                {/* Barra de progresso do bloco de Objetivos */}
                <div className="w-40 mt-1">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span>Progresso</span>
                    <span>{getObjectivesBlockProgress()}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-orange-500 h-2 rounded-full" 
                      style={{ width: `${getObjectivesBlockProgress()}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="block-content">
            {/* Objetivos do Plano */}
            <div className="card">
              <div className="card-header">
                <span className="icon">
                  <FontAwesomeIcon icon={faTrophy} />
                </span>
                <h4>Objetivos do Plano</h4>
              </div>
              <div className="flex justify-between items-center mb-3">
                <div className="flex-1">
                  <Label>Objetivo Principal do Plano de Marketing</Label>
                </div>
                <div className="flex items-center gap-2">
                  
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm"
                    className="flex items-center gap-1"
                    onClick={() => openProfileModal('objetivo')}
                  >
                    <FontAwesomeIcon icon={faPlay} className="h-3 w-3" />
                    Aprenda
                  </Button>
                </div>
              </div>

              <Textarea
                value={localCanvas.planObjective || ""}
                onChange={(e) => handleTextChange("planObjective", e.target.value)}
                placeholder="Ex: Aumentar o reconhecimento da marca em 30% nos próximos 6 meses"
                className="mt-1"
              />
            </div>

            {/* Objetivos Mensuráveis */}
            <div className="card">
              <div className="card-header">
                <span className="icon">
                  <TrendingUp />
                </span>
                <h4>Objetivos Mensuráveis</h4>
              </div>
              <div className="flex justify-between items-center mb-3">
                <div className="flex-1">
                  <Label>Objetivos Específicos e Mensuráveis</Label>
                </div>
                <div className="flex items-center gap-2">
                  
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm"
                    className="flex items-center gap-1"
                    onClick={() => openProfileModal('objetivo')}
                  >
                    <FontAwesomeIcon icon={faPlay} className="h-3 w-3" />
                    Aprenda
                  </Button>
                </div>
              </div>

              <Textarea
                value={localCanvas.objectives || ""}
                onChange={(e) => handleTextChange("objectives", e.target.value)}
                placeholder="Ex: 1. Aumentar base de seguidores em 5.000 pessoas; 2. Gerar 500 novos leads qualificados; 3. Aumentar taxa de conversão do site em 15%"
                className="mt-1"
              />
            </div>

            {/* Metas de Funil */}
            <div className="card">
              <div className="card-header">
                <span className="icon">
                  <Info />
                </span>
                <h4>Metas de Funil</h4>
              </div>
              <div className="flex justify-between items-center mb-3">
                <div className="flex-1">
                  <Label>Metas para cada estágio do funil de vendas</Label>
                </div>
                <div className="flex items-center gap-2">
                  
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm"
                    className="flex items-center gap-1"
                    onClick={() => openProfileModal('objetivo')}
                  >
                    <FontAwesomeIcon icon={faPlay} className="h-3 w-3" />
                    Aprenda
                  </Button>
                </div>
              </div>

              <Label>Conscientização (Topo do Funil):</Label>
              <Textarea
                value={localCanvas.awarenessGoals || ""}
                onChange={(e) => handleTextChange("awarenessGoals", e.target.value)}
                placeholder="Ex: Alcançar 50.000 impressões, 15.000 visualizações do vídeo de marca, 3.000 visitas ao site"
                className="mt-1 mb-2"
              />
              
              <Label>Consideração (Meio do Funil):</Label>
              <Textarea
                value={localCanvas.considerationGoals || ""}
                onChange={(e) => handleTextChange("considerationGoals", e.target.value)}
                placeholder="Ex: 1.000 downloads do ebook, 500 inscrições no webinar, 200 solicitações de demonstração"
                className="mt-1 mb-2"
              />
              
              <Label>Conversão (Fundo do Funil):</Label>
              <Textarea
                value={localCanvas.purchaseGoals || ""}
                onChange={(e) => handleTextChange("purchaseGoals", e.target.value)}
                placeholder="Ex: 100 vendas, 30 assinaturas, taxa de conversão de 3%"
                className="mt-1"
              />
            </div>

            {/* KPIs */}
            <div className="card">
              <div className="card-header">
                <span className="icon">
                  <ChevronRight />
                </span>
                <h4>KPIs</h4>
              </div>
              <div className="flex justify-between items-center mb-3">
                <div className="flex-1">
                  <Label>Indicadores-chave de Desempenho (KPIs)</Label>
                </div>
                <div className="flex items-center gap-2">
                  
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm"
                    className="flex items-center gap-1"
                    onClick={() => openProfileModal('objetivo')}
                  >
                    <FontAwesomeIcon icon={faPlay} className="h-3 w-3" />
                    Aprenda
                  </Button>
                </div>
              </div>

              <Label>KPIs de Aquisição:</Label>
              <Textarea
                value={localCanvas.acquisitionKPIs || ""}
                onChange={(e) => handleTextChange("acquisitionKPIs", e.target.value)}
                placeholder="Ex: CPA (Custo por Aquisição), CAC (Custo de Aquisição de Cliente), Taxa de Conversão"
                className="mt-1 mb-2"
              />
              
              <Label>KPIs de Engajamento:</Label>
              <Textarea
                value={localCanvas.engagementKPIs || ""}
                onChange={(e) => handleTextChange("engagementKPIs", e.target.value)}
                placeholder="Ex: Taxa de Abertura de Email, Taxa de Cliques, Tempo Médio na Página, Taxa de Rejeição"
                className="mt-1 mb-2"
              />
              
              <Label>Métricas de Resultados:</Label>
              <Textarea
                value={localCanvas.metrics || ""}
                onChange={(e) => handleTextChange("metrics", e.target.value)}
                placeholder="Ex: ROI (Retorno sobre Investimento), LTV (Valor do Cliente ao Longo do Tempo), Taxa de Retenção"
                className="mt-1"
              />
            </div>
          </div>
        </div>

        {/* BLOCO 3: ESTRATÉGIA */}
        <div className="block strategy-block">
          <div className="block-header">
            <div className="flex items-center justify-between w-full pr-4">
              <div>
                <h3>Estratégia</h3>
                <div className="block-subtitle">Defina Sua Estratégia</div>
              </div>
              <div className="flex flex-col items-end">
                {/* Barra de progresso do bloco de Estratégia */}
                <div className="w-40 mt-1">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span>Progresso</span>
                    <span>{getStrategyBlockProgress()}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-green-500 h-2 rounded-full" 
                      style={{ width: `${getStrategyBlockProgress()}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="block-content">
            {/* Posicionamento */}
            <div className="card">
              <div className="card-header">
                <span className="icon">
                  <FontAwesomeIcon icon={faTrophy} />
                </span>
                <h4>Posicionamento</h4>
              </div>
              <div className="flex justify-between items-center mb-3">
                <div className="flex-1">
                  <Label>Posicionamento de Marca</Label>
                </div>
                <div className="flex items-center gap-2">
                  
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm"
                    className="flex items-center gap-1"
                    onClick={() => openProfileModal('estrategia')}
                  >
                    <FontAwesomeIcon icon={faPlay} className="h-3 w-3" />
                    Aprenda
                  </Button>
                </div>
              </div>

              <Textarea
                value={localCanvas.positioning || ""}
                onChange={(e) => handleTextChange("positioning", e.target.value)}
                placeholder="Ex: Ser reconhecido como a solução mais inovadora e confiável do mercado, entregando resultados superiores aos concorrentes com atendimento personalizado"
                className="mt-1"
              />
            </div>

            {/* Mensagens-Chave */}
            <div className="card">
              <div className="card-header">
                <span className="icon">
                  <FontAwesomeIcon icon={faComment} />
                </span>
                <h4>Mensagens-Chave</h4>
              </div>
              <div className="flex justify-between items-center mb-3">
                <div className="flex-1">
                  <Label>Mensagens Principais da Marca</Label>
                </div>
                <div className="flex items-center gap-2">
                  
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm"
                    className="flex items-center gap-1"
                    onClick={() => openProfileModal('estrategia')}
                  >
                    <FontAwesomeIcon icon={faPlay} className="h-3 w-3" />
                    Aprenda
                  </Button>
                </div>
              </div>

              <Label>Mensagem Principal:</Label>
              <Textarea
                value={localCanvas.mainMessage || ""}
                onChange={(e) => handleTextChange("mainMessage", e.target.value)}
                placeholder="Ex: 'Transformando dados em crescimento real para seu negócio'"
                className="mt-1 mb-2"
              />
              
              <Label>Mensagens Secundárias:</Label>
              <Textarea
                value={localCanvas.secondaryMessages || ""}
                onChange={(e) => handleTextChange("secondaryMessages", e.target.value)}
                placeholder="Ex: 1. 'Resultados mensuráveis desde o primeiro dia'; 2. 'Tecnologia exclusiva que garante performance superior'; 3. 'Atendimento personalizado em cada fase do projeto'"
                className="mt-1"
              />
            </div>

            {/* Voz da Marca */}
            <div className="card">
              <div className="card-header">
                <span className="icon">
                  <FontAwesomeIcon icon={faComment} />
                </span>
                <h4>Voz da Marca</h4>
              </div>
              <div className="flex justify-between items-center mb-3">
                <div className="flex-1">
                  <Label>Tom e Linguagem da Marca</Label>
                </div>
                <div className="flex items-center gap-2">
                  
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm"
                    className="flex items-center gap-1"
                    onClick={() => openProfileModal('estrategia')}
                  >
                    <FontAwesomeIcon icon={faPlay} className="h-3 w-3" />
                    Aprenda
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                <div>
                  <Label>Personalidade da Marca:</Label>
                  <Select 
                    value={brandPersonality} 
                    onValueChange={setBrandPersonality}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Escolha uma personalidade" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="confiante">Confiante</SelectItem>
                      <SelectItem value="amigavel">Amigável</SelectItem>
                      <SelectItem value="inspiradora">Inspiradora</SelectItem>
                      <SelectItem value="inovadora">Inovadora</SelectItem>
                      <SelectItem value="autoridade">Autoridade</SelectItem>
                      <SelectItem value="descontraida">Descontraída</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Linguagem:</Label>
                  <Select 
                    value={brandLanguage} 
                    onValueChange={setBrandLanguage}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Escolha um estilo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="formal">Formal</SelectItem>
                      <SelectItem value="casual">Casual</SelectItem>
                      <SelectItem value="tecnica">Técnica</SelectItem>
                      <SelectItem value="simples">Simples</SelectItem>
                      <SelectItem value="elegante">Elegante</SelectItem>
                      <SelectItem value="direta">Direta</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Tom:</Label>
                  <Select 
                    value={brandTone} 
                    onValueChange={setBrandTone}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Escolha um tom" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="otimista">Otimista</SelectItem>
                      <SelectItem value="serio">Sério</SelectItem>
                      <SelectItem value="educativo">Educativo</SelectItem>
                      <SelectItem value="entusiasmado">Entusiasmado</SelectItem>
                      <SelectItem value="empatico">Empático</SelectItem>
                      <SelectItem value="provocativo">Provocativo</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="mt-4">
                <Label>Descrição da Voz da Marca:</Label>
                <Textarea
                  value={localCanvas.brandVoice || ""}
                  onChange={(e) => handleTextChange("brandVoice", e.target.value)}
                  placeholder="Ex: Nossa marca se comunica de forma confiante e direta, usando linguagem simples e acessível mesmo ao explicar conceitos complexos. Mantemos um tom otimista e inspirador, evitando jargões desnecessários."
                  className="mt-1"
                />
              </div>
            </div>

            {/* Arquétipos de Marca */}
            <div className="card">
              <div className="card-header">
                <span className="icon">
                  <FontAwesomeIcon icon={faUser} />
                </span>
                <h4>Arquétipos de Marca</h4>
              </div>
              <div className="flex justify-between items-center mb-3">
                <div className="flex-1">
                  <Label>Arquétipos de Jung que Definem a Personalidade da Marca</Label>
                </div>
                <div className="flex items-center gap-2">
                  
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm"
                    className="flex items-center gap-1"
                    onClick={() => openProfileModal('estrategia')}
                  >
                    <FontAwesomeIcon icon={faPlay} className="h-3 w-3" />
                    Aprenda
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <Label>Arquétipo Primário:</Label>
                  <Select 
                    value={localCanvas.primaryArchetype || ""} 
                    onValueChange={(value) => handleTextChange("primaryArchetype", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Escolha um arquétipo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="heroi">Herói</SelectItem>
                      <SelectItem value="fora-da-lei">Fora-da-Lei</SelectItem>
                      <SelectItem value="magico">Mágico</SelectItem>
                      <SelectItem value="inocente">Inocente</SelectItem>
                      <SelectItem value="cara-comum">Cara Comum</SelectItem>
                      <SelectItem value="cuidador">Cuidador</SelectItem>
                      <SelectItem value="governante">Governante</SelectItem>
                      <SelectItem value="criador">Criador</SelectItem>
                      <SelectItem value="bobo-da-corte">Bobo da Corte</SelectItem>
                      <SelectItem value="amante">Amante</SelectItem>
                      <SelectItem value="sabio">Sábio</SelectItem>
                      <SelectItem value="explorador">Explorador</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Arquétipo Secundário (opcional):</Label>
                  <Select 
                    value={localCanvas.secondaryArchetype || "nenhum"} 
                    onValueChange={(value) => handleTextChange("secondaryArchetype", value === "nenhum" ? "" : value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Escolha um arquétipo secundário" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="nenhum">Nenhum</SelectItem>
                      <SelectItem value="heroi">Herói</SelectItem>
                      <SelectItem value="fora-da-lei">Fora-da-Lei</SelectItem>
                      <SelectItem value="magico">Mágico</SelectItem>
                      <SelectItem value="inocente">Inocente</SelectItem>
                      <SelectItem value="cara-comum">Cara Comum</SelectItem>
                      <SelectItem value="cuidador">Cuidador</SelectItem>
                      <SelectItem value="governante">Governante</SelectItem>
                      <SelectItem value="criador">Criador</SelectItem>
                      <SelectItem value="bobo-da-corte">Bobo da Corte</SelectItem>
                      <SelectItem value="amante">Amante</SelectItem>
                      <SelectItem value="sabio">Sábio</SelectItem>
                      <SelectItem value="explorador">Explorador</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="mt-4">
                <Label>Como os Arquétipos se Manifestam na Marca:</Label>
                <Textarea
                  value={localCanvas.archetypeManifest || ""}
                  onChange={(e) => handleTextChange("archetypeManifest", e.target.value)}
                  placeholder="Ex: Como Sábio, nossa marca se posiciona como especialista confiável que compartilha conhecimento valioso e ajuda clientes a tomar decisões mais inteligentes. Como Criador secundário, estimulamos a inovação e incentivamos nossos clientes a construir soluções personalizadas."
                  className="mt-1"
                />
              </div>
            </div>

            {/* Estratégia de Canais */}
            <div className="card">
              <div className="card-header strategy-green">
                <span className="icon">
                  <FontAwesomeIcon icon={faInstagram} />
                </span>
                <h4>Estratégia de Canais</h4>
              </div>
              <div className="flex justify-between items-center mb-3">
                <div className="flex-1">
                  <Label>Canais e Plataformas</Label>
                </div>
                <div className="flex items-center gap-2">
                  
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm"
                    className="flex items-center gap-1"
                    onClick={() => openProfileModal('estrategia')}
                  >
                    <FontAwesomeIcon icon={faPlay} className="h-3 w-3" />
                    Aprenda
                  </Button>
                </div>
              </div>

              <div className="mb-4">
                <Label>Canais Selecionados:</Label>
                <div className="channel-tags mt-2 flex flex-wrap gap-2">
                  {selectedChannels.map(channel => (
                    <div 
                      key={channel} 
                      className="channel-tag bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm flex items-center"
                    >
                      {channel}
                      <button 
                        type="button"
                        className="ml-2 text-green-600 hover:text-green-800"
                        onClick={() => handleToggleChannel(channel)}
                      >
                        &times;
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-4">
                <Label>Adicionar Canais:</Label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {availableChannels
                    .filter(channel => !selectedChannels.includes(channel))
                    .map(channel => (
                      <Button
                        key={channel}
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => handleToggleChannel(channel)}
                        className="text-sm"
                      >
                        + {channel}
                      </Button>
                    ))
                  }
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setShowChannelDropdown(!showChannelDropdown)}
                    className="text-sm"
                  >
                    + Canal Personalizado
                  </Button>
                </div>
                
                {showChannelDropdown && (
                  <div className="mt-2 flex">
                    <input 
                      type="text" 
                      placeholder="Nome do canal" 
                      className="px-3 py-1 border rounded-l-md flex-1"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && e.currentTarget.value) {
                          handleCustomChannelAdd(e.currentTarget.value);
                          e.currentTarget.value = '';
                        }
                      }}
                    />
                    <Button
                      type="button"
                      className="rounded-l-none"
                      onClick={(e) => {
                        const input = e.currentTarget.previousSibling as HTMLInputElement;
                        if (input.value) {
                          handleCustomChannelAdd(input.value);
                          input.value = '';
                        }
                      }}
                    >
                      Adicionar
                    </Button>
                  </div>
                )}
              </div>

              <Label>Estratégia de Conteúdo:</Label>
              <Textarea
                value={localCanvas.content || ""}
                onChange={(e) => handleTextChange("content", e.target.value)}
                placeholder="Ex: Produzir conteúdo educativo para blog e LinkedIn 2x/semana; vídeos tutoriais no YouTube 1x/mês; cases de sucesso para email marketing 1x/mês"
                className="mt-1"
              />
            </div>
          </div>
          
          {/* Container para os canais */}
          <div className="channel-strategy-container">

          </div>
        </div>
      </div>
      
      {/* Modal de perfil do xGram */}
      <ProfileModal 
        isOpen={profileModalState.isOpen}
        onClose={closeProfileModal}
        profileType={profileModalState.profileType}
        crossReplService={crossReplService}
      />
    </div>
  );
}