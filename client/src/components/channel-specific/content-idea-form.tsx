import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { AlertCircle, Loader2 } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWandMagicSparkles } from "@fortawesome/free-solid-svg-icons";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

interface ContentIdeaFormProps {
  channel: string;
  strategyType: 'organic' | 'paid';
  onSubmit: (idea: any) => void;
  isGenerating?: boolean;
  generationError?: string;
}

interface ContentTypeOption {
  value: string;
  label: string;
}

const channelContentTypes: Record<string, ContentTypeOption[]> = {
  instagram: [
    { value: 'feed', label: 'Feed' },
    { value: 'reel', label: 'Reel' },
    { value: 'story', label: 'Story' },
    { value: 'carousel', label: 'Carrossel' },
    { value: 'guide', label: 'Guia' }
  ],
  facebook: [
    { value: 'post', label: 'Post Padrão' },
    { value: 'video', label: 'Vídeo' },
    { value: 'carousel', label: 'Carrossel' },
    { value: 'event', label: 'Evento' },
    { value: 'poll', label: 'Enquete' },
    { value: 'live', label: 'Transmissão ao Vivo' }
  ],
  linkedin: [
    { value: 'post', label: 'Post de Valor (Texto+Imagem)' },
    { value: 'article', label: 'Artigo no LinkedIn Pulse' },
    { value: 'video', label: 'Vídeo Curto' },
    { value: 'document', label: 'Slides/Documento PDF' },
    { value: 'poll', label: 'Enquete Profissional' },
    { value: 'newsletter', label: 'Newsletter' },
    { value: 'event', label: 'Evento' }
  ],
  youtube: [
    { value: 'long-video', label: 'Vídeo Longo (Tutorial/Review)' },
    { value: 'shorts', label: 'Shorts (15-60s)' },
    { value: 'series', label: 'Série de Vídeos' },
    { value: 'livestream', label: 'Transmissão ao Vivo (Q&A)' },
    { value: 'community', label: 'Post na Comunidade' },
    { value: 'premiere', label: 'Premiere Agendado' }
  ],
  tiktok: [
    { value: 'video', label: 'Vídeo Curto (15-60s)' },
    { value: 'series', label: 'Série de Vídeos' },
    { value: 'duet', label: 'Dueto' },
    { value: 'stitch', label: 'Stitch' },
    { value: 'trend', label: 'Desafio/Tendência' },
    { value: 'reply', label: 'Resposta à Comentário' },
    { value: 'live', label: 'Transmissão ao Vivo' }
  ]
};

export function ContentIdeaForm({ channel, strategyType, onSubmit, isGenerating, generationError }: ContentIdeaFormProps) {
  const [contentTypes, setContentTypes] = useState<ContentTypeOption[]>([]);
  const [formData, setFormData] = useState({
    type: '',
    topic: '',
    brandVoice: ''
  });

  // Atualiza as opções de tipo de conteúdo com base no canal selecionado
  useEffect(() => {
    setContentTypes(channelContentTypes[channel] || channelContentTypes.instagram);
    // Define o tipo de conteúdo padrão como o primeiro da lista
    if (channelContentTypes[channel]?.length > 0) {
      setFormData(prev => ({ ...prev, type: channelContentTypes[channel][0].value }));
    }
  }, [channel]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      strategyType
    });
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <Card className="border border-primary/20">
      <CardHeader>
        <CardTitle className="flex items-center">
          <FontAwesomeIcon icon={faWandMagicSparkles} className="mr-2 h-4 w-4" />
          Gerar Ideia de Conteúdo para {channel.charAt(0).toUpperCase() + channel.slice(1)}
        </CardTitle>
        <CardDescription>
          {strategyType === 'organic' 
            ? 'Crie ideias de conteúdo orgânico otimizadas para este canal' 
            : 'Gere conceitos de conteúdo para campanhas pagas'}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {generationError && (
          <Alert variant="destructive" className="mb-4">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Erro</AlertTitle>
            <AlertDescription>{generationError}</AlertDescription>
          </Alert>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="content-type">Tipo de Conteúdo</Label>
            <Select
              value={formData.type}
              onValueChange={(value) => handleInputChange('type', value)}
            >
              <SelectTrigger id="content-type">
                <SelectValue placeholder="Selecione o tipo de conteúdo" />
              </SelectTrigger>
              <SelectContent>
                {contentTypes.map((type) => (
                  <SelectItem key={type.value} value={type.value}>{type.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="content-topic">Tópico ou Tema</Label>
            <Textarea
              id="content-topic"
              placeholder={channel === 'youtube' 
                ? "Ex: '5 dicas para melhorar a produtividade no home office' ou 'Review do produto X'"
                : "Ex: 'Lançamento de produto', 'Dicas para o dia-a-dia' ou 'Novidades do setor'"}
              value={formData.topic}
              onChange={(e) => handleInputChange('topic', e.target.value)}
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="brand-voice">Voz da Marca (Opcional)</Label>
            <Textarea
              id="brand-voice"
              placeholder="Ex: 'Descontraída e jovial' ou 'Profissional e educativa'"
              value={formData.brandVoice}
              onChange={(e) => handleInputChange('brandVoice', e.target.value)}
              rows={2}
            />
          </div>

          <Separator className="my-4" />

          <Button 
            type="submit" 
            className="w-full" 
            disabled={!formData.type || !formData.topic || isGenerating}
          >
            {isGenerating ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Gerando ideia...
              </>
            ) : (
              <>
                <FontAwesomeIcon icon={faWandMagicSparkles} className="mr-2 h-4 w-4" />
                Gerar Ideia
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
