import { useLocation } from "wouter";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  PieChart, 
  Lightbulb, 
  Rocket, 
  BarChart2,
  ChevronRight,
} from "lucide-react";

export default function Methodology() {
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
                <span className="text-[#0367A6]">Metodologia em</span> <span className="text-[#F2A007]">4 Passos</span>
              </h1>
              <p className="text-xl mb-8 text-gray-200 max-w-3xl mx-auto">
                Uma abordagem estruturada e orientada por resultados para transformar
                sua estratégia de marketing digital
              </p>
            </div>
          </div>
        </section>

        {/* Visão Geral */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-[#010D26] mb-4">
                Uma Metodologia Completa e Intuitiva
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Desenvolvida para simplificar processos complexos e garantir que nenhuma 
                etapa importante seja esquecida em sua estratégia de marketing
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <Card className="border-t-4 border-t-[#F2A007] hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="rounded-full bg-[#0367A6]/10 w-12 h-12 flex items-center justify-center mb-4">
                    <PieChart className="h-6 w-6 text-[#0367A6]" />
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-[#010D26]">1. Planejamento</h3>
                  <p className="text-gray-600">
                    Utilize o Canvas de Marketing Exponencial para estruturar sua estratégia completa, 
                    definindo mercado, objetivos e táticas.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="border-t-4 border-t-[#0367A6] hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="rounded-full bg-[#0367A6]/10 w-12 h-12 flex items-center justify-center mb-4">
                    <Lightbulb className="h-6 w-6 text-[#0367A6]" />
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-[#010D26]">2. Campanhas</h3>
                  <p className="text-gray-600">
                    Crie e organize campanhas específicas alinhadas à sua estratégia geral, 
                    definindo público, canais e métricas.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="border-t-4 border-t-[#0367A6] hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="rounded-full bg-[#0367A6]/10 w-12 h-12 flex items-center justify-center mb-4">
                    <Rocket className="h-6 w-6 text-[#0367A6]" />
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-[#010D26]">3. Implementação</h3>
                  <p className="text-gray-600">
                    Acompanhe a execução de suas campanhas com checklists organizados 
                    e cronogramas detalhados.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="border-t-4 border-t-[#F2A007] hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="rounded-full bg-[#0367A6]/10 w-12 h-12 flex items-center justify-center mb-4">
                    <BarChart2 className="h-6 w-6 text-[#0367A6]" />
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-[#010D26]">4. Avaliação</h3>
                  <p className="text-gray-600">
                    Meça e analise os resultados das suas campanhas com métricas personalizadas
                    e relatórios detalhados.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Detalhes dos 4 Passos */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-[#010D26] mb-4">
                Detalhamento da Metodologia
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Conheça cada passo em profundidade e entenda como eles se complementam 
                para formar uma estratégia coesa
              </p>
            </div>
            
            <div className="space-y-12">
              {/* Passo 1: Planejamento */}
              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-2">
                  <div className="p-8 flex flex-col justify-center">
                    <h3 className="text-2xl font-bold text-[#010D26] mb-4 flex items-center">
                      <span className="bg-[#0367A6] text-white rounded-full w-8 h-8 flex items-center justify-center mr-3">1</span>
                      Planejamento: Canvas de Marketing Exponencial
                    </h3>
                    <p className="text-gray-600 mb-4">
                      O Canvas de Marketing Exponencial é uma ferramenta visual que organiza todos os elementos
                      essenciais de sua estratégia em uma única tela:
                    </p>
                    <ul className="space-y-3">
                      <li className="flex items-start">
                        <span className="text-[#F2A007] font-bold mr-2">•</span>
                        <div>
                          <span className="font-semibold text-[#010D26]">Mercado:</span> Mapeie ameaças, oportunidades, análise de competidores e entenda sua persona ideal.
                        </div>
                      </li>
                      <li className="flex items-start">
                        <span className="text-[#F2A007] font-bold mr-2">•</span>
                        <div>
                          <span className="font-semibold text-[#010D26]">Objetivos:</span> Defina metas claras, estruture o funil de vendas e estabeleça indicadores chave.
                        </div>
                      </li>
                      <li className="flex items-start">
                        <span className="text-[#F2A007] font-bold mr-2">•</span>
                        <div>
                          <span className="font-semibold text-[#010D26]">Estratégia:</span> Trabalhe seu posicionamento, mensagem e determine a voz da sua marca.
                        </div>
                      </li>
                    </ul>
                    <div className="mt-6">
                      <Button 
                        onClick={() => navigate("/")}
                        className="flex items-center text-[#0367A6] hover:text-[#022859] transition-colors"
                        variant="link"
                      >
                        Começar com o Canvas <ChevronRight className="ml-1 h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="bg-[#f5f7fa] p-8 flex items-center justify-center">
                    <img 
                      src="/canvas-marketing.svg" 
                      alt="Canvas de Marketing Exponencial" 
                      className="max-w-full rounded shadow-md"
                      onError={(e) => {
                        e.currentTarget.src = "https://placehold.co/600x400/0367A6/FFFFFF?text=Canvas+de+Marketing";
                      }}
                    />
                  </div>
                </div>
              </div>
              
              {/* Passo 2: Campanhas */}
              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-2">
                  <div className="bg-[#f5f7fa] p-8 flex items-center justify-center order-2 md:order-1">
                    <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-md">
                      <h4 className="text-xl font-bold text-[#0367A6] mb-4">Elementos da Campanha</h4>
                      <ul className="space-y-4">
                        <li className="border-b pb-2">
                          <span className="font-bold">🎯 Objetivo:</span> Aumentar leads qualificados
                        </li>
                        <li className="border-b pb-2">
                          <span className="font-bold">👥 Público-alvo:</span> Gestores de marketing em PMEs
                        </li>
                        <li className="border-b pb-2">
                          <span className="font-bold">📋 Canais:</span> Instagram, LinkedIn, Email
                        </li>
                        <li className="border-b pb-2">
                          <span className="font-bold">⏱️ Duração:</span> 3 meses (Abr-Jun 2025)
                        </li>
                        <li>
                          <span className="font-bold">📊 Métricas:</span> CTR, conversões, CAC
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="p-8 flex flex-col justify-center order-1 md:order-2">
                    <h3 className="text-2xl font-bold text-[#010D26] mb-4 flex items-center">
                      <span className="bg-[#0367A6] text-white rounded-full w-8 h-8 flex items-center justify-center mr-3">2</span>
                      Estruturação de Campanhas
                    </h3>
                    <p className="text-gray-600 mb-4">
                      Esta etapa conecta seu planejamento estratégico com ações táticas específicas, organizadas em 
                      campanhas bem definidas:
                    </p>
                    <ul className="space-y-3">
                      <li className="flex items-start">
                        <span className="text-[#F2A007] font-bold mr-2">•</span>
                        <div>
                          <span className="font-semibold text-[#010D26]">Objetivos específicos:</span> Cada campanha tem metas mensuráveis e prazos definidos, alinhados com sua estratégia geral.
                        </div>
                      </li>
                      <li className="flex items-start">
                        <span className="text-[#F2A007] font-bold mr-2">•</span>
                        <div>
                          <span className="font-semibold text-[#010D26]">Segmentação:</span> Direcione suas comunicações para personas específicas em cada fase do funil.
                        </div>
                      </li>
                      <li className="flex items-start">
                        <span className="text-[#F2A007] font-bold mr-2">•</span>
                        <div>
                          <span className="font-semibold text-[#010D26]">Matriz de canais:</span> Selecione os canais mais eficazes para cada objetivo e segmento.
                        </div>
                      </li>
                    </ul>
                    <div className="mt-6">
                      <Button 
                        onClick={() => navigate("/")}
                        className="flex items-center text-[#0367A6] hover:text-[#022859] transition-colors"
                        variant="link"
                      >
                        Criar uma campanha <ChevronRight className="ml-1 h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Passo 3: Implementação */}
              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-2">
                  <div className="p-8 flex flex-col justify-center">
                    <h3 className="text-2xl font-bold text-[#010D26] mb-4 flex items-center">
                      <span className="bg-[#0367A6] text-white rounded-full w-8 h-8 flex items-center justify-center mr-3">3</span>
                      Implementação Prática
                    </h3>
                    <p className="text-gray-600 mb-4">
                      Transforme planos em ações com nossa metodologia de execução estruturada:
                    </p>
                    <ul className="space-y-3">
                      <li className="flex items-start">
                        <span className="text-[#F2A007] font-bold mr-2">•</span>
                        <div>
                          <span className="font-semibold text-[#010D26]">Checklists dinâmicos:</span> Crie e gerencie listas de tarefas com status, prazos e responsáveis.
                        </div>
                      </li>
                      <li className="flex items-start">
                        <span className="text-[#F2A007] font-bold mr-2">•</span>
                        <div>
                          <span className="font-semibold text-[#010D26]">Matriz de priorização:</span> Organize suas atividades conforme impacto e urgência.
                        </div>
                      </li>
                      <li className="flex items-start">
                        <span className="text-[#F2A007] font-bold mr-2">•</span>
                        <div>
                          <span className="font-semibold text-[#010D26]">Cronograma visual:</span> Visualize todas as etapas em um calendário integrado.
                        </div>
                      </li>
                    </ul>
                    <div className="mt-6">
                      <Button 
                        onClick={() => navigate("/")}
                        className="flex items-center text-[#0367A6] hover:text-[#022859] transition-colors"
                        variant="link"
                      >
                        Gerenciar implementação <ChevronRight className="ml-1 h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="bg-[#f5f7fa] p-8 flex items-center justify-center">
                    <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-md">
                      <h4 className="text-xl font-bold text-[#0367A6] mb-4 flex justify-between">
                        <span>Checklist de Implementação</span>
                        <span className="text-sm bg-green-100 text-green-800 py-1 px-2 rounded">70% concluído</span>
                      </h4>
                      <ul className="space-y-3">
                        <li className="flex items-center text-gray-600">
                          <input type="checkbox" checked={true} readOnly className="mr-2 h-4 w-4 rounded border-gray-300 text-[#0367A6] focus:ring-[#0367A6]" />
                          <span className="line-through">Configurar Google Analytics</span>
                        </li>
                        <li className="flex items-center text-gray-600">
                          <input type="checkbox" checked={true} readOnly className="mr-2 h-4 w-4 rounded border-gray-300 text-[#0367A6] focus:ring-[#0367A6]" />
                          <span className="line-through">Criar landing page para campanha</span>
                        </li>
                        <li className="flex items-center text-gray-600">
                          <input type="checkbox" checked={false} readOnly className="mr-2 h-4 w-4 rounded border-gray-300 text-[#0367A6] focus:ring-[#0367A6]" />
                          <span>Configurar automações de email</span>
                        </li>
                        <li className="flex items-center text-gray-600">
                          <input type="checkbox" checked={true} readOnly className="mr-2 h-4 w-4 rounded border-gray-300 text-[#0367A6] focus:ring-[#0367A6]" />
                          <span className="line-through">Criar anúncios para LinkedIn</span>
                        </li>
                        <li className="flex items-center text-gray-600">
                          <input type="checkbox" checked={false} readOnly className="mr-2 h-4 w-4 rounded border-gray-300 text-[#0367A6] focus:ring-[#0367A6]" />
                          <span>Agendar posts no Instagram</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Passo 4: Avaliação */}
              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-2">
                  <div className="bg-[#f5f7fa] p-8 flex items-center justify-center order-2 md:order-1">
                    <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-md">
                      <h4 className="text-xl font-bold text-[#0367A6] mb-4">Painel de Resultados</h4>
                      <div className="space-y-4">
                        <div>
                          <div className="flex justify-between mb-1">
                            <span className="text-sm font-medium text-gray-700">Novos Leads</span>
                            <span className="text-sm font-medium text-gray-700">128/100 (+28%)</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2.5">
                            <div className="bg-green-600 h-2.5 rounded-full" style={{ width: '128%' }}></div>
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between mb-1">
                            <span className="text-sm font-medium text-gray-700">Taxa de Conversão</span>
                            <span className="text-sm font-medium text-gray-700">2.4%/3.0% (-20%)</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2.5">
                            <div className="bg-yellow-500 h-2.5 rounded-full" style={{ width: '80%' }}></div>
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between mb-1">
                            <span className="text-sm font-medium text-gray-700">Custo por Aquisição</span>
                            <span className="text-sm font-medium text-gray-700">R$42/R$50 (-16%)</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2.5">
                            <div className="bg-green-600 h-2.5 rounded-full" style={{ width: '84%' }}></div>
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between mb-1">
                            <span className="text-sm font-medium text-gray-700">Engajamento</span>
                            <span className="text-sm font-medium text-gray-700">3.2%/5.0% (-36%)</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2.5">
                            <div className="bg-red-600 h-2.5 rounded-full" style={{ width: '64%' }}></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-8 flex flex-col justify-center order-1 md:order-2">
                    <h3 className="text-2xl font-bold text-[#010D26] mb-4 flex items-center">
                      <span className="bg-[#0367A6] text-white rounded-full w-8 h-8 flex items-center justify-center mr-3">4</span>
                      Avaliação de Resultados
                    </h3>
                    <p className="text-gray-600 mb-4">
                      Feche o ciclo de sua estratégia analisando os resultados e extraindo insights valiosos:
                    </p>
                    <ul className="space-y-3">
                      <li className="flex items-start">
                        <span className="text-[#F2A007] font-bold mr-2">•</span>
                        <div>
                          <span className="font-semibold text-[#010D26]">Painéis personalizados:</span> Visualize seus KPIs mais importantes em tempo real, comparando resultados com metas.
                        </div>
                      </li>
                      <li className="flex items-start">
                        <span className="text-[#F2A007] font-bold mr-2">•</span>
                        <div>
                          <span className="font-semibold text-[#010D26]">Análise de atribuição:</span> Entenda quais canais e ações geraram mais resultados para seu negócio.
                        </div>
                      </li>
                      <li className="flex items-start">
                        <span className="text-[#F2A007] font-bold mr-2">•</span>
                        <div>
                          <span className="font-semibold text-[#010D26]">Registro de aprendizados:</span> Documente insights e oportunidades de melhoria para futuras campanhas.
                        </div>
                      </li>
                    </ul>
                    <div className="mt-6">
                      <Button 
                        onClick={() => navigate("/")}
                        className="flex items-center text-[#0367A6] hover:text-[#022859] transition-colors"
                        variant="link"
                      >
                        Analisar resultados <ChevronRight className="ml-1 h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-br from-[#010D26] to-[#022859] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-6">
              Comece Sua Jornada de Marketing Exponencial
            </h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Aplique a metodologia de 4 passos e veja seus resultados crescerem exponencialmente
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
                onClick={() => navigate("/about")}
                variant="outline" 
                size="lg"
                className="border-white text-white hover:bg-white/10"
              >
                Saiba Mais
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}