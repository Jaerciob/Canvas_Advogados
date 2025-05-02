import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLightbulb } from "@fortawesome/free-solid-svg-icons";

interface ChannelTipsProps {
  channel: string;
  strategyType: 'organic' | 'paid';
}

interface Tip {
  title: string;
  description: string;
}

const channelTips: Record<string, Record<'organic' | 'paid', Tip[]>> = {
  instagram: {
    organic: [
      {
        title: 'Foco em Conteúdo Visual de Alta Qualidade',
        description: 'Priorize imagens de alta qualidade e vídeos bem editados. O Instagram é uma plataforma visual onde a estética importa muito.'
      },
      {
        title: 'Explore Todos os Formatos Disponíveis',
        description: 'Alterne entre feed, stories, reels e IGTV para manter o engajamento. Os algoritmos do Instagram tendem a favorecer contas que usam todos os recursos.'
      },
      {
        title: 'Hashtags Estratégicas',
        description: 'Use entre 5-15 hashtags relevantes por post. Combine hashtags populares com hashtags de nicho para maximizar a descoberta.'
      }
    ],
    paid: [
      {
        title: 'Explore o Formato de Carrossel',
        description: 'Anúncios em formato carrossel costumam ter CTR mais alto e menor custo por clique.'
      },
      {
        title: 'Segmente com Precisão',
        description: 'O Instagram oferece opções detalhadas de segmentação. Utilize interesses, comportamentos e dados demográficos para refinar seu público-alvo.'
      },
      {
        title: 'Use Texto Limitado',
        description: 'Mantenha o texto da imagem abaixo de 20% da área total para melhor desempenho e alcance dos anúncios.'
      }
    ]
  },
  facebook: {
    organic: [
      {
        title: 'Conteúdo Nativo para Grupos',
        description: 'Crie conteúdo específico para grupos relevantes ao seu nicho. Grupos oferecem maior envolvimento orgânico que páginas.'
      },
      {
        title: 'Otimize os Horários de Postagem',
        description: 'O Facebook tem alcance orgânico limitado. Poste quando seu público está mais ativo para maximizar o engajamento inicial.'
      },
      {
        title: 'Incentive Interações Significativas',
        description: 'Comentários e compartilhamentos têm maior peso que curtidas no algoritmo. Crie conteúdo que estimule conversações.'
      }
    ],
    paid: [
      {
        title: 'Teste Várias Variações de Anúncios',
        description: 'Crie múltiplas versões do mesmo anúncio com imagens e textos diferentes para identificar o que funciona melhor.'
      },
      {
        title: 'Utilize Públicos Semelhantes',
        description: 'Crie públicos semelhantes (lookalike audiences) baseados em seus clientes existentes para expandir seu alcance.'
      },
      {
        title: 'Defina Objetivos Claros',
        description: 'Selecione o objetivo correto da campanha (tráfego, conversões, reconhecimento) para otimizar a entrega do seu anúncio.'
      }
    ]
  },
  linkedin: {
    organic: [
      {
        title: 'Conteúdo de Liderança de Pensamento',
        description: 'Compartilhe insights originais do setor, análises de tendências e conteúdo educativo que demonstre sua expertise.'
      },
      {
        title: 'Uso Estratégico de Hashtags',
        description: 'Utilize 3-5 hashtags relevantes e específicas do setor para aumentar a descoberta do seu conteúdo.'
      },
      {
        title: 'Explore o Formato de Documento/PDF',
        description: 'Posts com documentos anexados (slides, infográficos) têm taxa de engajamento superior no LinkedIn.'
      }
    ],
    paid: [
      {
        title: 'Segmentação por Cargo e Setor',
        description: 'Aproveite as opções únicas de segmentação B2B do LinkedIn: cargo, tamanho da empresa, setor e habilidades.'
      },
      {
        title: 'Invista em Conteúdo Patrocinado',
        description: 'Conteúdo patrocinado oferece melhor desempenho que anúncios tradicionais, especialmente para geração de leads B2B.'
      },
      {
        title: 'Utilize Formulários de Geração de Lead',
        description: 'Formulários de Lead do LinkedIn pré-preenchem os dados do usuário, aumentando significativamente as taxas de conversão.'
      }
    ]
  },
  youtube: {
    organic: [
      {
        title: 'Otimize para SEO',
        description: 'O YouTube é o segundo maior mecanismo de busca. Use palavras-chave no título, descrição e tags.'
      },
      {
        title: 'Foque na Retenção de Visualização',
        description: 'O algoritmo prioriza vídeos com maior tempo de visualização. Os primeiros 15 segundos são cruciais para captar atenção.'
      },
      {
        title: 'Incentive a Interação',
        description: 'Solicite ativamente likes, comentários e inscrições no seu canal. Responda aos comentários para aumentar o engajamento.'
      }
    ],
    paid: [
      {
        title: 'Anuncie em Sequência',
        description: 'Use diferentes formatos de anúncio em sequência (TrueView, bumpers) para reforçar sua mensagem aos mesmos usuários.'
      },
      {
        title: 'Segmente por Intenção',
        description: 'Utilize a segmentação por intenção de compra e interesse para alcançar usuários em diferentes estágios do funil.'
      },
      {
        title: 'Invista em Criação de Alta Qualidade',
        description: 'No YouTube, a qualidade da produção impacta diretamente os resultados. Invista em vídeos com boa qualidade de áudio e vídeo.'
      }
    ]
  },
  tiktok: {
    organic: [
      {
        title: 'Acompanhe as Tendências',
        description: 'Participe de desafios e tendências populares adaptáveis à sua marca para aumentar a descoberta de conteúdo.'
      },
      {
        title: 'Autenticidade Acima de Tudo',
        description: 'O conteúdo casual e autêntico funciona melhor no TikTok. Evite conteúdo excessivamente produzido ou comercial.'
      },
      {
        title: 'Explore Efeitos e Sons',
        description: 'Utilize efeitos populares e músicas em tendência para aumentar o alcance. O algoritmo favorece conteúdos que usam recursos da plataforma.'
      }
    ],
    paid: [
      {
        title: 'Utilize o TikTok Spark Ads',
        description: 'Promova conteúdo orgânico com bom desempenho usando o formato Spark Ads para maior autenticidade.'
      },
      {
        title: 'Aproveite o TopView',
        description: 'Anúncios TopView (primeiro vídeo que os usuários veem ao abrir o app) oferecem altas taxas de engajamento para campanhas de reconhecimento de marca.'
      },
      {
        title: 'Parcerias com Criadores',
        description: 'Colabore com criadores de conteúdo (TikTokers) do seu nicho para campanhas mais autênticas e efetivas.'
      }
    ]
  }
};

export function ChannelTips({ channel, strategyType }: ChannelTipsProps) {
  const [tips, setTips] = useState<Tip[]>([]);

  // Atualiza as dicas com base no canal e tipo de estratégia selecionados
  useEffect(() => {
    setTips(channelTips[channel]?.[strategyType] || channelTips.instagram[strategyType]);
  }, [channel, strategyType]);

  return (
    <Card className="border-yellow-200 bg-yellow-50">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg flex items-center">
          <FontAwesomeIcon icon={faLightbulb} className="mr-2 h-4 w-4 text-yellow-600" />
          Dicas para {channel.charAt(0).toUpperCase() + channel.slice(1)} ({strategyType === 'organic' ? 'Orgânico' : 'Pago'})
        </CardTitle>
        <CardDescription>Recomendações específicas para este canal</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {tips.map((tip, index) => (
          <div key={index} className="space-y-1">
            <h4 className="font-medium text-sm">{index + 1}. {tip.title}</h4>
            <p className="text-sm text-muted-foreground">{tip.description}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
