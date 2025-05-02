import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function StrategyLearnContent() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h3 className="text-lg font-bold">Estratégia de Marketing: Alinhando seu Posicionamento com seu Público</h3>
        <p>
          Uma estratégia de marketing eficaz define claramente como sua marca se posiciona no mercado,
          comunica sua proposta de valor e estabelece conexões significativas com seu público-alvo
          através dos canais mais relevantes.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardContent className="pt-6">
            <h4 className="font-semibold text-md mb-2">Posicionamento:</h4>
            <p>O posicionamento define como você quer ser percebido na mente do seu cliente em relação aos concorrentes.</p>
            <ul className="list-disc pl-5 space-y-1 mt-3">
              <li>
                <span className="font-medium">Exclusivo:</span> Deve ser único e difícil de copiar
              </li>
              <li>
                <span className="font-medium">Relevante:</span> Deve resolver um problema real do cliente
              </li>
              <li>
                <span className="font-medium">Crível:</span> Deve ser autêntico e demonstrável
              </li>
              <li>
                <span className="font-medium">Claro:</span> Deve ser fácil de entender e comunicar
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <h4 className="font-semibold text-md mb-2">Mensagens-Chave:</h4>
            <p>São os pontos centrais que você deseja comunicar sobre sua marca.</p>
            <ul className="list-disc pl-5 space-y-1 mt-3">
              <li>
                <span className="font-medium">Mensagem Principal:</span> A proposição de valor central
              </li>
              <li>
                <span className="font-medium">Mensagens Secundárias:</span> Benefícios específicos que reforçam a mensagem principal
              </li>
              <li>
                <span className="font-medium">Provas:</span> Fatos, números ou casos que validam suas afirmações
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-2 mt-4">
        <h3 className="text-lg font-bold">Voz da Marca e Arquétipos</h3>
        <p>
          A voz da sua marca é a personalidade que transparece em todas as comunicações. Os arquétipos ajudam
          a definir essa personalidade de forma consistente.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-slate-50">
          <CardContent className="pt-6">
            <h4 className="font-semibold text-md mb-2">Linguagem da Marca:</h4>
            <ul className="list-disc pl-5 space-y-1">
              <li>Vocabulário e termos preferidos</li>
              <li>Estilo de escrita (formal, casual, técnico)</li>
              <li>Expressões características</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="bg-slate-50">
          <CardContent className="pt-6">
            <h4 className="font-semibold text-md mb-2">Tom de Voz:</h4>
            <ul className="list-disc pl-5 space-y-1">
              <li>Amigável vs. Autoridade</li>
              <li>Empolgado vs. Reservado</li>
              <li>Ousado vs. Conservador</li>
              <li>Informal vs. Formal</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="bg-slate-50">
          <CardContent className="pt-6">
            <h4 className="font-semibold text-md mb-2">Arquétipos Comuns:</h4>
            <ul className="list-disc pl-5 space-y-1">
              <li>O Herói (Nike, desafiador)</li>
              <li>O Sábio (Google, especialista)</li>
              <li>O Criador (Adobe, inovador)</li>
              <li>O Cuidador (Dove, nutrir)</li>
              <li>O Mago (Disney, transformador)</li>
            </ul>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-2 mt-4">
        <h3 className="text-lg font-bold">Canais e Conteúdo</h3>
        <p>
          Escolher os canais certos e criar conteúdo alinhado à sua estratégia é essencial para implementar seu posicionamento.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardContent className="pt-6">
            <h4 className="font-semibold text-md mb-2">Seleção de Canais:</h4>
            <p>Escolha canais com base em 3 critérios principais:</p>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li>
                <span className="font-medium">Presença do público-alvo:</span> Onde sua persona está?
              </li>
              <li>
                <span className="font-medium">Adequação ao formato de conteúdo:</span> Seus conteúdos funcionam bem no canal?
              </li>
              <li>
                <span className="font-medium">Recursos disponíveis:</span> Você tem capacidade para manter o canal?
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <h4 className="font-semibold text-md mb-2">Estratégia de Conteúdo:</h4>
            <p>Defina sua abordagem de conteúdo baseado em:</p>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li>
                <span className="font-medium">Pilares de conteúdo:</span> Grandes temas alinhados ao seu posicionamento
              </li>
              <li>
                <span className="font-medium">Formatos prioritários:</span> Blog, vídeo, podcast, infográficos, etc.
              </li>
              <li>
                <span className="font-medium">Calendário editorial:</span> Frequência e programação de conteúdos
              </li>
              <li>
                <span className="font-medium">Métricas de engajamento:</span> Como medir o sucesso dos conteúdos
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
      
      <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-200">
        <h4 className="font-bold text-indigo-800 mb-2">Chave para o Sucesso:</h4>
        <p>
          A consistência na aplicação da sua estratégia em todos os pontos de contato é crucial.
          Seu posicionamento, mensagens, voz da marca e canais devem trabalhar em harmonia para criar
          uma impressão coerente e memorável na mente do consumidor.
        </p>
      </div>

      <div className="border-t pt-4">
        <p className="italic text-sm text-gray-600">
          Lembre-se: sua estratégia de marketing deve servir como guia para todas as decisões táticas
          que seguirão na fase de implementação de campanhas e ações específicas.
        </p>
      </div>
    </div>
  );
}
