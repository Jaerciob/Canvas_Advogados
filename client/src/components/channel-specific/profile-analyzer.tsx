import { useState, useEffect } from 'react';
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInfoCircle } from "@fortawesome/free-solid-svg-icons";

interface ProfileAnalyzerProps {
  channel: string;
  profileData: {
    followerCount?: number;
    engagementRate?: number;
    topPerformingContent?: string;
    postingFrequency?: number;
    strengths?: string[];
    weaknesses?: string[];
  };
  onUpdate: (field: string, value: any) => void;
}

interface ChannelField {
  id: string;
  label: string;
  type: 'number' | 'text' | 'text-area';
  placeholder: string;
  tooltip?: string;
}

const channelFields: Record<string, ChannelField[]> = {
  instagram: [
    { id: 'followerCount', label: 'Número de Seguidores', type: 'number', placeholder: 'Ex: 5000' },
    { id: 'engagementRate', label: 'Taxa de Engajamento (%)', type: 'number', placeholder: 'Ex: 3.5', tooltip: 'Média de engajamento por post dividido pelo número de seguidores, multiplicado por 100' },
    { id: 'topPerformingContent', label: 'Conteúdo de Melhor Desempenho', type: 'text-area', placeholder: 'Ex: Reels de tutoriais, posts com questionários...' },
    { id: 'postingFrequency', label: 'Frequência de Postagem (por semana)', type: 'number', placeholder: 'Ex: 5' }
  ],
  facebook: [
    { id: 'followerCount', label: 'Seguidores da Página', type: 'number', placeholder: 'Ex: 8000' },
    { id: 'engagementRate', label: 'Taxa de Engajamento (%)', type: 'number', placeholder: 'Ex: 2.1', tooltip: 'Total de interações dividido pelo alcance, multiplicado por 100' },
    { id: 'topPerformingContent', label: 'Conteúdo de Melhor Desempenho', type: 'text-area', placeholder: 'Ex: Vídeos curtos, enquetes, eventos...' },
    { id: 'postingFrequency', label: 'Frequência de Postagem (por semana)', type: 'number', placeholder: 'Ex: 4' }
  ],
  linkedin: [
    { id: 'followerCount', label: 'Seguidores/Conexões', type: 'number', placeholder: 'Ex: 3500' },
    { id: 'engagementRate', label: 'Taxa de Engajamento (%)', type: 'number', placeholder: 'Ex: 4.2', tooltip: 'Total de interações dividido pelo número de impressões, multiplicado por 100' },
    { id: 'topPerformingContent', label: 'Conteúdo de Melhor Desempenho', type: 'text-area', placeholder: 'Ex: Artigos de liderança, cases de estudo, insights de mercado...' },
    { id: 'postingFrequency', label: 'Frequência de Postagem (por semana)', type: 'number', placeholder: 'Ex: 3' }
  ],
  youtube: [
    { id: 'followerCount', label: 'Número de Inscritos', type: 'number', placeholder: 'Ex: 10000' },
    { id: 'engagementRate', label: 'Taxa de Engajamento (%)', type: 'number', placeholder: 'Ex: 8.5', tooltip: 'Total de likes, comentários e compartilhamentos dividido pelo número de visualizações, multiplicado por 100' },
    { id: 'topPerformingContent', label: 'Conteúdo de Melhor Desempenho', type: 'text-area', placeholder: 'Ex: Tutoriais, reviews, vlogs...' },
    { id: 'postingFrequency', label: 'Frequência de Postagem (por mês)', type: 'number', placeholder: 'Ex: 8' }
  ],
  tiktok: [
    { id: 'followerCount', label: 'Número de Seguidores', type: 'number', placeholder: 'Ex: 15000' },
    { id: 'engagementRate', label: 'Taxa de Engajamento (%)', type: 'number', placeholder: 'Ex: 12.8', tooltip: 'Total de likes, comentários e compartilhamentos dividido pelo número de visualizações, multiplicado por 100' },
    { id: 'topPerformingContent', label: 'Conteúdo de Melhor Desempenho', type: 'text-area', placeholder: 'Ex: Danças, desafios, memes, tutoriais...' },
    { id: 'postingFrequency', label: 'Frequência de Postagem (por semana)', type: 'number', placeholder: 'Ex: 7' }
  ]
};

export function ProfileAnalyzer({ channel, profileData, onUpdate }: ProfileAnalyzerProps) {
  const [fields, setFields] = useState<ChannelField[]>([]);

  // Atualiza os campos com base no canal selecionado
  useEffect(() => {
    setFields(channelFields[channel] || channelFields.instagram);
  }, [channel]);

  const handleInputChange = (field: string, value: any) => {
    onUpdate(field, value);
  };

  return (
    <Card className="border border-primary/20">
      <CardContent className="pt-6 space-y-4">
        {fields.map((field) => (
          <div className="space-y-2" key={field.id}>
            <div className="flex items-center space-x-2">
              <Label htmlFor={`profile-${field.id}`} className="font-medium">{field.label}</Label>
              {field.tooltip && (
                <div className="text-muted-foreground text-sm" title={field.tooltip}>
                  <FontAwesomeIcon icon={faInfoCircle} className="h-3 w-3" />
                </div>
              )}
            </div>
            
            {field.type === 'text-area' ? (
              <textarea
                id={`profile-${field.id}`}
                className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                placeholder={field.placeholder}
                value={(profileData[field.id as keyof typeof profileData] as string) || ''}
                onChange={(e) => handleInputChange(field.id, e.target.value)}
                rows={3}
              />
            ) : (
              <Input
                id={`profile-${field.id}`}
                type={field.type}
                placeholder={field.placeholder}
                value={(profileData[field.id as keyof typeof profileData] as number) || ''}
                onChange={(e) => handleInputChange(field.id, field.type === 'number' ? parseFloat(e.target.value) || 0 : e.target.value)}
              />
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
