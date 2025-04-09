import { useState, useEffect, useRef } from "react";
import { useMarketingPlan } from "@/hooks/use-marketing-plan";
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
    "Instagram", 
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
                  <div className="flex items-center">
                    <Checkbox 
                      id="swotCompleted"
                      checked={swotCompleted}
                      onCheckedChange={(checked) => {
                        setSwotCompleted(checked === true);
                        // Atualiza o progresso geral
                        if (checked) {
                          toast({
                            title: "SWOT concluído",
                            description: "Este bloco foi marcado como concluído."
                          });
                        }
                      }}
                      className="mr-2 h-4 w-4 border-gray-400"
                    />
                    <Label htmlFor="swotCompleted" className="text-xs font-medium">
                      Concluído
                    </Label>
                  </div>
                  
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm"
                    className="flex items-center gap-1"
                    onClick={() => window.open('/swot-learning', '_blank')}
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
                  <div className="flex items-center">
                    <Checkbox 
                      id="competitorsCompleted"
                      checked={competitorsCompleted}
                      onCheckedChange={(checked) => {
                        setCompetitorsCompleted(checked === true);
                        // Atualiza o progresso geral
                        if (checked) {
                          toast({
                            title: "Análise de competidores concluída",
                            description: "Este bloco foi marcado como concluído."
                          });
                        }
                      }}
                      className="mr-2 h-4 w-4 border-gray-400"
                    />
                    <Label htmlFor="competitorsCompleted" className="text-xs font-medium">
                      Concluído
                    </Label>
                  </div>
                  
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm"
                    className="flex items-center gap-1"
                    onClick={() => window.open('https://www.youtube.com/watch?v=pc0vrb5PLhw&t=32s', '_blank')}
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
                  <div className="flex items-center">
                    <Checkbox 
                      id="personaCompleted"
                      checked={personaCompleted}
                      onCheckedChange={(checked) => {
                        setPersonaCompleted(checked === true);
                        // Atualiza o progresso geral
                        if (checked) {
                          toast({
                            title: "Persona concluída",
                            description: "Este bloco foi marcado como concluído."
                          });
                        }
                      }}
                      className="mr-2 h-4 w-4 border-gray-400"
                    />
                    <Label htmlFor="personaCompleted" className="text-xs font-medium">
                      Concluído
                    </Label>
                  </div>
                  
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm"
                    className="flex items-center gap-1"
                    onClick={() => window.open('https://www.youtube.com/watch?v=q_NrzJBS7QI', '_blank')}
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
                <div className="flex items-center mb-2">
                  <Checkbox 
                    id="objectivesCompleted"
                    checked={localCanvas.objectivesBlockCompleted || false}
                    onCheckedChange={(checked) => {
                      setLocalCanvas(prev => ({
                        ...prev,
                        objectivesBlockCompleted: checked === true
                      }));
                    }}
                    className="mr-2 h-5 w-5 border-gray-400"
                  />
                  <Label htmlFor="objectivesCompleted" className="text-sm font-medium">
                    Bloco concluído
                  </Label>
                </div>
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
                <div className="flex items-center">
                  <Checkbox 
                    id="planObjectiveCompleted"
                    checked={planObjectiveCompleted}
                    onCheckedChange={(checked) => {
                      setPlanObjectiveCompleted(checked === true);
                      // Atualiza o progresso geral
                      if (checked) {
                        toast({
                          title: "Objetivo do plano concluído",
                          description: "Este bloco foi marcado como concluído."
                        });
                      }
                    }}
                    className="mr-2 h-4 w-4 border-gray-400"
                  />
                  <Label htmlFor="planObjectiveCompleted" className="text-xs font-medium">
                    Concluído
                  </Label>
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
                    onClick={() => window.open('https://www.youtube.com/watch?v=dR8QNfkKOCA', '_blank')}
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
                    <FontAwesomeIcon icon={faChartLine} className="h-3 w-3" />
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
                    onClick={() => window.open('https://www.youtube.com/watch?v=q_NrzJBS7QI', '_blank')}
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
                    <FontAwesomeIcon icon={faChartLine} className="h-3 w-3" />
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
                    onClick={() => window.open('https://www.youtube.com/watch?v=dR8QNfkKOCA', '_blank')}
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
                    <FontAwesomeIcon icon={faChartLine} className="h-3 w-3" />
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
                <div className="flex items-center mb-2">
                  <Checkbox 
                    id="strategyCompleted"
                    checked={localCanvas.strategyBlockCompleted || false}
                    onCheckedChange={(checked) => {
                      setLocalCanvas(prev => ({
                        ...prev,
                        strategyBlockCompleted: checked === true
                      }));
                    }}
                    className="mr-2 h-5 w-5 border-gray-400"
                  />
                  <Label htmlFor="strategyCompleted" className="text-sm font-medium">
                    Bloco concluído
                  </Label>
                </div>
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
                    onClick={() => window.open('https://www.youtube.com/watch?v=pc0vrb5PLhw', '_blank')}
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
                    <FontAwesomeIcon icon={faChartLine} className="h-3 w-3" />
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
                    onClick={() => window.open('https://www.youtube.com/watch?v=pc0vrb5PLhw', '_blank')}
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
                    <FontAwesomeIcon icon={faChartBar} className="h-3 w-3" />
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
                    onClick={() => window.open('https://www.youtube.com/watch?v=pc0vrb5PLhw', '_blank')}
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
                    <FontAwesomeIcon icon={faComment} className="h-3 w-3" />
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
                  <div className="flex items-center">
                    <Checkbox 
                      id="archetypesCompleted"
                      checked={archetypesCompleted}
                      onCheckedChange={(checked) => {
                        setArchetypesCompleted(checked === true);
                        // Atualiza o progresso geral
                        if (checked) {
                          toast({
                            title: "Arquétipos da marca concluídos",
                            description: "Este bloco foi marcado como concluído."
                          });
                        }
                      }}
                      className="mr-2 h-4 w-4 border-gray-400"
                    />
                    <Label htmlFor="archetypesCompleted" className="text-xs font-medium">
                      Concluído
                    </Label>
                  </div>
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm"
                    className="flex items-center gap-1"
                    onClick={() => window.open('https://www.youtube.com/watch?v=q_NrzJBS7QI', '_blank')}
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
                    <FontAwesomeIcon icon={faInstagram} className="h-3 w-3" />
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
      <div className="block channels-block mt-6">
        <div className="block-header">
          <h3>Estratégia de Canais</h3>
          <div className="block-subtitle">Personalize sua Abordagem em Cada Canal</div>
        </div>
        
        <div className="block-content">
          {/* Container para os canais */}
          <div className="channel-strategy-container">
            {/* Instagram */}
            <div className="channel-strategy-card">
              <div className="channel-header">
                <div className="channel-icon instagram-icon">
                  <FontAwesomeIcon icon={faInstagram} />
                </div>
                <h4>Instagram</h4>
              </div>
              
              <div className="mb-4">
                <Label className="mb-2">Objetivo no Instagram:</Label>
                <Textarea
                  value={localCanvas.instagramObjective || ""}
                  onChange={(e) => handleTextChange("instagramObjective", e.target.value)}
                  placeholder="Ex: Aumentar o engajamento da audiência e criar comunidade ao redor da marca"
                  className="mt-1"
                />
              </div>
              
              <div>
                <Label className="mb-2">Estratégia no Instagram:</Label>
                <Textarea
                  value={localCanvas.instagramStrategy || ""}
                  onChange={(e) => handleTextChange("instagramStrategy", e.target.value)}
                  placeholder="Ex: Publicar conteúdo educativo 2x por semana, histórias diárias dos bastidores, 1 live mensal com especialistas"
                  className="mt-1"
                  rows={4}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}