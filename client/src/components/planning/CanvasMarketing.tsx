import { useState, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { useMarketingPlan } from "@/hooks/use-marketing-plan";
import { useCanvasPersistence } from "@/hooks/use-canvas-persistence";
import { Canvas } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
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
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogClose } from "@/components/ui/dialog";
import CompetidoresLearnContent from "@/components/learning/CompetidoresLearnContent";
import PersonaLearnContent from "@/components/learning/PersonaLearnContent";
import ObjectivesLearnContent from "@/components/learning/ObjectivesLearnContent";
import FunnelLearnContent from "@/components/learning/FunnelLearnContent";
import StrategyLearnContent from "@/components/learning/StrategyLearnContent";
import IndicatorsLearnContent from "@/components/learning/IndicatorsLearnContent";
import PositioningLearnContent from "@/components/learning/PositioningLearnContent";
import MessagesLearnContent from "@/components/learning/MessagesLearnContent";
import ChannelsLearnContent from "@/components/learning/ChannelsLearnContent";
import SwotLearning from "@/components/learning/SwotLearning";

// Estilos CSS específicos para o componente
import "./CanvasMarketing.css";

type CanvasMarketingProps = {
  onSave: (canvas: Canvas) => void;
  canvasData: Canvas;
  planId?: number;
};

export default function CanvasMarketing({ onSave, canvasData, planId }: CanvasMarketingProps) {
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const canvasRef = useRef<HTMLDivElement>(null);
  const [localCanvas, setLocalCanvas] = useState<Canvas>(canvasData);
  
  // Hook para persistência do canvas antes e após login
  const { 
    saveTemporaryCanvas, 
    getTemporaryCanvas, 
    migrateTemporaryData, 
    hasTemporaryData,
    isAuthenticated 
  } = useCanvasPersistence();
  const [brandPersonality, setBrandPersonality] = useState<string>("");
  const [isCompetitorDialogOpen, setIsCompetitorDialogOpen] = useState<boolean>(false);
  const [isPersonaDialogOpen, setIsPersonaDialogOpen] = useState<boolean>(false);
  const [isSwotDialogOpen, setIsSwotDialogOpen] = useState<boolean>(false);
  const [isObjectivesDialogOpen, setIsObjectivesDialogOpen] = useState<boolean>(false);
  const [isFunnelDialogOpen, setIsFunnelDialogOpen] = useState<boolean>(false);
  const [isPositioningDialogOpen, setIsPositioningDialogOpen] = useState<boolean>(false);
  const [isMessagesDialogOpen, setIsMessagesDialogOpen] = useState<boolean>(false);
  const [isStrategyDialogOpen, setIsStrategyDialogOpen] = useState<boolean>(false);
  const [isIndicatorsDialogOpen, setIsIndicatorsDialogOpen] = useState<boolean>(false);
  const [isChannelsDialogOpen, setIsChannelsDialogOpen] = useState<boolean>(false);
  const [brandLanguage, setBrandLanguage] = useState<string>("");
  const [brandTone, setBrandTone] = useState<string>("");
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);

  // Estado de controle de visualização
  const [viewMode, setViewMode] = useState<"parallel" | "vertical">("parallel");

  // Estados para os checkboxes dos subitens (não estão mais sendo usados, mantidos para compatibilidade)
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
  
  // Estados para controlar a exibição dos diálogos de conteúdo educativo já definidos acima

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

  // Efeito para atualizar o estado local quando o canvasData muda (quando os exemplos são aplicados)
  useEffect(() => {
    console.log("Canvas Data atualizado:", canvasData);
    setLocalCanvas(canvasData);

    // Atualizar também os estados individuais com base nos dados recebidos
    setSelectedChannels(canvasData.channels || []);
    setBrandPersonality(canvasData.brandPersonality || "");
    setBrandLanguage(canvasData.brandLanguage || "");
    setBrandTone(canvasData.brandTone || "");

    // Atualizar estados de conclusão com base nas flags do canvas
    setSwotCompleted(Boolean(canvasData.marketBlockCompleted));
    setCompetitorsCompleted(Boolean(canvasData.marketBlockCompleted));
    setPersonaCompleted(Boolean(canvasData.marketBlockCompleted));
    setPlanObjectiveCompleted(Boolean(canvasData.objectivesBlockCompleted));
    setMainObjectivesCompleted(Boolean(canvasData.objectivesBlockCompleted));
    setFunnelCompleted(Boolean(canvasData.objectivesBlockCompleted));
    setKpisCompleted(Boolean(canvasData.objectivesBlockCompleted));
    setPositioningCompleted(Boolean(canvasData.strategyBlockCompleted));
    setMessagesCompleted(Boolean(canvasData.strategyBlockCompleted));
    setBrandVoiceCompleted(Boolean(canvasData.strategyBlockCompleted));
    setArchetypesCompleted(Boolean(canvasData.strategyBlockCompleted));
    setChannelsCompleted(Boolean(canvasData.strategyBlockCompleted));
  }, [canvasData]);

  // Efeito para migrar dados temporários após login
  useEffect(() => {
    const migrateDataAfterLogin = async () => {
      // Só executar se o usuário acabou de fazer login e há dados temporários
      if (isAuthenticated && hasTemporaryData()) {
        console.log('[Canvas Persistence] Usuário autenticado, migrando dados temporários');
        try {
          const success = await migrateTemporaryData(planId);
          if (success) {
            // Recuperar os dados migrados e atualizar o canvas local
            const temporaryData = getTemporaryCanvas();
            if (temporaryData) {
              setLocalCanvas(temporaryData);
              toast({
                title: "Dados recuperados!",
                description: "Seus dados do canvas foram recuperados e salvos com sucesso.",
              });
            }
          } else {
            toast({
              title: "Erro na migração",
              description: "Não foi possível recuperar seus dados anteriores.",
              variant: "destructive"
            });
          }
        } catch (error) {
          console.error('[Canvas Persistence] Erro na migração:', error);
          toast({
            title: "Erro na migração",
            description: "Ocorreu um erro ao recuperar seus dados anteriores.",
            variant: "destructive"
          });
        }
      }
    };

    migrateDataAfterLogin();
  }, [isAuthenticated, hasTemporaryData, migrateTemporaryData, planId, getTemporaryCanvas, toast]);

  // Efeito para verificar e carregar dados do SWOT enviados da análise SWOT
  useEffect(() => {
    const swotDataFromStorage = localStorage.getItem('swotDataForCanvas');
    if (swotDataFromStorage) {
      try {
        const swotData = JSON.parse(swotDataFromStorage);
        console.log("Dados SWOT recebidos:", swotData);
        
        // Criar o canvas atualizado com os dados do SWOT
        const updatedCanvas = {
          ...localCanvas,
          business: swotData.companyDescription || localCanvas.business,
          mainCompetitors: swotData.competitors?.map((c: any) => c.name).filter(Boolean).join(', ') || localCanvas.mainCompetitors,
          strengths: swotData.swotAnalysis?.strengths?.length > 0 ? `• ${swotData.swotAnalysis.strengths.join('\n• ')}` : localCanvas.strengths,
          weaknesses: swotData.swotAnalysis?.weaknesses?.length > 0 ? `• ${swotData.swotAnalysis.weaknesses.join('\n• ')}` : localCanvas.weaknesses,
          opportunities: swotData.swotAnalysis?.opportunities?.length > 0 ? `• ${swotData.swotAnalysis.opportunities.join('\n• ')}` : localCanvas.opportunities,
          threats: swotData.swotAnalysis?.threats?.length > 0 ? `• ${swotData.swotAnalysis.threats.join('\n• ')}` : localCanvas.threats,
          marketBlockCompleted: true // Marcar como concluído pois tem dados do SWOT
        };

        console.log("Canvas atualizado com SWOT:", updatedCanvas);
        
        // Atualizar o estado local
        setLocalCanvas(updatedCanvas);

        // Salvar automaticamente o canvas com os novos dados
        try {
          onSave(updatedCanvas);
          console.log("Canvas salvo com sucesso com dados SWOT");
        } catch (error: any) {
          console.error("Erro ao salvar canvas:", error);
        }

        // Marcar estados de conclusão relacionados ao mercado
        setSwotCompleted(true);
        setCompetitorsCompleted(true);

        // Mostrar notificação de sucesso
        toast({
          title: "Dados SWOT carregados!",
          description: "Os dados da análise SWOT foram importados para o Canvas com sucesso.",
        });

        // Limpar os dados do localStorage após usar
        localStorage.removeItem('swotDataForCanvas');
        
      } catch (error) {
        console.error("Erro ao carregar dados SWOT:", error);
        toast({
          title: "Erro ao carregar dados",
          description: "Houve um problema ao importar os dados do SWOT.",
          variant: "destructive"
        });
        localStorage.removeItem('swotDataForCanvas'); // Limpar dados corrompidos
      }
    }
  }, [toast]); // Removido localCanvas e onSave das dependências para evitar loops infinitos

  // Efeito para atualizar canais no estado local quando selectedChannels muda
  useEffect(() => {
    setLocalCanvas(prev => ({
      ...prev,
      channels: selectedChannels
    }));
  }, [selectedChannels]);

  const handleTextChange = (field: keyof Canvas, value: string) => {
    const updatedCanvas = {
      ...localCanvas,
      [field]: value
    };
    
    setLocalCanvas(updatedCanvas);
    
    // Se o usuário não está autenticado, salvar automaticamente no localStorage
    if (!isAuthenticated) {
      saveTemporaryCanvas(updatedCanvas);
    }
  };

  const handleToggleChannel = (channel: string) => {
    setSelectedChannels(prev => {
      const newChannels = prev.includes(channel) 
        ? prev.filter(c => c !== channel)
        : [...prev, channel];
      
      // Atualizar canvas com os novos canais
      const updatedCanvas = {
        ...localCanvas,
        channels: newChannels
      };
      
      setLocalCanvas(updatedCanvas);
      
      // Se o usuário não está autenticado, salvar automaticamente no localStorage
      if (!isAuthenticated) {
        saveTemporaryCanvas(updatedCanvas);
      }
      
      return newChannels;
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
    let totalItems = 7; // Descrição do Negócio, SWOT (4), Competidores, Personas

    if (localCanvas.business && localCanvas.business.trim() !== '') completedItems++;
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
    // Garantir que todas as propriedades sejam tratadas como string antes de chamar trim()
    if ((localCanvas.awarenessGoals && String(localCanvas.awarenessGoals).trim() !== '') || 
        (localCanvas.considerationGoals && String(localCanvas.considerationGoals).trim() !== '') || 
        (localCanvas.purchaseGoals && String(localCanvas.purchaseGoals).trim() !== '')) completedItems++;
    // Garantir que todas as propriedades sejam tratadas como string antes de chamar trim()
    if ((localCanvas.acquisitionKPIs && String(localCanvas.acquisitionKPIs).trim() !== '') || 
        (localCanvas.engagementKPIs && String(localCanvas.engagementKPIs).trim() !== '') || 
        (localCanvas.metrics && String(localCanvas.metrics || '').trim() !== '')) completedItems++;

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
    // Se o usuário não está autenticado, salvar temporariamente no localStorage
    if (!isAuthenticated) {
      saveTemporaryCanvas(localCanvas);
      toast({
        title: "Canvas salvo temporariamente!",
        description: "Seus dados foram salvos. Faça login para salvar permanentemente.",
      });
      return;
    }

    // Se o usuário está autenticado, salvar normalmente
    onSave(localCanvas);
    toast({
      title: "Canvas salvo com sucesso!",
      description: "Seu Canvas de Marketing Exponencial foi salvo.",
    });
  };

  const handleAnalyzeAndApply = async () => {
    setIsAnalyzing(true);
    
    try {
      // Salvar o canvas atual
      onSave(localCanvas);
      
      toast({
        title: "Redirecionando para Planejamento de Canais!",
        description: "Você será redirecionado para escolher e configurar seus canais de marketing.",
      });

      // Redirecionar para o planejamento de canais
      setTimeout(() => {
        // Usar um ID padrão se planId não estiver disponível
        const targetPlanId = planId || 1;
        window.location.href = `/channel-planner/${targetPlanId}`;
      }, 1500);

    } catch (error: any) {
      console.error('Erro ao redirecionar:', error);
      toast({
        title: "Erro no redirecionamento",
        description: error.message || "Falha ao gerar recomendações. Tente novamente.",
        variant: "destructive"
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="canvas-marketing-wrapper" ref={canvasRef}>
      <div className="canvas-actions mb-6 flex flex-col space-y-4 sm:space-y-0 sm:flex-row sm:justify-between sm:items-center">
        <div>
          <h2 className="text-2xl font-bold text-primary">Canvas de Marketing</h2>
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
            {/* Descrição do Negócio */}
            <div className="card">
              <div className="card-header">
                <span className="icon">🏢</span>
                <h4>Descrição do Negócio</h4>
              </div>
              <Label>Descreva seu negócio ou projeto:</Label>
              <Textarea
                value={localCanvas.business || ""}
                onChange={(e) => handleTextChange("business", e.target.value)}
                placeholder="Ex: Uma empresa de tecnologia que oferece soluções de automação para pequenas e médias empresas..."
                className="mt-1 mb-2 min-h-[100px]"
              />
              <div className="flex gap-2 mt-3">
                <Button 
                  type="button" 
                  variant="outline" 
                  size="sm"
                  className="flex items-center gap-1"
                  onClick={() => setLocation("/examples")}
                >
                  <FontAwesomeIcon icon={faPlay} className="h-3 w-3" />
                  Veja Exemplos
                </Button>
                <Button 
                  type="button" 
                  variant="outline" 
                  size="sm"
                  className="flex items-center gap-1"
                  onClick={() => setLocation("/ai-canvas")}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                  </svg>
                  Preencha o Canvas com IA
                </Button>
              </div>
            </div>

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
                    onClick={() => setIsSwotDialogOpen(true)}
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
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                      <polyline points="22 4 12 14.01 9 11.01"></polyline>
                    </svg>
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
                    onClick={() => setIsCompetitorDialogOpen(true)}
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
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                      <polyline points="22 4 12 14.01 9 11.01"></polyline>
                    </svg>
                    Aplique
                  </Button>
                </div>
              </div>

              <Label>Principais Competidores:</Label>
              <Textarea
                value={localCanvas.mainCompetitors || ""}
                onChange={(e) => handleTextChange("mainCompetitors", e.target.value)}
                placeholder="Ex: Empresa X, Empresa Y, Empresa Z"
                className="mt-1 mb-2"
              />
              <Label>Diferenciais Competitivos:</Label>
              <Textarea
                value={localCanvas.competitiveEdge || ""}
                onChange={(e) => handleTextChange("competitiveEdge", e.target.value)}
                placeholder="Ex: Atendimento personalizado, tecnologia proprietária, equipe especializada, preço competitivo"
                className="mt-1"
              />
            </div>

            {/* Persona */}
            <div className="card">
              <div className="card-header">
                <span className="icon-persona">👤</span>
                <h4>Persona</h4>
              </div>
              <div className="flex justify-between items-center mb-3">
                <div className="flex-1">
                  <Label>Persona</Label>
                </div>
                <div className="flex items-center gap-2">
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm"
                    className="flex items-center gap-1"
                    onClick={() => setLocation("/personas")}
                  >
                    <FontAwesomeIcon icon={faPlay} className="h-3 w-3" />
                    Aprenda
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm"
                    className="flex items-center gap-1"
                    onClick={() => setLocation("/persona-generator")}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                      <polyline points="22 4 12 14.01 9 11.01"></polyline>
                    </svg>
                    Aplique
                  </Button>
                </div>
              </div>
              <div className="flex items-center gap-1 mb-1">
                <Label>Nome da Persona:</Label>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Info size={14} className="text-muted-foreground cursor-help" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="max-w-xs">Defina um nome fictício que represente seu cliente ideal</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
              <Textarea
                value={localCanvas.personaName || ""}
                onChange={(e) => handleTextChange("personaName", e.target.value)}
                placeholder="Ex: Maria, 35 anos, gerente de marketing"
                className="mt-1 mb-2"
              />
              <Label>Dados Demográficos:</Label>
              <Textarea
                value={localCanvas.demographics || ""}
                onChange={(e) => handleTextChange("demographics", e.target.value)}
                placeholder="Ex: Mulher, 30-40 anos, renda média-alta, área urbana"
                className="mt-1 mb-2"
              />
              <Label>Comportamentos:</Label>
              <Textarea
                value={localCanvas.behaviors || ""}
                onChange={(e) => handleTextChange("behaviors", e.target.value)}
                placeholder="Ex: Busca constantemente conhecimento, prioriza eficiência, valoriza qualidade"
                className="mt-1 mb-2"
              />
              <Label>Dores e Necessidades:</Label>
              <Textarea
                value={localCanvas.pains || ""}
                onChange={(e) => handleTextChange("pains", e.target.value)}
                placeholder="Ex: Precisa de resultados rápidos, dificuldade em mensurar ROI, falta de tempo"
                className="mt-1 mb-2"
              />
              <Label>Objetivos:</Label>
              <Textarea
                value={localCanvas.personas || ""}
                onChange={(e) => handleTextChange("personas", e.target.value)}
                placeholder="Ex: Aumentar conversões, otimizar investimentos, demonstrar resultados"
                className="mt-1"
              />
            </div>
          </div>
        </div>

        {/* BLOCO 2: OBJETIVOS */}
        <div className="block goals-block">
          <div className="block-header">
            <div className="flex items-center justify-between w-full pr-4">
              <div>
                <h3>Objetivos</h3>
                <div className="block-subtitle">Defina Onde Quer Chegar</div>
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
                      className="bg-purple-500 h-2 rounded-full" 
                      style={{ width: `${getObjectivesBlockProgress()}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="block-content">
            {/* Objetivo do Plano */}
            <div className="card">
              <div className="card-header">
                <span className="icon-objective">🎯</span>
                <h4>Objetivo do Plano</h4>
              </div>
              <div className="flex justify-between items-center mb-3">
                <div className="flex-1">
                  <Label>Objetivo Principal do Plano</Label>
                </div>
              </div>
              <Textarea
                value={localCanvas.planObjective || ""}
                onChange={(e) => handleTextChange("planObjective", e.target.value)}
                placeholder="Ex: Aumentar as vendas em 20% no próximo trimestre através de estratégias digitais integradas"
                className="mt-1 mb-2"
              />
            </div>

            {/* Objetivos Principais */}
            <div className="card">
              <div className="card-header">
                <span className="icon-objective">🏆</span>
                <h4>Objetivos Principais</h4>
              </div>
              <div className="flex justify-between items-center mb-3">
                <div className="flex-1">
                  <Label>Objetivos Principais</Label>
                </div>
                <div className="flex gap-2">
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm"
                    className="flex items-center gap-1"
                    onClick={() => setIsObjectivesDialogOpen(true)}
                  >
                    <FontAwesomeIcon icon={faPlay} className="h-3 w-3" />
                    Aprenda
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm"
                    className="flex items-center gap-1"
                    onClick={() => window.open('/dashboard', '_blank')}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                      <polyline points="22 4 12 14.01 9 11.01"></polyline>
                    </svg>
                    Aplique
                  </Button>
                </div>
              </div>
              <Textarea
                value={localCanvas.objectives || ""}
                onChange={(e) => handleTextChange("objectives", e.target.value)}
                placeholder="Ex:
1. Aumentar vendas online em 30% nos próximos 6 meses
2. Melhorar reconhecimento da marca em 40%
3. Expandir base de clientes em novos segmentos
4. Lançar 2 novos produtos/serviços no mercado"
                className="mt-1 min-h-[120px]"
              />
            </div>

            {/* Funil de Vendas */}
            <div className="card">
              <div className="card-header">
                <span className="icon-funnel">⏳</span>
                <h4>Funil de Vendas</h4>
              </div>
              <div className="flex justify-between items-center mb-3">
                <div className="flex-1">
                  <Label>Funil de Vendas</Label>
                </div>
                <div className="flex gap-2">
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm"
                    className="flex items-center gap-1"
                    onClick={() => setIsFunnelDialogOpen(true)}
                  >
                    <FontAwesomeIcon icon={faPlay} className="h-3 w-3" />
                    Aprenda
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm"
                    className="flex items-center gap-1"
                    onClick={() => setLocation('/sales-funnel')}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                      <polyline points="22 4 12 14.01 9 11.01"></polyline>
                    </svg>
                    Aplique
                  </Button>
                </div>
              </div>
              <Label>Orçamento:</Label>
              <Textarea
                value={localCanvas.budget || ""}
                onChange={(e) => handleTextChange("budget", e.target.value)}
                placeholder="Ex: R$ 10.000/mês"
                className="mt-1 mb-4"
              />
              <div className="funnel-section awareness">
                <strong>Atrair</strong>
                <Label className="text-sm">Objetivos:</Label>
                <Textarea
                  value={localCanvas.awarenessGoals || ""}
                  onChange={(e) => handleTextChange("awarenessGoals", e.target.value)}
                  placeholder="Gerar tráfego, Aumentar alcance"
                  className="mt-1 bg-white text-black"
                />
              </div>
              <div className="funnel-section consideration">
                <strong>Construir Relacionamento</strong>
                <Label className="text-sm">Objetivos:</Label>
                <Textarea
                  value={localCanvas.considerationGoals || ""}
                  onChange={(e) => handleTextChange("considerationGoals", e.target.value)}
                  placeholder="Nutrir leads, Construir autoridade"
                  className="mt-1 bg-white text-black"
                />
              </div>
              <div className="funnel-section purchase">
                <strong>Vender</strong>
                <Label className="text-sm">Objetivos:</Label>
                <Textarea
                  value={localCanvas.purchaseGoals || ""}
                  onChange={(e) => handleTextChange("purchaseGoals", e.target.value)}
                  placeholder="Converter leads, Aumentar ticket médio"
                  className="mt-1 bg-white text-black"
                />
              </div>
            </div>

            {/* Indicadores */}
            <div className="card">
              <div className="card-header">
                <span className="icon">
                  <FontAwesomeIcon icon={faChartBar} />
                </span>
                <h4>Indicadores</h4>
              </div>
              <div className="flex justify-between items-center mb-3">
                <div className="flex-1">
                  <Label>Indicadores</Label>
                </div>
                <div className="flex gap-2">
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm"
                    className="flex items-center gap-1"
                    onClick={() => setIsIndicatorsDialogOpen(true)}
                  >
                    <FontAwesomeIcon icon={faPlay} className="h-3 w-3" />
                    Aprenda
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm"
                    className="flex items-center gap-1"
                    onClick={() => window.open('/dashboard', '_blank')}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                      <polyline points="22 4 12 14.01 9 11.01"></polyline>
                    </svg>
                    Aplique
                  </Button>
                </div>
              </div>
              <Label>KPIs de Aquisição:</Label>
              <Textarea
                value={localCanvas.acquisitionKPIs || ""}
                onChange={(e) => handleTextChange("acquisitionKPIs", e.target.value)}
                placeholder="Ex: Custo por lead, Taxa de conversão, CTR, Alcance"
                className="mt-1 mb-2"
              />
              <Label>KPIs de Engajamento:</Label>
              <Textarea
                value={localCanvas.engagementKPIs || ""}
                onChange={(e) => handleTextChange("engagementKPIs", e.target.value)}
                placeholder="Ex: Tempo no site, Taxa de abertura, Taxa de cliques, Comentários"
                className="mt-1 mb-2"
              />
              <Label>KPIs de Conversão:</Label>
              <Textarea
                value={localCanvas.metrics || ""}
                onChange={(e) => handleTextChange("metrics", e.target.value)}
                placeholder="Ex: Taxa de conversão, ROI, Custo por aquisição, LTV"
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
                <div className="block-subtitle">Defina Como Chegar</div>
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
                      className="bg-amber-500 h-2 rounded-full" 
                      style={{ width: `${getStrategyBlockProgress()}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="block-content">
            {/* Frase de Posicionamento */}
            <div className="card">
              <div className="card-header">
                <span className="icon-positioning">🎯</span>
                <h4>Frase de Posicionamento</h4>
              </div>
              <div className="flex justify-between items-center mb-3">
                <div className="flex-1">
                  <Label>Frase de Posicionamento</Label>
                </div>
                <div className="flex gap-2">
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm"
                    className="flex items-center gap-1"
                    onClick={() => setIsPositioningDialogOpen(true)}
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
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                      <polyline points="22 4 12 14.01 9 11.01"></polyline>
                    </svg>
                    Aplique
                  </Button>
                </div>
              </div>
              <Textarea
                value={localCanvas.positioning || ""}
                onChange={(e) => handleTextChange("positioning", e.target.value)}
                placeholder="Ex: Para [sua persona] que busca [necessidade principal], [sua marca/produto] é a [categoria] que oferece [benefício principal] ao contrário de [concorrência] porque [diferencial único]."
                className="mt-1"
              />
            </div>

            {/* Mensagem */}
            <div className="card">
              <div className="card-header">
                <span className="icon">
                  <FontAwesomeIcon icon={faComment} />
                </span>
                <h4>Mensagem</h4>
              </div>
              <div className="flex justify-between items-center mb-3">
                <div className="flex-1">
                  <Label>Mensagem da Marca</Label>
                </div>
                <div className="flex gap-2">
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm"
                    className="flex items-center gap-1"
                    onClick={() => setIsMessagesDialogOpen(true)}
                  >
                    <FontAwesomeIcon icon={faPlay} className="h-3 w-3" />
                    Aprenda
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm"
                    className="flex items-center gap-1"
                    onClick={() => window.open('/dashboard', '_blank')}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                      <polyline points="22 4 12 14.01 9 11.01"></polyline>
                    </svg>
                    Aplique
                  </Button>
                </div>
              </div>
              <Label>Mensagem Principal:</Label>
              <Textarea
                value={localCanvas.mainMessage || ""}
                onChange={(e) => handleTextChange("mainMessage", e.target.value)}
                placeholder="Ex: 'Transforme resultados com estratégias de marketing baseadas em dados'"
                className="mt-1 mb-2"
              />
              <Label>Mensagens Secundárias:</Label>
              <Textarea
                value={localCanvas.secondaryMessages || ""}
                onChange={(e) => handleTextChange("secondaryMessages", e.target.value)}
                placeholder="Ex: 'Aumente suas vendas em 30% com nossas estratégias', 'Reduza custos de aquisição', 'Decisões baseadas em dados reais'"
                className="mt-1 mb-2"
              />
              <Label>Chamadas para Ação (CTAs):</Label>
              <Textarea
                value={localCanvas.callsToAction || ""}
                onChange={(e) => handleTextChange("callsToAction", e.target.value)}
                placeholder="Ex: 'Comece agora', 'Agende uma demonstração', 'Baixe o guia gratuito'"
                className="mt-1"
              />
            </div>

            {/* Voz da Marca */}
            <div className="card">
              <div className="card-header">
                <span className="icon-voice">🔊</span>
                <h4>Voz da Marca</h4>
              </div>
              <div className="flex justify-between items-center mb-3">
                <div className="flex-1">
                  <Label>Voz da Marca</Label>
                </div>
                <div className="flex gap-2">
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm"
                    className="flex items-center gap-1"
                    onClick={() => setIsStrategyDialogOpen(true)}
                  >
                    <FontAwesomeIcon icon={faPlay} className="h-3 w-3" />
                    Aprenda
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm"
                    className="flex items-center gap-1"
                    onClick={() => window.open('/dashboard', '_blank')}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                      <polyline points="22 4 12 14.01 9 11.01"></polyline>
                    </svg>
                    Aplique
                  </Button>
                </div>
              </div>
              <div className="voice-grid">
                <div className="mb-4">
                  <Label className="mb-2">Personalidade:</Label>
                  <Select 
                    value={brandPersonality}
                    onValueChange={value => {
                      setBrandPersonality(value);
                      handleTextChange("brandPersonality", value);
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Confiável">Confiável</SelectItem>
                      <SelectItem value="Inovadora">Inovadora</SelectItem>
                      <SelectItem value="Empática">Empática</SelectItem>
                      <SelectItem value="Divertida">Divertida</SelectItem>
                      <SelectItem value="Séria">Séria</SelectItem>
                      <SelectItem value="Desafiadora">Desafiadora</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="mb-4">
                  <Label className="mb-2">Linguagem:</Label>
                  <Select 
                    value={brandLanguage}
                    onValueChange={value => {
                      setBrandLanguage(value);
                      handleTextChange("brandLanguage", value);
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Técnica">Técnica</SelectItem>
                      <SelectItem value="Simples">Simples</SelectItem>
                      <SelectItem value="Direta">Direta</SelectItem>
                      <SelectItem value="Elaborada">Elaborada</SelectItem>
                      <SelectItem value="Informal">Informal</SelectItem>
                      <SelectItem value="Formal">Formal</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="mb-4">
                  <Label className="mb-2">Tom:</Label>
                  <Select 
                    value={brandTone}
                    onValueChange={value => {
                      setBrandTone(value);
                      handleTextChange("brandTone", value);
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Profissional">Profissional</SelectItem>
                      <SelectItem value="Amigável">Amigável</SelectItem>
                      <SelectItem value="Inspirador">Inspirador</SelectItem>
                      <SelectItem value="Provocativo">Provocativo</SelectItem>
                      <SelectItem value="Educacional">Educacional</SelectItem>
                      <SelectItem value="Motivacional">Motivacional</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Propósito:</Label>
                  <Textarea
                    value={localCanvas.brandPurpose || ""}
                    onChange={(e) => handleTextChange("brandPurpose", e.target.value)}
                    placeholder="Ex: Capacitar clientes a alcançarem resultados transformadores"
                    className="mt-1"
                  />
                </div>
              </div>
            </div>

            {/* Arquétipos da Marca */}
            <div className="card">
              <div className="card-header">
                <span className="icon-archetype">🎭</span>
                <h4>Arquétipos da Marca</h4>
              </div>
              <div className="flex justify-between items-center mb-3">
                <div className="flex-1">
                  <Label>Personalidade simbólica da marca</Label>
                </div>
                <div className="flex items-center gap-2">
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm"
                    className="flex items-center gap-1"
                    onClick={() => setIsStrategyDialogOpen(true)}
                  >
                    <FontAwesomeIcon icon={faPlay} className="h-3 w-3" />
                    Aprenda
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm"
                    className="flex items-center gap-1"
                    onClick={() => window.open('/dashboard', '_blank')}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                      <polyline points="22 4 12 14.01 9 11.01"></polyline>
                    </svg>
                    Aplique
                  </Button>
                </div>
              </div>
              <div className="mb-4">
                <Label className="mb-2">Ao incorporar um arquétipo, a marca se posiciona de maneira mais clara e conecta-se emocionalmente com as pessoas:</Label>

                <div className="mt-4">
                  <Label>Arquétipo Principal:</Label>
                  <Select
                    value={localCanvas.primaryArchetype || ""}
                    onValueChange={(value) => handleTextChange("primaryArchetype", value)}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Selecione o arquétipo principal" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="inocente">1. O Inocente – Quer ser feliz e fazer o bem (Ex: Dove, Coca-Cola)</SelectItem>
                      <SelectItem value="explorador">2. O Explorador – Busca liberdade e descoberta (Ex: Jeep, The North Face)</SelectItem>
                      <SelectItem value="sabio">3. O Sábio – Valoriza o conhecimento e a verdade (Ex: Google, BBC)</SelectItem>
                      <SelectItem value="heroi">4. O Herói – Supera desafios e inspira (Ex: Nike, Adidas)</SelectItem>
                      <SelectItem value="rebelde">5. O Fora da Lei (Rebelde) – Rompe com o sistema (Ex: Harley-Davidson)</SelectItem>
                      <SelectItem value="mago">6. O Mago – Transforma a realidade, encanta (Ex: Disney, Apple)</SelectItem>
                      <SelectItem value="comum">7. O Cara Comum – Acolhedor, acessível (Ex: IKEA, Havaianas)</SelectItem>
                      <SelectItem value="amante">8. O Amante – Valoriza a paixão e beleza (Ex: Chanel)</SelectItem>
                      <SelectItem value="bobo">9. O Bobo (Divertido) – Alegre, irreverente (Ex: Skol, M&Ms)</SelectItem>
                      <SelectItem value="prestativo">10. O Prestativo (Cuidador) – Cuida, protege (Ex: Natura, Johnson & Johnson)</SelectItem>
                      <SelectItem value="criador">11. O Criador – Valoriza originalidade (Ex: Lego, Adobe)</SelectItem>
                      <SelectItem value="governante">12. O Governante – Controla, lidera (Ex: Mercedes-Benz, Rolex)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="mt-4">
                  <Label>Arquétipo Secundário (opcional):</Label>
                  <Select
                    value={localCanvas.secondaryArchetype || ""}
                    onValueChange={(value) => handleTextChange("secondaryArchetype", value)}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Selecione o arquétipo secundário" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="nenhum">Nenhum</SelectItem>
                      <SelectItem value="inocente">1. O Inocente – Quer ser feliz e fazer o bem (Ex: Dove, Coca-Cola)</SelectItem>
                      <SelectItem value="explorador">2. O Explorador – Busca liberdade e descoberta (Ex: Jeep, The North Face)</SelectItem>
                      <SelectItem value="sabio">3. O Sábio – Valoriza o conhecimento e a verdade (Ex: Google, BBC)</SelectItem>
                      <SelectItem value="heroi">4. O Herói – Supera desafios e inspira (Ex: Nike, Adidas)</SelectItem>
                      <SelectItem value="rebelde">5. O Fora da Lei (Rebelde) – Rompe com o sistema (Ex: Harley-Davidson)</SelectItem>
                      <SelectItem value="mago">6. O Mago – Transforma a realidade, encanta (Ex: Disney, Apple)</SelectItem>
                      <SelectItem value="comum">7. O Cara Comum – Acolhedor, acessível (Ex: IKEA, Havaianas)</SelectItem>
                      <SelectItem value="amante">8. O Amante – Valoriza a paixão e beleza (Ex: Chanel)</SelectItem>
                      <SelectItem value="bobo">9. O Bobo (Divertido) – Alegre, irreverente (Ex: Skol, M&Ms)</SelectItem>
                      <SelectItem value="prestativo">10. O Prestativo (Cuidador) – Cuida, protege (Ex: Natura, Johnson & Johnson)</SelectItem>
                      <SelectItem value="criador">11. O Criador – Valoriza originalidade (Ex: Lego, Adobe)</SelectItem>
                      <SelectItem value="governante">12. O Governante – Controla, lidera (Ex: Mercedes-Benz, Rolex)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="mt-4">
                <Label>Descrição do Arquétipo e como ele se aplica à sua marca:</Label>
                <Textarea
                  value={localCanvas.archetypeDescription || ""}
                  onChange={(e) => handleTextChange("archetypeDescription", e.target.value)}
                  placeholder="Descreva como o arquétipo escolhido se alinha aos valores e à personalidade da sua marca..."
                  className="mt-1 min-h-[100px]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* BLOCO 4: ESTRATÉGIA DE CANAIS - Horizontal abaixo dos outros blocos */}
      <div className="block channels-block mt-6 strategy-block">
        <div className="block-header">
          <div className="flex items-center justify-between w-full pr-4">
            <div>
              <h3>Estratégia de Canais</h3>
              <div className="block-subtitle">Personalize sua Abordagem em Cada Canal</div>
            </div>
            <div className="flex items-center gap-2">
              <Button 
                type="button" 
                variant="outline" 
                size="sm"
                className="flex items-center gap-1"
                onClick={() => setIsChannelsDialogOpen(true)}
              >
                <FontAwesomeIcon icon={faPlay} className="h-3 w-3" />
                Aprenda
              </Button>
              <Button 
                type="button" 
                variant="outline" 
                size="sm"
                className="flex items-center gap-1"
                onClick={handleAnalyzeAndApply}
                disabled={isAnalyzing}
              >
                {isAnalyzing ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current"></div>
                    Analisando...
                  </>
                ) : (
                  <>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                      <polyline points="22 4 12 14.01 9 11.01"></polyline>
                    </svg>
                    Aplique
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>

        <div className="block-content">
          <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
            <h4 className="text-blue-800 font-medium mb-2">Cada Canal deve ter um objetivo específico em seu Plano de Marketing</h4>
            <p className="text-blue-700 mb-3">Ao clicar no botão <strong>Aplique</strong>, você vai escolher os canais foco de sua estratégia e estabelecer:</p>
            <ol className="list-decimal pl-6 mb-4 text-blue-700">
              <li className="mb-1">Papel e Objetivos de cada canal</li>
              <li className="mb-1">Linha editorial de conteúdo (adequando as características de sua marca e estratégia de conteúdo aos diferentes formatos de postagem)</li>
              <li className="mb-1">Geração de um Calendário de Conteúdos para cada Canal</li>
            </ol>
            <p className="text-blue-700 mb-2">Ajudamos a criar estratégias para os seguintes canais:</p>
            <div className="flex flex-wrap gap-4 mt-3">
              <div className="flex items-center space-x-2">
                <FontAwesomeIcon icon={faInstagram} className="h-6 w-6 text-pink-600" />
                <span>Instagram</span>
              </div>
              <div className="flex items-center space-x-2">
                <svg xmlns="http://www.w3.org/2000/svg" height="24" width="24" viewBox="0 0 24 24" fill="#4285F4">
                  <path d="M22.18 10.382c0-.727-.06-1.427-.174-2.106H11.8v3.983h5.85a5.004 5.004 0 01-2.171 3.285v2.736h3.517c2.064-1.899 3.222-4.692 3.184-7.898z" fill="#4285F4"/>
                  <path d="M11.8 22.38c2.97 0 5.46-1.044 7.214-2.818l-3.517-2.736c-.976.658-2.234 1.05-3.697 1.05-2.84 0-5.244-1.92-6.105-4.492H2.104v2.836c1.79 3.556 5.449 6.16 9.696 6.16z" fill="#34A853"/>
                  <path d="M5.695 13.384a6.46 6.46 0 010-4.16V6.388H2.104a10.82 10.82 0 000 9.696l3.591-2.7z" fill="#FBBC05"/>
                  <path d="M11.8 5.976c1.602 0 3.04.55 4.175 1.663l3.12-3.12C17.107 2.649 14.618 1.62 11.8 1.62c-4.247 0-7.906 2.636-9.696 6.16l3.591 2.836c.86-2.572 3.265-4.64 6.105-4.64z" fill="#EA4335"/>
                </svg>
                <span>Google</span>
              </div>
              <div className="flex items-center space-x-2">
                <svg xmlns="http://www.w3.org/2000/svg" height="24" width="24" viewBox="0 0 512 512" fill="#1877F2">
                  <path d="M504 256C504 119 393 8 256 8S8 119 8 256c0 123.78 90.69 226.38 209.25 245V327.69h-63V256h63v-54.64c0-62.15 37-96.48 93.67-96.48 27.14 0 55.52 4.84 55.52 4.84v61h-31.28c-30.8 0-40.41 19.12-40.41 38.73V256h68.78l-11 71.69h-57.78V501C413.31 482.38 504 379.78 504 256z"/>
                </svg>
                <span>Facebook</span>
              </div>
              <div className="flex items-center space-x-2">
                <svg xmlns="http://www.w3.org/2000/svg" height="24" width="24" viewBox="0 0 448 512" fill="#0A66C2">
                  <path d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z"/>
                </svg>
                <span>LinkedIn</span>
              </div>
              <div className="flex items-center space-x-2">
                <svg xmlns="http://www.w3.org/2000/svg" height="24" width="24" viewBox="0 0 576 512" fill="#FF0000">
                  <path d="M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z"/>
                </svg>
                <span>YouTube</span>
              </div>
              <div className="flex items-center space-x-2">
                <svg xmlns="http://www.w3.org/2000/svg" height="24" width="24" viewBox="0 0 448 512" fill="#000000">
                  <path d="M448,209.91a210.06,210.06,0,0,1-122.77-39.25V349.38A162.55,162.55,0,1,1,185,188.31V278.2a74.62,74.62,0,1,0,52.23,71.18V0l88,0a121.18,121.18,0,0,0,1.86,22.17h0A122.18,122.18,0,0,0,381,102.39a121.43,121.43,0,0,0,67,20.14Z"/>
                </svg>
                <span>TikTok</span>
              </div>
            </div>
          </div>

          {/* Container para os canais */}
          <div className="channel-strategy-container">

          </div>
        </div>
      </div>

      {/* Bloco de Inspiração - após Estratégia de Canais */}
      <div className="mt-6 p-4 bg-amber-50 rounded-lg border border-amber-200">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-2xl">💡</span>
          <h3 className="text-amber-800 font-semibold text-lg">Precisa de inspiração? Use um dos nossos exemplos</h3>
        </div>
        <p className="text-amber-700 mb-4">
          Explore exemplos práticos de Canvas de Marketing preenchidos para diferentes tipos de negócios e obtenha insights para o seu próprio projeto.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
          <div className="flex bg-white rounded-lg border border-[#0367A6]/30 shadow-sm hover:shadow-md hover:border-[#0367A6]/80 transition-all h-full">
            <Button 
              className="p-6 h-full w-full flex flex-col items-center justify-center bg-transparent hover:bg-blue-50/50 text-[#0367A6] rounded-lg"
              variant="ghost"
              onClick={() => alert("Exemplo E-commerce será aplicado")}
            >
              <div className="w-12 h-12 bg-[#0367A6]/10 rounded-full flex items-center justify-center mb-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#0367A6]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </div>
              <h4 className="font-medium text-[#0367A6] mb-2">E-commerce de Moda</h4>
              <p className="text-sm text-[#0367A6]/70 text-center">Estratégia completa para loja online de moda sustentável</p>
            </Button>
          </div>

          <div className="flex bg-white rounded-lg border border-[#0367A6]/30 shadow-sm hover:shadow-md hover:border-[#0367A6]/80 transition-all h-full">
            <Button 
              className="p-6 h-full w-full flex flex-col items-center justify-center bg-transparent hover:bg-blue-50/50 text-[#0367A6] rounded-lg"
              variant="ghost"
              onClick={() => alert("Exemplo EdTech será aplicado")}
            >
              <div className="w-12 h-12 bg-[#0367A6]/10 rounded-full flex items-center justify-center mb-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#0367A6]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998a12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                </svg>
              </div>
              <h4 className="font-medium text-[#0367A6] mb-2">Startup de EdTech</h4>
              <p className="text-sm text-[#0367A6]/70 text-center">Plano de lançamento para plataforma educacional</p>
            </Button>
          </div>

          <div className="flex bg-white rounded-lg border border-[#0367A6]/30 shadow-sm hover:shadow-md hover:border-[#0367A6]/80 transition-all h-full">
            <Button 
              className="p-6 h-full w-full flex flex-col items-center justify-center bg-transparent hover:bg-blue-50/50 text-[#0367A6] rounded-lg"
              variant="ghost"
              onClick={() => alert("Exemplo SaaS será aplicado")}
            >
              <div className="w-12 h-12 bg-[#0367A6]/10 rounded-full flex items-center justify-center mb-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#0367A6]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h4 className="font-medium text-[#0367A6] mb-2">SaaS de Gestão</h4>
              <p className="text-sm text-[#0367A6]/70 text-center">Estratégia de crescimento para software empresarial</p>  
            </Button>
          </div>
        </div>
      </div>

      {/* Diálogos de Conteúdo Educativo */}
      <Dialog open={isCompetitorDialogOpen} onOpenChange={setIsCompetitorDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Análise de Competidores e Diferenciais</DialogTitle>
          </DialogHeader>
          <CompetidoresLearnContent />
          <div className="flex justify-end mt-4">
            <DialogClose asChild>
              <Button type="button" variant="default">Fechar</Button>
            </DialogClose>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={isPersonaDialogOpen} onOpenChange={setIsPersonaDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Criação de Personas</DialogTitle>
          </DialogHeader>
          <PersonaLearnContent />
          <div className="flex justify-end mt-4">
            <DialogClose asChild>
              <Button type="button" variant="default">Fechar</Button>
            </DialogClose>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={isSwotDialogOpen} onOpenChange={setIsSwotDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Análise SWOT</DialogTitle>
          </DialogHeader>
          <SwotLearning />
          <div className="flex justify-end mt-4">
            <DialogClose asChild>
              <Button type="button" variant="default">Fechar</Button>
            </DialogClose>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={isObjectivesDialogOpen} onOpenChange={setIsObjectivesDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Definição de Objetivos de Marketing</DialogTitle>
          </DialogHeader>
          <ObjectivesLearnContent />
          <div className="flex justify-end mt-4">
            <DialogClose asChild>
              <Button type="button" variant="default">Fechar</Button>
            </DialogClose>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={isFunnelDialogOpen} onOpenChange={setIsFunnelDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Funil de Conversão</DialogTitle>
          </DialogHeader>
          <FunnelLearnContent />
          <div className="flex justify-end mt-4">
            <DialogClose asChild>
              <Button type="button" variant="default">Fechar</Button>
            </DialogClose>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={isPositioningDialogOpen} onOpenChange={setIsPositioningDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Posicionamento de Marca</DialogTitle>
          </DialogHeader>
          <PositioningLearnContent />
          <div className="flex justify-end mt-4">
            <DialogClose asChild>
              <Button type="button" variant="default">Fechar</Button>
            </DialogClose>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={isMessagesDialogOpen} onOpenChange={setIsMessagesDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Mensagens da Marca</DialogTitle>
          </DialogHeader>
          <MessagesLearnContent />
          <div className="flex justify-end mt-4">
            <DialogClose asChild>
              <Button type="button" variant="default">Fechar</Button>
            </DialogClose>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={isStrategyDialogOpen} onOpenChange={setIsStrategyDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Estratégias de Marketing</DialogTitle>
          </DialogHeader>
          <StrategyLearnContent />
          <div className="flex justify-end mt-4">
            <DialogClose asChild>
              <Button type="button" variant="default">Fechar</Button>
            </DialogClose>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={isIndicatorsDialogOpen} onOpenChange={setIsIndicatorsDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Indicadores de Performance (KPIs)</DialogTitle>
          </DialogHeader>
          <IndicatorsLearnContent />
          <div className="flex justify-end mt-4">
            <DialogClose asChild>
              <Button type="button" variant="default">Fechar</Button>
            </DialogClose>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={isChannelsDialogOpen} onOpenChange={setIsChannelsDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Estratégia de Canais</DialogTitle>
          </DialogHeader>
          <ChannelsLearnContent />
          <div className="flex justify-end mt-4">
            <DialogClose asChild>
              <Button type="button" variant="default">Fechar</Button>
            </DialogClose>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}