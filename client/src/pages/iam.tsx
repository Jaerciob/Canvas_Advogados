import { useLocation } from "wouter";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";

export default function IAM() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-[#010D26] to-[#022859] text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                <span className="text-[#F2A007]">IAM</span> - Inteligência Artificial de Marketing
              </h1>
              <p className="text-xl mb-8 text-gray-200 max-w-3xl mx-auto">
                Uma Meta IA criada pela integração das principais ferramentas de inteligência artificial, 
                metodologias e bases de dados focadas em ações de Marketing do mundo.
              </p>
            </div>
          </div>
        </section>

        {/* Apresentação da IAM */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="flex justify-center">
                <div className="bg-white p-6 rounded-full shadow-lg h-72 w-72 flex items-center justify-center">
                  <img 
                    src="https://intents.com.br/wp-content/uploads/2024/05/Logo_v2_rounded.png" 
                    alt="IAM - Inteligência Artificial de Marketing" 
                    className="rounded-full h-64 w-64 object-cover"
                  />
                </div>
              </div>
              
              <div>
                <h2 className="text-3xl font-bold text-[#010D26] mb-6">
                  Seu Novo Gerente de Marketing Digital
                </h2>
                <p className="text-gray-700 mb-6">
                  A IAM é uma Inteligência Artificial especializada em marketing digital, 
                  capaz de analisar dados, identificar padrões e recomendar estratégias 
                  personalizadas para o seu negócio.
                </p>
                <p className="text-gray-700 mb-6">
                  Combinando o poder de processamento das mais avançadas tecnologias com a 
                  expertise de profissionais de marketing, a IAM oferece insights valiosos e 
                  orientações práticas para impulsionar seus resultados.
                </p>
                <div className="bg-gray-100 p-6 rounded-lg border-l-4 border-[#0367A6]">
                  <p className="text-gray-700 italic">
                    "Olá, meu nome é IAM e sou especialista em transformar dados em estratégias de 
                    marketing eficientes. Estou aqui para ajudar você a alcançar resultados extraordinários 
                    com menos esforço e mais inteligência."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Recursos da IAM */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-[#010D26] mb-4">
                O Que a IAM Pode Fazer Por Você
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Descubra como a IAM pode transformar sua abordagem de marketing digital
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Card 1 */}
              <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow">
                <div className="rounded-full bg-[#0367A6]/10 w-14 h-14 flex items-center justify-center mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-[#0367A6]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2 text-[#010D26]">Análise de Dados</h3>
                <p className="text-gray-600 mb-4">
                  Interpreta grandes volumes de dados de mercado e do seu negócio para 
                  identificar padrões, tendências e oportunidades.
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start">
                    <span className="text-[#F2A007] mr-2">•</span>
                    Análise competitiva de mercado
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#F2A007] mr-2">•</span>
                    Identificação de tendências relevantes
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#F2A007] mr-2">•</span>
                    Segmentação avançada de audiência
                  </li>
                </ul>
              </div>
              
              {/* Card 2 */}
              <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow">
                <div className="rounded-full bg-[#0367A6]/10 w-14 h-14 flex items-center justify-center mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-[#0367A6]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2 text-[#010D26]">Recomendações Estratégicas</h3>
                <p className="text-gray-600 mb-4">
                  Sugere estratégias personalizadas com base nos dados analisados e nos 
                  objetivos específicos do seu negócio.
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start">
                    <span className="text-[#F2A007] mr-2">•</span>
                    Planos de conteúdo otimizados
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#F2A007] mr-2">•</span>
                    Seleção de canais de marketing ideais
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#F2A007] mr-2">•</span>
                    Estratégias de conversão personalizadas
                  </li>
                </ul>
              </div>
              
              {/* Card 3 */}
              <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow">
                <div className="rounded-full bg-[#0367A6]/10 w-14 h-14 flex items-center justify-center mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-[#0367A6]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2 text-[#010D26]">Otimização de Resultados</h3>
                <p className="text-gray-600 mb-4">
                  Monitora o desempenho das suas campanhas e faz ajustes em tempo real 
                  para maximizar o ROI e alcançar melhores resultados.
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start">
                    <span className="text-[#F2A007] mr-2">•</span>
                    Ajustes automáticos de campanhas
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#F2A007] mr-2">•</span>
                    Relatórios de desempenho detalhados
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#F2A007] mr-2">•</span>
                    Sugestões para melhorar conversões
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-br from-[#010D26] to-[#022859] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-6">
              Pronto para Revolucionar seu Marketing?
            </h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Comece a usar a IAM hoje mesmo e transforme dados em estratégias vencedoras
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button 
                onClick={() => navigate("/")}
                size="lg" 
                className="bg-[#F2A007] hover:bg-[#BF5B04] text-white border-none"
              >
                Criar Meu Plano Agora
              </Button>
              <Button 
                onClick={() => navigate("/pricing")}
                variant="outline" 
                size="lg"
                className="border-white text-white hover:bg-white/10"
              >
                Ver Planos e Preços
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}