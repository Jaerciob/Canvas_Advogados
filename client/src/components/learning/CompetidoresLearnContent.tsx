import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Users, ShieldCheck, Target, Eye } from 'lucide-react';

export default function CompetidoresLearnContent() {
  const [activeTab, setActiveTab] = useState('visaoGeral');

  return (
    <div className="bg-neutral-50 p-6 rounded-lg shadow-sm border border-neutral-200">
      <h2 className="text-2xl font-bold text-center text-[#010D26] mb-4">O que é Análise de Competidores?</h2>
      
      <p className="text-gray-700 mb-6">
        A análise de competidores é um processo de pesquisa e avaliação de empresas concorrentes para identificar seus pontos fortes, fracos, diferenciadores e posicionamento no mercado. É fundamental para desenvolver vantagens competitivas e criar propostas de valor únicas que se destaquem no mercado.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 mb-6">
        <Button 
          variant={activeTab === 'visaoGeral' ? 'default' : 'outline'}
          className={`${activeTab === 'visaoGeral' ? 'bg-blue-600' : ''}`}
          onClick={() => setActiveTab('visaoGeral')}
        >
          Visão Geral
        </Button>
        <Button 
          variant={activeTab === 'competidoresDiretos' ? 'default' : 'outline'}
          className={`${activeTab === 'competidoresDiretos' ? 'bg-green-600' : ''}`}
          onClick={() => setActiveTab('competidoresDiretos')}
        >
          Competidores Diretos
        </Button>
        <Button 
          variant={activeTab === 'competidoresIndiretos' ? 'default' : 'outline'}
          className={`${activeTab === 'competidoresIndiretos' ? 'bg-rose-600' : ''}`}
          onClick={() => setActiveTab('competidoresIndiretos')}
        >
          Competidores Indiretos
        </Button>
        <Button 
          variant={activeTab === 'diferenciais' ? 'default' : 'outline'}
          className={`${activeTab === 'diferenciais' ? 'bg-amber-600' : ''}`}
          onClick={() => setActiveTab('diferenciais')}
        >
          Diferenciais
        </Button>
      </div>

      <div className="bg-white rounded-lg p-6 shadow-sm">
        {activeTab === 'visaoGeral' && (
          <div>
            <h3 className="text-xl font-bold mb-4">Visão Geral da Análise de Competidores</h3>
            
            <p className="mb-4">
              A análise competitiva é essencial para entender o cenário em que seu negócio opera. Ela permite identificar oportunidades de mercado, antecipar ameaças, e definir um posicionamento estratégico eficaz.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                <h4 className="font-semibold text-blue-800 mb-2 flex items-center">
                  <Eye className="h-5 w-5 mr-2" />
                  Benefícios da Análise
                </h4>
                <ul className="list-disc pl-6 text-gray-700 space-y-1">
                  <li>Identificação de lacunas no mercado</li>
                  <li>Descoberta de tendências do setor</li>
                  <li>Definição de preços competitivos</li>
                  <li>Desenvolvimento de estratégias de diferenciação</li>
                </ul>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                <h4 className="font-semibold text-blue-800 mb-2 flex items-center">
                  <Target className="h-5 w-5 mr-2" />
                  Elementos para Analisar
                </h4>
                <ul className="list-disc pl-6 text-gray-700 space-y-1">
                  <li>Produtos e serviços oferecidos</li>
                  <li>Estratégias de preço e posicionamento</li>
                  <li>Canais de distribuição e presença online</li>
                  <li>Comunicação e mensagens de marketing</li>
                  <li>Pontos fortes e fracos percebidos</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'competidoresDiretos' && (
          <div>
            <h3 className="text-xl font-bold mb-4">Competidores Diretos</h3>
            
            <p className="mb-4">
              Competidores diretos são empresas que oferecem produtos ou serviços similares aos seus, atendendo às mesmas necessidades dos clientes e competindo pelo mesmo segmento de mercado.
            </p>

            <div className="bg-green-50 p-4 rounded-lg border border-green-100 mb-4">
              <h4 className="font-semibold text-green-800 mb-2">Como identificar competidores diretos:</h4>
              <ol className="list-decimal pl-6 text-gray-700 space-y-2">
                <li>Liste empresas que vendem produtos/serviços similares aos seus</li>
                <li>Identifique quem atende o mesmo público-alvo</li>
                <li>Observe quem resolve os mesmos problemas que seu negócio</li>
                <li>Verifique quem possui precificação e posicionamento semelhantes</li>
              </ol>
            </div>

            <div className="bg-green-50 p-4 rounded-lg border border-green-100">
              <h4 className="font-semibold text-green-800 mb-2">O que analisar nos competidores diretos:</h4>
              <ul className="list-disc pl-6 text-gray-700 space-y-1">
                <li>Pontos fortes e fracos de seus produtos/serviços</li>
                <li>Estratégias de preço e promoções</li>
                <li>Qualidade do atendimento ao cliente</li>
                <li>Presença digital e estratégia de conteúdo</li>
                <li>Reputação e avaliações de clientes</li>
                <li>Participação de mercado e crescimento</li>
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'competidoresIndiretos' && (
          <div>
            <h3 className="text-xl font-bold mb-4">Competidores Indiretos</h3>
            
            <p className="mb-4">
              Competidores indiretos são empresas que atendem às mesmas necessidades dos clientes, mas com produtos ou serviços diferentes dos seus. Eles representam soluções alternativas para o mesmo problema.
            </p>

            <div className="bg-rose-50 p-4 rounded-lg border border-rose-100 mb-4">
              <h4 className="font-semibold text-rose-800 mb-2">Características dos competidores indiretos:</h4>
              <ul className="list-disc pl-6 text-gray-700 space-y-1">
                <li>Oferecem soluções alternativas para as mesmas necessidades</li>
                <li>Podem atrair seu público com abordagens diferentes</li>
                <li>Representam ameaças futuras se expandirem suas ofertas</li>
                <li>Muitas vezes são negligenciados nas análises competitivas</li>
              </ul>
            </div>

            <div className="bg-rose-50 p-4 rounded-lg border border-rose-100">
              <h4 className="font-semibold text-rose-800 mb-2">Exemplo prático:</h4>
              <p className="text-gray-700">
                Para um restaurante de comida saudável, competidores diretos seriam outros restaurantes com foco em alimentação saudável. Já os competidores indiretos incluiriam: serviços de entrega de refeições prontas saudáveis, supermercados que vendem opções saudáveis pré-preparadas, aplicativos de receitas saudáveis para cozinhar em casa, e até mesmo nutricionistas que criam planos alimentares personalizados.
              </p>
            </div>
          </div>
        )}

        {activeTab === 'diferenciais' && (
          <div>
            <h3 className="text-xl font-bold mb-4">Diferenciais Competitivos</h3>
            
            <p className="mb-4">
              Diferenciais competitivos são características, benefícios ou valores únicos que distinguem seu negócio dos concorrentes e criam uma vantagem competitiva no mercado. Eles são essenciais para o posicionamento estratégico e influenciam diretamente a decisão de compra dos clientes.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div className="bg-amber-50 p-4 rounded-lg border border-amber-100">
                <h4 className="font-semibold text-amber-800 mb-2 flex items-center">
                  <ShieldCheck className="h-5 w-5 mr-2" />
                  Tipos de Diferenciais
                </h4>
                <ul className="list-disc pl-6 text-gray-700 space-y-1">
                  <li><span className="font-medium">Produto:</span> qualidade, design, funcionalidades exclusivas</li>
                  <li><span className="font-medium">Preço:</span> melhor custo-benefício, modelos de preço inovadores</li>
                  <li><span className="font-medium">Atendimento:</span> experiência do cliente excepcional</li>
                  <li><span className="font-medium">Conveniência:</span> facilidade de uso, rapidez, localização</li>
                  <li><span className="font-medium">Especialização:</span> expertise em nicho específico</li>
                  <li><span className="font-medium">Valores:</span> propósito da marca, sustentabilidade</li>
                </ul>
              </div>

              <div className="bg-amber-50 p-4 rounded-lg border border-amber-100">
                <h4 className="font-semibold text-amber-800 mb-2 flex items-center">
                  <Target className="h-5 w-5 mr-2" />
                  Como Desenvolver Diferenciais
                </h4>
                <ol className="list-decimal pl-6 text-gray-700 space-y-2">
                  <li>Entenda profundamente seu público-alvo</li>
                  <li>Identifique lacunas nas ofertas dos concorrentes</li>
                  <li>Avalie seus recursos e capacidades únicas</li>
                  <li>Alinhe com o propósito e valores da sua marca</li>
                  <li>Teste e valide com clientes reais</li>
                  <li>Comunique de forma clara e consistente</li>
                </ol>
              </div>
            </div>

            <div className="bg-amber-50 p-4 rounded-lg border border-amber-100">
              <h4 className="font-semibold text-amber-800 mb-2">Critérios para bons diferenciais:</h4>
              <ul className="list-disc pl-6 text-gray-700 space-y-1">
                <li><span className="font-medium">Relevância:</span> importante para o cliente</li>
                <li><span className="font-medium">Exclusividade:</span> difícil de ser copiado</li>
                <li><span className="font-medium">Comunicabilidade:</span> fácil de ser entendido e comunicado</li>
                <li><span className="font-medium">Viabilidade:</span> possível de ser entregue consistentemente</li>
                <li><span className="font-medium">Superioridade:</span> melhor que a alternativa dos concorrentes</li>
              </ul>
            </div>
          </div>
        )}
      </div>

      <div className="mt-6 bg-blue-50 p-4 rounded-lg border border-blue-100">
        <h3 className="font-bold text-blue-800 mb-2">Como aplicar na prática?</h3>
        <ol className="list-decimal pl-6 text-gray-700 space-y-2">
          <li>Crie uma lista abrangente de todos os concorrentes diretos e indiretos</li>
          <li>Pesquise e analise sistematicamente cada concorrente relevante</li>
          <li>Identifique as lacunas de mercado não atendidas pelos concorrentes</li>
          <li>Defina seus diferenciais competitivos com base na análise</li>
          <li>Monitore regularmente o mercado para identificar novos concorrentes e tendências</li>
        </ol>
      </div>
    </div>
  );
}
