import React from "react";
import { Card, CardContent } from "@/components/ui/card";

export default function ChannelsLearnContent() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h3 className="text-lg font-bold">Estratégia de Canais: Maximizando o Impacto em Cada Plataforma</h3>
        <p>
          Uma estratégia de canais eficaz não trata todas as plataformas da mesma forma. Cada canal tem características
          únicas e exige uma abordagem específica para maximizar seu potencial dentro da sua estratégia de marketing.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardContent className="pt-6">
            <h4 className="font-semibold text-md mb-2">Princípios de uma Boa Estratégia de Canais:</h4>
            <ul className="list-disc pl-5 space-y-1 mt-3">
              <li>
                <span className="font-medium">Foco:</span> Melhor fazer bem em poucos canais do que mediocremente em muitos
              </li>
              <li>
                <span className="font-medium">Papel específico:</span> Cada canal deve ter um objetivo claro na jornada do cliente
              </li>
              <li>
                <span className="font-medium">Adaptação:</span> O conteúdo deve ser adaptado às características de cada plataforma
              </li>
              <li>
                <span className="font-medium">Sinergia:</span> Os canais devem se complementar e reforçar a mensagem central
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <h4 className="font-semibold text-md mb-2">Definindo para cada Canal:</h4>
            <ul className="list-disc pl-5 space-y-1 mt-3">
              <li>
                <span className="font-medium">Objetivo Primário:</span> Awareness, consideração, conversão ou fidelização?
              </li>
              <li>
                <span className="font-medium">Personas-alvo:</span> Quais públicos você pretende alcançar neste canal?
              </li>
              <li>
                <span className="font-medium">KPIs específicos:</span> Como medirá o sucesso neste canal?
              </li>
              <li>
                <span className="font-medium">Frequência de postagem:</span> Qual ritmo é sustentável e eficaz?
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-2 mt-4">
        <h3 className="text-lg font-bold">Estratégias Específicas por Canal</h3>
        <p>
          Cada plataforma tem características únicas que devem ser consideradas na sua estratégia.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-pink-200">
          <CardContent className="pt-6">
            <h4 className="font-semibold text-md mb-2">Instagram:</h4>
            <ul className="list-disc pl-5 space-y-1">
              <li><span className="font-medium">Melhor para:</span> Brand awareness, engajamento visual</li>
              <li><span className="font-medium">Formatos-chave:</span> Reels, Stories, Carrossel</li>
              <li><span className="font-medium">Dica:</span> Priorize estética consistente e conteúdo imersivo</li>
              <li><span className="font-medium">Métricas-chave:</span> Engajamento, alcance de Stories, salvamentos</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
          <CardContent className="pt-6">
            <h4 className="font-semibold text-md mb-2">LinkedIn:</h4>
            <ul className="list-disc pl-5 space-y-1">
              <li><span className="font-medium">Melhor para:</span> B2B, geração de leads qualificados</li>
              <li><span className="font-medium">Formatos-chave:</span> Artigos, posts longos, documentos</li>
              <li><span className="font-medium">Dica:</span> Priorize conteúdo educativo e profissional</li>
              <li><span className="font-medium">Métricas-chave:</span> Conversões, CTR, engajamento qualificado</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-red-50 to-orange-50 border-red-200">
          <CardContent className="pt-6">
            <h4 className="font-semibold text-md mb-2">YouTube:</h4>
            <ul className="list-disc pl-5 space-y-1">
              <li><span className="font-medium">Melhor para:</span> Educação, construção de autoridade</li>
              <li><span className="font-medium">Formatos-chave:</span> Tutoriais, vídeos longos, webinars</li>
              <li><span className="font-medium">Dica:</span> Invista em qualidade e SEO para vídeos</li>
              <li><span className="font-medium">Métricas-chave:</span> Tempo de visualização, inscritos, CTR</li>
            </ul>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-blue-50 to-sky-50 border-blue-200">
          <CardContent className="pt-6">
            <h4 className="font-semibold text-md mb-2">Facebook:</h4>
            <ul className="list-disc pl-5 space-y-1">
              <li><span className="font-medium">Melhor para:</span> Comunidades, conteúdo direcionado</li>
              <li><span className="font-medium">Formatos-chave:</span> Vídeos, grupos, lives</li>
              <li><span className="font-medium">Dica:</span> Use para cultivar comunidade e relacionamento</li>
              <li><span className="font-medium">Métricas-chave:</span> Crescimento de grupos, compartilhamentos</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 border-cyan-200">
          <CardContent className="pt-6">
            <h4 className="font-semibold text-md mb-2">Google (SEO e Ads):</h4>
            <ul className="list-disc pl-5 space-y-1">
              <li><span className="font-medium">Melhor para:</span> Tráfego qualificado, conversão</li>
              <li><span className="font-medium">Formatos-chave:</span> Blog posts, landing pages, anúncios</li>
              <li><span className="font-medium">Dica:</span> Foque em palavras-chave de alto valor</li>
              <li><span className="font-medium">Métricas-chave:</span> CTR, taxa de conversão, CPA</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-gray-50 to-slate-50 border-slate-200">
          <CardContent className="pt-6">
            <h4 className="font-semibold text-md mb-2">TikTok:</h4>
            <ul className="list-disc pl-5 space-y-1">
              <li><span className="font-medium">Melhor para:</span> Alcance viral, público jovem</li>
              <li><span className="font-medium">Formatos-chave:</span> Vídeos curtos, tendências, desafios</li>
              <li><span className="font-medium">Dica:</span> Priorize autenticidade e conteúdo nativo</li>
              <li><span className="font-medium">Métricas-chave:</span> Visualizações, compartilhamentos, seguidores</li>
            </ul>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-2 mt-4">
        <h3 className="text-lg font-bold">Planejamento de Conteúdo para Canais</h3>
        <p>
          Um calendário editorial bem estruturado é essencial para implementar sua estratégia de canais de forma consistente.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardContent className="pt-6">
            <h4 className="font-semibold text-md mb-2">Elementos de um Bom Calendário Editorial:</h4>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li>
                <span className="font-medium">Temas e pilares de conteúdo:</span> Organize por categorias alinhadas à sua estratégia
              </li>
              <li>
                <span className="font-medium">Formatos por canal:</span> Defina quais formatos funcionam melhor em cada plataforma
              </li>
              <li>
                <span className="font-medium">Frequência realista:</span> Considere seus recursos disponíveis
              </li>
              <li>
                <span className="font-medium">Datas-chave:</span> Inclua eventos sazonais e datas comemorativas relevantes
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <h4 className="font-semibold text-md mb-2">Implementação do Calendário:</h4>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li>
                <span className="font-medium">Repropósito inteligente:</span> Adapte um mesmo conteúdo para formatos diferentes em cada canal
              </li>
              <li>
                <span className="font-medium">Fluxo de trabalho claro:</span> Defina processos de criação, aprovação e publicação
              </li>
              <li>
                <span className="font-medium">Teste e aprenda:</span> Mantenha flexibilidade para ajustar com base em resultados
              </li>
              <li>
                <span className="font-medium">Ferramentas:</span> Use plataformas de gestão de conteúdo para organização
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
      
      <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-200">
        <h4 className="font-bold text-indigo-800 mb-2">Lembre-se:</h4>
        <p>
          O segredo para uma estratégia de canais eficaz não é estar em todas as plataformas possíveis, 
          mas sim escolher estrategicamente onde sua marca pode brilhar e criar conteúdo otimizado 
          para cada ambiente. Qualidade sempre supera quantidade.
        </p>
      </div>
    </div>
  );
}