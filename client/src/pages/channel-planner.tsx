import { useState, useEffect } from "react";
import { useParams, useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { useMarketingPlan } from "@/hooks/use-marketing-plan";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Canvas } from "@shared/schema";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInstagram, faFacebookF, faYoutube, faLinkedinIn, faTiktok } from "@fortawesome/free-brands-svg-icons";
import { faUpload, faChartSimple, faListCheck, faLightbulb, faMagnifyingGlass, faHashtag, faCalendarAlt } from "@fortawesome/free-solid-svg-icons";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";

type ChannelStrategyItem = {
  channel: string;
  objective: string;
  targetAudience?: string;
  contentStrategy: string;
  frequency: string;
  formats: string[];
  topics: string[];
  metrics: string[];
  profileAnalysis?: {
    followerCount?: number;
    engagementRate?: number;
    topPerformingContent?: string;
    postingFrequency?: number;
    strengths?: string[];
    weaknesses?: string[];
  };
  competitorAnalysis?: {
    name: string;
    insights?: string;
    successfulFormats?: string[];
    hashtags?: string[];
  }[];
  contentIdeas?: {
    type: string;
    topic: string;
    caption?: string;
    hashtags?: string[];
    notes?: string;
  }[];
  calendar?: {
    date: string;
    topic: string;
    format: string;
    description?: string;
    status?: string;
    mediaType?: string;
    isAd?: boolean;
  }[];
  optimalPostingTimes?: string[];
  calendarConfig?: {
    frequency?: string;
    duration?: number;
    contentDistribution?: {
      feed?: number;
      reels?: number;
      stories?: number;
      carousel?: number;
    };
    useOptimalTimes?: boolean;
    includeWeekends?: boolean;
  };
};

export default function ChannelPlanner() {
  const { id } = useParams<{ id: string }>();
  const planId = parseInt(id || '0', 10);
  const { marketingPlan, updateCanvas, isLoading } = useMarketingPlan(planId);
  const { toast } = useToast();
  const [selectedChannel, setSelectedChannel] = useState<string>('instagram');
  const [isAnalysisDialogOpen, setIsAnalysisDialogOpen] = useState(false);
  const [isManualAnalysisDialogOpen, setIsManualAnalysisDialogOpen] = useState(false);
  const [isCompetitorAnalysisDialogOpen, setIsCompetitorAnalysisDialogOpen] = useState(false);
  const [isContentIdeasDialogOpen, setIsContentIdeasDialogOpen] = useState(false);
  const [isHashtagDialogOpen, setIsHashtagDialogOpen] = useState(false);
  const [strategy, setStrategy] = useState<ChannelStrategyItem>({
    channel: 'instagram',
    objective: '',
    targetAudience: '',
    contentStrategy: '',
    frequency: '',
    formats: [],
    topics: [],
    metrics: [],
    profileAnalysis: {
      followerCount: 0,
      engagementRate: 0,
      topPerformingContent: '',
      postingFrequency: 0,
      strengths: [],
      weaknesses: []
    },
    competitorAnalysis: [],
    contentIdeas: [],
    calendar: [],
    optimalPostingTimes: [],
    calendarConfig: {
      frequency: 'Diariamente',
      duration: 30,
      contentDistribution: {
        feed: 30,
        reels: 30,
        stories: 30,
        carousel: 10
      },
      useOptimalTimes: true,
      includeWeekends: true
    }
  });
  const [, navigate] = useLocation();
  const [manualAnalysisData, setManualAnalysisData] = useState({
    followerCount: 0,
    avgLikes: 0,
    avgComments: 0,
    usesReels: false,
    usesStories: false,
    usesCarousel: false,
    postFrequency: 'Semanal'
  });
  const [competitorData, setCompetitorData] = useState({
    competitors: '',
    relevantHashtags: ''
  });
  const [contentIdea, setContentIdea] = useState({
    type: 'post',
    topic: '',
    caption: '',
    hashtags: '',
    notes: ''
  });

  // Estado para controlar se estamos lidando com post orgânico ou campanha paga
  const [strategyType, setStrategyType] = useState<'organic' | 'paid'>('organic');
  
  // Inicializar dados do canal selecionado quando o plano é carregado
  useEffect(() => {
    if (marketingPlan?.canvas) {
      const channelStrategies = marketingPlan.canvas.channelStrategies || [];
      const existingStrategy = channelStrategies.find(s => s.channel === selectedChannel);
      
      if (existingStrategy) {
        setStrategy({
          channel: existingStrategy.channel,
          objective: existingStrategy.objective || '',
          targetAudience: existingStrategy.targetAudience || '',
          contentStrategy: existingStrategy.contentStrategy || '',
          frequency: existingStrategy.frequency || '',
          formats: existingStrategy.formats || [],
          topics: existingStrategy.topics || [],
          metrics: existingStrategy.metrics || [],
          profileAnalysis: existingStrategy.profileAnalysis || {
            followerCount: 0,
            engagementRate: 0,
            topPerformingContent: '',
            postingFrequency: 0,
            strengths: [],
            weaknesses: []
          },
          competitorAnalysis: existingStrategy.competitorAnalysis || [],
          contentIdeas: existingStrategy.contentIdeas || [],
          calendar: existingStrategy.calendar || [],
          optimalPostingTimes: existingStrategy.optimalPostingTimes || [],
          calendarConfig: existingStrategy.calendarConfig || {
            frequency: 'Diariamente',
            duration: 30,
            contentDistribution: {
              feed: 30,
              reels: 30,
              stories: 30,
              carousel: 10
            },
            useOptimalTimes: true,
            includeWeekends: true
          }
        });
      } else {
        // Reset para um novo canal
        setStrategy({
          channel: selectedChannel,
          objective: '',
          targetAudience: '',
          contentStrategy: '',
          frequency: '',
          formats: [],
          topics: [],
          metrics: [],
          profileAnalysis: {
            followerCount: 0,
            engagementRate: 0,
            topPerformingContent: '',
            postingFrequency: 0,
            strengths: [],
            weaknesses: []
          },
          competitorAnalysis: [],
          contentIdeas: [],
          calendar: [],
          optimalPostingTimes: [],
          calendarConfig: {
            frequency: 'Diariamente',
            duration: 30,
            contentDistribution: {
              feed: 30,
              reels: 30,
              stories: 30,
              carousel: 10
            },
            useOptimalTimes: true,
            includeWeekends: true
          }
        });
      }
    }
  }, [marketingPlan, selectedChannel]);
  
  // Atualizar o objetivo do canal
  const updateObjective = (objective: string) => {
    setStrategy(prev => ({ ...prev, objective }));
  };

  // Atualizar a estratégia de conteúdo
  const updateContentStrategy = (contentStrategy: string) => {
    setStrategy(prev => ({ ...prev, contentStrategy }));
  };

  // Salvar alterações no canvas
  const saveChanges = async () => {
    if (!marketingPlan) return;
    
    const canvas = { ...marketingPlan.canvas };
    const channelStrategies = canvas.channelStrategies || [];
    
    // Verificar se já existe uma estratégia para este canal
    const existingIndex = channelStrategies.findIndex(s => s.channel === selectedChannel);
    
    if (existingIndex >= 0) {
      // Atualizar estratégia existente
      channelStrategies[existingIndex] = strategy;
    } else {
      // Adicionar nova estratégia
      channelStrategies.push(strategy);
    }
    
    canvas.channelStrategies = channelStrategies;
    
    try {
      await updateCanvas(canvas);
      toast({
        title: "Estratégia salva",
        description: `As alterações em ${selectedChannel} foram salvas com sucesso.`,
      });
    } catch (error) {
      toast({
        title: "Erro ao salvar",
        description: "Ocorreu um erro ao salvar as alterações.",
        variant: "destructive"
      });
    }
  };
  
  if (isLoading) {
    return <div className="flex justify-center items-center min-h-screen">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
    </div>;
  }
  
  if (!marketingPlan) {
    return <div className="container mx-auto py-8">
      <h1 className="text-2xl font-bold mb-4">Plano de Marketing não encontrado</h1>
      <p>O plano de marketing solicitado não existe ou foi removido.</p>
      <Button 
        onClick={() => navigate("/planning")}
        className="mt-4"
      >
        Voltar
      </Button>
    </div>;
  }

  return (
    <div className="container mx-auto py-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Planejamento de Canais</h1>
          <p className="text-gray-600">{marketingPlan.name || "Plano de Marketing"}</p>
        </div>
        <div className="flex gap-3">
          <Button 
            onClick={saveChanges}
            variant="default"
          >
            Salvar Alterações
          </Button>
          <Button 
            onClick={() => navigate("/planning")}
            variant="outline"
          >
            Voltar ao Canvas
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Canais</CardTitle>
              <CardDescription>Selecione um canal para planejar</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col space-y-2">
                <Button 
                  variant={selectedChannel === 'instagram' ? 'default' : 'outline'}
                  className="justify-start"
                  onClick={() => setSelectedChannel('instagram')}
                >
                  <FontAwesomeIcon icon={faInstagram} className="mr-2 h-4 w-4" />
                  Instagram
                </Button>
                <Button 
                  variant={selectedChannel === 'facebook' ? 'default' : 'outline'}
                  className="justify-start"
                  onClick={() => setSelectedChannel('facebook')}
                >
                  <FontAwesomeIcon icon={faFacebookF} className="mr-2 h-4 w-4" />
                  Facebook
                </Button>
                <Button 
                  variant={selectedChannel === 'linkedin' ? 'default' : 'outline'}
                  className="justify-start"
                  onClick={() => setSelectedChannel('linkedin')}
                >
                  <FontAwesomeIcon icon={faLinkedinIn} className="mr-2 h-4 w-4" />
                  LinkedIn
                </Button>
                <Button 
                  variant={selectedChannel === 'youtube' ? 'default' : 'outline'}
                  className="justify-start"
                  onClick={() => setSelectedChannel('youtube')}
                >
                  <FontAwesomeIcon icon={faYoutube} className="mr-2 h-4 w-4" />
                  YouTube
                </Button>
                <Button 
                  variant={selectedChannel === 'tiktok' ? 'default' : 'outline'}
                  className="justify-start"
                  onClick={() => setSelectedChannel('tiktok')}
                >
                  <FontAwesomeIcon icon={faTiktok} className="mr-2 h-4 w-4" />
                  TikTok
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-3">
          <Card>
            <CardHeader>
              <CardTitle className="capitalize">{selectedChannel}</CardTitle>
              <CardDescription>Defina a estratégia para este canal</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="strategy">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="strategy">Estratégia</TabsTrigger>
                  <TabsTrigger value="content">Conteúdo</TabsTrigger>
                  <TabsTrigger value="calendar">Calendário</TabsTrigger>
                </TabsList>
                <TabsContent value="strategy" className="space-y-4 mt-4">
                  <div className="space-y-4">
                    {/* Seleção de tipo de estratégia: Orgânica vs Paga */}
                    <Card className="border border-primary/20">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-lg">Tipo de Estratégia</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="flex justify-center space-x-4">
                          <Button 
                            variant={strategyType === 'organic' ? 'default' : 'outline'}
                            onClick={() => setStrategyType('organic')}
                            className="flex-1"
                          >
                            Orgânica (Postagens)
                          </Button>
                          <Button 
                            variant={strategyType === 'paid' ? 'default' : 'outline'}
                            onClick={() => setStrategyType('paid')}
                            className="flex-1"
                          >
                            Paga (Campanhas)
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Objetivos específicos baseados no tipo de estratégia */}
                    <div>
                      <Label htmlFor="objective">Objetivos da Estratégia {strategyType === 'organic' ? 'Orgânica' : 'Paga'}</Label>
                      <Textarea 
                        id="objective" 
                        placeholder={strategyType === 'organic' 
                          ? "Ex: Aumentar o engajamento com a marca, criar uma comunidade ativa, educar o público sobre os benefícios do produto..." 
                          : "Ex: Gerar leads qualificados, aumentar as vendas diretas, promover um novo produto, ampliar o reconhecimento da marca..."}
                        value={strategy.objective} 
                        onChange={(e) => updateObjective(e.target.value)}
                        className="mt-2"
                        rows={3}
                      />
                    </div>

                    {/* Público-alvo específico */}
                    <div>
                      <Label htmlFor="targetAudience">Público-alvo Específico</Label>
                      <Textarea 
                        id="targetAudience" 
                        placeholder={strategyType === 'organic' 
                          ? "Ex: Mulheres de 25-35 anos interessadas em moda sustentável, lifestyle saudável e decoração..." 
                          : "Ex: Homens de 30-45 anos com interesse em tecnologia, renda acima de R$8.000, localizados em capitais..."}
                        value={strategy.targetAudience || ''} 
                        onChange={(e) => setStrategy(prev => ({ ...prev, targetAudience: e.target.value }))}
                        className="mt-2"
                        rows={3}
                      />
                    </div>
                    
                    {/* Ferramentas de diagnóstico */}
                    <Card className="border-dashed border-2 border-gray-200">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-md">Diagnóstico da Estratégia</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <p className="text-sm text-gray-600">
                            Analise sua presença atual no Instagram para otimizar sua estratégia.
                          </p>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Card className="bg-gray-50 hover:bg-gray-100 cursor-pointer transition-colors"
                                 onClick={() => setIsManualAnalysisDialogOpen(true)}>
                              <CardContent className="p-4 flex items-center space-x-3">
                                <div className="bg-primary/10 p-2 rounded-full">
                                  <FontAwesomeIcon icon={faListCheck} className="h-5 w-5 text-primary" />
                                </div>
                                <div>
                                  <h3 className="font-medium">Análise Manual</h3>
                                  <p className="text-xs text-gray-600">Responda perguntas sobre seu perfil</p>
                                </div>
                              </CardContent>
                            </Card>
                            
                            <Card className="bg-gray-50 hover:bg-gray-100 cursor-pointer transition-colors"
                                 onClick={() => setIsCompetitorAnalysisDialogOpen(true)}>
                              <CardContent className="p-4 flex items-center space-x-3">
                                <div className="bg-primary/10 p-2 rounded-full">
                                  <FontAwesomeIcon icon={faMagnifyingGlass} className="h-5 w-5 text-primary" />
                                </div>
                                <div>
                                  <h3 className="font-medium">Análise de Concorrentes</h3>
                                  <p className="text-xs text-gray-600">Identifique práticas de sucesso</p>
                                </div>
                              </CardContent>
                            </Card>
                          </div>
                          
                          {(strategy.profileAnalysis?.strengths?.length ?? 0) > 0 && (
                            <div className="bg-green-50 p-3 rounded-md border border-green-100">
                              <h4 className="text-sm font-semibold text-green-800 mb-1">Pontos Fortes Identificados</h4>
                              <ul className="text-xs text-green-700 pl-5 list-disc">
                                {strategy.profileAnalysis?.strengths?.map((strength, idx) => (
                                  <li key={idx}>{strength}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                          
                          {(strategy.profileAnalysis?.weaknesses?.length ?? 0) > 0 && (
                            <div className="bg-amber-50 p-3 rounded-md border border-amber-100">
                              <h4 className="text-sm font-semibold text-amber-800 mb-1">Áreas para Melhorar</h4>
                              <ul className="text-xs text-amber-700 pl-5 list-disc">
                                {strategy.profileAnalysis?.weaknesses?.map((weakness, idx) => (
                                  <li key={idx}>{weakness}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                          
                          {(strategy.competitorAnalysis?.length ?? 0) > 0 && (
                            <div className="bg-blue-50 p-3 rounded-md border border-blue-100">
                              <h4 className="text-sm font-semibold text-blue-800 mb-1">Insights de Concorrentes</h4>
                              <ul className="text-xs text-blue-700 pl-5 list-disc">
                                {strategy.competitorAnalysis?.map((competitor, idx) => (
                                  <li key={idx}><strong>{competitor.name}</strong>: {competitor.insights}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>

                    {/* Mostra o exemplo de análise de perfil */}
                    <div className="border rounded-lg overflow-hidden bg-white shadow-sm">
                      <div className="p-4 border-b bg-gray-50">
                        <h3 className="font-medium text-gray-800">Exemplo de Análise de Perfil</h3>
                        <p className="text-xs text-gray-600">Veja como será o relatório gerado com as informações do seu perfil</p>
                      </div>
                      <div className="p-0">
                        <img 
                          src="/attached_assets/image_1746198882146.png" 
                          alt="Exemplo de análise de perfil" 
                          className="w-full h-auto" 
                        />
                        <img 
                          src="/attached_assets/image_1746198889444.png" 
                          alt="Exemplo de forças e fraquezas identificadas" 
                          className="w-full h-auto" 
                        />
                      </div>
                    </div>
                    
                    <div className="bg-blue-50 p-4 rounded-md border border-blue-100">
                      <p className="text-blue-800 text-sm">
                        <strong>Dica:</strong> Uma estratégia eficaz no Instagram deve ter objetivos claros e mensuráveis. Para postagens orgânicas, foque em consistência e engajamento. Para campanhas pagas, defina um orçamento adequado e segmente o público com precisão.
                      </p>
                    </div>
                  </div>
                </TabsContent>
                <TabsContent value="content" className="space-y-4 mt-4">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="contentStrategy">Estratégia de Conteúdo</Label>
                      <Textarea 
                        id="contentStrategy" 
                        placeholder="Defina sua estratégia de conteúdo para este canal..." 
                        value={strategy.contentStrategy} 
                        onChange={(e) => updateContentStrategy(e.target.value)}
                        className="mt-2"
                        rows={4}
                      />
                    </div>
                    
                    <div className="bg-blue-50 p-4 rounded-md border border-blue-100">
                      <p className="text-blue-800">
                        <strong>Dica:</strong> Para {selectedChannel}, considere os formatos específicos da plataforma. 
                        Por exemplo, Instagram usa Reels, Stories e posts no feed.
                      </p>
                    </div>
                  </div>
                </TabsContent>
                <TabsContent value="calendar" className="space-y-4 mt-4">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="frequency">Frequência de Publicação</Label>
                      <Textarea 
                        id="frequency" 
                        placeholder="Defina a frequência ideal de publicações..." 
                        value={strategy.frequency} 
                        onChange={(e) => setStrategy({...strategy, frequency: e.target.value})}
                        className="mt-2"
                        rows={2}
                      />
                    </div>
                    
                    <div className="bg-blue-50 p-4 rounded-md border border-blue-100">
                      <p className="text-blue-800">
                        <strong>Dica:</strong> Um calendário consistente é essencial para manter o engajamento. 
                        Defina a frequência ideal para {selectedChannel}.
                      </p>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}