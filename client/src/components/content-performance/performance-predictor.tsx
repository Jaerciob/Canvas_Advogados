import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { Loader2, BarChart2, TrendingUp, Clock, Hash, Zap, Award, Target } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";

// Canais suportados
const SUPPORTED_CHANNELS = [
  { value: 'instagram', label: 'Instagram' },
  { value: 'facebook', label: 'Facebook' },
  { value: 'linkedin', label: 'LinkedIn' },
  { value: 'youtube', label: 'YouTube' },
  { value: 'tiktok', label: 'TikTok' }
];

// Interface para os dados do preditor
interface PredictionData {
  channel: string;
  contentType: string;
  contentTitle: string;
  contentDescription?: string;
  targetAudience?: string;
  previousPerformance?: Array<{
    contentType: string;
    views?: number;
    engagement?: number;
    description?: string;
  }>;
}

// Interface para resposta da API de predição
interface PerformancePrediction {
  expectedViews: string;
  engagementRate: string;
  audienceRetention: string;
  recommendedTiming: string;
  recommendedTags: string[];
  optimizationTips: string[];
  competitivePosition: string;
  confidenceScore: number;
}

export function ContentPerformancePredictor() {
  const { toast } = useToast();
  
  // Estados para formulário
  const [selectedChannel, setSelectedChannel] = useState('instagram');
  const [contentType, setContentType] = useState('');
  const [contentTitle, setContentTitle] = useState('');
  const [contentDescription, setContentDescription] = useState('');
  const [targetAudience, setTargetAudience] = useState('');
  
  // Histórico (opcional)
  const [showHistoryInput, setShowHistoryInput] = useState(false);
  const [previousContentType, setPreviousContentType] = useState('');
  const [previousViews, setPreviousViews] = useState('');
  const [previousEngagement, setPreviousEngagement] = useState('');
  const [previousDescription, setPreviousDescription] = useState('');
  
  // Estado para histórico de performance anterior
  const [previousPerformances, setPreviousPerformances] = useState<Array<{
    contentType: string;
    views?: number;
    engagement?: number;
    description?: string;
  }>>([]);
  
  // Estado para resultados da predição
  const [prediction, setPrediction] = useState<PerformancePrediction | null>(null);
  
  // Estado de UI
  const [isPredicting, setIsPredicting] = useState(false);
  const [activeTab, setActiveTab] = useState('form'); // 'form' ou 'results'
  
  const addPreviousPerformance = () => {
    if (!previousContentType) {
      toast({
        title: "Tipo de conteúdo obrigatório",
        description: "Por favor, informe o tipo de conteúdo do histórico",
        variant: "destructive"
      });
      return;
    }
    
    const newPerformance = {
      contentType: previousContentType,
      views: previousViews ? parseInt(previousViews) : undefined,
      engagement: previousEngagement ? parseFloat(previousEngagement) : undefined,
      description: previousDescription || undefined
    };
    
    setPreviousPerformances([...previousPerformances, newPerformance]);
    
    // Limpar campos
    setPreviousContentType('');
    setPreviousViews('');
    setPreviousEngagement('');
    setPreviousDescription('');
  };
  
  const removePreviousPerformance = (index: number) => {
    const updated = [...previousPerformances];
    updated.splice(index, 1);
    setPreviousPerformances(updated);
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!contentType || !contentTitle) {
      toast({
        title: "Campos obrigatórios",
        description: "Por favor, preencha o tipo de conteúdo e título",
        variant: "destructive"
      });
      return;
    }
    
    const predictionData: PredictionData = {
      channel: selectedChannel,
      contentType,
      contentTitle,
      contentDescription: contentDescription || undefined,
      targetAudience: targetAudience || undefined,
      previousPerformance: previousPerformances.length > 0 ? previousPerformances : undefined
    };
    
    try {
      setIsPredicting(true);
      
      const response = await apiRequest<PerformancePrediction>(
        'POST',
        '/api/predict-content-performance',
        predictionData
      );
      
      setPrediction(response);
      setActiveTab('results');
      
      toast({
        title: "Predição concluída",
        description: "Sua análise de performance foi gerada com sucesso!",
      });
    } catch (error) {
      console.error('Erro ao prever performance:', error);
      toast({
        title: "Erro ao gerar predição",
        description: error instanceof Error ? error.message : "Erro desconhecido",
        variant: "destructive"
      });
    } finally {
      setIsPredicting(false);
    }
  };
  
  // Mapeia o canal para obter os tipos de conteúdo adequados
  const getContentTypesForChannel = (channel: string) => {
    switch (channel) {
      case 'instagram':
        return [
          { value: 'reel', label: 'Reel' },
          { value: 'post', label: 'Post no Feed' },
          { value: 'story', label: 'Story' },
          { value: 'carousel', label: 'Carrossel' },
          { value: 'guide', label: 'Guia' }
        ];
      case 'facebook':
        return [
          { value: 'post', label: 'Post' },
          { value: 'video', label: 'Vídeo' },
          { value: 'carousel', label: 'Carrossel' },
          { value: 'live', label: 'Live' },
          { value: 'stories', label: 'Story' }
        ];
      case 'linkedin':
        return [
          { value: 'post', label: 'Post de Texto/Imagem' },
          { value: 'article', label: 'Artigo' },
          { value: 'document', label: 'Documento/PDF' },
          { value: 'video', label: 'Vídeo' },
          { value: 'poll', label: 'Enquete' }
        ];
      case 'youtube':
        return [
          { value: 'video', label: 'Vídeo Longo' },
          { value: 'shorts', label: 'Shorts' },
          { value: 'live', label: 'Live' },
          { value: 'premiere', label: 'Premiere' },
          { value: 'series', label: 'Série' }
        ];
      case 'tiktok':
        return [
          { value: 'video', label: 'Vídeo Curto (15-60s)' },
          { value: 'series', label: 'Série de Vídeos' },
          { value: 'live', label: 'LIVE' },
          { value: 'duet', label: 'Dueto' },
          { value: 'stitch', label: 'Stitch' },
          { value: 'reply', label: 'Resposta à Comentário' }
        ];
      default:
        return [];
    }
  };
  
  const resetForm = () => {
    setContentType('');
    setContentTitle('');
    setContentDescription('');
    setTargetAudience('');
    setPreviousPerformances([]);
    setPrediction(null);
    setActiveTab('form');
  };
  
  // Formatar o score de confiança para exibição
  const formatConfidenceScore = (score: number): string => {
    return (score * 100).toFixed(0) + '%';
  };
  
  // Determinar a classe CSS com base no score de confiança
  const getConfidenceClass = (score: number): string => {
    if (score >= 0.8) return 'bg-green-500';
    if (score >= 0.5) return 'bg-amber-500';
    return 'bg-red-500';
  };
  
  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader className="pb-4">
        <CardTitle className="text-2xl flex items-center gap-2">
          <BarChart2 className="h-6 w-6" />
          Preditor de Performance de Conteúdo
        </CardTitle>
        <CardDescription>
          Utilize inteligência artificial para prever o desempenho de conteúdo em diferentes plataformas
        </CardDescription>
      </CardHeader>
      
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <div className="px-6">
          <TabsList className="w-full">
            <TabsTrigger value="form" className="flex-1">
              Dados do Conteúdo
            </TabsTrigger>
            <TabsTrigger value="results" className="flex-1" disabled={!prediction}>
              Resultados da Predição
            </TabsTrigger>
          </TabsList>
        </div>
        
        <TabsContent value="form" className="pt-0">
          <CardContent className="mt-4">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="channel">Plataforma</Label>
                  <Select 
                    value={selectedChannel} 
                    onValueChange={(value) => {
                      setSelectedChannel(value);
                      setContentType(''); // Resetar o tipo de conteúdo quando mudar de canal
                    }}
                  >
                    <SelectTrigger id="channel">
                      <SelectValue placeholder="Selecione a plataforma" />
                    </SelectTrigger>
                    <SelectContent>
                      {SUPPORTED_CHANNELS.map((channel) => (
                        <SelectItem key={channel.value} value={channel.value}>
                          {channel.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="content-type">Tipo de Conteúdo</Label>
                  <Select value={contentType} onValueChange={setContentType}>
                    <SelectTrigger id="content-type">
                      <SelectValue placeholder="Selecione o tipo de conteúdo" />
                    </SelectTrigger>
                    <SelectContent>
                      {getContentTypesForChannel(selectedChannel).map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          {type.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="content-title">Título/Assunto do Conteúdo</Label>
                <Input
                  id="content-title"
                  placeholder="Ex: 5 Dicas para Aumentar o Engajamento no Instagram"
                  value={contentTitle}
                  onChange={(e) => setContentTitle(e.target.value)}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="content-description">Descrição do Conteúdo (Opcional)</Label>
                <Textarea
                  id="content-description"
                  placeholder="Descreva brevemente o conteúdo e seus objetivos"
                  rows={3}
                  value={contentDescription}
                  onChange={(e) => setContentDescription(e.target.value)}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="target-audience">Público-Alvo (Opcional)</Label>
                <Input
                  id="target-audience"
                  placeholder="Ex: Mulheres, 25-34 anos, interessadas em marketing"
                  value={targetAudience}
                  onChange={(e) => setTargetAudience(e.target.value)}
                />
              </div>
              
              <Separator className="my-4" />
              
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <Label>Histórico de Performance (Opcional)</Label>
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm"
                    onClick={() => setShowHistoryInput(!showHistoryInput)}
                  >
                    {showHistoryInput ? 'Ocultar' : 'Adicionar Histórico'}
                  </Button>
                </div>
                
                {showHistoryInput && (
                  <div className="border rounded-md p-4 space-y-4 mt-2">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-2">
                        <Label htmlFor="previous-type">Tipo de Conteúdo</Label>
                        <Select value={previousContentType} onValueChange={setPreviousContentType}>
                          <SelectTrigger id="previous-type">
                            <SelectValue placeholder="Selecione o tipo" />
                          </SelectTrigger>
                          <SelectContent>
                            {getContentTypesForChannel(selectedChannel).map((type) => (
                              <SelectItem key={type.value} value={type.value}>
                                {type.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="previous-views">Visualizações</Label>
                        <Input
                          id="previous-views"
                          type="number"
                          placeholder="Ex: 5000"
                          value={previousViews}
                          onChange={(e) => setPreviousViews(e.target.value)}
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-2">
                        <Label htmlFor="previous-engagement">Taxa de Engajamento (%)</Label>
                        <Input
                          id="previous-engagement"
                          type="number"
                          step="0.01"
                          placeholder="Ex: 3.5"
                          value={previousEngagement}
                          onChange={(e) => setPreviousEngagement(e.target.value)}
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="previous-description">Descrição Breve</Label>
                        <Input
                          id="previous-description"
                          placeholder="Ex: Tutorial sobre maquiagem"
                          value={previousDescription}
                          onChange={(e) => setPreviousDescription(e.target.value)}
                        />
                      </div>
                    </div>
                    
                    <Button 
                      type="button" 
                      variant="secondary" 
                      size="sm" 
                      className="w-full"
                      onClick={addPreviousPerformance}
                    >
                      Adicionar à Lista
                    </Button>
                    
                    {previousPerformances.length > 0 && (
                      <div className="space-y-2 mt-4">
                        <Label>Histórico Adicionado:</Label>
                        <div className="space-y-2">
                          {previousPerformances.map((perf, index) => (
                            <div key={index} className="flex justify-between items-center bg-muted p-2 rounded-md text-sm">
                              <div>
                                <span className="font-semibold">{perf.contentType}</span>
                                {perf.views && <span> - {perf.views.toLocaleString()} visualizações</span>}
                                {perf.engagement && <span> - {perf.engagement}% engajamento</span>}
                                {perf.description && <span> - {perf.description}</span>}
                              </div>
                              <Button 
                                variant="ghost" 
                                size="sm" 
                                onClick={() => removePreviousPerformance(index)}
                              >
                                Remover
                              </Button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </form>
          </CardContent>
          <CardFooter className="flex justify-between space-x-2">
            <Button 
              variant="outline" 
              onClick={resetForm}
              disabled={isPredicting}
            >
              Limpar
            </Button>
            <Button 
              type="submit" 
              onClick={handleSubmit}
              disabled={!contentType || !contentTitle || isPredicting}
            >
              {isPredicting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Processando...
                </>
              ) : (
                <>
                  Prever Performance
                </>
              )}
            </Button>
          </CardFooter>
        </TabsContent>
        
        <TabsContent value="results" className="pt-0">
          {prediction && (
            <CardContent className="mt-4 space-y-6">
              <div className="flex flex-col md:flex-row gap-4">
                {/* Coluna 1 - Métricas Principais */}
                <div className="flex-1 space-y-4">
                  <div className="border rounded-lg p-4 space-y-4">
                    <h3 className="text-lg font-semibold flex items-center gap-2">
                      <BarChart2 className="h-5 w-5 text-primary" />
                      Métricas Estimadas
                    </h3>
                    
                    <div className="space-y-3">
                      <div>
                        <Label className="text-sm text-muted-foreground">Visualizações Esperadas</Label>
                        <p className="text-lg font-medium">{prediction.expectedViews}</p>
                      </div>
                      
                      <div>
                        <Label className="text-sm text-muted-foreground">Taxa de Engajamento</Label>
                        <p className="text-lg font-medium">{prediction.engagementRate}</p>
                      </div>
                      
                      <div>
                        <Label className="text-sm text-muted-foreground">Retenção de Audiência</Label>
                        <p className="text-lg font-medium">{prediction.audienceRetention}</p>
                      </div>
                      
                      <div>
                        <Label className="text-sm text-muted-foreground">Horário Recomendado</Label>
                        <p className="text-lg font-medium flex items-center gap-1">
                          <Clock className="h-4 w-4 text-primary" />
                          {prediction.recommendedTiming}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="border rounded-lg p-4 space-y-3">
                    <h3 className="text-lg font-semibold flex items-center gap-2">
                      <Target className="h-5 w-5 text-primary" />
                      Posicionamento
                    </h3>
                    
                    <div>
                      <Label className="text-sm text-muted-foreground">Posição Competitiva Estimada</Label>
                      <p className="text-lg font-medium">{prediction.competitivePosition}</p>
                    </div>
                    
                    <div>
                      <div className="flex justify-between items-center">
                        <Label className="text-sm text-muted-foreground">Nível de Confiança</Label>
                        <Badge variant="outline" className="ml-2">
                          {formatConfidenceScore(prediction.confidenceScore)}
                        </Badge>
                      </div>
                      <Progress 
                        value={prediction.confidenceScore * 100} 
                        className={`h-2 mt-1 ${getConfidenceClass(prediction.confidenceScore)}`} 
                      />
                    </div>
                  </div>
                </div>
                
                {/* Coluna 2 - Dicas e Tags */}
                <div className="flex-1 space-y-4">
                  <div className="border rounded-lg p-4 space-y-3">
                    <h3 className="text-lg font-semibold flex items-center gap-2">
                      <Zap className="h-5 w-5 text-primary" />
                      Dicas de Otimização
                    </h3>
                    
                    <ul className="space-y-2">
                      {prediction.optimizationTips.map((tip, index) => (
                        <li key={index} className="text-sm flex gap-2">
                          <span className="text-primary font-semibold">{index+1}.</span>
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="border rounded-lg p-4 space-y-3">
                    <h3 className="text-lg font-semibold flex items-center gap-2">
                      <Hash className="h-5 w-5 text-primary" />
                      Tags Recomendadas
                    </h3>
                    
                    <div className="flex flex-wrap gap-2">
                      {prediction.recommendedTags.map((tag, index) => (
                        <Badge key={index} variant="secondary">
                          #{tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          )}
          
          <CardFooter className="flex justify-between space-x-2">
            <Button 
              variant="outline" 
              onClick={() => setActiveTab('form')}
            >
              Voltar ao Formulário
            </Button>
            <Button 
              variant="default"
              onClick={resetForm}
            >
              Nova Predição
            </Button>
          </CardFooter>
        </TabsContent>
      </Tabs>
    </Card>
  );
}