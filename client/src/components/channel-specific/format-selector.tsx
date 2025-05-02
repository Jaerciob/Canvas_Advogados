import { useState, useEffect } from 'react';
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";

interface FormatSelectorProps {
  channel: string;
  selectedFormats: string[];
  onChange: (formats: string[]) => void;
}

interface FormatOption {
  id: string;
  label: string;
}

// Mapeamento de formatos por canal
const channelFormats: Record<string, FormatOption[]> = {
  instagram: [
    { id: 'feed', label: 'Feed' },
    { id: 'reels', label: 'Reels' },
    { id: 'stories', label: 'Stories' },
    { id: 'carousel', label: 'Carrossel' },
    { id: 'igtv', label: 'IGTV' }
  ],
  facebook: [
    { id: 'post', label: 'Post' },
    { id: 'video', label: 'Vídeo' },
    { id: 'stories', label: 'Stories' },
    { id: 'live', label: 'Live' },
    { id: 'carousel', label: 'Carrossel' },
    { id: 'group', label: 'Grupo' }
  ],
  linkedin: [
    { id: 'post', label: 'Post' },
    { id: 'article', label: 'Artigo' },
    { id: 'video', label: 'Vídeo' },
    { id: 'poll', label: 'Enquete' },
    { id: 'document', label: 'Documento' },
    { id: 'newsletter', label: 'Newsletter' }
  ],
  youtube: [
    { id: 'video', label: 'Vídeo Longo' },
    { id: 'shorts', label: 'Shorts' },
    { id: 'livestream', label: 'Live' },
    { id: 'premiere', label: 'Premiere' },
    { id: 'community', label: 'Post na Comunidade' },
    { id: 'series', label: 'Série' }
  ],
  tiktok: [
    { id: 'video', label: 'Vídeo' },
    { id: 'duet', label: 'Dueto' },
    { id: 'stitch', label: 'Stitch' },
    { id: 'live', label: 'LIVE' },
    { id: 'photo', label: 'Foto' },
    { id: 'series', label: 'Série' }
  ]
};

export function FormatSelector({ channel, selectedFormats, onChange }: FormatSelectorProps) {
  const [formats, setFormats] = useState<FormatOption[]>([]);

  // Atualiza os formatos com base no canal selecionado
  useEffect(() => {
    setFormats(channelFormats[channel] || channelFormats.instagram);
  }, [channel]);

  const handleFormatChange = (formatId: string, checked: boolean) => {
    if (checked) {
      onChange([...selectedFormats, formatId]);
    } else {
      onChange(selectedFormats.filter(id => id !== formatId));
    }
  };

  return (
    <div className="space-y-3">
      <Label className="font-medium">Formatos de Conteúdo</Label>
      <div className="grid grid-cols-2 gap-3 mt-2">
        {formats.map((format) => (
          <div className="flex items-center space-x-2" key={format.id}>
            <Checkbox 
              id={`format-${format.id}`} 
              checked={selectedFormats.includes(format.id)}
              onCheckedChange={(checked) => handleFormatChange(format.id, checked === true)}
            />
            <Label htmlFor={`format-${format.id}`} className="text-sm">{format.label}</Label>
          </div>
        ))}
      </div>
    </div>
  );
}
