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
        title: 'Posts de Valor para Networking',
        description: 'Compartilhe insights de mercado, aprendizados e tendências em formato de texto com imagem. Poste 3-4 vezes por semana.'
      },
      {
        title: 'Artigos e Documentos para Autoridade',
        description: 'Crie artigos no LinkedIn Pulse (500-1000 palavras) e compartilhe slides/PDFs educativos para fortalecer autoridade profissional.'
      },
      {
        title: 'Vídeos Curtos para Humanização',
        description: 'Produza vídeos curtos com dicas rápidas e storytelling profissional para humanizar a marca e melhorar conexão. Poste 1-2 vezes por semana.'
      },
      {
        title: 'Conteúdo Educativo em Formatos Diversos',
        description: 'Alterne entre posts de texto, artigos, vídeos e documentos para manter o perfil dinâmico. PDFs têm alta taxa de compartilhamento.'
      }
    ],
    paid: [
      {
        title: 'Sponsored Content Estratégico',
        description: 'Impulsione posts do feed (imagem, vídeo, carrossel) que já tiveram bom desempenho orgânico para ampliar o alcance.'
      },
      {
        title: 'Lead Gen e Message Ads',
        description: 'Use formulários de Lead Gen para captura direta (sem sair da plataforma) e Message Ads para comunicação direta na caixa de entrada.'
      },
      {
        title: 'Dynamic Ads e Retargeting',
        description: 'Crie anúncios personalizados com nome/foto do usuário e implemente campanhas de retargeting para quem já interagiu com seu conteúdo.'
      }
    ]
  },
  youtube: {
    organic: [
      {
        title: 'Distribuição Equilibrada de Formatos',
        description: 'Combine Shorts (3-5x por semana), vídeos longos (1-2x por semana), lives (1x por mês) e posts na comunidade (2-3x por semana).'
      },
      {
        title: 'Shorts para Crescimento',
        description: 'Utilize Shorts (15-60s) para tendências e descobertas com CTA simples. São ideais para aumentar alcance e atrair novos inscritos.'
      },
      {
        title: 'Vídeos Longos para Autoridade',
        description: 'Crie conteúdos aprofundados (tutoriais, reviews) com títulos otimizados para SEO. Aumentam tempo de exibição e autoridade.'
      },
      {
        title: 'Lives e Comunidade para Engajamento',
        description: 'Faça lives para interação em tempo real. Use a aba Comunidade para enquetes, teasers e manter o canal ativo entre vídeos.'
      }
    ],
    paid: [
      {
        title: 'Discovery Ads para Novas Audiências',
        description: 'Aparecem como recomendação na página inicial ou resultados de busca. Ideais para aumentar reconhecimento e atrair novos públicos.'
      },
      {
        title: 'In-stream e Bumper Ads para Conversão',
        description: 'Use In-stream (puláveis após 5s) para promoção direta e Bumper Ads (6s não puláveis) para reforço de marca e lembrança.'
      },
      {
        title: 'Remarketing Estratégico',
        description: 'Direcione anúncios a quem já interagiu com seu canal, vídeos ou site. Ótimos para recuperar visitantes e aumentar conversão.'
      }
    ]
  },
  tiktok: {
    organic: [
      {
        title: 'Vídeos Curtos Autênticos',
        description: 'Crie vídeos curtos (15-60s) com conteúdo autêntico e divertido. Poste 1-2 vídeos por dia para maximizar alcance viral.'
      },
      {
        title: 'Responda em Vídeo aos Comentários',
        description: 'Produza 3-4 vídeos por semana respondendo a comentários do público. Estimula engajamento e fortalece a comunidade.'
      },
      {
        title: 'Séries de Conteúdo Conectado',
        description: 'Divida temas em vários vídeos conectados (Parte 1, 2, 3...) para aumentar retenção e fidelização. Crie 1 série semanal.'
      },
      {
        title: 'Lives e Tendências',
        description: 'Realize lives para interação em tempo real (1-2x por mês) e participe de desafios/tendências para aumentar alcance.'
      }
    ],
    paid: [
      {
        title: 'In-Feed e Top View Ads',
        description: 'Use In-Feed Ads que aparecem no feed como vídeos comuns e Top View (exibido ao abrir o app) para grande visibilidade.'
      },
      {
        title: 'Hashtag Challenges e Spark Ads',
        description: 'Crie desafios com hashtag patrocinada para gerar conteúdo do usuário (UGC) e impulsione vídeos orgânicos com Spark Ads.'
      },
      {
        title: 'Remarketing e Parcerias com Creators',
        description: 'Implemente campanhas de remarketing para recuperação de leads e colabore com criadores para conteúdo mais autêntico.'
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
