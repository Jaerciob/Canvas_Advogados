import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function ObjectivesLearnContent() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h3 className="text-lg font-bold">Definindo Objetivos de Marketing Eficazes</h3>
        <p>
          Objetivos de marketing bem definidos são a base de qualquer estratégia bem-sucedida. Eles fornecem direção,
          ajudam a medir o progresso e mantêm todos alinhados com a visão do negócio.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardContent className="pt-6">
            <h4 className="font-semibold text-md mb-2">Características de bons objetivos:</h4>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <span className="font-medium">Específicos:</span> Devem ser claros e não ambíguos.
              </li>
              <li>
                <span className="font-medium">Mensuráveis:</span> Você precisa conseguir medir o progresso.
              </li>
              <li>
                <span className="font-medium">Atingíveis:</span> Desafiadores, mas possíveis com os recursos disponíveis.
              </li>
              <li>
                <span className="font-medium">Relevantes:</span> Alinhados com a missão e visão da empresa.
              </li>
              <li>
                <span className="font-medium">Temporais:</span> Com prazos claros para realização.
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <h4 className="font-semibold text-md mb-2">Exemplos de objetivos SMART:</h4>
            <ul className="list-disc pl-5 space-y-1">
              <li>"Aumentar as vendas online em 25% nos próximos 6 meses"</li>
              <li>"Conquistar 1.000 novos seguidores no Instagram até o final do trimestre"</li>
              <li>"Reduzir o custo de aquisição de cliente em 15% até dezembro"</li>
              <li>"Lançar 3 novos produtos com receita mínima de R$50k cada até o final do ano"</li>
            </ul>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-2">
        <h3 className="text-lg font-bold">Hierarquia de Objetivos</h3>
        <p>
          É importante ter uma estrutura clara de objetivos primários e secundários:
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardContent className="pt-6">
            <h4 className="font-semibold text-md mb-2">Objetivo Principal do Plano:</h4>
            <p>Este é o objetivo macro que define o propósito central do seu plano de marketing.</p>
            <p className="mt-2">Exemplo: <em>"Estabelecer a marca como líder em soluções sustentáveis no mercado até o final do ano, com crescimento de 30% em receita."</em></p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <h4 className="font-semibold text-md mb-2">Objetivos Específicos:</h4>
            <p>São os objetivos derivados que apoiam o objetivo principal.</p>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li>Aumentar tráfego orgânico em 40%</li>
              <li>Melhorar taxa de conversão em 15%</li>
              <li>Expandir base de clientes em novos segmentos</li>
              <li>Aprimorar percepção de marca em pesquisas de mercado</li>
            </ul>
          </CardContent>
        </Card>
      </div>
      
      <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
        <h4 className="font-bold text-blue-800 mb-2">Dica Profissional:</h4>
        <p>
          Revise seus objetivos regularmente e esteja preparado para ajustá-los conforme as condições de mercado mudarem.
          A flexibilidade estratégica é tão importante quanto o planejamento inicial.
        </p>
      </div>

      <div className="border-t pt-4">
        <p className="italic text-sm text-gray-600">
          Lembre-se: os objetivos devem guiar todas as decisões estratégicas e táticas do seu plano de marketing.
          Sem objetivos claros, é impossível determinar se suas campanhas estão realmente gerando resultados.
        </p>
      </div>
    </div>
  );
}
