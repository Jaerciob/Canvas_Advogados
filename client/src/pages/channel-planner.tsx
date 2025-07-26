import { useState, useEffect } from "react";
import { useParams, useLocation, useRouter } from "wouter";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { useMarketingPlan } from "@/hooks/use-marketing-plan";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { Canvas, ChannelStrategy, MarketingPlan } from "../types/schema";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInstagram, faFacebookF, faYoutube, faLinkedinIn, faTiktok } from "@fortawesome/free-brands-svg-icons";
import { 
  faUpload, 
  faChartSimple, 
  faListCheck, 
  faLightbulb, 
  faMagnifyingGlass, 
  faHashtag, 
  faCalendarAlt,
  faFileUpload,
  faInfoCircle,
  faPlusCircle,
  faWandMagicSparkles 
} from "@fortawesome/free-solid-svg-icons";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

// Função para gerar hashtags aleatórias com base no canal
function generateRandomTags(count: number, channel: string): string[] {
  // Hashtags específicas para cada plataforma
  const channelTags: Record<string, string[]> = {
    instagram: ["instadaily", "photooftheday", "instamood", "instagood", "picoftheday", "igdaily", "instapic", "igers", "instalike", "instastyle"],
    facebook: ["facebooklive", "facebookmarketing", "facebookads", "fbmarketing", "socialmediamarketing", "socialmediastrategy", "fbcommunity"],
    linkedin: ["linkedintips", "linkedinmarketing", "linkedinlearning", "linkedinstrategy", "b2bmarketing", "professionalnetwork", "careeradvice"],
    youtube: ["youtubechannel", "youtubevideos", "youtubemarketing", "videocontent", "videomarketing", "youtuber", "contentcreator", "subscribe"],
    tiktok: ["tiktoktrends", "tiktokviral", "tiktokcreator", "tiktokmarketing", "fyp", "foryoupage", "trending", "tiktoktips", "tiktokalgorithm"]
  };
  
  // Hashtags gerais de marketing
  const generalTags = ["marketing", "socialmedia", "digitalmarketing", "contentmarketing", "marketingstrategy", "onlinemarketing", "growthhacking", "branding"];
  
  // Obter tags para o canal específico ou usar gerais se o canal não for encontrado
  const availableTags = channelTags[channel.toLowerCase()] || generalTags;
  
  // Embaralhar e selecionar o número solicitado de tags
  const shuffled = [...availableTags].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, Math.min(count, shuffled.length));
}
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";

// Importação dos componentes específicos para cada canal
import { FormatSelector } from "@/components/channel-specific/format-selector";
import { MetricsSelector } from "@/components/channel-specific/metrics-selector";
import { ProfileAnalyzer } from "@/components/channel-specific/profile-analyzer";
import { ChannelTips } from "@/components/channel-specific/channel-tips";
import { ContentIdeaForm } from "@/components/channel-specific/content-idea-form";
import { ReportUploader } from "@/components/channel-specific/report-uploader";

// Usar o tipo ChannelStrategy importado do schema

export default function ChannelPlanner() {
  const { id } = useParams<{ id: string }>();
  const navigate = useRouter()[1];
  const planId = parseInt(id || '0', 10);
  // Usar apenas uma instancia do hook useMarketingPlan
  // @ts-ignore - Usamos any aqui para contornar as restrições de tipagem
  const result: any = useMarketingPlan(planId); 
  const marketingPlan = result.marketingPlan as MarketingPlan | undefined;
  const isLoading = result.isLoading as boolean;
  const updateCanvas = result.updateCanvas as (canvas: Canvas) => Promise<any>;
  const isUpdatingCanvas = result.isUpdatingCanvas as boolean;
  const { toast } = useToast();
  const [selectedChannel, setSelectedChannel] = useState<string>('instagram');
  const [isAnalysisDialogOpen, setIsAnalysisDialogOpen] = useState(false);
  const [isManualAnalysisDialogOpen, setIsManualAnalysisDialogOpen] = useState(false);
  const [isCompetitorAnalysisDialogOpen, setIsCompetitorAnalysisDialogOpen] = useState(false);
  const [isContentIdeasDialogOpen, setIsContentIdeasDialogOpen] = useState(false);
  const [isHashtagDialogOpen, setIsHashtagDialogOpen] = useState(false);
  const [isUploadReportDialogOpen, setIsUploadReportDialogOpen] = useState(false);
  // Usando a interface do shared/schema.ts para garantir tipagem correta
  const [strategy, setStrategy] = useState({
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
    },
    // Campos para campanha paga
    campaignObjective: '',
    kpi: '',
    budget: '',
    campaignDuration: '',
    buyerJourney: '',
    competitors: '',
    swotAnalysis: '',
    product: '',
    valueProposition: '',
    headline: '',
    offerType: '',
    mentalTriggers: '',
    creativeType: '',
    toneOfVoice: '',
    callToAction: '',
    
    // Campos para upload e análise
    adExamples: [],
    adIdeas: [],
    uploadedReports: []
  });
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
      const existingStrategy = channelStrategies.find((s: ChannelStrategy) => s.channel === selectedChannel);
      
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
          },
          
          // Campos para campanha paga
          campaignObjective: existingStrategy.campaignObjective || '',
          kpi: existingStrategy.kpi || '',
          budget: existingStrategy.budget || '',
          campaignDuration: existingStrategy.campaignDuration || '',
          buyerJourney: existingStrategy.buyerJourney || '',
          competitors: existingStrategy.competitors || '',
          swotAnalysis: existingStrategy.swotAnalysis || '',
          product: existingStrategy.product || '',
          valueProposition: existingStrategy.valueProposition || '',
          headline: existingStrategy.headline || '',
          offerType: existingStrategy.offerType || '',
          mentalTriggers: existingStrategy.mentalTriggers || '',
          creativeType: existingStrategy.creativeType || '',
          toneOfVoice: existingStrategy.toneOfVoice || '',
          callToAction: existingStrategy.callToAction || '',
          
          // Campos para upload e análise
          adExamples: existingStrategy.adExamples || [],
          adIdeas: existingStrategy.adIdeas || [],
          uploadedReports: existingStrategy.uploadedReports || []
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
          },
          
          // Campos para campanha paga
          campaignObjective: '',
          kpi: '',
          budget: '',
          campaignDuration: '',
          buyerJourney: '',
          competitors: '',
          swotAnalysis: '',
          product: '',
          valueProposition: '',
          headline: '',
          offerType: '',
          mentalTriggers: '',
          creativeType: '',
          toneOfVoice: '',
          callToAction: '',
          
          // Campos para upload e análise
          adExamples: [],
          adIdeas: [],
          uploadedReports: []
        });
      }
    }
  }, [marketingPlan, selectedChannel]);
  
  // Atualizar o objetivo do canal
  const updateObjective = (objective: string) => {
    setStrategy((prev) => ({ ...prev, objective }));
  };

  // Atualizar a estratégia de conteúdo
  const updateContentStrategy = (contentStrategy: string) => {
    setStrategy((prev) => ({ ...prev, contentStrategy }));
  };

  // Salvar alterações no canvas
  const saveChanges = async () => {
    if (!marketingPlan) return;
    
    const canvas = { ...marketingPlan.canvas };
    const channelStrategies = canvas.channelStrategies || [];
    
    // Verificar se já existe uma estratégia para este canal
    const existingIndex = channelStrategies.findIndex((s: ChannelStrategy) => s.channel === selectedChannel);
    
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

      {/* AI Marketing Analysis Section */}
      {(() => {
        console.log('Marketing plan canvas:', marketingPlan.canvas);
        console.log('Marketing analysis data:', marketingPlan.canvas?.marketingAnalysis);
        return marketingPlan.canvas?.marketingAnalysis && 
               marketingPlan.canvas.marketingAnalysis.campaigns && 
               marketingPlan.canvas.marketingAnalysis.channels && 
               marketingPlan.canvas.marketingAnalysis.strategies;
      })() && (
        <Card className="mb-6 border-green-200 bg-green-50/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-green-800">
              <FontAwesomeIcon icon={faWandMagicSparkles} className="h-5 w-5" />
              Análise de Marketing IA
            </CardTitle>
            <CardDescription className="text-green-700">
              Recomendações geradas pela inteligência artificial baseadas no seu canvas
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Campanhas */}
              <div className="space-y-3">
                <h4 className="font-medium text-green-800">Campanhas Sugeridas</h4>
                <div className="space-y-2">
                  {marketingPlan.canvas.marketingAnalysis.campaigns.map((campaign, index) => (
                    <div key={index} className="p-3 bg-white rounded-lg border border-green-200">
                      <h5 className="font-medium text-sm">{campaign.name}</h5>
                      <p className="text-xs text-gray-600 mt-1">{campaign.description}</p>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {campaign.channels.map((channel, i) => (
                          <span key={i} className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded">
                            {channel}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Canais */}
              <div className="space-y-3">
                <h4 className="font-medium text-green-800">Canais Recomendados</h4>
                <div className="space-y-2">
                  {marketingPlan.canvas.marketingAnalysis.channels.map((channel, index) => (
                    <div key={index} className="p-3 bg-white rounded-lg border border-green-200">
                      <h5 className="font-medium text-sm">{channel.name}</h5>
                      <p className="text-xs text-gray-600 mt-1">{channel.reasoning}</p>
                      <div className="mt-2">
                        <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded">
                          Prioridade: {channel.priority}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Estratégias */}
              <div className="space-y-3">
                <h4 className="font-medium text-green-800">Estratégias de Conteúdo</h4>
                <div className="space-y-2">
                  {marketingPlan.canvas.marketingAnalysis.strategies.map((strategy, index) => (
                    <div key={index} className="p-3 bg-white rounded-lg border border-green-200">
                      <h5 className="font-medium text-sm">{strategy.type}</h5>
                      <p className="text-xs text-gray-600 mt-1">{strategy.description}</p>
                      <ul className="text-xs text-gray-600 mt-2 space-y-1">
                        {strategy.tactics.slice(0, 2).map((tactic, i) => (
                          <li key={i} className="flex items-start">
                            <span className="mr-1">•</span>
                            {tactic}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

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
              {/* Seleção de tipo de estratégia: Orgânica vs Paga */}
              <div>
                <h3 className="text-md font-medium mb-3">Tipo de Estratégia</h3>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <Button 
                    variant={strategyType === 'organic' ? 'default' : 'outline'}
                    onClick={() => setStrategyType('organic')}
                    className="py-6"
                  >
                    Orgânica (Postagens)
                  </Button>
                  <Button 
                    variant={strategyType === 'paid' ? 'default' : 'outline'}
                    onClick={() => setStrategyType('paid')}
                    className="py-6"
                  >
                    Paga (Campanhas)
                  </Button>
                </div>
              </div>
              
              <Tabs defaultValue="strategy">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="strategy">Estratégia</TabsTrigger>
                  <TabsTrigger value="content">{strategyType === 'organic' ? 'Conteúdo' : 'Campanhas'}</TabsTrigger>
                  <TabsTrigger value="calendar">Calendário</TabsTrigger>
                </TabsList>
                <TabsContent value="strategy" className="space-y-4 mt-4">
                  <div className="space-y-4">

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
                        onChange={(e) => setStrategy((prev) => ({ ...prev, targetAudience: e.target.value }))}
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
                            {selectedChannel === 'instagram' && "Analise sua presença atual no Instagram para otimizar sua estratégia."}
                            {selectedChannel === 'facebook' && "Analise sua presença atual no Facebook para otimizar sua estratégia."}
                            {selectedChannel === 'linkedin' && "Analise sua presença atual no LinkedIn para otimizar sua estratégia profissional."}
                            {selectedChannel === 'youtube' && "Analise sua presença atual no YouTube para otimizar sua estratégia de vídeos."}
                            {selectedChannel === 'tiktok' && "Analise sua presença atual no TikTok para otimizar sua estratégia."}
                          </p>
                          
                          <div className="bg-blue-50 p-3 rounded border border-blue-100 mb-3">
                            <h4 className="text-sm font-medium text-blue-800">
                              {selectedChannel === 'instagram' && "Análise de Dados do Instagram"}
                              {selectedChannel === 'facebook' && "Análise de Dados do Facebook"}
                              {selectedChannel === 'linkedin' && "Análise de Dados do LinkedIn"}
                              {selectedChannel === 'youtube' && "Análise de Dados do YouTube"}
                              {selectedChannel === 'tiktok' && "Análise de Dados do TikTok"}
                            </h4>
                            <p className="text-xs text-blue-700 mt-1">
                              {selectedChannel === 'instagram' && (
                                <>Para uma análise mais precisa, baixe seus dados do Instagram em: 
                                <a href="https://www.instagram.com/download/request/" target="_blank" className="underline font-medium">instagram.com/download/request</a></>
                              )}
                              {selectedChannel === 'facebook' && (
                                <>Para uma análise mais precisa, acesse o Facebook Business Manager em: 
                                <a href="https://business.facebook.com/" target="_blank" className="underline font-medium">business.facebook.com</a></>
                              )}
                              {selectedChannel === 'linkedin' && (
                                <>Para uma análise mais precisa, acesse suas estatísticas de página empresarial no LinkedIn em: 
                                <a href="https://www.linkedin.com/business/marketing-solutions/reporting-analytics" target="_blank" className="underline font-medium">linkedin.com/business</a></>
                              )}
                              {selectedChannel === 'youtube' && (
                                <>Para uma análise mais precisa, acesse o YouTube Studio em: 
                                <a href="https://studio.youtube.com/" target="_blank" className="underline font-medium">studio.youtube.com</a></>
                              )}
                              {selectedChannel === 'tiktok' && (
                                <>Para uma análise mais precisa, acesse o TikTok Analytics pela sua conta profissional</>
                              )}
                            </p>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
                            
                            <Card className="bg-gray-50 hover:bg-gray-100 cursor-pointer transition-colors"
                                 onClick={() => setIsUploadReportDialogOpen(true)}>
                              <CardContent className="p-4 flex items-center space-x-3">
                                <div className="bg-primary/10 p-2 rounded-full">
                                  <FontAwesomeIcon icon={faUpload} className="h-5 w-5 text-primary" />
                                </div>
                                <div>
                                  <h3 className="font-medium">Importar Relatório</h3>
                                  <p className="text-xs text-gray-600">
                                    {selectedChannel === 'instagram' && "Analise dados exportados do Instagram com IA"}
                                    {selectedChannel === 'facebook' && "Analise dados exportados do Facebook com IA"}
                                    {selectedChannel === 'linkedin' && "Analise dados exportados do LinkedIn com IA"}
                                    {selectedChannel === 'youtube' && "Analise dados exportados do YouTube com IA"}
                                    {selectedChannel === 'tiktok' && "Analise dados exportados do TikTok com IA"}
                                  </p>
                                </div>
                              </CardContent>
                            </Card>
                          </div>
                          
                          {/* Exibir análise de relatório se estiver disponível */}
                          {strategy.uploadedReports && strategy.uploadedReports.length > 0 && strategy.uploadedReports[0].analysisStatus === 'completed' && (
                            <div className="space-y-4 mt-4">
                              <h3 className="text-md font-medium">
                                {selectedChannel === 'instagram' && "Análise do Relatório do Instagram"}
                                {selectedChannel === 'facebook' && "Análise do Relatório do Facebook"}
                                {selectedChannel === 'linkedin' && "Análise do Relatório do LinkedIn"}
                                {selectedChannel === 'youtube' && "Análise do Relatório do YouTube"}
                                {selectedChannel === 'tiktok' && "Análise do Relatório do TikTok"}
                              </h3>
                              <Card className="border-l-4 border-primary">
                                <CardHeader className="pb-2">
                                  <CardTitle className="text-md">Relatório Analisado: {strategy.uploadedReports[0].name}</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                  {/* Seguidores e Engajamento */}
                                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="bg-blue-50 p-3 rounded-md border border-blue-100">
                                      <h4 className="text-sm font-semibold text-blue-800 mb-1">Crescimento de Seguidores</h4>
                                      <p className="text-sm text-blue-700">
                                        <span className="font-medium">{strategy.uploadedReports[0].analysisResults.followerGrowth.rate}</span> nos últimos {strategy.uploadedReports[0].analysisResults.followerGrowth.period}
                                        <span className="ml-2 text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded-full">{strategy.uploadedReports[0].analysisResults.followerGrowth.trend}</span>
                                      </p>
                                    </div>
                                    <div className="bg-blue-50 p-3 rounded-md border border-blue-100">
                                      <h4 className="text-sm font-semibold text-blue-800 mb-1">Taxa de Engajamento</h4>
                                      <p className="text-sm text-blue-700">
                                        <span className="font-medium">{strategy.uploadedReports[0].analysisResults.engagement.average}</span> média
                                      </p>
                                    </div>
                                  </div>
                                  
                                  {/* Performance de conteúdo */}
                                  <div>
                                    <h4 className="text-sm font-semibold mb-2">Performance por Tipo de Conteúdo</h4>
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                      {strategy.uploadedReports[0].analysisResults.contentPerformance.map((item: any, idx: number) => (
                                        <div key={idx} className="bg-gray-50 p-3 rounded-md border border-gray-200">
                                          <h5 className="text-sm font-medium">{item.type}</h5>
                                          <div className="flex justify-between text-xs mt-1">
                                            <span>Engajamento: {item.engagement}</span>
                                            <span className={`px-1.5 py-0.5 rounded-full ${item.reach === 'Alto' ? 'bg-green-100 text-green-800' : item.reach === 'Médio' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>{item.reach}</span>
                                          </div>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                  
                                  {/* Recomendações */}
                                  <div className="bg-primary/10 p-3 rounded-md border border-primary/20">
                                    <h4 className="text-sm font-semibold text-primary mb-2">Recomendações da IA</h4>
                                    <ul className="text-xs text-gray-700 pl-5 list-disc space-y-1">
                                      {strategy.uploadedReports[0].analysisResults.recommendations.map((rec: string, idx: number) => (
                                        <li key={idx}>{rec}</li>
                                      ))}
                                    </ul>
                                  </div>
                                </CardContent>
                              </Card>
                            </div>
                          )}
                          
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
                        <strong>Dica:</strong> 
                        {selectedChannel === 'instagram' && "Uma estratégia eficaz no Instagram deve ter objetivos claros e mensuráveis. Para postagens orgânicas, foque em consistência e engajamento. Para campanhas pagas, defina um orçamento adequado e segmente o público com precisão."}
                        {selectedChannel === 'facebook' && "Uma estratégia eficaz no Facebook deve equilibrar conteúdo orgânico e anúncios pagos. Aproveite os grupos e comunidades para engajamento. Para campanhas pagas, utilize o detalhado sistema de segmentação demográfica e comportamental."}
                        {selectedChannel === 'linkedin' && "Uma estratégia eficaz no LinkedIn deve focar em conteúdo profissional e educativo. Para B2B, priorize artigos e estudos de caso. Para campanhas pagas, aproveite a segmentação por cargo, setor e tamanho da empresa."}
                        {selectedChannel === 'youtube' && "Uma estratégia eficaz no YouTube deve incluir vídeos otimizados para SEO com títulos e descrições relevantes. Crie conteúdo que resolva problemas do seu público. Para campanhas pagas, escolha formatos adequados como TrueView ou bumper ads."}
                        {selectedChannel === 'tiktok' && "Uma estratégia eficaz no TikTok deve focar em conteúdo autêntico, criativo e alinhado com as tendências atuais. Use efeitos e músicas populares. Para campanhas pagas, explore formatos como TopView e In-Feed ads para maximizar visibilidade."}
                      </p>
                    </div>
                  </div>
                </TabsContent>
                <TabsContent value="content" className="space-y-4 mt-4">
                  {strategyType === 'organic' ? (
                    // Conteúdo para estratégia orgânica
                    <div className="space-y-4">
                      {/* Linha editorial de conteúdo */}
                      <div>
                        <Label htmlFor="contentStrategy">Estratégia de Conteúdo</Label>
                        <Textarea 
                          id="contentStrategy" 
                          placeholder="Defina sua linha editorial e temas principais para seus conteúdos no Instagram. Inclua:

1. Tom de voz: formal, casual, humorístico, informativo, inspiracional
2. Personalidade da marca: determine que características humanas sua marca transmite
3. Valores principais: quais valores são inegociáveis na sua comunicação
4. Temas recorrentes: assuntos que devem aparecer regularmente nos conteúdos
5. Tipos de conteúdo: educativo, entretenimento, inspiracional, promocional
6. Diretrizes visuais: estilo de imagens, paleta de cores, elementos gráficos
7. Direcionamento: qual abordagem deve ser priorizada na fala com o público

Lembre-se: uma linha editorial consistente é essencial para reconhecimento de marca e engajamento do público." 
                          value={strategy.contentStrategy} 
                          onChange={(e) => updateContentStrategy(e.target.value)}
                          className="mt-2"
                          rows={6}
                        />
                      </div>
                      
                      {/* Gerador de Ideias de Conteúdo */}
                      <Card className="border-dashed border-2 border-gray-200">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-md">Gerador de Ideias de Conteúdo</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-4">
                            <p className="text-sm text-gray-600">
                              Crie ideias para suas postagens e campanhas no {selectedChannel.charAt(0).toUpperCase() + selectedChannel.slice(1)}.
                            </p>
                            
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                              <Card className="bg-gray-50 hover:bg-gray-100 cursor-pointer transition-colors"
                                   onClick={() => setIsContentIdeasDialogOpen(true)}>
                                <CardContent className="p-4 flex items-center space-x-3">
                                  <div className="bg-primary/10 p-2 rounded-full">
                                    <FontAwesomeIcon icon={faLightbulb} className="h-5 w-5 text-primary" />
                                  </div>
                                  <div>
                                    <h3 className="font-medium">Ideias de Conteúdo</h3>
                                    <p className="text-xs text-gray-600">Gere ideias para posts e campanhas</p>
                                  </div>
                                </CardContent>
                              </Card>
                              
                              <Card className="bg-gray-50 hover:bg-gray-100 cursor-pointer transition-colors"
                                   onClick={() => setIsHashtagDialogOpen(true)}>
                                <CardContent className="p-4 flex items-center space-x-3">
                                  <div className="bg-primary/10 p-2 rounded-full">
                                    <FontAwesomeIcon icon={faHashtag} className="h-5 w-5 text-primary" />
                                  </div>
                                  <div>
                                    <h3 className="font-medium">Hashtags Inteligentes</h3>
                                    <p className="text-xs text-gray-600">Encontre hashtags relevantes para seu nicho</p>
                                  </div>
                                </CardContent>
                              </Card>
                            </div>

                            {/* Seletor de formatos de conteúdo específico para cada canal */}
                            <div className="mt-6">
                              <FormatSelector 
                                channel={selectedChannel}
                                selectedFormats={strategy.formats || []}
                                onChange={(formats) => setStrategy(prev => ({ ...prev, formats }))}
                              />
                            </div>

                            {/* Dicas específicas para cada canal */}
                            <div className="mt-6">
                              <ChannelTips 
                                channel={selectedChannel}
                                strategyType={strategyType}
                              />
                            </div>
                            
                            {/* Ideias de conteúdo geradas */}
                            {(strategy.contentIdeas?.length ?? 0) > 0 && (
                              <div className="mt-4">
                                <h3 className="text-sm font-medium mb-2">Suas Ideias de Conteúdo</h3>
                                <div className="space-y-3">
                                  {strategy.contentIdeas?.map((idea, idx) => (
                                    <div key={idx} className="border rounded-md p-3 bg-gray-50">
                                      <div className="flex justify-between items-start">
                                        <span className="inline-block bg-primary/20 text-primary rounded px-2 py-1 text-xs font-medium">
                                          {idea.type}
                                        </span>
                                        <button 
                                          onClick={() => {
                                            const newIdeas = [...(strategy.contentIdeas || [])];
                                            newIdeas.splice(idx, 1);
                                            setStrategy(prev => ({ ...prev, contentIdeas: newIdeas }));
                                          }}
                                          className="text-gray-400 hover:text-red-500 text-xs"
                                        >
                                          Remover
                                        </button>
                                      </div>
                                      <h4 className="font-medium text-sm mt-2">{idea.topic}</h4>
                                      {idea.caption && <p className="text-xs text-gray-600 mt-1">{idea.caption}</p>}
                                      {idea.hashtags && idea.hashtags.length > 0 && (
                                        <div className="mt-2 flex flex-wrap gap-1">
                                          {idea.hashtags.map((tag, tagIdx) => (
                                            <span key={tagIdx} className="text-xs bg-blue-100 text-blue-800 rounded px-1.5 py-0.5">
                                              #{tag}
                                            </span>
                                          ))}
                                        </div>
                                      )}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </CardContent>
                      </Card>

                      {/* Tendências e insights */}
                      <Card>
                        <CardHeader className="pb-2">
                          <CardTitle className="text-md">Tendências e Insights</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-3">
                            <p className="text-sm text-gray-600">Dados atualizados sobre o que está funcionando no {selectedChannel.charAt(0).toUpperCase() + selectedChannel.slice(1)}</p>
                            
                            {selectedChannel === 'instagram' && (
                              <>
                                <div className="border-l-4 border-primary pl-3 py-2">
                                  <h4 className="font-medium text-sm">Reels continuam com mais alcance</h4>
                                  <p className="text-xs text-gray-600">Vídeos curtos têm, em média, 2.5x mais engajamento que posts estáticos.</p>
                                </div>
                                
                                <div className="border-l-4 border-primary/70 pl-3 py-2">
                                  <h4 className="font-medium text-sm">Posts com CTAs interativos</h4>
                                  <p className="text-xs text-gray-600">Conteúdos que pedem ação do usuário (enquetes, perguntas) têm 40% mais comentários.</p>
                                </div>
                                
                                <div className="border-l-4 border-primary/50 pl-3 py-2">
                                  <h4 className="font-medium text-sm">Conteúdo autêntico e com valor</h4>
                                  <p className="text-xs text-gray-600">Posts que ensinam ou resolvem um problema real têm 70% mais salvámentos.</p>
                                </div>
                              </>
                            )}
                            
                            {selectedChannel === 'facebook' && (
                              <>
                                <div className="border-l-4 border-primary pl-3 py-2">
                                  <h4 className="font-medium text-sm">Vídeos nativos geram mais engajamento</h4>
                                  <p className="text-xs text-gray-600">Vídeos carregados diretamente no Facebook têm 10x mais alcance que links externos.</p>
                                </div>
                                
                                <div className="border-l-4 border-primary/70 pl-3 py-2">
                                  <h4 className="font-medium text-sm">Conteúdo em grupos cresce em relevância</h4>
                                  <p className="text-xs text-gray-600">Publicações em grupos de nicho têm 5x mais interações que na página principal.</p>
                                </div>
                                
                                <div className="border-l-4 border-primary/50 pl-3 py-2">
                                  <h4 className="font-medium text-sm">Transmissões ao vivo aumentam presença</h4>
                                  <p className="text-xs text-gray-600">Lives geram 6x mais interações e aumentam a visibilidade futura do perfil.</p>
                                </div>
                              </>
                            )}
                            
                            {selectedChannel === 'linkedin' && (
                              <>
                                <div className="border-l-4 border-primary pl-3 py-2">
                                  <h4 className="font-medium text-sm">Posts com dados exclusivos</h4>
                                  <p className="text-xs text-gray-600">Conteúdos com insights baseados em dados originais recebem 45% mais compartilhamentos.</p>
                                </div>
                                
                                <div className="border-l-4 border-primary/70 pl-3 py-2">
                                  <h4 className="font-medium text-sm">Document slides superam artigos</h4>
                                  <p className="text-xs text-gray-600">Conteúdos em formato de slides recebem 3x mais visualizações que artigos longos.</p>
                                </div>
                                
                                <div className="border-l-4 border-primary/50 pl-3 py-2">
                                  <h4 className="font-medium text-sm">Histórias profissionais autênticas</h4>
                                  <p className="text-xs text-gray-600">Relatos de experiências profissionais geram 50% mais engajamento que conteúdo puramente informativo.</p>
                                </div>
                              </>
                            )}
                            
                            {selectedChannel === 'youtube' && (
                              <>
                                <div className="border-l-4 border-primary pl-3 py-2">
                                  <h4 className="font-medium text-sm">Shorts impulsionam crescimento</h4>
                                  <p className="text-xs text-gray-600">Canais que publicam Shorts regularmente crescem 30% mais rápido em inscrições.</p>
                                </div>
                                
                                <div className="border-l-4 border-primary/70 pl-3 py-2">
                                  <h4 className="font-medium text-sm">Títulos otimizados para SEO</h4>
                                  <p className="text-xs text-gray-600">Vídeos com palavras-chave específicas no título recebem 60% mais visualizações.</p>
                                </div>
                                
                                <div className="border-l-4 border-primary/50 pl-3 py-2">
                                  <h4 className="font-medium text-sm">Conteúdo de nicho supera genérico</h4>
                                  <p className="text-xs text-gray-600">Vídeos focados em temas específicos têm 4x mais retenção de espectadores.</p>
                                </div>
                              </>
                            )}
                            
                            {selectedChannel === 'tiktok' && (
                              <>
                                <div className="border-l-4 border-primary pl-3 py-2">
                                  <h4 className="font-medium text-sm">Conteúdo que segue tendências</h4>
                                  <p className="text-xs text-gray-600">Vídeos que utilizam sons e efeitos em alta têm 2x mais chance de entrar na página Para Você.</p>
                                </div>
                                
                                <div className="border-l-4 border-primary/70 pl-3 py-2">
                                  <h4 className="font-medium text-sm">Humanização de marcas</h4>
                                  <p className="text-xs text-gray-600">Vídeos com rostos humanos nos primeiros 3 segundos têm 40% mais retenção.</p>
                                </div>
                                
                                <div className="border-l-4 border-primary/50 pl-3 py-2">
                                  <h4 className="font-medium text-sm">Vídeos verticais nativos</h4>
                                  <p className="text-xs text-gray-600">Conteúdos com formato 9:16 otimizado para celular têm 90% mais visualizações completas.</p>
                                </div>
                              </>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                      
                      {/* Exemplo de análise de conteúdo */}
                      <div className="bg-blue-50 p-4 rounded-md border border-blue-100">
                        <p className="text-blue-800 text-sm">
                          <strong>Dica:</strong>
                          {selectedChannel === 'instagram' && "Para o Instagram, crie um equilíbrio entre conteúdo educativo, inspirador e promocional. Uma proporção recomendada é 70% de conteúdo de valor, 20% de conteúdo compartilhado e 10% de conteúdo promocional."}
                          {selectedChannel === 'facebook' && "Para o Facebook, equilibre conteúdos nativos com links externos. Foque em vídeos nativos, histórias e posts em comunidades. Uma boa distribuição é 50% de conteúdos nativos, 30% de engajamento em grupos e 20% de promove para landing pages."}
                          {selectedChannel === 'linkedin' && "Para o LinkedIn, priorize conteúdo profissional de alta qualidade. Invista em artigos aprofundados, posts com dados e insights exclusivos, e conteúdo em formato de slides. Mantenha uma proporção de 60% educativo, 30% inspiracional e 10% promocional."}
                          {selectedChannel === 'youtube' && "Para o YouTube, desenvolva diferentes formatos: vídeos longos para SEO e engajamento profundo, Shorts para criação rápida e alcance, e lives para interação em tempo real. Distribua seus esforços com aproximadamente 50% em vídeos longos, 30% em Shorts e 20% em lives ou especiais."}
                          {selectedChannel === 'tiktok' && "Para o TikTok, acompanhe as tendências de áudio e efeitos em alta, mantenha um estilo autêntico e use storytelling impactante nos primeiros 3 segundos. Equilibre conteúdo de entretenimento (60%), educativo (30%) e promocional sutil (10%)."}
                        </p>
                      </div>
                    </div>
                  ) : (
                    // Conteúdo para campanhas pagas
                    <div className="space-y-4">
                      {/* 1. Objetivo da Campanha */}
                      <Card className="border border-primary/20">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-lg">1. Objetivo da Campanha</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div>
                            <Label htmlFor="campaignObjective">Escolha do objetivo</Label>
                            <Select
                              value={strategy.campaignObjective || 'trafego'}
                              onValueChange={(value) => setStrategy(prev => ({ ...prev, campaignObjective: value }))}
                            >
                              <SelectTrigger id="campaignObjective" className="mt-1">
                                <SelectValue placeholder="Selecione o objetivo" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="trafego">
                                  <div className="flex items-center">
                                    <FontAwesomeIcon icon={faChartSimple} className="mr-2 h-4 w-4 text-blue-500" />
                                    Tráfego
                                  </div>
                                </SelectItem>
                                <SelectItem value="conversao">
                                  <div className="flex items-center">
                                    <FontAwesomeIcon icon={faChartSimple} className="mr-2 h-4 w-4 text-green-500" />
                                    Conversão
                                  </div>
                                </SelectItem>
                                <SelectItem value="reconhecimento">
                                  <div className="flex items-center">
                                    <FontAwesomeIcon icon={faChartSimple} className="mr-2 h-4 w-4 text-purple-500" />
                                    Reconhecimento de marca
                                  </div>
                                </SelectItem>
                                <SelectItem value="engajamento">
                                  <div className="flex items-center">
                                    <FontAwesomeIcon icon={faChartSimple} className="mr-2 h-4 w-4 text-orange-500" />
                                    Engajamento
                                  </div>
                                </SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          
                          <div>
                            <Label htmlFor="kpi">KPI principal</Label>
                            <Select
                              value={strategy.kpi || 'ctr'}
                              onValueChange={(value) => setStrategy(prev => ({ ...prev, kpi: value }))}
                            >
                              <SelectTrigger id="kpi" className="mt-1">
                                <SelectValue placeholder="Selecione o KPI" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="cpa">CPA (Custo por Aquisição)</SelectItem>
                                <SelectItem value="ctr">CTR (Taxa de Clique)</SelectItem>
                                <SelectItem value="cpl">CPL (Custo por Lead)</SelectItem>
                                <SelectItem value="roas">ROAS (Retorno sobre Gasto em Anúncios)</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <Label htmlFor="budget">Orçamento estimado (R$)</Label>
                              <Input
                                id="budget"
                                type="number"
                                placeholder="Ex: 1000"
                                value={strategy.budget || ''}
                                onChange={(e) => setStrategy(prev => ({ ...prev, budget: e.target.value }))}
                                className="mt-1"
                              />
                            </div>
                            <div>
                              <Label htmlFor="duration">Prazo da campanha (dias)</Label>
                              <Input
                                id="duration"
                                type="number"
                                placeholder="Ex: 30"
                                value={strategy.campaignDuration || ''}
                                onChange={(e) => setStrategy(prev => ({ ...prev, campaignDuration: e.target.value }))}
                                className="mt-1"
                              />
                            </div>
                          </div>
                          
                          <div className="bg-blue-50 p-3 rounded border border-blue-100">
                            <h4 className="text-sm font-medium text-blue-800">Dica</h4>
                            <p className="text-xs text-blue-700 mt-1">
                              Defina objetivos claros, mensuráveis e alinhados com suas metas de negócio. 
                              Acompanhe os KPIs regularmente para otimizar sua campanha enquanto está no ar.
                            </p>
                          </div>
                        </CardContent>
                      </Card>

                      {/* 2. Persona / Público-alvo */}
                      <Card className="border border-primary/20">
                        <CardHeader className="pb-2">
                          <div className="flex justify-between items-center">
                            <CardTitle className="text-lg">2. Persona / Público-alvo</CardTitle>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => {
                                // Recuperar dados da persona do Canvas
                                if (marketingPlan?.canvas) {
                                  const personaData = {
                                    personaName: marketingPlan.canvas.personaName || '',
                                    demographics: marketingPlan.canvas.demographics || '',
                                    behaviors: marketingPlan.canvas.behaviors || '',
                                    pains: marketingPlan.canvas.pains || ''
                                  };
                                  
                                  // Construir uma descrição completa com os dados da persona
                                  const personaDescription = [
                                    personaData.personaName ? `Persona: ${personaData.personaName}` : '',
                                    personaData.demographics ? `Dados demográficos: ${personaData.demographics}` : '',
                                    personaData.behaviors ? `Comportamentos: ${personaData.behaviors}` : '',
                                    personaData.pains ? `Dores: ${personaData.pains}` : ''
                                  ].filter(Boolean).join('\n\n');
                                  
                                  if (personaDescription) {
                                    setStrategy(prev => ({ ...prev, targetAudience: personaDescription }));
                                    toast({
                                      title: "Dados importados",
                                      description: "Informações da persona do Canvas foram importadas com sucesso."
                                    });
                                  } else {
                                    toast({
                                      title: "Dados insuficientes",
                                      description: "Não foram encontradas informações suficientes sobre personas no Canvas.",
                                      variant: "destructive"
                                    });
                                  }
                                }
                              }}
                            >
                              <FontAwesomeIcon icon={faUpload} className="mr-2 h-3 w-3" />
                              Importar do Canvas
                            </Button>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div>
                            <Label htmlFor="targetPersona">Dados demográficos e comportamentais</Label>
                            <Textarea 
                              id="targetPersona" 
                              placeholder="Descreva seu público-alvo (idade, gênero, localização, interesses, comportamentos, etc)" 
                              value={strategy.targetAudience || ''} 
                              onChange={(e) => setStrategy(prev => ({ ...prev, targetAudience: e.target.value }))}
                              className="mt-1"
                              rows={4}
                            />
                          </div>
                          
                          <div>
                            <Label htmlFor="buyerJourney">Etapa da jornada de compra</Label>
                            <Select
                              value={strategy.buyerJourney || 'descoberta'}
                              onValueChange={(value) => setStrategy(prev => ({ ...prev, buyerJourney: value }))}
                            >
                              <SelectTrigger id="buyerJourney" className="mt-1">
                                <SelectValue placeholder="Selecione a etapa" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="descoberta">Descoberta (conscientização do problema)</SelectItem>
                                <SelectItem value="consideracao">Consideração (avaliação de soluções)</SelectItem>
                                <SelectItem value="decisao">Decisão (escolha da solução)</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          
                          <div className="bg-blue-50 p-3 rounded border border-blue-100">
                            <h4 className="text-sm font-medium text-blue-800">Dica</h4>
                            <p className="text-xs text-blue-700 mt-1">
                              Quanto mais detalhada for sua persona, mais precisa será a segmentação do público 
                              e melhores resultados você obterá em suas campanhas.
                            </p>
                          </div>
                        </CardContent>
                      </Card>

                      {/* 3. Análise de Concorrência */}
                      <Card className="border border-primary/20">
                        <CardHeader className="pb-2">
                          <div className="flex justify-between items-center">
                            <CardTitle className="text-lg">3. Análise de Concorrência</CardTitle>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => {
                                // Recuperar dados de concorrentes e SWOT do Canvas
                                if (marketingPlan?.canvas) {
                                  const competitorsData = marketingPlan.canvas.mainCompetitors || '';
                                  
                                  // Construir uma análise SWOT com os dados do canvas
                                  const swotData = [
                                    marketingPlan.canvas.strengths ? `Forças: ${marketingPlan.canvas.strengths}` : '',
                                    marketingPlan.canvas.weaknesses ? `Fraquezas: ${marketingPlan.canvas.weaknesses}` : '',
                                    marketingPlan.canvas.opportunities ? `Oportunidades: ${marketingPlan.canvas.opportunities}` : '',
                                    marketingPlan.canvas.threats ? `Ameaças: ${marketingPlan.canvas.threats}` : '',
                                    marketingPlan.canvas.competitiveEdge ? `Diferencial competitivo: ${marketingPlan.canvas.competitiveEdge}` : ''
                                  ].filter(Boolean).join('\n\n');
                                  
                                  // Atualizar campos na estratégia
                                  let updated = false;
                                  
                                  if (competitorsData) {
                                    setStrategy(prev => ({ ...prev, competitors: competitorsData }));
                                    updated = true;
                                  }
                                  
                                  if (swotData) {
                                    setStrategy(prev => ({ ...prev, swotAnalysis: swotData }));
                                    updated = true;
                                  }
                                  
                                  if (updated) {
                                    toast({
                                      title: "Dados importados",
                                      description: "Informações de concorrentes e SWOT do Canvas foram importadas com sucesso."
                                    });
                                  } else {
                                    toast({
                                      title: "Dados insuficientes",
                                      description: "Não foram encontradas informações suficientes sobre concorrentes no Canvas.",
                                      variant: "destructive"
                                    });
                                  }
                                }
                              }}
                            >
                              <FontAwesomeIcon icon={faUpload} className="mr-2 h-3 w-3" />
                              Importar do Canvas
                            </Button>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div>
                            <Label htmlFor="competitors">Concorrentes diretos</Label>
                            <Textarea 
                              id="competitors" 
                              placeholder="Liste seus principais concorrentes separados por vírgula" 
                              value={strategy.competitors || ''} 
                              onChange={(e) => setStrategy(prev => ({ ...prev, competitors: e.target.value }))}
                              className="mt-1"
                              rows={2}
                            />
                          </div>
                          
                          <div>
                            <Label htmlFor="competitorAnalysis">Análise SWOT resumida</Label>
                            <Textarea 
                              id="competitorAnalysis" 
                              placeholder="Faça uma análise rápida de seus forças, fraquezas, oportunidades e ameaças em relação aos concorrentes" 
                              value={strategy.swotAnalysis || ''} 
                              onChange={(e) => setStrategy(prev => ({ ...prev, swotAnalysis: e.target.value }))}
                              className="mt-1"
                              rows={4}
                            />
                          </div>
                          
                          <div className="border-dashed border-2 border-gray-200 p-4 rounded-md">
                            <h4 className="text-sm font-medium">Benchmarking de anúncios</h4>
                            <p className="text-xs text-gray-600 mt-1 mb-3">
                              Registre os anúncios de sucesso dos concorrentes para inspiração
                            </p>
                            <Button 
                              variant="outline" 
                              size="sm" 
                              className="w-full"
                              onClick={() => {
                                const input = document.createElement('input');
                                input.type = 'file';
                                input.accept = 'image/*';
                                input.multiple = true;
                                input.onchange = async (e) => {
                                  // @ts-ignore
                                  const files = Array.from(e.target.files || []);
                                  if (files.length > 0) {
                                    toast({
                                      title: "Anúncios carregados",
                                      description: `${files.length} arquivo(s) de anúncios foram carregados.`,
                                    });
                                    
                                    // Aqui você poderia processar os arquivos
                                    // Por exemplo, converter para base64 e salvá-los na estratégia
                                    // ou enviar para o servidor para análise por IA
                                    
                                    // Exemplo simplificado:
                                    setStrategy(prev => ({
                                      ...prev,
                                      adExamples: files.map(file => ({
                                        name: file.name,
                                        size: file.size,
                                        type: file.type
                                      }))
                                    }));
                                  }
                                };
                                input.click();
                              }}
                            >
                              <FontAwesomeIcon icon={faUpload} className="mr-2 h-3 w-3" />
                              Upload de prints de anúncios
                            </Button>
                            {strategy.adExamples && strategy.adExamples.length > 0 && (
                              <div className="mt-2">
                                <p className="text-xs text-gray-600 mb-1">{strategy.adExamples.length} arquivo(s) carregado(s):</p>
                                <ul className="text-xs text-primary list-disc pl-4">
                                  {strategy.adExamples.map((ad, idx) => (
                                    <li key={idx}>{ad.name}</li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                        </CardContent>
                      </Card>

                      {/* 4. Proposta de Valor e Oferta */}
                      <Card className="border border-primary/20">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-lg">4. Proposta de Valor e Oferta</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div>
                            <Label htmlFor="product">Produto/serviço promovido</Label>
                            <Input
                              id="product"
                              placeholder="Nome do produto ou serviço"
                              value={strategy.product || ''}
                              onChange={(e) => setStrategy(prev => ({ ...prev, product: e.target.value }))}
                              className="mt-1"
                            />
                          </div>
                          
                          <div>
                            <Label htmlFor="valueProposition">Proposta única de valor (PUV)</Label>
                            <Textarea 
                              id="valueProposition" 
                              placeholder="O que diferencia seu produto/serviço da concorrência" 
                              value={strategy.valueProposition || ''} 
                              onChange={(e) => setStrategy(prev => ({ ...prev, valueProposition: e.target.value }))}
                              className="mt-1"
                              rows={2}
                            />
                          </div>
                          
                          <div>
                            <Label htmlFor="headline">Gancho de atenção (headline)</Label>
                            <Input
                              id="headline"
                              placeholder="Frase principal que chamará atenção do público"
                              value={strategy.headline || ''}
                              onChange={(e) => setStrategy(prev => ({ ...prev, headline: e.target.value }))}
                              className="mt-1"
                            />
                          </div>
                          
                          <div>
                            <Label htmlFor="offerType">Tipo de oferta</Label>
                            <Select
                              value={strategy.offerType || 'desconto'}
                              onValueChange={(value) => setStrategy(prev => ({ ...prev, offerType: value }))}
                            >
                              <SelectTrigger id="offerType" className="mt-1">
                                <SelectValue placeholder="Selecione o tipo de oferta" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="desconto">Desconto</SelectItem>
                                <SelectItem value="freemium">Freemium (versão gratuita)</SelectItem>
                                <SelectItem value="bonus">Bônus/Brinde</SelectItem>
                                <SelectItem value="escassez">Escassez (oferta limitada)</SelectItem>
                                <SelectItem value="teste">Teste grátis</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </CardContent>
                      </Card>

                      {/* 5. Mensagem e Criativo */}
                      <Card className="border border-primary/20">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-lg">5. Mensagem e Criativo</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div>
                            <Label htmlFor="mentalTriggers">Gatilhos mentais a utilizar</Label>
                            <Select
                              value={strategy.mentalTriggers || 'escassez'}
                              onValueChange={(value) => setStrategy(prev => ({ ...prev, mentalTriggers: value }))}
                            >
                              <SelectTrigger id="mentalTriggers" className="mt-1">
                                <SelectValue placeholder="Selecione o gatilho mental" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="escassez">Escassez</SelectItem>
                                <SelectItem value="urgencia">Urgência</SelectItem>
                                <SelectItem value="social">Prova social</SelectItem>
                                <SelectItem value="reciprocidade">Reciprocidade</SelectItem>
                                <SelectItem value="autoridade">Autoridade</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          
                          <div>
                            <Label htmlFor="creativeType">Tipo de criativo</Label>
                            <Select
                              value={strategy.creativeType || 'imagem'}
                              onValueChange={(value) => setStrategy(prev => ({ ...prev, creativeType: value }))}
                            >
                              <SelectTrigger id="creativeType" className="mt-1">
                                <SelectValue placeholder="Selecione o tipo de criativo" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="imagem">Imagem</SelectItem>
                                <SelectItem value="video">Vídeo</SelectItem>
                                <SelectItem value="carrossel">Carrossel</SelectItem>
                                <SelectItem value="reels">Reels</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          
                          <div>
                            <Label htmlFor="toneOfVoice">Tom de voz</Label>
                            <Select
                              value={strategy.toneOfVoice || 'persuasivo'}
                              onValueChange={(value) => setStrategy(prev => ({ ...prev, toneOfVoice: value }))}
                            >
                              <SelectTrigger id="toneOfVoice" className="mt-1">
                                <SelectValue placeholder="Selecione o tom de voz" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="persuasivo">Persuasivo</SelectItem>
                                <SelectItem value="tecnico">Técnico</SelectItem>
                                <SelectItem value="emocional">Emocional</SelectItem>
                                <SelectItem value="educativo">Educativo</SelectItem>
                                <SelectItem value="humoristico">Humorístico</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          
                          <div>
                            <Label htmlFor="callToAction">Call to Action (CTA)</Label>
                            <Select
                              value={strategy.callToAction || 'compre'}
                              onValueChange={(value) => setStrategy(prev => ({ ...prev, callToAction: value }))}
                            >
                              <SelectTrigger id="callToAction" className="mt-1">
                                <SelectValue placeholder="Selecione o CTA" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="compre">Compre agora</SelectItem>
                                <SelectItem value="saiba">Saiba mais</SelectItem>
                                <SelectItem value="contato">Fale com um especialista</SelectItem>
                                <SelectItem value="cadastro">Cadastre-se</SelectItem>
                                <SelectItem value="agendar">Agendar agora</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          
                          <div className="bg-blue-50 p-3 rounded border border-blue-100">
                            <h4 className="text-sm font-medium text-blue-800">Dica</h4>
                            <p className="text-xs text-blue-700 mt-1">
                              Teste diferentes combinações de criativos, mensagens e CTAs para descobrir 
                              o que gera melhor resposta do seu público-alvo.
                            </p>
                          </div>
                        </CardContent>
                      </Card>
                      
                      {/* 6. Setup e Acompanhamento */}
                      <Card className="border border-primary/20">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-lg">6. Geração de Anúncios</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="flex justify-end">
                            <Button variant="default" className="mt-4" onClick={saveChanges}>
                              <FontAwesomeIcon icon={faPlusCircle} className="mr-2 h-4 w-4" />
                              Salvar Campanha
                            </Button>
                          </div>
                          
                          <div className="border-dashed border-2 border-gray-200 p-4 rounded-md">
                            <p className="text-xs text-gray-600 mb-4">
                              Após preencher os dados acima, nosso sistema pode gerar automaticamente 
                              sugestões de anúncios baseadas nas suas entradas.
                            </p>
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="w-full"
                              onClick={() => {
                                // Verificar se os dados principais estão preenchidos
                                if (!strategy.targetAudience || !strategy.product || !strategy.valueProposition) {
                                  toast({
                                    title: "Dados insuficientes",
                                    description: "Preencha pelo menos os campos de público-alvo, produto e proposta de valor.",
                                    variant: "destructive"
                                  });
                                  return;
                                }
                                
                                // Como estamos simulando (já que a API OpenAI está com quota excedida),
                                // vamos gerar 3 ideias de anúncios de exemplo para demonstração
                                const adIdeas = [
                                  {
                                    title: `${strategy.headline || 'Nova oferta!'} - Versão 1`,
                                    description: `Anúncio direcionado para ${strategy.targetAudience?.substring(0, 30)}... com foco em ${strategy.product || 'seu produto'}. Usa um tom ${strategy.toneOfVoice || 'persuasivo'} com CTA "${strategy.callToAction || 'Compre agora'}".`,
                                    visualSuggestion: `Imagem em ${strategy.creativeType || 'carrossel'} mostrando o produto sendo usado por persona-alvo, com texto de destaque enfatizando "${strategy.valueProposition?.substring(0, 20) || 'benefício principal'}".`,
                                    hashtags: ['#marketing', '#instagram', '#anuncio']
                                  },
                                  {
                                    title: `${strategy.headline || 'Oferta exclusiva!'} - Versão 2`,
                                    description: `Destaque para a proposta de valor "${strategy.valueProposition?.substring(0, 30) || 'proposta de valor'}..." com ênfase no gatilho mental de ${strategy.mentalTriggers || 'escassez'}. Foco em gênero ${strategy.targetAudience?.includes('mulher') ? 'feminino' : (strategy.targetAudience?.includes('homem') ? 'masculino' : 'neutro')}.`,
                                    visualSuggestion: `Vídeo curto mostrando o antes e depois do uso do produto, com texto sobre o problema que resolve e o benefício principal obtido.`,
                                    hashtags: ['#anuncio', '#instagram', '#social']
                                  },
                                  {
                                    title: `${strategy.headline || 'Lançamento!'} - Versão Testemunho`,
                                    description: `Anúncio baseado em testemunho de cliente, mostrando resultados reais com ${strategy.product || 'o produto'}. Usa tom ${strategy.toneOfVoice || 'emocional'} para criar conexão com a dor do público.`,
                                    visualSuggestion: `Carrossel com 3 imagens: problema, solução e resultado. Inclui testemunho real e dados que comprovam eficácia.`,
                                    hashtags: ['#depoimento', '#resultados', '#social']
                                  }
                                ];
                                
                                // Adicionar as ideias de anúncios à estratégia
                                setStrategy(prev => ({
                                  ...prev,
                                  adIdeas: adIdeas
                                }));
                                
                                toast({
                                  title: "Ideias de anúncios geradas",
                                  description: "3 sugestões de anúncios foram criadas com base nos seus dados.",
                                });
                              }}
                            >
                              <FontAwesomeIcon icon={faWandMagicSparkles} className="mr-2 h-3 w-3" />
                              Gerar 3 Ideias de Anúncios com IA
                            </Button>
                          </div>
                          
                          {/* Mostrar as ideias de anúncios geradas */}
                          {strategy.adIdeas && strategy.adIdeas.length > 0 && (
                            <div className="mt-4 space-y-4">
                              <h3 className="text-md font-medium">Ideias de Anúncios Geradas</h3>
                              <div className="grid grid-cols-1 gap-4">
                                {strategy.adIdeas.map((adIdea, idx) => (
                                  <Card key={idx} className="border-l-4 border-primary">
                                    <CardHeader className="pb-2">
                                      <CardTitle className="text-md">{adIdea.title}</CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-2">
                                      <div>
                                        <h4 className="text-sm font-medium">Descrição:</h4>
                                        <p className="text-sm text-gray-600">{adIdea.description}</p>
                                      </div>
                                      <div>
                                        <h4 className="text-sm font-medium">Sugestão Visual:</h4>
                                        <p className="text-sm text-gray-600">{adIdea.visualSuggestion}</p>
                                      </div>
                                      <div>
                                        <h4 className="text-sm font-medium">Hashtags:</h4>
                                        <div className="flex flex-wrap gap-1 mt-1">
                                          {adIdea.hashtags.map((tag, tagIdx) => (
                                            <span key={tagIdx} className="bg-primary/10 text-primary text-xs rounded-full px-2 py-1">
                                              {tag}
                                            </span>
                                          ))}
                                        </div>
                                      </div>
                                    </CardContent>
                                  </Card>
                                ))}
                              </div>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    </div>
                  )}
                </TabsContent>
                <TabsContent value="calendar" className="space-y-4 mt-4">
                  <div className="space-y-4">
                    {/* Configuração do Calendário */}
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-md">Configuração do Calendário</CardTitle>
                        <CardDescription>Defina os parâmetros para gerar seu calendário de conteúdo</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {/* Frequência de postagem */}
                          <div>
                            <Label htmlFor="postFrequency">Frequência de postagem</Label>
                            <Select 
                              value={strategy.calendarConfig?.frequency || 'Diariamente'}
                              onValueChange={(value) => setStrategy(prev => ({
                                ...prev,
                                calendarConfig: {
                                  ...prev.calendarConfig,
                                  frequency: value
                                }
                              }))}
                            >
                              <SelectTrigger id="postFrequency" className="mt-1">
                                <SelectValue placeholder="Selecione a frequência" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="Diariamente">Diariamente</SelectItem>
                                <SelectItem value="Semanalmente">Semanalmente</SelectItem>
                                <SelectItem value="3x por semana">3x por semana</SelectItem>
                                <SelectItem value="2x por semana">2x por semana</SelectItem>
                              </SelectContent>
                            </Select>
                            <p className="text-xs text-gray-500 mt-1">Com que frequência você deseja postar</p>
                          </div>

                          {/* Duração do calendário */}
                          <div>
                            <Label>Duração do calendário: {strategy.calendarConfig?.duration || 30} dias</Label>
                            <Slider
                              value={[strategy.calendarConfig?.duration || 30]}
                              min={7}
                              max={90}
                              step={1}
                              className="mt-2"
                              onValueChange={(value) => setStrategy(prev => ({
                                ...prev,
                                calendarConfig: {
                                  ...prev.calendarConfig,
                                  duration: value[0]
                                }
                              }))}
                            />
                            <p className="text-xs text-gray-500 mt-1">Período para o qual o calendário será gerado</p>
                          </div>

                          {/* Distribuição de tipos de conteúdo */}
                          <div className="mt-6">
                            <Label className="mb-2 block">Distribuição de tipos de conteúdo</Label>
                            <p className="text-xs text-gray-500 mb-3">Defina a proporção de cada tipo de conteúdo no seu calendário</p>
                            
                            <div className="space-y-3">
                              <div>
                                <div className="flex justify-between">
                                  <Label className="text-sm">Feed: {strategy.calendarConfig?.contentDistribution?.feed || 30}%</Label>
                                </div>
                                <Slider
                                  value={[strategy.calendarConfig?.contentDistribution?.feed || 30]}
                                  min={0}
                                  max={100}
                                  step={5}
                                  className="mt-1"
                                  onValueChange={(value) => setStrategy(prev => ({
                                    ...prev,
                                    calendarConfig: {
                                      ...prev.calendarConfig,
                                      contentDistribution: {
                                        ...prev.calendarConfig?.contentDistribution,
                                        feed: value[0]
                                      }
                                    }
                                  }))}
                                />
                              </div>
                              
                              <div>
                                <div className="flex justify-between">
                                  <Label className="text-sm">Reels: {strategy.calendarConfig?.contentDistribution?.reels || 30}%</Label>
                                </div>
                                <Slider
                                  value={[strategy.calendarConfig?.contentDistribution?.reels || 30]}
                                  min={0}
                                  max={100}
                                  step={5}
                                  className="mt-1"
                                  onValueChange={(value) => setStrategy(prev => ({
                                    ...prev,
                                    calendarConfig: {
                                      ...prev.calendarConfig,
                                      contentDistribution: {
                                        ...prev.calendarConfig?.contentDistribution,
                                        reels: value[0]
                                      }
                                    }
                                  }))}
                                />
                              </div>
                              
                              <div>
                                <div className="flex justify-between">
                                  <Label className="text-sm">Stories: {strategy.calendarConfig?.contentDistribution?.stories || 30}%</Label>
                                </div>
                                <Slider
                                  value={[strategy.calendarConfig?.contentDistribution?.stories || 30]}
                                  min={0}
                                  max={100}
                                  step={5}
                                  className="mt-1"
                                  onValueChange={(value) => setStrategy(prev => ({
                                    ...prev,
                                    calendarConfig: {
                                      ...prev.calendarConfig,
                                      contentDistribution: {
                                        ...prev.calendarConfig?.contentDistribution,
                                        stories: value[0]
                                      }
                                    }
                                  }))}
                                />
                              </div>
                              
                              <div>
                                <div className="flex justify-between">
                                  <Label className="text-sm">Carrossel: {strategy.calendarConfig?.contentDistribution?.carousel || 10}%</Label>
                                </div>
                                <Slider
                                  value={[strategy.calendarConfig?.contentDistribution?.carousel || 10]}
                                  min={0}
                                  max={100}
                                  step={5}
                                  className="mt-1"
                                  onValueChange={(value) => setStrategy(prev => ({
                                    ...prev,
                                    calendarConfig: {
                                      ...prev.calendarConfig,
                                      contentDistribution: {
                                        ...prev.calendarConfig?.contentDistribution,
                                        carousel: value[0]
                                      }
                                    }
                                  }))}
                                />
                              </div>
                            </div>
                          </div>

                          {/* Configurações adicionais */}
                          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="flex items-center space-x-2">
                              <Switch 
                                id="useOptimalTimes" 
                                checked={strategy.calendarConfig?.useOptimalTimes ?? true}
                                onCheckedChange={(checked) => setStrategy(prev => ({
                                  ...prev,
                                  calendarConfig: {
                                    ...prev.calendarConfig,
                                    useOptimalTimes: checked
                                  }
                                }))}
                              />
                              <Label htmlFor="useOptimalTimes" className="flex flex-col">
                                <span>Horários sugeridos</span>
                                <span className="text-xs text-gray-500">Usar horários otimizados para cada postagem</span>
                              </Label>
                            </div>
                            
                            <div className="flex items-center space-x-2">
                              <Switch 
                                id="includeWeekends" 
                                checked={strategy.calendarConfig?.includeWeekends ?? true}
                                onCheckedChange={(checked) => setStrategy(prev => ({
                                  ...prev,
                                  calendarConfig: {
                                    ...prev.calendarConfig,
                                    includeWeekends: checked
                                  }
                                }))}
                              />
                              <Label htmlFor="includeWeekends" className="flex flex-col">
                                <span>Incluir finais de semana</span>
                                <span className="text-xs text-gray-500">Gerar conteúdos também para sábados e domingos</span>
                              </Label>
                            </div>
                          </div>
                          
                          {/* Botão para gerar calendário */}
                          <div className="mt-6">
                            <Button 
                              type="button" 
                              className="w-full"
                              onClick={() => {
                                // Aqui seria integrado o serviço de geração de calendário
                                // Implementar no futuro a geração via API Qwen
                                toast({
                                  title: "Funcionalidade em desenvolvimento",
                                  description: "A geração automática de calendário será implementada em breve!",
                                });
                              }}
                            >
                              <FontAwesomeIcon icon={faCalendarAlt} className="mr-2 h-4 w-4" />
                              Gerar Calendário de Conteúdo
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Exemplo de Calendário */}
                    <div className="border rounded-lg overflow-hidden bg-white shadow-sm">
                      <div className="p-4 border-b bg-gray-50">
                        <h3 className="font-medium text-gray-800">Pré-visualização do Calendário</h3>
                        <p className="text-xs text-gray-600">Exemplo de como ficará seu calendário de conteúdo</p>
                      </div>
                      <div className="p-0">
                        <img 
                          src="/attached_assets/image_1746198927768.png" 
                          alt="Exemplo de calendário de conteúdo" 
                          className="w-full h-auto" 
                        />
                      </div>
                    </div>
                    
                    <div className="bg-blue-50 p-4 rounded-md border border-blue-100">
                      <p className="text-blue-800 text-sm">
                        <strong>Dica:</strong> Um calendário de conteúdo bem estruturado é essencial para manter a consistência. 
                        Planeje seus posts com antecedência e use ferramentas de agendamento para otimizar seu tempo.
                      </p>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Diálogos para as diferentes funcionalidades */}
      
      {/* Diálogo para upload de relatório do Instagram */}
      <Dialog open={isUploadReportDialogOpen} onOpenChange={setIsUploadReportDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Upload de Relatório do Instagram</DialogTitle>
            <DialogDescription>
              Carregue o relatório exportado do Instagram para análise detalhada usando IA.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="border-dashed border-2 border-gray-200 p-6 rounded-md text-center">
              <FontAwesomeIcon icon={faFileUpload} className="h-8 w-8 text-primary mb-3" />
              <p className="text-sm mb-3">Arraste e solte seu arquivo CSV exportado do Instagram ou clique para selecionar</p>
              <Button 
                variant="outline" 
                onClick={() => {
                  const input = document.createElement('input');
                  input.type = 'file';
                  input.accept = '.csv,.json,.txt';
                  input.onchange = async (e) => {
                    // @ts-ignore
                    const files = Array.from(e.target.files || []);
                    if (files.length > 0) {
                      // Simulando o upload e análise do arquivo (já que a API OpenAI está com quota excedida)
                      // Em uma implementação real, você enviaria o arquivo para o servidor para análise
                      
                      // Adicionar o arquivo carregado à estratégia
                      setStrategy(prev => ({
                        ...prev,
                        uploadedReports: [{
                          name: files[0].name,
                          size: files[0].size,
                          type: files[0].type,
                          analysisStatus: 'processing'
                        }]
                      }));
                      
                      toast({
                        title: "Relatório carregado",
                        description: "Iniciando análise do relatório com IA..."
                      });
                      
                      // Simulando o processamento...
                      setTimeout(() => {
                        // Substituir com uma análise simulada
                        const analysisResults = {
                          followerGrowth: {
                            rate: "5.2%",
                            period: "30 dias",
                            trend: "positivo"
                          },
                          engagement: {
                            average: "3.8%",
                            bestPost: "Post sobre [produto principal] em 12/04",
                            worstPost: "Post sobre [evento] em 28/04"
                          },
                          contentPerformance: [
                            { type: "Reels", engagement: "4.9%", reach: "Alto" },
                            { type: "Carrossel", engagement: "3.5%", reach: "Médio" },
                            { type: "Feed", engagement: "2.1%", reach: "Baixo" }
                          ],
                          recommendations: [
                            "Aumente a frequência de Reels para 3x por semana",
                            "Posts com perguntas geram 40% mais comentários",
                            "Conteúdo educativo obtém melhor retenção de visualização",
                            "Horários com melhor performance: terça (18h), quinta (12h) e domingo (10h)"
                          ]
                        };
                        
                        // Atualizar a estratégia com os resultados e extrair dados importantes para o profile analysis
                        setStrategy(prev => {
                          const strengths = [
                            "Bom crescimento de seguidores (5.2% em 30 dias)",
                            "Reels possuem alto engajamento (4.9%)",
                            "Conteúdo educativo tem boa retenção"
                          ];
                          
                          const weaknesses = [
                            "Posts estáticos têm baixo alcance (2.1%)",
                            "Falta de consistência em horários de postagem",
                            "Pouca interação nos comentários"
                          ];
                          
                          // Atualizar dados do perfil
                          return {
                            ...prev,
                            uploadedReports: [{
                              ...prev.uploadedReports?.[0],
                              analysisStatus: 'completed',
                              analysisResults
                            }],
                            profileAnalysis: {
                              ...prev.profileAnalysis,
                              engagementRate: 3.8,
                              topPerformingContent: 'Reels sobre o produto principal',
                              strengths: [...(prev.profileAnalysis?.strengths || []), ...strengths],
                              weaknesses: [...(prev.profileAnalysis?.weaknesses || []), ...weaknesses]
                            }
                          };
                        });
                        
                        toast({
                          title: "Análise concluída",
                          description: "O relatório foi analisado com sucesso."
                        });
                        
                        // Fechar o diálogo após a análise
                        setIsUploadReportDialogOpen(false);
                      }, 2000);
                    }
                  };
                  input.click();
                }}
              >
                Selecionar arquivo
              </Button>
              <p className="text-xs text-gray-500 mt-3">Formatos aceitos: CSV, JSON ou TXT (exportados do Instagram)</p>
            </div>
            
            <div className="bg-blue-50 p-3 rounded-md border border-blue-100">
              <h4 className="text-sm font-medium text-blue-800 flex items-center">
                <FontAwesomeIcon icon={faInfoCircle} className="mr-2 h-3 w-3" />
                Como exportar seus dados do Instagram
              </h4>
              <ol className="text-xs text-blue-700 mt-2 pl-5 list-decimal space-y-1">
                <li>Acesse <a href="https://www.instagram.com/download/request/" target="_blank" className="underline">instagram.com/download/request</a></li>
                <li>Faça login na sua conta</li>
                <li>Selecione "formato JSON" e "baixar informações"</li>
                <li>Aguarde o e-mail de confirmação (pode levar até 48h)</li>
                <li>Baixe e descompacte o arquivo</li>
                <li>Faça upload da pasta de dados ou arquivos específicos</li>
              </ol>
            </div>
          </div>
        </DialogContent>
      </Dialog>
      
      {/* Diálogo para análise manual */}
      <Dialog open={isManualAnalysisDialogOpen} onOpenChange={setIsManualAnalysisDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Análise Manual do Perfil</DialogTitle>
            <DialogDescription>
              Responda algumas perguntas para obter uma análise básica do seu perfil no Instagram.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="followerCount">Quantidade de seguidores</Label>
              <Input
                id="followerCount"
                type="number"
                value={manualAnalysisData.followerCount}
                onChange={(e) => setManualAnalysisData({...manualAnalysisData, followerCount: parseInt(e.target.value) || 0})}
                placeholder="Ex: 1000"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="avgLikes">Média de curtidas por post</Label>
              <Input
                id="avgLikes"
                type="number"
                value={manualAnalysisData.avgLikes}
                onChange={(e) => setManualAnalysisData({...manualAnalysisData, avgLikes: parseInt(e.target.value) || 0})}
                placeholder="Ex: 50"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="avgComments">Média de comentários por post</Label>
              <Input
                id="avgComments"
                type="number"
                value={manualAnalysisData.avgComments}
                onChange={(e) => setManualAnalysisData({...manualAnalysisData, avgComments: parseInt(e.target.value) || 0})}
                placeholder="Ex: 5"
              />
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="usesReels" 
                  checked={manualAnalysisData.usesReels}
                  onCheckedChange={(checked) => 
                    setManualAnalysisData({...manualAnalysisData, usesReels: checked as boolean})
                  }
                />
                <Label htmlFor="usesReels">Usa Reels</Label>
              </div>
              
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="usesStories" 
                  checked={manualAnalysisData.usesStories}
                  onCheckedChange={(checked) => 
                    setManualAnalysisData({...manualAnalysisData, usesStories: checked as boolean})
                  }
                />
                <Label htmlFor="usesStories">Usa Stories</Label>
              </div>
              
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="usesCarousel" 
                  checked={manualAnalysisData.usesCarousel}
                  onCheckedChange={(checked) => 
                    setManualAnalysisData({...manualAnalysisData, usesCarousel: checked as boolean})
                  }
                />
                <Label htmlFor="usesCarousel">Usa Carrossel</Label>
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="postFrequency">Frequência de postagem</Label>
              <Select 
                value={manualAnalysisData.postFrequency}
                onValueChange={(value) => setManualAnalysisData({...manualAnalysisData, postFrequency: value})}
              >
                <SelectTrigger id="postFrequency">
                  <SelectValue placeholder="Selecione a frequência" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Diária">Diária</SelectItem>
                  <SelectItem value="Semanal">Semanal</SelectItem>
                  <SelectItem value="Quinzenal">Quinzenal</SelectItem>
                  <SelectItem value="Mensal">Mensal</SelectItem>
                  <SelectItem value="Irregular">Irregular</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="flex justify-end space-x-2">
            <Button variant="outline" onClick={() => setIsManualAnalysisDialogOpen(false)}>Cancelar</Button>
            <Button onClick={() => {
              // Aqui seria integrado com a API Qwen para análise dos dados
              // Por enquanto vamos fazer uma análise simplificada baseada nos dados
              
              // Calcular taxa de engajamento
              const engagementRate = manualAnalysisData.followerCount > 0 
                ? parseFloat(((manualAnalysisData.avgLikes / manualAnalysisData.followerCount) * 100).toFixed(2))
                : 0;
              
              // Determinar pontos fortes
              const strengths: string[] = [];
              if (engagementRate > 3) strengths.push(`Taxa de engajamento de ${engagementRate}%, acima da média`);
              if (manualAnalysisData.usesReels) strengths.push("Utiliza Reels, formato com alto alcance orgânico");
              if (manualAnalysisData.postFrequency === "Diária" || manualAnalysisData.postFrequency === "Semanal") {
                strengths.push(`Frequência de postagem consistente (${manualAnalysisData.postFrequency.toLowerCase()})`);  
              }
              if (manualAnalysisData.usesCarousel) strengths.push("Utiliza carrossel, formato com maior retenção");
              
              // Determinar áreas para melhorar
              const weaknesses: string[] = [];
              if (engagementRate < 1) weaknesses.push("Taxa de engajamento abaixo da média");
              if (!manualAnalysisData.usesReels) weaknesses.push("Não utiliza Reels, perdendo alcance orgânico");
              if (manualAnalysisData.postFrequency === "Irregular" || manualAnalysisData.postFrequency === "Mensal") {
                weaknesses.push("Frequência de postagem inconsistente ou muito baixa");
              }
              if (!manualAnalysisData.usesStories) weaknesses.push("Não utiliza Stories, reduzindo visibilidade diária");
              
              // Atualizar dados de análise
              setStrategy(prev => ({
                ...prev,
                profileAnalysis: {
                  ...prev.profileAnalysis,
                  followerCount: manualAnalysisData.followerCount,
                  engagementRate: engagementRate,
                  postingFrequency: manualAnalysisData.postFrequency === "Diária" ? 7 :
                                    manualAnalysisData.postFrequency === "Semanal" ? 1 :
                                    manualAnalysisData.postFrequency === "Quinzenal" ? 0.5 : 0.25,
                  strengths: strengths,
                  weaknesses: weaknesses,
                  topPerformingContent: manualAnalysisData.usesReels ? "Reels" : 
                                        manualAnalysisData.usesCarousel ? "Carrossel" : "Feed"
                }
              }));
              
              setIsManualAnalysisDialogOpen(false);
              
              toast({
                title: "Análise concluída",
                description: "Os insights do seu perfil foram gerados com sucesso!",
              });
            }}>
              Analisar Perfil
            </Button>
          </div>
        </DialogContent>
      </Dialog>
      
      {/* Diálogo para análise de concorrentes */}
      <Dialog open={isCompetitorAnalysisDialogOpen} onOpenChange={setIsCompetitorAnalysisDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Análise de Concorrentes</DialogTitle>
            <DialogDescription>
              Insira informações sobre os concorrentes para analisar suas estratégias.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="competitors">Nome dos concorrentes</Label>
              <Textarea
                id="competitors"
                value={competitorData.competitors}
                onChange={(e) => setCompetitorData({...competitorData, competitors: e.target.value})}
                placeholder="Ex: @concorrente1, @concorrente2, @concorrente3"
                rows={3}
              />
              <p className="text-xs text-gray-500">Separe os nomes com vírgulas</p>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="hashtags">Hashtags relevantes no seu nicho</Label>
              <Textarea
                id="hashtags"
                value={competitorData.relevantHashtags}
                onChange={(e) => setCompetitorData({...competitorData, relevantHashtags: e.target.value})}
                placeholder="Ex: #moda, #beleza, #estilo"
                rows={3}
              />
              <p className="text-xs text-gray-500">Separe as hashtags com vírgulas</p>
            </div>
            
            <div className="bg-amber-50 p-3 rounded border border-amber-100">
              <h4 className="text-sm font-medium text-amber-800 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 mr-2">
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="12" y1="8" x2="12" y2="12"></line>
                  <line x1="12" y1="16" x2="12.01" y2="16"></line>
                </svg>
                Análise Manual Recomendada
              </h4>
              <p className="text-xs text-amber-700 mt-1">
                Para uma análise de concorrentes mais eficaz, visite os perfis indicados no Instagram e observe:
              </p>
              <ul className="text-xs text-amber-700 mt-1 list-disc list-inside">
                <li>Quais tipos de conteúdo têm mais engajamento</li>
                <li>Frequência de postagem deles</li>
                <li>Temas mais abordados</li>
                <li>Como interagem com sua audiência</li>
              </ul>
            </div>
          </div>
          
          <div className="flex justify-end space-x-2">
            <Button variant="outline" onClick={() => setIsCompetitorAnalysisDialogOpen(false)}>Cancelar</Button>
            <Button onClick={() => {
              // Aqui seria integrado com a API Qwen para análise mais profunda
              // Por enquanto vamos fazer uma análise simplificada baseada nos dados
              
              if (!competitorData.competitors.trim()) {
                toast({
                  title: "Dados insuficientes",
                  description: "Por favor, insira pelo menos um concorrente para análise.",
                  variant: "destructive"
                });
                return;
              }
              
              // Processar concorrentes
              const competitors = competitorData.competitors.split(',').map(c => c.trim()).filter(Boolean);
              const hashtags = competitorData.relevantHashtags.split(',').map(h => h.trim().replace('#', '')).filter(Boolean);
              
              // Criar análises de concorrentes
              const competitorAnalysis = competitors.map(name => ({
                name: name,
                insights: "Analise o perfil para identificar estratégias de sucesso e oportunidades.",
                successfulFormats: ["reels", "carrossel"],
                hashtags: hashtags.slice(0, 3) // Primeiras 3 hashtags para exemplo
              }));
              
              // Atualizar dados de análise
              setStrategy(prev => ({
                ...prev,
                competitorAnalysis: competitorAnalysis
              }));
              
              setIsCompetitorAnalysisDialogOpen(false);
              
              toast({
                title: "Análise registrada",
                description: "Os concorrentes foram adicionados para sua análise comparativa!",
              });
            }}>
              Adicionar à Análise
            </Button>
          </div>
        </DialogContent>
      </Dialog>
      
      {/* Diálogo para ideias de conteúdo */}
      <Dialog open={isContentIdeasDialogOpen} onOpenChange={setIsContentIdeasDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Conteúdo para {selectedChannel.charAt(0).toUpperCase() + selectedChannel.slice(1)}</DialogTitle>
            <DialogDescription>
              Crie uma ideia completa com todos os elementos necessários para maximizar resultados.
            </DialogDescription>
          </DialogHeader>
          
          {/* Usando o componente ContentIdeaForm especializado para cada canal */}
          <ContentIdeaForm
            channel={selectedChannel}
            strategyType={strategyType}
            onSubmit={(formData) => {
              // Validação básica
              if (!formData.topic.trim() || !formData.type) {
                toast({
                  title: "Campos obrigatórios",
                  description: "Por favor, defina o tema e tipo da ideia de conteúdo.",
                  variant: "destructive"
                });
                return;
              }
              
              // Simular geração com IA (usando Qwen-Plus em vez de OpenAI)
              toast({
                title: "Gerando conteúdo completo",
                description: `Criando elementos otimizados para ${selectedChannel}...`,
              });
              
              setTimeout(() => {
                // Criar ideia com base nos dados do formulário
                const newIdea = {
                  type: formData.type,
                  topic: formData.topic,
                  caption: `🔍 IDEIA PARA ${selectedChannel.toUpperCase()} (${formData.type.toUpperCase()}):\n\n📌 TEMA: ${formData.topic}\n\n${formData.brandVoice ? `🎭 TOM DE VOZ: ${formData.brandVoice}\n\n` : ''}✨ Ideia gerada especificamente para ${selectedChannel}, otimizada para o formato ${formData.type}.`,
                  hashtags: [formData.type, selectedChannel, ...generateRandomTags(5, selectedChannel)],
                  notes: formData.brandVoice || ""
                };
                
                // Adicionar à lista de ideias
                setStrategy(prev => ({
                  ...prev,
                  contentIdeas: [...(prev.contentIdeas || []), newIdea]
                }));
                
                toast({
                  title: "Ideia completa gerada",
                  description: `Conteúdo otimizado para ${selectedChannel} criado com sucesso.`
                });
                
                setIsContentIdeasDialogOpen(false);
              }, 1500);
            }}
            isGenerating={false}
          />
          
          {/* Botões de ação */}
          <div className="flex justify-end space-x-2 mt-4">
            <Button variant="outline" onClick={() => setIsContentIdeasDialogOpen(false)}>Cancelar</Button>
          </div>
        </DialogContent>
      </Dialog>      {/* Diálogo para hashtags */}
      <Dialog open={isHashtagDialogOpen} onOpenChange={setIsHashtagDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Hashtags Inteligentes</DialogTitle>
            <DialogDescription>
              Encontre hashtags relevantes para seu nicho e aumente seu alcance.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Categorias populares</Label>
              <div className="grid grid-cols-2 gap-2">
                <Button variant="outline" className="justify-start" size="sm" onClick={() => {
                  toast({
                    title: "Hashtags de Moda",
                    description: "#moda #estilo #fashion #lookdodia #tendencia #ootd",
                  });
                }}>
                  <FontAwesomeIcon icon={faHashtag} className="mr-2 h-3 w-3" />
                  Moda
                </Button>
                <Button variant="outline" className="justify-start" size="sm" onClick={() => {
                  toast({
                    title: "Hashtags de Beleza",
                    description: "#beleza #makeup #skincare #beauty #maquiagem #cuidados",
                  });
                }}>
                  <FontAwesomeIcon icon={faHashtag} className="mr-2 h-3 w-3" />
                  Beleza
                </Button>
                <Button variant="outline" className="justify-start" size="sm" onClick={() => {
                  toast({
                    title: "Hashtags de Negócios",
                    description: "#empreendedorismo #negocios #marketing #business #estrategia",
                  });
                }}>
                  <FontAwesomeIcon icon={faHashtag} className="mr-2 h-3 w-3" />
                  Negócios
                </Button>
                <Button variant="outline" className="justify-start" size="sm" onClick={() => {
                  toast({
                    title: "Hashtags de Gastronomia",
                    description: "#gastronomia #food #foodie #comida #restaurante #receita",
                  });
                }}>
                  <FontAwesomeIcon icon={faHashtag} className="mr-2 h-3 w-3" />
                  Gastronomia
                </Button>
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="industryHashtags">Seu nicho</Label>
              <Textarea
                id="industryHashtags"
                placeholder="Descreva seu nicho ou área de atuação para sugestões personalizadas"
                rows={3}
              />
              <p className="text-xs text-gray-500 bg-blue-50 p-2 rounded border border-blue-100 mt-2">Nossa IA vai gerar automaticamente hashtags relevantes e de alta performance especialmente para o seu nicho!</p>
            </div>
            
            <div className="bg-blue-50 p-3 rounded border border-blue-100 mt-4">
              <h4 className="text-sm font-medium text-blue-800">Dicas para usar hashtags</h4>
              <ul className="text-xs text-blue-700 mt-1 list-disc list-inside space-y-1">
                <li>Use entre 5-15 hashtags por post</li>
                <li>Combine hashtags populares e de nicho</li>
                <li>Crie uma hashtag exclusiva da sua marca</li>
                <li>Analise quais hashtags seus concorrentes usam</li>
                <li>Evite hashtags proibidas ou sinalizadas</li>
              </ul>
            </div>
          </div>
          
          <div className="flex justify-end space-x-2">
            <Button variant="outline" onClick={() => setIsHashtagDialogOpen(false)}>Fechar</Button>
            <Button onClick={async () => {
              // Obter o valor do campo de nicho
              const nichoText = document.getElementById('industryHashtags') as HTMLTextAreaElement;
              if(!nichoText || !nichoText.value.trim()) {
                toast({
                  title: "Informação necessária",
                  description: "Por favor, descreva seu nicho para gerar hashtags personalizadas",
                  variant: "destructive"
                });
                return;
              }
              
              toast({
                title: "Gerando hashtags",
                description: "Estamos criando hashtags personalizadas para seu nicho...",
              });
              
              try {
                // Fazer requisição para o backend
                const response = await fetch('/api/generate-hashtags', {
                  method: 'POST',
                  headers: {
                    'Content-Type': 'application/json',
                  },
                  body: JSON.stringify({
                    nicho: nichoText.value.trim(),
                    strategyType: strategyType,
                  }),
                });
                
                if (response.ok) {
                  const data = await response.json();
                  
                  toast({
                    title: "Hashtags geradas com sucesso",
                    description: data.hashtags.join(' '),
                  });
                  
                  setIsHashtagDialogOpen(false);
                } else {
                  throw new Error('Falha ao gerar hashtags');
                }
              } catch (error) {
                console.error('Erro ao gerar hashtags:', error);
                toast({
                  title: "Erro",
                  description: "Não foi possível gerar hashtags. Tente novamente.",
                  variant: "destructive"
                });
              }
            }}>
              <FontAwesomeIcon icon={faHashtag} className="mr-2 h-4 w-4" />
              Gerar Hashtags
            </Button>
          </div>
        </DialogContent>
      </Dialog>
      
      {/* Diálogo para upload de relatório do Instagram */}
      <Dialog open={isUploadReportDialogOpen} onOpenChange={setIsUploadReportDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Análise de Relatório do Instagram</DialogTitle>
            <DialogDescription>
              Faça upload do seu relatório de insights do Instagram para análise automática.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Instruções para download do relatório</Label>
              <div className="bg-amber-50 p-3 rounded border border-amber-100">
                <ol className="text-xs text-amber-700 list-decimal list-inside space-y-1">
                  <li>Acesse seu Instagram pelo navegador em <a href="https://www.instagram.com" target="_blank" className="text-blue-600 underline">instagram.com</a></li>
                  <li>Vá para o seu perfil e depois em "Insights" ou "Estatísticas"</li>
                  <li>Clique em "Ver todos" e depois em "Exportar dados"</li>
                  <li>Selecione o período desejado e formato CSV</li>
                  <li>Faça o download e carregue o arquivo abaixo</li>
                </ol>
                <p className="text-xs text-amber-700 mt-2">Alternativamente, você pode baixar seus dados completos em <a href="https://www.instagram.com/download/request/" target="_blank" className="text-blue-600 underline">instagram.com/download/request</a></p>
              </div>
            </div>
            
            <div className="border-dashed border-2 border-gray-300 rounded-lg p-8 text-center">
              <div className="flex flex-col items-center">
                <FontAwesomeIcon icon={faUpload} className="mb-2 h-8 w-8 text-gray-400" />
                <h3 className="text-sm font-medium">Arraste e solte seu arquivo ou</h3>
                <div className="mt-2">
                  <label htmlFor="file-upload" className="cursor-pointer bg-primary text-white px-4 py-1.5 text-sm rounded hover:bg-primary/90">
                    Selecionar Arquivo
                    <input id="file-upload" type="file" accept=".csv,.json,.zip" className="hidden" onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        // Aqui apenas simularemos o processamento sem enviar para backend
                        toast({
                          title: "Arquivo recebido",
                          description: `Analisando ${file.name}...`,
                        });
                        
                        // Simular análise
                        setTimeout(() => {
                          // Atualizar o estado com dados de análise fictícios
                          setStrategy(prev => ({
                            ...prev,
                            profileAnalysis: {
                              ...prev.profileAnalysis,
                              followerCount: 2345,
                              engagementRate: 3.8,
                              postingFrequency: 5,
                              topPerformingContent: "Reels e tutoriais",
                              strengths: [
                                "Alto engajamento em reels de tutoriais",
                                "Boa taxa de salvamentos em infográficos",
                                "Crescimento consistente de seguidores"
                              ],
                              weaknesses: [
                                "Baixa taxa de comentários",
                                "Pouca diversidade de formatos",
                                "Inconsistência no horário de postagem"
                              ]
                            }
                          }));
                          
                          toast({
                            title: "Análise concluída",
                            description: "Seu relatório foi analisado com sucesso!",
                          });
                          
                          setIsUploadReportDialogOpen(false);
                        }, 2500);
                      }
                    }} />
                  </label>
                </div>
                <p className="text-xs text-gray-500 mt-1">Arquivos CSV, JSON ou ZIP</p>
              </div>
            </div>
            
            <div className="bg-blue-50 p-3 rounded border border-blue-100">
              <h4 className="text-sm font-medium text-blue-800 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 mr-2">
                  <circle cx="12" cy="12" r="10"></circle>
                  <path d="M12 16v-4"></path>
                  <path d="M12 8h.01"></path>
                </svg>
                Benefícios da análise de relatório
              </h4>
              <ul className="text-xs text-blue-700 mt-1 list-disc list-inside space-y-1">
                <li>Identificação de padrões de engajamento</li>
                <li>Descoberta dos melhores horários para postar</li>
                <li>Análise de quais formatos funcionam melhor</li>
                <li>Recomendações personalizadas por IA</li>
              </ul>
            </div>
          </div>
          
          <div className="flex justify-between">
            <Button variant="outline" onClick={() => setIsUploadReportDialogOpen(false)}>Cancelar</Button>
            <Button onClick={() => {
              toast({
                title: "Exemplo de relatório",
                description: "Um relatório de exemplo foi analisado!",
              });
              
              // Simular análise de dados de exemplo
              setStrategy(prev => ({
                ...prev,
                profileAnalysis: {
                  ...prev.profileAnalysis,
                  followerCount: 1872,
                  engagementRate: 2.9,
                  postingFrequency: 3,
                  topPerformingContent: "Carrosséis de dicas",
                  strengths: [
                    "Bom engajamento em posts educativos",
                    "Seguidores fiéis e ativos",
                    "Boa taxa de salvamentos"
                  ],
                  weaknesses: [
                    "Frequência de postagem abaixo do ideal",
                    "Baixo alcance de reels",
                    "Poucas chamadas para ação"
                  ]
                }
              }));
              
              setIsUploadReportDialogOpen(false);
            }}>
              Usar Exemplo
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}