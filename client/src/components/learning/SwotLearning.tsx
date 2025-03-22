import React from 'react';

const SwotLearning: React.FC = () => {
  return (
    <div className="w-full">
      <div className="aspect-w-16 aspect-h-9">
        <iframe 
          src="https://www.youtube.com/embed/4Y-tjhZvCQg" 
          title="YouTube video player" 
          frameBorder="0" 
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
          allowFullScreen
          className="w-full h-full rounded-xl"
        ></iframe>
      </div>
      
      <div className="mt-6">
        <h2 className="text-xl font-bold mb-2">O que é uma Matriz SWOT?</h2>
        <p className="mb-4">
          A Matriz SWOT é uma ferramenta de análise estratégica que ajuda a identificar forças, fraquezas, 
          oportunidades e ameaças relacionadas ao seu negócio ou projeto.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="bg-green-100 p-4 rounded-lg">
            <h3 className="font-bold text-green-800 mb-2">Forças (Strengths)</h3>
            <p className="text-green-700">São as características internas positivas da sua empresa que proporcionam vantagens sobre seus concorrentes.</p>
          </div>
          
          <div className="bg-red-100 p-4 rounded-lg">
            <h3 className="font-bold text-red-800 mb-2">Fraquezas (Weaknesses)</h3>
            <p className="text-red-700">São as características internas negativas que colocam sua empresa em desvantagem em relação aos concorrentes.</p>
          </div>
          
          <div className="bg-blue-100 p-4 rounded-lg">
            <h3 className="font-bold text-blue-800 mb-2">Oportunidades (Opportunities)</h3>
            <p className="text-blue-700">São fatores externos positivos que sua empresa pode aproveitar para crescer e se fortalecer no mercado.</p>
          </div>
          
          <div className="bg-yellow-100 p-4 rounded-lg">
            <h3 className="font-bold text-yellow-800 mb-2">Ameaças (Threats)</h3>
            <p className="text-yellow-700">São fatores externos negativos que podem prejudicar o desempenho da sua empresa.</p>
          </div>
        </div>
        
        <h3 className="text-lg font-bold mb-2">Como usar a Matriz SWOT?</h3>
        <ol className="list-decimal pl-6 mb-4 space-y-2">
          <li>Identifique as forças e fraquezas internas da sua empresa/projeto</li>
          <li>Faça um levantamento das oportunidades e ameaças externas</li>
          <li>Organize essas informações na matriz SWOT</li>
          <li>Analise como suas forças podem ajudar a aproveitar oportunidades</li>
          <li>Determine como minimizar fraquezas e se defender de ameaças</li>
          <li>Estabeleça estratégias com base nos cruzamentos da matriz</li>
        </ol>
      </div>
    </div>
  );
};

export default SwotLearning;