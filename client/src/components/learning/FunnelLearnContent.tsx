import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function FunnelLearnContent() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h3 className="text-lg font-bold">Funil de Vendas: O Mapa de Jornada do Cliente</h3>
        <p>
          O funil de vendas representa a jornada que um prospect percorre desde o primeiro contato com sua marca 
          até se tornar um cliente. Compreender e otimizar cada estágio do funil é essencial para 
          uma estratégia de marketing eficaz.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="pt-6">
            <h4 className="font-semibold text-md mb-2 text-blue-800">1. ATRAIR (Topo do Funil)</h4>
            <p><strong>Objetivo:</strong> Gerar conhecimento e interesse inicial</p>
            <ul className="list-disc pl-5 space-y-1 mt-3">
              <li>
                <span className="font-medium">Canais:</span> SEO, conteúdo, mídias sociais, anúncios
              </li>
              <li>
                <span className="font-medium">Métricas:</span> Tráfego, impressões, alcance, visualizações
              </li>
              <li>
                <span className="font-medium">Conteúdo:</span> Blog posts, vídeos informativos, infográficos
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card className="bg-indigo-50 border-indigo-200">
          <CardContent className="pt-6">
            <h4 className="font-semibold text-md mb-2 text-indigo-800">2. CONSTRUIR RELACIONAMENTO (Meio do Funil)</h4>
            <p><strong>Objetivo:</strong> Desenvolver interesse e consideração</p>
            <ul className="list-disc pl-5 space-y-1 mt-3">
              <li>
                <span className="font-medium">Canais:</span> Email marketing, webinars, remarketing
              </li>
              <li>
                <span className="font-medium">Métricas:</span> Taxa de abertura, engajamento, tempo no site
              </li>
              <li>
                <span className="font-medium">Conteúdo:</span> E-books, demonstrações, cases, comparativos
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card className="bg-purple-50 border-purple-200">
          <CardContent className="pt-6">
            <h4 className="font-semibold text-md mb-2 text-purple-800">3. VENDER (Fundo do Funil)</h4>
            <p><strong>Objetivo:</strong> Converter em vendas e fidelizar</p>
            <ul className="list-disc pl-5 space-y-1 mt-3">
              <li>
                <span className="font-medium">Canais:</span> Vendas diretas, email, retargeting
              </li>
              <li>
                <span className="font-medium">Métricas:</span> Taxa de conversão, ROI, valor do cliente
              </li>
              <li>
                <span className="font-medium">Conteúdo:</span> Depoimentos, descontos, demonstrações
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-2 mt-4">
        <h3 className="text-lg font-bold">Definindo Objetivos por Estágio do Funil</h3>
        <p>
          Para cada estágio do funil, é importante definir objetivos específicos que ajudem a mover o cliente 
          para o próximo estágio:
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        <Card>
          <CardContent className="pt-6">
            <h4 className="font-semibold text-md mb-2">Exemplos de Objetivos por Estágio:</h4>
            <ul className="space-y-3">
              <li>
                <strong className="text-blue-700">Atrair:</strong>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Aumentar o tráfego do site em 30% em 3 meses</li>
                  <li>Gerar 5.000 novas visualizações de conteúdo mensalmente</li>
                  <li>Ampliar alcance em mídias sociais para 50.000 pessoas por mês</li>
                </ul>
              </li>
              <li>
                <strong className="text-indigo-700">Construir Relacionamento:</strong>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Converter 10% dos visitantes em leads qualificados</li>
                  <li>Atingir taxa de abertura de 25% em emails de nutrição</li>
                  <li>Conseguir 500 inscrições para webinars mensais</li>
                </ul>
              </li>
              <li>
                <strong className="text-purple-700">Vender:</strong>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Converter 20% dos leads qualificados em vendas</li>
                  <li>Aumentar o ticket médio em 15%</li>
                  <li>Reduzir o ciclo de vendas em 20%</li>
                </ul>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
      
      <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
        <h4 className="font-bold text-yellow-800 mb-2">Dica de Orçamento:</h4>
        <p>
          Distribua seu orçamento de acordo com a importância estratégica de cada estágio do funil.
          Em muitos casos, investir mais no topo do funil (atrair) é necessário para alimentar o restante
          do processo, mas analise onde estão seus maiores gargalos de conversão.
        </p>
      </div>

      <div className="border-t pt-4">
        <p className="italic text-sm text-gray-600">
          Ao definir objetivos claros para cada estágio do funil, você consegue criar campanhas mais focadas
          e mensurar com precisão a eficácia das suas estratégias de marketing.
        </p>
      </div>
    </div>
  );
}
