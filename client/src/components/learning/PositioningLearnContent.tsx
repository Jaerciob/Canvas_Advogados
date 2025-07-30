import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function PositioningLearnContent() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h3 className="text-lg font-bold">Posicionamento de Marca: Ocupando um Lugar Distinto na Mente do Cliente</h3>
        <p>
          O posicionamento define como sua marca se destaca na mente do consumidor em relação à concorrência.
          Um posicionamento forte cria uma impressão clara, única e valiosa que diferencia sua marca
          e influencia as decisões de compra.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardContent className="pt-6">
            <h4 className="font-semibold text-md mb-2">Elementos de um Posicionamento Forte:</h4>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <span className="font-medium">Relevância:</span> Conecta-se a uma necessidade ou desejo real do cliente
              </li>
              <li>
                <span className="font-medium">Diferença:</span> Oferece algo distinto que a concorrência não pode reivindicar
              </li>
              <li>
                <span className="font-medium">Credibilidade:</span> É autêntico e pode ser comprovado
              </li>
              <li>
                <span className="font-medium">Clareza:</span> É comunicado de forma simples e direta
              </li>
              <li>
                <span className="font-medium">Consistência:</span> É aplicado em todos os pontos de contato
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <h4 className="font-semibold text-md mb-2">Estratégias de Posicionamento:</h4>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <span className="font-medium">Atributo:</span> Foco em uma característica específica (ex: Volvo - segurança)
              </li>
              <li>
                <span className="font-medium">Benefício:</span> Ênfase no valor entregue (ex: Dove - beleza real)
              </li>
              <li>
                <span className="font-medium">Uso/Aplicação:</span> Como é utilizado (ex: Gatorade - para atletas)
              </li>
              <li>
                <span className="font-medium">Qualidade/Preço:</span> Valor percebido (ex: Stella Artois - premium)
              </li>
              <li>
                <span className="font-medium">Contra Concorrente:</span> Diferenciação direta (ex: Avis - "We try harder")
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-2 mt-4">
        <h3 className="text-lg font-bold">Como Formular um Posicionamento Eficaz</h3>
        <p>
          Uma declaração de posicionamento bem elaborada segue uma estrutura clara que comunica o valor
          único da sua marca para um público específico.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="pt-6">
            <h4 className="font-semibold text-blue-800 mb-3">Fórmula para Declaração de Posicionamento:</h4>
            <div className="bg-white p-4 rounded-md border border-blue-200 space-y-3">
              <p className="font-medium">
                Para <span className="text-blue-600">[público-alvo]</span>, a marca <span className="text-blue-600">[nome da sua marca]</span> é a única <span className="text-blue-600">[categoria]</span> que <span className="text-blue-600">[ponto de diferença]</span> porque <span className="text-blue-600">[razão para acreditar]</span>.
              </p>
              <p className="text-sm text-gray-600 italic">
                Exemplo: Para profissionais ocupados que valorizam produtividade, o MacBook é o único computador que combina desempenho e durabilidade com design intuitivo porque é construído com tecnologia pioneira e simplicidade em seu DNA.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
        <Card>
          <CardContent className="pt-6">
            <h4 className="font-semibold text-md mb-2">1. Identifique seu espaço</h4>
            <p>Analise o mercado para encontrar oportunidades inexploradas ou subatendidas. Busque áreas onde há necessidades não satisfeitas ou onde a concorrência é fraca.</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <h4 className="font-semibold text-md mb-2">2. Conheça seu público</h4>
            <p>Entenda profundamente as necessidades, desejos, preocupações e comportamentos do seu público-alvo. Qual problema específico você resolve para eles?</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <h4 className="font-semibold text-md mb-2">3. Defina sua diferença</h4>
            <p>Identifique o que torna sua marca verdadeiramente única. Concentre-se em atributos que são importantes para seu público e difíceis para a concorrência copiar.</p>
          </CardContent>
        </Card>
      </div>
      
      <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
        <h4 className="font-bold text-purple-800 mb-2">Exemplos de Posicionamentos Memoráveis:</h4>
        <ul className="list-disc pl-5 space-y-1">
          <li>
            <span className="font-medium">Apple:</span> "Pense diferente" - Posicionamento baseado em inovação e criatividade
          </li>
          <li>
            <span className="font-medium">Airbnb:</span> "Pertencement em qualquer lugar" - Posicionamento baseado em experiência
          </li>
          <li>
            <span className="font-medium">Nike:</span> "Just Do It" - Posicionamento baseado em atitude e determinação
          </li>
          <li>
            <span className="font-medium">Harley-Davidson:</span> "Liberdade americana na estrada" - Posicionamento baseado em estilo de vida
          </li>
        </ul>
      </div>

      <div className="border-t pt-4">
        <p className="italic text-sm text-gray-600">
          Lembre-se: um bom posicionamento requer escolhas estratégicas - você não pode ser tudo para todos.
          Concentre-se no que você faz de melhor e comunique isso de forma clara, consistente e memorável.
        </p>
      </div>
    </div>
  );
}
