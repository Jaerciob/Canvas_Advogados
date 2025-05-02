import React, { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { ContentPredictionInput, PerformancePrediction } from '@shared/schemas/content-prediction';
import { apiRequest } from '@/lib/queryClient';
import { Loader2, ChevronRight, BarChart, Clock, TrendingUp, Tag, Award, AlertCircle } from 'lucide-react';

// Dados para os selects
const channels = [
  { id: 'instagram', name: 'Instagram' },
  { id: 'facebook', name: 'Facebook' },
  { id: 'linkedin', name: 'LinkedIn' },
  { id: 'youtube', name: 'YouTube' },
  { id: 'tiktok', name: 'TikTok' }
];

const contentTypes: Record<string, string[]> = {
  instagram: ['Carrossel', 'Reels', 'Stories', 'Feed', 'IGTV'],
  facebook: ['Post', 'Vídeo', 'Evento', 'Transmissão ao vivo', 'Enquete'],
  linkedin: ['Artigo', 'Documento', 'Vídeo', 'Post', 'Enquete'],
  youtube: ['Vídeo curto', 'Vídeo longo', 'Shorts', 'Live', 'Playlist'],
  tiktok: ['TikTok curto', 'TikTok longo', 'Dueto', 'Stitch', 'Live']
};

export function PerformancePredictor() {
  const { toast } = useToast();
  const [selectedChannel, setSelectedChannel] = useState('');
  const [selectedContentType, setSelectedContentType] = useState('');
  const [formData, setFormData] = useState<ContentPredictionInput>({
    channel: '',
    contentType: '',
    contentTitle: '',
    contentDescription: '',
    targetAudience: ''
  });
  
  const [prediction, setPrediction] = useState<PerformancePrediction | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChannelChange = (value: string) => {
    setSelectedChannel(value);
    setSelectedContentType('');
    setFormData(prev => ({
      ...prev,
      channel: value,
      contentType: ''
    }));
  };

  const handleContentTypeChange = (value: string) => {
    setSelectedContentType(value);
    setFormData(prev => ({
      ...prev,
      contentType: value
    }));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setPrediction(null);

    try {
      // Validações básicas
      if (!formData.channel) {
        throw new Error('Selecione uma plataforma');
      }

      if (!formData.contentType) {
        throw new Error('Selecione um tipo de conteúdo');
      }

      if (!formData.contentTitle) {
        throw new Error('Adicione um título para o conteúdo');
      }

      const result = await apiRequest<PerformancePrediction>('POST', '/api/predict-content-performance', formData);
      setPrediction(result);
      
      toast({
        title: 'Predição concluída',
        description: 'A análise de performance foi gerada com sucesso!',
      });
    } catch (err) {
      console.error('Erro ao fazer predição:', err);
      setError(err instanceof Error ? err.message : 'Ocorreu um erro ao fazer a predição');
      
      toast({
        title: 'Erro ao processar predição',
        description: err instanceof Error ? err.message : 'Ocorreu um erro ao fazer a predição',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const getConfidenceColor = (score: number) => {
    if (score >= 0.8) return 'bg-green-500';
    if (score >= 0.5) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      <div className="w-full lg:w-1/2">
        <Card>
          <CardHeader>
            <CardTitle>Preditor de Performance</CardTitle>
            <CardDescription>
              Preveja o desempenho estimado do seu conteúdo nas plataformas de mídia social antes de publicar.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="channel">Plataforma</Label>
                <Select
                  value={selectedChannel}
                  onValueChange={handleChannelChange}
                >
                  <SelectTrigger id="channel">
                    <SelectValue placeholder="Selecione uma plataforma" />
                  </SelectTrigger>
                  <SelectContent>
                    {channels.map(channel => (
                      <SelectItem key={channel.id} value={channel.id}>
                        {channel.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="contentType">Tipo de Conteúdo</Label>
                <Select
                  value={selectedContentType}
                  onValueChange={handleContentTypeChange}
                  disabled={!selectedChannel}
                >
                  <SelectTrigger id="contentType">
                    <SelectValue placeholder={selectedChannel ? "Selecione o tipo de conteúdo" : "Primeiro selecione uma plataforma"} />
                  </SelectTrigger>
                  <SelectContent>
                    {selectedChannel && contentTypes[selectedChannel]?.map(type => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="contentTitle">Título do Conteúdo</Label>
                <Input
                  id="contentTitle"
                  name="contentTitle"
                  value={formData.contentTitle}
                  onChange={handleInputChange}
                  placeholder="Ex: 5 dicas para aumentar seu engajamento no Instagram"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="contentDescription">Descrição/Legenda</Label>
                <Textarea
                  id="contentDescription"
                  name="contentDescription"
                  value={formData.contentDescription || ''}
                  onChange={handleInputChange}
                  placeholder="Descreva brevemente o conteúdo que você planeja criar"
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="targetAudience">Público-alvo (opcional)</Label>
                <Input
                  id="targetAudience"
                  name="targetAudience"
                  value={formData.targetAudience || ''}
                  onChange={handleInputChange}
                  placeholder="Ex: Profissionais de marketing, 25-40 anos"
                />
              </div>

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Processando predição...
                  </>
                ) : (
                  <>
                    Prever Performance
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
              
              {error && (
                <div className="text-sm text-red-500 flex items-center mt-2">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {error}
                </div>
              )}
            </form>
          </CardContent>
        </Card>
      </div>

      <div className="w-full lg:w-1/2">
        {prediction ? (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <BarChart className="mr-2 h-5 w-5" />
                Resultado da Predição
              </CardTitle>
              <CardDescription>
                Análise de performance prevista para o conteúdo em {channels.find(c => c.id === formData.channel)?.name}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <Label>Índice de Confiança</Label>
                  <span className="text-sm font-medium">{Math.round(prediction.confidenceScore * 100)}%</span>
                </div>
                <Progress className={`h-2 ${getConfidenceColor(prediction.confidenceScore)}`} value={prediction.confidenceScore * 100} />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <TrendingUp className="mr-1 h-4 w-4" /> 
                    Expectativa de Visualizações
                  </div>
                  <p className="font-medium">{prediction.expectedViews}</p>
                </div>
                
                <div className="space-y-1">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <TrendingUp className="mr-1 h-4 w-4" /> 
                    Taxa de Engajamento
                  </div>
                  <p className="font-medium">{prediction.engagementRate}</p>
                </div>
                
                <div className="space-y-1">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Clock className="mr-1 h-4 w-4" /> 
                    Horário Recomendado
                  </div>
                  <p className="font-medium">{prediction.recommendedTiming}</p>
                </div>
                
                <div className="space-y-1">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Award className="mr-1 h-4 w-4" /> 
                    Posição Competitiva
                  </div>
                  <p className="font-medium">{prediction.competitivePosition}</p>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label className="flex items-center">
                  <Tag className="mr-1 h-4 w-4" />
                  Tags Recomendadas
                </Label>
                <div className="flex flex-wrap gap-2">
                  {prediction.recommendedTags.map((tag, index) => (
                    <Badge key={index} variant="secondary">{tag}</Badge>
                  ))}
                </div>
              </div>
              
              <div className="space-y-2">
                <Label>Dicas de Otimização</Label>
                <ul className="list-disc list-inside space-y-1 text-sm">
                  {prediction.optimizationTips.map((tip, index) => (
                    <li key={index}>{tip}</li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card className="h-full flex items-center justify-center border-dashed">
            <CardContent className="py-12 text-center">
              <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <BarChart className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-lg mb-2">Aguardando Dados</CardTitle>
              <CardDescription>
                Preencha o formulário ao lado para receber uma predição de performance detalhada para seu conteúdo.
              </CardDescription>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
