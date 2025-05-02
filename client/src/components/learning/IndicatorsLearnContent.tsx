import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function IndicatorsLearnContent() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h3 className="text-lg font-bold">Indicadores de Marketing: Medindo o Que Importa</h3>
        <p>
          Medir os resultados de marketing é essencial para otimizar suas estratégias e garantir
          retorno sobre investimento. Os indicadores certos ajudam a tomar decisões baseadas em dados
          e demonstrar o valor das suas ações de marketing.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardContent className="pt-6">
            <h4 className="font-semibold text-md mb-2">KPIs de Aquisição:</h4>
            <p className="mb-2">Medem a eficácia em atrair novos visitantes e leads para seu funil.</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <span className="font-medium">Tráfego do Site:</span> Volume e fontes de visitantes
              </li>
              <li>
                <span className="font-medium">Taxa de Novos Visitantes:</span> Percentual de visitantes de primeira viagem
              </li>
              <li>
                <span className="font-medium">Custo por Lead (CPL):</span> Quanto custa adquirir um lead qualificado
              </li>
              <li>
                <span className="font-medium">Taxa de Conversão de Leads:</span> Visitantes que se tornam leads
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <h4 className="font-semibold text-md mb-2">KPIs de Engajamento:</h4>
            <p className="mb-2">Avaliam como seu público interage com seu conteúdo e marca.</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <span className="font-medium">Taxa de Abertura de Email:</span> Percentual de emails abertos
              </li>
              <li>
                <span className="font-medium">Taxa de Cliques (CTR):</span> Frequência com que links são clicados
              </li>
              <li>
                <span className="font-medium">Tempo no Site:</span> Duração média das sessões
              </li>
              <li>
                <span className="font-medium">Taxa de Rejeição:</span> Visitantes que saem sem interagir
              </li>
              <li>
                <span className="font-medium">Engajamento nas Redes Sociais:</span> Curtidas, comentários, compartilhamentos
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardContent className="pt-6">
            <h4 className="font-semibold text-md mb-2">KPIs de Conversão:</h4>
            <p className="mb-2">Medem a eficácia em transformar leads em clientes.</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <span className="font-medium">Taxa de Conversão de Vendas:</span> Leads que se tornam clientes
              </li>
              <li>
                <span className="font-medium">Custo de Aquisição de Cliente (CAC):</span> Investimento para obter um cliente
              </li>
              <li>
                <span className="font-medium">Valor Médio do Pedido:</span> Valor médio das vendas
              </li>
              <li>
                <span className="font-medium">Receita por Cliente:</span> Valor gerado por cada cliente
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <h4 className="font-semibold text-md mb-2">KPIs de Resultado:</h4>
            <p className="mb-2">Avaliam o impacto financeiro e estratégico das ações de marketing.</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <span className="font-medium">ROI de Marketing:</span> Retorno sobre o investimento em marketing
              </li>
              <li>
                <span className="font-medium">Lifetime Value (LTV):</span> Valor total que um cliente gera ao longo do tempo
              </li>
              <li>
                <span className="font-medium">Participação de Mercado:</span> Percentual do mercado que você possui
              </li>
              <li>
                <span className="font-medium">Net Promoter Score (NPS):</span> Indicação da lealdade do cliente
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>

      <div className="bg-green-50 p-4 rounded-lg border border-green-200">
        <h4 className="font-bold text-green-800 mb-2">Fórmula para KPIs eficazes:</h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-2">
          <div className="bg-white p-3 rounded-md border border-green-100 flex flex-col items-center text-center">
            <div className="text-xl font-bold text-green-600 mb-1">1</div>
            <p>Escolha apenas 3-5 KPIs principais por objetivo</p>
          </div>
          <div className="bg-white p-3 rounded-md border border-green-100 flex flex-col items-center text-center">
            <div className="text-xl font-bold text-green-600 mb-1">2</div>
            <p>Defina metas claras para cada indicador</p>
          </div>
          <div className="bg-white p-3 rounded-md border border-green-100 flex flex-col items-center text-center">
            <div className="text-xl font-bold text-green-600 mb-1">3</div>
            <p>Monitore regularmente e ajuste suas estratégias</p>
          </div>
        </div>
      </div>

      <div className="border-t pt-4">
        <p className="italic text-sm text-gray-600">
          Lembre-se: o importante não é apenas coletar dados, mas extrair insights acionáveis deles. 
          Seus KPIs devem estar diretamente alinhados aos objetivos de negócio e ajudar a responder 
          a pergunta: "Nossas ações de marketing estão gerando os resultados esperados?"
        </p>
      </div>
    </div>
  );
}
