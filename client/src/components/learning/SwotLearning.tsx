import React, { useState } from 'react';

const SwotLearning: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('overview');

  return (
    <div className="w-full">
      <div className="aspect-w-16 aspect-h-9 mb-6">
        <iframe 
          src="https://www.youtube.com/embed/4Y-tjhZvCQg" 
          title="YouTube video player" 
          frameBorder="0" 
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
          allowFullScreen
          className="w-full h-full rounded-xl"
        ></iframe>
      </div>
      
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-4 text-center">O que é uma Matriz SWOT?</h2>
        <p className="mb-4">
          A Matriz SWOT é uma ferramenta de análise estratégica que ajuda a identificar as forças, fraquezas, 
          oportunidades e ameaças relacionadas ao seu negócio ou projeto. É amplamente utilizada no planejamento 
          estratégico e na tomada de decisões para desenvolver uma compreensão abrangente dos fatores internos e 
          externos que podem impactar o sucesso.
        </p>
      </div>
      
      {/* Tabs para os diferentes componentes */}
      <div className="flex flex-wrap gap-2 md:gap-4 mb-6">
        <button 
          onClick={() => setActiveTab('overview')} 
          className={`flex-1 py-2 px-4 rounded-md font-medium 
                     ${activeTab === 'overview' ? 'bg-primary text-white' : 'bg-gray-100 hover:bg-gray-200'}`}
        >
          Visão Geral
        </button>
        <button 
          onClick={() => setActiveTab('strengths')} 
          className={`flex-1 py-2 px-4 rounded-md font-medium 
                     ${activeTab === 'strengths' ? 'bg-green-600 text-white' : 'bg-green-100 text-green-800 hover:bg-green-200'}`}
        >
          Forças
        </button>
        <button 
          onClick={() => setActiveTab('weaknesses')} 
          className={`flex-1 py-2 px-4 rounded-md font-medium 
                     ${activeTab === 'weaknesses' ? 'bg-red-600 text-white' : 'bg-red-100 text-red-800 hover:bg-red-200'}`}
        >
          Fraquezas
        </button>
        <button 
          onClick={() => setActiveTab('opportunities')} 
          className={`flex-1 py-2 px-4 rounded-md font-medium 
                     ${activeTab === 'opportunities' ? 'bg-blue-600 text-white' : 'bg-blue-100 text-blue-800 hover:bg-blue-200'}`}
        >
          Oportunidades
        </button>
        <button 
          onClick={() => setActiveTab('threats')} 
          className={`flex-1 py-2 px-4 rounded-md font-medium 
                     ${activeTab === 'threats' ? 'bg-yellow-600 text-yellow-900' : 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200'}`}
        >
          Ameaças
        </button>
      </div>
      
      {/* Conteúdo das tabs */}
      <div className="bg-white p-6 rounded-lg border shadow-sm">
        {activeTab === 'overview' && (
          <div>
            <h3 className="text-xl font-bold mb-4">Visão Geral da Matriz SWOT</h3>
            <p className="mb-4">
              A análise SWOT foi desenvolvida por Albert Humphrey nos anos 1960 e é fundamentada em quatro elementos-chave, organizados 
              em uma matriz 2x2 que divide os fatores em internos (controlados por você) e externos (fora do seu controle).
            </p>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-green-100 p-4 rounded-lg">
                <h4 className="font-bold text-green-800 mb-2">Forças (Strengths)</h4>
                <p className="text-green-700">Fatores internos positivos que dão à sua empresa uma vantagem competitiva.</p>
              </div>
              
              <div className="bg-red-100 p-4 rounded-lg">
                <h4 className="font-bold text-red-800 mb-2">Fraquezas (Weaknesses)</h4>
                <p className="text-red-700">Fatores internos negativos que colocam sua empresa em desvantagem.</p>
              </div>
              
              <div className="bg-blue-100 p-4 rounded-lg">
                <h4 className="font-bold text-blue-800 mb-2">Oportunidades (Opportunities)</h4>
                <p className="text-blue-700">Fatores externos positivos que sua empresa pode aproveitar para crescer.</p>
              </div>
              
              <div className="bg-yellow-100 p-4 rounded-lg">
                <h4 className="font-bold text-yellow-800 mb-2">Ameaças (Threats)</h4>
                <p className="text-yellow-700">Fatores externos negativos que podem prejudicar seus negócios.</p>
              </div>
            </div>
            
            <h4 className="text-lg font-bold mb-2">Como usar a Matriz SWOT?</h4>
            <ol className="list-decimal pl-6 mb-4 space-y-2">
              <li>Identifique e analise suas forças e fraquezas internas</li>
              <li>Identifique e analise oportunidades e ameaças externas</li>
              <li>Organize essas informações na matriz 2x2</li>
              <li>Analise como as forças podem ajudar a aproveitar oportunidades e mitigar ameaças</li>
              <li>Determine como minimizar fraquezas e se defender contra ameaças</li>
              <li>Estabeleça estratégias baseadas nessas interseções</li>
            </ol>
            
            <p className="mb-4">
              A Matriz SWOT é mais eficaz quando realizada com uma equipe diversificada, que traz diferentes 
              perspectivas para a análise. Também é importante revisitá-la periodicamente, pois os fatores internos 
              e externos estão em constante mudança.
            </p>
          </div>
        )}
        
        {activeTab === 'strengths' && (
          <div>
            <h3 className="text-xl font-bold text-green-700 mb-4">Forças (Strengths)</h3>
            <p className="mb-4">
              Forças são características positivas internas que sua empresa possui e que proporcionam vantagens 
              competitivas no mercado. São fatores que estão sob seu controle e que você faz bem ou melhor que 
              seus concorrentes.
            </p>
            
            <h4 className="text-lg font-bold mb-2">Características das Forças:</h4>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>São fatores <strong>internos</strong> e estão sob seu controle</li>
              <li>Contribuem positivamente para o desempenho da sua empresa</li>
              <li>Ajudam a empresa a alcançar seus objetivos</li>
              <li>Podem criar uma vantagem competitiva</li>
            </ul>
            
            <h4 className="text-lg font-bold mb-2">Perguntas para identificar suas Forças:</h4>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>O que sua empresa faz bem?</li>
              <li>Quais recursos únicos você possui?</li>
              <li>Quais vantagens você tem sobre a concorrência?</li>
              <li>Quais são suas competências principais?</li>
              <li>Quais ativos tangíveis e intangíveis diferenciam sua empresa?</li>
              <li>Quais aspectos seus clientes elogiam frequentemente?</li>
            </ul>
            
            <h4 className="text-lg font-bold mb-2">Exemplos de Forças em Marketing Digital:</h4>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Equipe altamente qualificada em SEO e marketing de conteúdo</li>
              <li>Fortes parcerias estratégicas com influenciadores</li>
              <li>Tecnologia proprietária ou sistema de automação eficiente</li>
              <li>Baixo custo de aquisição de clientes em comparação com a concorrência</li>
              <li>Base de clientes fiel e engajada</li>
              <li>Posicionamento de marca forte e consistente</li>
              <li>Alto nível de satisfação e fidelidade do cliente</li>
              <li>Conhecimento especializado em um nicho de mercado específico</li>
            </ul>
            
            <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded">
              <p className="text-green-800">
                <strong>Dica:</strong> Ao avaliar suas forças, seja realista e específico. Concentre-se em 
                forças que realmente diferenciam sua empresa no mercado, e não apenas em recursos básicos 
                que todos os seus concorrentes também possuem.
              </p>
            </div>
          </div>
        )}
        
        {activeTab === 'weaknesses' && (
          <div>
            <h3 className="text-xl font-bold text-red-700 mb-4">Fraquezas (Weaknesses)</h3>
            <p className="mb-4">
              Fraquezas são características internas negativas que colocam sua empresa em desvantagem em 
              relação aos concorrentes. Também são fatores internos, mas que prejudicam sua capacidade de 
              atingir objetivos ou competir efetivamente.
            </p>
            
            <h4 className="text-lg font-bold mb-2">Características das Fraquezas:</h4>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>São fatores <strong>internos</strong> e geralmente estão sob seu controle</li>
              <li>Impactam negativamente o desempenho da sua empresa</li>
              <li>Prejudicam sua capacidade de alcançar objetivos</li>
              <li>Colocam você em desvantagem competitiva</li>
              <li>Podem ser melhoradas com ações corretivas</li>
            </ul>
            
            <h4 className="text-lg font-bold mb-2">Perguntas para identificar suas Fraquezas:</h4>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>O que sua empresa poderia melhorar?</li>
              <li>Quais recursos sua empresa carece?</li>
              <li>O que os concorrentes fazem melhor que você?</li>
              <li>Quais reclamações você recebe frequentemente dos clientes?</li>
              <li>Quais processos são ineficientes ou obsoletos?</li>
              <li>Há lacunas em treinamento, habilidades ou tecnologia?</li>
            </ul>
            
            <h4 className="text-lg font-bold mb-2">Exemplos de Fraquezas em Marketing Digital:</h4>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Presença digital limitada ou desatualizada</li>
              <li>Equipe reduzida ou falta de especialistas em áreas-chave</li>
              <li>Orçamento de marketing restrito em comparação com concorrentes</li>
              <li>Processos manuais que poderiam ser automatizados</li>
              <li>Tecnologia ou sistemas desatualizados</li>
              <li>Site com baixa taxa de conversão</li>
              <li>Falhas na estratégia de conteúdo ou SEO</li>
              <li>Dependência excessiva de um único canal de marketing</li>
              <li>Conhecimento limitado sobre o comportamento do cliente</li>
            </ul>
            
            <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
              <p className="text-red-800">
                <strong>Dica:</strong> Ser honesto sobre suas fraquezas é crucial para uma análise SWOT eficaz. 
                Reconhecer as áreas que precisam de melhoria é o primeiro passo para transformá-las. Priorize 
                as fraquezas que têm maior impacto nos seus objetivos de negócio.
              </p>
            </div>
          </div>
        )}
        
        {activeTab === 'opportunities' && (
          <div>
            <h3 className="text-xl font-bold text-blue-700 mb-4">Oportunidades (Opportunities)</h3>
            <p className="mb-4">
              Oportunidades são fatores externos favoráveis que sua empresa pode explorar para obter 
              vantagem competitiva. Diferentemente das forças, as oportunidades são elementos do ambiente 
              externo que você não controla diretamente, mas pode aproveitar para crescer.
            </p>
            
            <h4 className="text-lg font-bold mb-2">Características das Oportunidades:</h4>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>São fatores <strong>externos</strong> e geralmente fora do seu controle direto</li>
              <li>Representam potencial para crescimento ou melhoria</li>
              <li>Podem surgir de mudanças no mercado, tecnologia, demografia ou política</li>
              <li>Quando aproveitadas, podem se transformar em forças</li>
            </ul>
            
            <h4 className="text-lg font-bold mb-2">Perguntas para identificar Oportunidades:</h4>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Quais tendências favoráveis existem no mercado?</li>
              <li>Que necessidades dos clientes não estão sendo atendidas pela concorrência?</li>
              <li>Existem mudanças tecnológicas que você pode aproveitar?</li>
              <li>Há mudanças regulatórias que podem beneficiar seu setor?</li>
              <li>Existem novos mercados emergentes onde você pode atuar?</li>
              <li>Há potenciais parcerias estratégicas que podem ser formadas?</li>
            </ul>
            
            <h4 className="text-lg font-bold mb-2">Exemplos de Oportunidades em Marketing Digital:</h4>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Crescimento do mercado digital e do e-commerce</li>
              <li>Novas plataformas de mídia social ou canais emergentes</li>
              <li>Aumento da demanda por conteúdo personalizado</li>
              <li>Tendências de consumo em transformação (ex: sustentabilidade, bem-estar)</li>
              <li>Novas tecnologias como IA, realidade aumentada ou IoT</li>
              <li>Falhas dos concorrentes que você pode preencher</li>
              <li>Expansão para novos segmentos de mercado</li>
              <li>Crescimento do marketing de influenciadores</li>
              <li>Possibilidade de criação de novos produtos ou serviços complementares</li>
            </ul>
            
            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
              <p className="text-blue-800">
                <strong>Dica:</strong> Ao identificar oportunidades, pense no curto e longo prazo. 
                Algumas oportunidades podem ser aproveitadas imediatamente, enquanto outras exigem 
                planejamento e investimento. Priorize oportunidades que melhor alinham-se com suas forças.
              </p>
            </div>
          </div>
        )}
        
        {activeTab === 'threats' && (
          <div>
            <h3 className="text-xl font-bold text-yellow-800 mb-4">Ameaças (Threats)</h3>
            <p className="mb-4">
              Ameaças são fatores externos negativos que podem prejudicar o desempenho do seu negócio. 
              Assim como as oportunidades, as ameaças são elementos do ambiente externo que você não 
              controla diretamente, mas precisa estar preparado para enfrentar.
            </p>
            
            <h4 className="text-lg font-bold mb-2">Características das Ameaças:</h4>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>São fatores <strong>externos</strong> e geralmente fora do seu controle direto</li>
              <li>Representam riscos potenciais para seu negócio</li>
              <li>Podem afetar negativamente sua competitividade e rentabilidade</li>
              <li>Quando identificadas antecipadamente, podem ser neutralizadas ou minimizadas</li>
            </ul>
            
            <h4 className="text-lg font-bold mb-2">Perguntas para identificar Ameaças:</h4>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Quais obstáculos sua empresa enfrenta atualmente?</li>
              <li>O que seus concorrentes estão fazendo que pode impactar seu negócio?</li>
              <li>Existem mudanças tecnológicas que podem tornar seus produtos obsoletos?</li>
              <li>Há novas regulamentações que podem afetar negativamente seu setor?</li>
              <li>Existem tendências de mercado desfavoráveis?</li>
              <li>Sua empresa enfrenta problemas de fluxo de caixa ou financiamento?</li>
              <li>Há novos entrantes no mercado que podem ameaçar sua posição?</li>
            </ul>
            
            <h4 className="text-lg font-bold mb-2">Exemplos de Ameaças em Marketing Digital:</h4>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Aumento da concorrência no mercado digital</li>
              <li>Mudanças nos algoritmos de busca ou mídias sociais</li>
              <li>Novas regulamentações de privacidade (GDPR, LGPD)</li>
              <li>Instabilidade econômica que afeta o poder de compra dos consumidores</li>
              <li>Rápida evolução tecnológica que exige atualizações constantes</li>
              <li>Entrada de grandes players em seu nicho de mercado</li>
              <li>Mudanças nas preferências e comportamentos dos consumidores</li>
              <li>Saturação de conteúdo em canais digitais</li>
              <li>Aumento dos custos de publicidade digital</li>
            </ul>
            
            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded">
              <p className="text-yellow-800">
                <strong>Dica:</strong> Ao analisar ameaças, considere tanto aquelas imediatas quanto as de longo prazo. 
                Mantenha-se atualizado sobre tendências do setor e monitore ativamente a concorrência. 
                Desenvolva planos de contingência para as ameaças mais significativas.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SwotLearning;