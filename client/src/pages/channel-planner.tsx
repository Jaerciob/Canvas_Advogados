import { useState, useEffect } from "react";
import { useParams, useLocation } from "wouter";
import { useMarketingPlan } from "../hooks/use-marketing-plan";
import type { Canvas } from "../../shared/schema";
// Importação alternativa para garantir que os tipos estejam disponíveis
import { canvasSchema } from "../../shared/schema";
import { useToast } from "../hooks/use-toast";
import { 
  Tabs, 
  TabsContent, 
  TabsList, 
  TabsTrigger 
} from "../components/ui/tabs";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../components/ui/dialog";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Calendar } from "../components/ui/calendar";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { CalendarIcon, Plus, Save, ArrowLeft, Calendar as CalendarIcon2, Instagram, Facebook, Youtube, Linkedin } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "../components/ui/popover";

// Interface for channel strategy
interface ChannelStrategy {
  channel: string;
  objective: string;
  contentStrategy: string;
  frequency: string;
  formats: string[];
  topics: string[];
  metrics: string[];
  calendar?: CalendarItem[];
}

// Interface for calendar item
interface CalendarItem {
  date: string;
  topic: string;
  format: string;
  description?: string;
  status?: string;
}

// Lista de canais disponíveis
const availableChannels = [
  { id: "instagram", name: "Instagram", icon: <Instagram className="h-5 w-5 text-[#E1306C]" /> },
  { id: "facebook", name: "Facebook", icon: <Facebook className="h-5 w-5 text-[#1877F2]" /> },
  { id: "youtube", name: "YouTube", icon: <Youtube className="h-5 w-5 text-[#FF0000]" /> },
  { id: "linkedin", name: "LinkedIn", icon: <Linkedin className="h-5 w-5 text-[#0A66C2]" /> },
  { id: "google", name: "Google", icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="#4285F4">
    <path d="M22.18 10.382c0-.727-.06-1.427-.174-2.106H11.8v3.983h5.85a5.004 5.004 0 01-2.171 3.285v2.736h3.517c2.064-1.899 3.222-4.692 3.184-7.898z" fill="#4285F4"/>
    <path d="M11.8 22.38c2.97 0 5.46-1.044 7.214-2.818l-3.517-2.736c-.976.658-2.234 1.05-3.697 1.05-2.84 0-5.244-1.92-6.105-4.492H2.104v2.836c1.79 3.556 5.449 6.16 9.696 6.16z" fill="#34A853"/>
    <path d="M5.695 13.384a6.46 6.46 0 010-4.16V6.388H2.104a10.82 10.82 0 000 9.696l3.591-2.7z" fill="#FBBC05"/>
    <path d="M11.8 5.976c1.602 0 3.04.55 4.175 1.663l3.12-3.12C17.107 2.649 14.618 1.62 11.8 1.62c-4.247 0-7.906 2.636-9.696 6.16l3.591 2.836c.86-2.572 3.265-4.64 6.105-4.64z" fill="#EA4335"/>
  </svg> },
  { id: "tiktok", name: "TikTok", icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="#000000">
    <path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
  </svg> },
];

// Opções de formato para cada canal
const channelFormats = {
  instagram: ["Post de feed", "Carrossel", "Reels", "Stories", "IGTV"],
  facebook: ["Post de feed", "Carrossel", "Vídeo", "Stories", "Status"],
  youtube: ["Vídeo curto", "Vídeo longo", "Shorts", "Live", "Premiere"],
  linkedin: ["Post de texto", "Post com imagem", "Artigo", "Poll", "Vídeo"],
  google: ["Anúncio de Pesquisa", "Anúncio Display", "Anúncio de Vídeo", "Shopping", "Performance Max"],
  tiktok: ["TikTok", "TikTok Live", "TikTok Story", "Anúncio"],
};

// Métricas sugeridas para cada canal
const channelMetrics = {
  instagram: ["Alcance", "Impressões", "Engajamento", "Novos seguidores", "Visualizações de perfil", "Taxa de engajamento", "CTR"],
  facebook: ["Alcance", "Impressões", "Engajamento", "Novos curtidas", "Compartilhamentos", "Cliques", "CTR"],
  youtube: ["Visualizações", "Watch time", "Taxa de retenção", "Likes/dislikes", "Comentários", "Novos inscritos", "CTR"],
  linkedin: ["Impressões", "Cliques", "CTR", "Engajamento", "Novos seguidores", "Compartilhamentos", "Conversões"],
  google: ["Impressões", "Cliques", "CTR", "CPC", "Conversões", "Taxa de conversão", "ROI"],
  tiktok: ["Visualizações", "Likes", "Comentários", "Compartilhamentos", "Novos seguidores", "Watch time", "Engajamento"],
};

// Frequências sugeridas
const frequencyOptions = [
  "Diário (7x por semana)",
  "5x por semana",
  "3x por semana",
  "2x por semana",
  "Semanal",
  "Quinzenal",
  "Mensal"
];

export default function ChannelPlanner() {
  const { id } = useParams();
  const planId = id ? parseInt(id) : null;
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const { marketingPlan, isLoading: isPlanLoading, updateCanvas } = useMarketingPlan(planId);
  
  // Tratamento de tipo para o marketingPlan
  type CanvasType = {
    channelStrategies?: ChannelStrategy[];
    [key: string]: any;
  };
  
  // Adaptador para o marketingPlan para compatibilidade de tipagem
  const marketingPlanAdapter = {
    ...marketingPlan,
    canvas: marketingPlan?.canvas as CanvasType || {}
  };
  
  const [selectedChannel, setSelectedChannel] = useState<string>("");
  const [activeTab, setActiveTab] = useState("strategy");
  const [strategies, setStrategies] = useState<ChannelStrategy[]>([]);
  const [currentStrategy, setCurrentStrategy] = useState<ChannelStrategy | null>(null);
  const [isAddingTopic, setIsAddingTopic] = useState(false);
  const [newTopic, setNewTopic] = useState("");
  const [calendarDate, setCalendarDate] = useState<Date | undefined>(new Date());
  const [calendarItem, setCalendarItem] = useState<Partial<CalendarItem>>({});
  const [isAddingCalendarItem, setIsAddingCalendarItem] = useState(false);
  const [isCalendarDialogOpen, setIsCalendarDialogOpen] = useState(false);
  
  // Inicializar estratégias do Canvas ou usar vazio
  useEffect(() => {
    if (marketingPlanAdapter?.canvas?.channelStrategies) {
      setStrategies(marketingPlanAdapter.canvas.channelStrategies);
    }
  }, [marketingPlanAdapter]);

  // Quando um canal é selecionado, buscar ou criar uma estratégia para ele
  useEffect(() => {
    if (selectedChannel) {
      const existingStrategy = strategies.find(s => s.channel === selectedChannel);
      if (existingStrategy) {
        setCurrentStrategy(existingStrategy);
      } else {
        setCurrentStrategy({
          channel: selectedChannel,
          objective: "",
          contentStrategy: "",
          frequency: "",
          formats: [],
          topics: [],
          metrics: [],
          calendar: []
        });
      }
    } else {
      setCurrentStrategy(null);
    }
  }, [selectedChannel, strategies]);

  // Atualizar estratégia atual
  const updateCurrentStrategy = (field: string, value: any) => {
    if (!currentStrategy) return;

    const updatedStrategy = { ...currentStrategy, [field]: value };
    setCurrentStrategy(updatedStrategy);

    // Atualizar a lista de estratégias
    const updatedStrategies = strategies.filter(s => s.channel !== selectedChannel);
    setStrategies([...updatedStrategies, updatedStrategy]);
  };

  // Adicionar tópico
  const addTopic = () => {
    if (!newTopic.trim() || !currentStrategy) return;
    
    const updatedTopics = [...(currentStrategy.topics || []), newTopic];
    updateCurrentStrategy('topics', updatedTopics);
    setNewTopic("");
    setIsAddingTopic(false);
  };

  // Remover tópico
  const removeTopic = (index: number) => {
    if (!currentStrategy) return;
    
    const updatedTopics = [...currentStrategy.topics];
    updatedTopics.splice(index, 1);
    updateCurrentStrategy('topics', updatedTopics);
  };

  // Adicionar formato
  const toggleFormat = (format: string) => {
    if (!currentStrategy) return;
    
    const formats = currentStrategy.formats || [];
    const updatedFormats = formats.includes(format)
      ? formats.filter(f => f !== format)
      : [...formats, format];
    
    updateCurrentStrategy('formats', updatedFormats);
  };

  // Adicionar métrica
  const toggleMetric = (metric: string) => {
    if (!currentStrategy) return;
    
    const metrics = currentStrategy.metrics || [];
    const updatedMetrics = metrics.includes(metric)
      ? metrics.filter(m => m !== metric)
      : [...metrics, metric];
    
    updateCurrentStrategy('metrics', updatedMetrics);
  };

  // Adicionar item ao calendário
  const addCalendarItem = () => {
    if (!calendarDate || !calendarItem.topic || !calendarItem.format || !currentStrategy) return;
    
    const formattedDate = format(calendarDate, 'yyyy-MM-dd');
    const newItem: CalendarItem = {
      date: formattedDate,
      topic: calendarItem.topic,
      format: calendarItem.format,
      description: calendarItem.description || "",
      status: "draft"
    };
    
    const updatedCalendar = [...(currentStrategy.calendar || []), newItem];
    updateCurrentStrategy('calendar', updatedCalendar);
    
    // Limpar form
    setCalendarItem({});
    setIsCalendarDialogOpen(false);
  };

  // Remover item do calendário
  const removeCalendarItem = (index: number) => {
    if (!currentStrategy) return;
    
    const updatedCalendar = [...(currentStrategy.calendar || [])];
    updatedCalendar.splice(index, 1);
    updateCurrentStrategy('calendar', updatedCalendar);
  };

  // Salvar todas as estratégias no Canvas
  const saveStrategies = async () => {
    if (!marketingPlanAdapter || !planId) return;
    
    const updatedCanvas: Canvas = {
      ...marketingPlanAdapter.canvas,
      channelStrategies: strategies,
      // Atualizar bloco como completo se pelo menos 1 canal foi configurado
      strategyBlockCompleted: strategies.length > 0
    };
    
    try {
      await updateCanvas(updatedCanvas);
      toast({
        title: "Estratégias de canal salvas",
        description: "Suas estratégias foram salvas com sucesso no Canvas."
      });
    } catch (error) {
      console.error("Erro ao salvar estratégias:", error);
      toast({
        title: "Erro ao salvar",
        description: "Não foi possível salvar suas estratégias.",
        variant: "destructive"
      });
    }
  };

  if (isPlanLoading) {
    return <div className="flex items-center justify-center min-h-screen">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
    </div>;
  }

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="flex items-center mb-6">
        <Button
          variant="outline"
          size="sm"
          onClick={() => navigate(`/plan/${planId}`)}
          className="mr-4"
        >
          <ArrowLeft className="h-4 w-4 mr-2" /> Voltar ao Canvas
        </Button>
        <h1 className="text-3xl font-bold">Planejador de Canais</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Barra lateral com canais */}
        <div className="md:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Canais</CardTitle>
              <CardDescription>Selecione um canal para planejar</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {availableChannels.map((channel) => {
                  const isConfigured = strategies.some(s => s.channel === channel.id);
                  return (
                    <Button
                      key={channel.id}
                      variant={selectedChannel === channel.id ? "default" : "outline"}
                      className={`w-full justify-start ${isConfigured ? "border-green-500" : ""}`}
                      onClick={() => setSelectedChannel(channel.id)}
                    >
                      <div className="mr-2">{channel.icon}</div>
                      <span>{channel.name}</span>
                      {isConfigured && (
                        <svg className="ml-auto h-4 w-4 text-green-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M20 6L9 17l-5-5" />
                        </svg>
                      )}
                    </Button>
                  );
                })}
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={saveStrategies} className="w-full">
                <Save className="h-4 w-4 mr-2" />
                Salvar Estratégias
              </Button>
            </CardFooter>
          </Card>
        </div>

        {/* Área principal */}
        <div className="md:col-span-3">
          {selectedChannel ? (
            <Card>
              <CardHeader>
                <div className="flex items-center">
                  {availableChannels.find(c => c.id === selectedChannel)?.icon}
                  <CardTitle className="ml-2">
                    {availableChannels.find(c => c.id === selectedChannel)?.name}
                  </CardTitle>
                </div>
                <CardDescription>
                  Configure a estratégia para este canal
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="strategy">Estratégia</TabsTrigger>
                    <TabsTrigger value="calendar">Calendário de Conteúdo</TabsTrigger>
                  </TabsList>

                  {/* Tab de Estratégia */}
                  <TabsContent value="strategy">
                    <div className="space-y-6 py-4">
                      {/* Objetivo */}
                      <div>
                        <Label htmlFor="objective">Objetivo Principal do Canal</Label>
                        <Textarea 
                          id="objective" 
                          placeholder="Ex: Aumentar o engajamento com o público-alvo através de conteúdo educativo" 
                          value={currentStrategy?.objective || ""}
                          onChange={(e) => updateCurrentStrategy("objective", e.target.value)}
                          className="mt-1"
                        />
                      </div>

                      {/* Linha Editorial */}
                      <div>
                        <Label htmlFor="contentStrategy">Linha Editorial / Estratégia de Conteúdo</Label>
                        <Textarea 
                          id="contentStrategy" 
                          placeholder="Ex: Conteúdo educativo que demonstre nosso conhecimento no setor, com dicas práticas e insights de mercado" 
                          value={currentStrategy?.contentStrategy || ""}
                          onChange={(e) => updateCurrentStrategy("contentStrategy", e.target.value)}
                          className="mt-1"
                        />
                      </div>

                      {/* Frequência */}
                      <div>
                        <Label htmlFor="frequency">Frequência de Postagem</Label>
                        <Select 
                          value={currentStrategy?.frequency || ""}
                          onValueChange={(value) => updateCurrentStrategy("frequency", value)}
                        >
                          <SelectTrigger id="frequency">
                            <SelectValue placeholder="Selecione a frequência" />
                          </SelectTrigger>
                          <SelectContent>
                            {frequencyOptions.map((option) => (
                              <SelectItem key={option} value={option}>{option}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Formatos */}
                      <div>
                        <Label>Formatos de Conteúdo</Label>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-2">
                          {channelFormats[selectedChannel as keyof typeof channelFormats]?.map((format) => (
                            <div key={format} className="flex items-center">
                              <input
                                type="checkbox"
                                id={`format-${format}`}
                                checked={currentStrategy?.formats?.includes(format) || false}
                                onChange={() => toggleFormat(format)}
                                className="mr-2"
                              />
                              <Label htmlFor={`format-${format}`}>{format}</Label>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Tópicos */}
                      <div>
                        <div className="flex justify-between items-center">
                          <Label>Tópicos Principais</Label>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => setIsAddingTopic(true)}
                          >
                            <Plus className="h-4 w-4 mr-1" /> Adicionar
                          </Button>
                        </div>
                        {isAddingTopic ? (
                          <div className="flex mt-2">
                            <Input
                              value={newTopic}
                              onChange={(e) => setNewTopic(e.target.value)}
                              placeholder="Digite um novo tópico..."
                              className="flex-1 mr-2"
                            />
                            <Button onClick={addTopic}>Adicionar</Button>
                            <Button 
                              variant="ghost" 
                              onClick={() => setIsAddingTopic(false)}
                              className="ml-2"
                            >
                              Cancelar
                            </Button>
                          </div>
                        ) : null}
                        <div className="mt-2">
                          {currentStrategy?.topics?.length ? (
                            <div className="space-y-2">
                              {currentStrategy.topics.map((topic, index) => (
                                <div key={index} className="flex justify-between items-center p-2 bg-muted rounded-md">
                                  <span>{topic}</span>
                                  <Button 
                                    variant="ghost" 
                                    size="sm"
                                    onClick={() => removeTopic(index)}
                                  >
                                    Remover
                                  </Button>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <p className="text-muted-foreground text-sm mt-2">Nenhum tópico adicionado ainda</p>
                          )}
                        </div>
                      </div>

                      {/* Métricas */}
                      <div>
                        <Label>Métricas para Acompanhamento</Label>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-2">
                          {channelMetrics[selectedChannel as keyof typeof channelMetrics]?.map((metric) => (
                            <div key={metric} className="flex items-center">
                              <input
                                type="checkbox"
                                id={`metric-${metric}`}
                                checked={currentStrategy?.metrics?.includes(metric) || false}
                                onChange={() => toggleMetric(metric)}
                                className="mr-2"
                              />
                              <Label htmlFor={`metric-${metric}`}>{metric}</Label>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </TabsContent>

                  {/* Tab de Calendário */}
                  <TabsContent value="calendar">
                    <div className="space-y-6 py-4">
                      <div className="flex justify-between items-center">
                        <h3 className="text-lg font-medium">Calendário de Conteúdo</h3>
                        <Dialog open={isCalendarDialogOpen} onOpenChange={setIsCalendarDialogOpen}>
                          <DialogTrigger asChild>
                            <Button>
                              <Plus className="h-4 w-4 mr-2" />
                              Adicionar Conteúdo
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Novo Item de Calendário</DialogTitle>
                              <DialogDescription>
                                Adicione um novo conteúdo ao seu calendário
                              </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4 py-4">
                              <div className="space-y-2">
                                <Label htmlFor="cal-date">Data</Label>
                                <Popover>
                                  <PopoverTrigger asChild>
                                    <Button
                                      variant="outline"
                                      className="w-full justify-start text-left font-normal"
                                      id="cal-date"
                                    >
                                      <CalendarIcon className="mr-2 h-4 w-4" />
                                      {calendarDate ? format(calendarDate, 'PPP', { locale: ptBR }) : <span>Selecione uma data</span>}
                                    </Button>
                                  </PopoverTrigger>
                                  <PopoverContent className="w-auto p-0">
                                    <Calendar
                                      mode="single"
                                      selected={calendarDate}
                                      onSelect={setCalendarDate}
                                      initialFocus
                                    />
                                  </PopoverContent>
                                </Popover>
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="cal-topic">Tópico</Label>
                                <Input
                                  id="cal-topic"
                                  value={calendarItem.topic || ""}
                                  onChange={(e) => setCalendarItem({...calendarItem, topic: e.target.value})}
                                  placeholder="Ex: 5 dicas para melhorar sua estratégia"
                                />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="cal-format">Formato</Label>
                                <Select
                                  value={calendarItem.format || ""}
                                  onValueChange={(value) => setCalendarItem({...calendarItem, format: value})}
                                >
                                  <SelectTrigger id="cal-format">
                                    <SelectValue placeholder="Selecione o formato" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {channelFormats[selectedChannel as keyof typeof channelFormats]?.map((format) => (
                                      <SelectItem key={format} value={format}>{format}</SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="cal-description">Descrição/Legenda</Label>
                                <Textarea
                                  id="cal-description"
                                  value={calendarItem.description || ""}
                                  onChange={(e) => setCalendarItem({...calendarItem, description: e.target.value})}
                                  placeholder="Descreva o conteúdo ou adicione a legenda"
                                />
                              </div>
                            </div>
                            <div className="flex justify-end">
                              <Button onClick={addCalendarItem}>Adicionar ao Calendário</Button>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </div>

                      {currentStrategy?.calendar?.length ? (
                        <div className="space-y-4">
                          {currentStrategy.calendar
                            .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
                            .map((item, index) => {
                              const date = new Date(item.date);
                              return (
                                <Card key={index}>
                                  <CardHeader className="pb-2">
                                    <div className="flex justify-between items-start">
                                      <div>
                                        <CardTitle className="text-base font-medium">{item.topic}</CardTitle>
                                        <CardDescription className="text-sm">
                                          {format(date, 'PPP', { locale: ptBR })} &bull; {item.format}
                                        </CardDescription>
                                      </div>
                                      <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => removeCalendarItem(index)}
                                      >
                                        Remover
                                      </Button>
                                    </div>
                                  </CardHeader>
                                  {item.description && (
                                    <CardContent className="pt-0">
                                      <p className="text-sm text-muted-foreground">{item.description}</p>
                                    </CardContent>
                                  )}
                                </Card>
                              );
                          })}
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center py-12 text-center">
                          <CalendarIcon2 className="h-12 w-12 text-muted-foreground mb-4" />
                          <h3 className="text-lg font-medium">Nenhum conteúdo planejado</h3>
                          <p className="text-sm text-muted-foreground mt-2 max-w-sm">
                            Adicione conteúdos ao seu calendário para começar a planejar suas publicações.
                          </p>
                        </div>
                      )}
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          ) : (
            <div className="flex flex-col items-center justify-center p-12 border-2 border-dashed rounded-lg">
              <h2 className="text-xl font-medium text-center mb-4">Selecione um canal para começar</h2>
              <p className="text-muted-foreground text-center mb-6">
                Escolha um dos canais disponíveis na barra lateral para planejar sua estratégia.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                {availableChannels.slice(0, 3).map((channel) => (
                  <Button
                    key={channel.id}
                    variant="outline"
                    onClick={() => setSelectedChannel(channel.id)}
                    className="flex items-center"
                  >
                    <div className="mr-2">{channel.icon}</div>
                    <span>{channel.name}</span>
                  </Button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}