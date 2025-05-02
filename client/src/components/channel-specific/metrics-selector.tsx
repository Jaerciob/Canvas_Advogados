import { useState, useEffect } from 'react';
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";

interface MetricsSelectorProps {
  channel: string;
  selectedMetrics: string[];
  onChange: (metrics: string[]) => void;
}

interface MetricOption {
  id: string;
  label: string;
}

// Mapeamento de métricas por canal
const channelMetrics: Record<string, MetricOption[]> = {
  instagram: [
    { id: 'followers', label: 'Seguidores' },
    { id: 'engagement', label: 'Engajamento' },
    { id: 'reach', label: 'Alcance' },
    { id: 'impressions', label: 'Impressões' },
    { id: 'saves', label: 'Salvamentos' },
    { id: 'shares', label: 'Compartilhamentos' },
    { id: 'profile_visits', label: 'Visitas ao perfil' },
    { id: 'website_clicks', label: 'Cliques no site' }
  ],
  facebook: [
    { id: 'page_likes', label: 'Curtidas na página' },
    { id: 'page_followers', label: 'Seguidores da página' },
    { id: 'reach', label: 'Alcance' },
    { id: 'engagement', label: 'Engajamento' },
    { id: 'post_clicks', label: 'Cliques nos posts' },
    { id: 'page_views', label: 'Visualizações da página' },
    { id: 'video_views', label: 'Visualizações de vídeo' },
    { id: 'shares', label: 'Compartilhamentos' }
  ],
  linkedin: [
    { id: 'impressions', label: 'Impressões' },
    { id: 'clicks', label: 'Cliques' },
    { id: 'engagement_rate', label: 'Taxa de engajamento' },
    { id: 'followers', label: 'Seguidores' },
    { id: 'reactions', label: 'Reações' },
    { id: 'comments', label: 'Comentários' },
    { id: 'shares', label: 'Compartilhamentos' },
    { id: 'profile_views', label: 'Visualizações do perfil' }
  ],
  youtube: [
    { id: 'views', label: 'Visualizações' },
    { id: 'watch_time', label: 'Tempo de visualização' },
    { id: 'avg_view_duration', label: 'Duração média' },
    { id: 'subscribers', label: 'Inscritos' },
    { id: 'engagement_rate', label: 'Taxa de engajamento' },
    { id: 'likes', label: 'Curtidas' },
    { id: 'comments', label: 'Comentários' },
    { id: 'shares', label: 'Compartilhamentos' },
    { id: 'click_through_rate', label: 'Taxa de cliques' }
  ],
  tiktok: [
    { id: 'views', label: 'Visualizações' },
    { id: 'profile_views', label: 'Visualizações do perfil' },
    { id: 'followers', label: 'Seguidores' },
    { id: 'comments', label: 'Comentários' },
    { id: 'shares', label: 'Compartilhamentos' },
    { id: 'likes', label: 'Curtidas' },
    { id: 'video_engagement', label: 'Engajamento dos vídeos' },
    { id: 'watch_time', label: 'Tempo de visualização' },
    { id: 'completion_rate', label: 'Taxa de conclusão' }
  ]
};

export function MetricsSelector({ channel, selectedMetrics, onChange }: MetricsSelectorProps) {
  const [metrics, setMetrics] = useState<MetricOption[]>([]);

  // Atualiza as métricas com base no canal selecionado
  useEffect(() => {
    setMetrics(channelMetrics[channel] || channelMetrics.instagram);
  }, [channel]);

  const handleMetricChange = (metricId: string, checked: boolean) => {
    if (checked) {
      onChange([...selectedMetrics, metricId]);
    } else {
      onChange(selectedMetrics.filter(id => id !== metricId));
    }
  };

  return (
    <div className="space-y-3">
      <Label className="font-medium">Métricas para Acompanhar</Label>
      <div className="grid grid-cols-2 gap-3 mt-2">
        {metrics.map((metric) => (
          <div className="flex items-center space-x-2" key={metric.id}>
            <Checkbox 
              id={`metric-${metric.id}`} 
              checked={selectedMetrics.includes(metric.id)}
              onCheckedChange={(checked) => handleMetricChange(metric.id, checked === true)}
            />
            <Label htmlFor={`metric-${metric.id}`} className="text-sm">{metric.label}</Label>
          </div>
        ))}
      </div>
    </div>
  );
}
