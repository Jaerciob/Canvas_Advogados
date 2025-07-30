import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function MessagesLearnContent() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h3 className="text-lg font-bold">Mensagens de Marketing: Comunicando seu Valor com Impacto</h3>
        <p>
          Mensagens eficazes são fundamentais para traduzir seu posicionamento em comunicações
          persuasivas que ressoam com seu público-alvo. Uma boa estratégia de mensagens garante
          que seu diferencial seja comunicado de forma clara, consistente e impactante.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardContent className="pt-6">
            <h4 className="font-semibold text-md mb-2">Mensagem Principal (Core Message):</h4>
            <p className="mb-2">A mensagem central que resume sua proposta de valor e diferencial.</p>
            <div className="bg-slate-50 p-3 rounded border border-slate-200">
              <p className="font-medium">Características:</p>
              <ul className="list-disc pl-5 space-y-1 mt-1">
                <li>Curta e memorizável (5-15 palavras)</li>
                <li>Focada no maior benefício para o cliente</li>
                <li>Diferenciadora e única</li>
                <li>Verdadeira e demonstrável</li>
              </ul>
            </div>
            <p className="mt-3 text-sm italic">Exemplo: "Entregas em até 2 horas, ou a próxima é grátis."</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <h4 className="font-semibold text-md mb-2">Mensagens Secundárias (Support Messages):</h4>
            <p className="mb-2">Mensagens que reforçam e expandem a mensagem principal.</p>
            <div className="bg-slate-50 p-3 rounded border border-slate-200">
              <p className="font-medium">Funções:</p>
              <ul className="list-disc pl-5 space-y-1 mt-1">
                <li>Abordar benefícios específicos</li>
                <li>Responder a objeções comuns</li>
                <li>Destacar características importantes</li>
                <li>Reforçar o posicionamento</li>
              </ul>
            </div>
            <p className="mt-3 text-sm italic">Exemplo: "Mais de 5.000 itens disponíveis para entrega imediata", "Rastreamento em tempo real pelo aplicativo"</p>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-2 mt-4">
        <h3 className="text-lg font-bold">Elementos de Mensagens Persuasivas</h3>
        <p>
          Mensagens que convertem incorporam elementos específicos que motivam o cliente a agir.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-green-50 border-green-200">
          <CardContent className="pt-6">
            <h4 className="font-semibold text-green-800 mb-2 text-center">Problemas & Soluções</h4>
            <div className="bg-white p-3 rounded border border-green-100">
              <ul className="list-disc pl-5 space-y-1">
                <li>Identifique a dor do cliente</li>
                <li>Amplifique as consequências</li>
                <li>Apresente sua solução</li>
                <li>Mostre a transformação</li>
              </ul>
            </div>
            <p className="mt-3 text-sm text-center">"Cansado de esperar dias por entregas? Receba em 2 horas com nosso serviço premium."</p>
          </CardContent>
        </Card>

        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="pt-6">
            <h4 className="font-semibold text-blue-800 mb-2 text-center">Benefícios & Valores</h4>
            <div className="bg-white p-3 rounded border border-blue-100">
              <ul className="list-disc pl-5 space-y-1">
                <li>Foque em benefícios, não recursos</li>
                <li>Conecte com valores emocionais</li>
                <li>Mostre resultados tangibilizados</li>
                <li>Destaque exclusividade</li>
              </ul>
            </div>
            <p className="mt-3 text-sm text-center">"Ganhe mais tempo com sua família enquanto cuidamos das compras para você."</p>
          </CardContent>
        </Card>

        <Card className="bg-purple-50 border-purple-200">
          <CardContent className="pt-6">
            <h4 className="font-semibold text-purple-800 mb-2 text-center">Provas & Garantias</h4>
            <div className="bg-white p-3 rounded border border-purple-100">
              <ul className="list-disc pl-5 space-y-1">
                <li>Inclua provas sociais</li>
                <li>Cite números e estatísticas</li>
                <li>Ofereça garantias</li>
                <li>Reduza o risco percebido</li>
              </ul>
            </div>
            <p className="mt-3 text-sm text-center">"98% dos clientes recomendam nosso serviço. Experimente sem compromisso por 30 dias."</p>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-2 mt-4">
        <h3 className="text-lg font-bold">Framework para Desenvolver Mensagens Eficazes</h3>
      </div>

      <div className="grid grid-cols-1 gap-4">
        <Card>
          <CardContent className="pt-6">
            <ol className="list-decimal pl-5 space-y-3">
              <li>
                <span className="font-medium">Identifique o público específico:</span>
                <p className="mt-1">Adapte suas mensagens para diferentes segmentos e personas. O mesmo benefício pode ser comunicado de formas diferentes dependendo de quem você está tentando alcançar.</p>
              </li>
              <li>
                <span className="font-medium">Determine o problema central:</span>
                <p className="mt-1">Qual é a maior dor ou necessidade que seu produto/serviço resolve para este público? Foque nessa dor principal.</p>
              </li>
              <li>
                <span className="font-medium">Articule o benefício principal:</span>
                <p className="mt-1">Qual é o maior benefício que você entrega? Priorize benefícios emocionais sobre características técnicas.</p>
              </li>
              <li>
                <span className="font-medium">Destaque seu diferencial:</span>
                <p className="mt-1">Por que o cliente deveria escolher você e não a concorrência? O que você oferece que é único ou melhor?</p>
              </li>
              <li>
                <span className="font-medium">Crie um chamado à ação claro:</span>
                <p className="mt-1">O que você quer que seu público faça depois de receber sua mensagem? Seja específico e direto.</p>
              </li>
            </ol>
          </CardContent>
        </Card>
      </div>
      
      <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
        <h4 className="font-bold text-yellow-800 mb-2">Testando e Refinando Mensagens:</h4>
        <p className="mb-2">
          Mensagens eficazes são resultado de testes e melhorias contínuas. Use estas técnicas para otimizar seu impacto:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Realize testes A/B com diferentes versões da mesma mensagem</li>
          <li>Obtenha feedback direto de clientes sobre a clareza e relevância</li>
          <li>Monitore métricas de conversão para cada variação de mensagem</li>
          <li>Ajuste conforme os resultados e as mudanças de mercado</li>
        </ul>
      </div>

      <div className="border-t pt-4">
        <p className="italic text-sm text-gray-600">
          Lembre-se: suas mensagens devem refletir com precisão seu posicionamento e serem consistentes
          em todos os pontos de contato com o cliente. A consistência reforça a credibilidade e fortalece
          o reconhecimento da marca.
        </p>
      </div>
    </div>
  );
}
