import { useState } from "react";
import { useLocation, Link } from "wouter";
import { useMarketingPlan } from "@/hooks/use-marketing-plan";
import { useSteps } from "@/hooks/use-steps";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import StepProgress from "@/components/layout/StepProgress";
import PlanningSection from "@/components/planning/PlanningSection";
import CampaignSection from "@/components/campaigns/CampaignSection";
import ImplementationSection from "@/components/implementation/ImplementationSection";
import EvaluationSection from "@/components/evaluation/EvaluationSection";
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  PieChart, 
  Lightbulb, 
  BarChart2, 
  Rocket,
  Users,
  Target,
  Megaphone,
  Workflow
} from "lucide-react";

export default function Home() {
  const [, navigate] = useLocation();
  const { marketingPlan, activePlanId, createNewPlan, isLoading } = useMarketingPlan();
  const { currentStep, goToStep, nextStep, prevStep } = useSteps();

  // Estado para a página inicial comum vs. página de edição de plano
  const [showLandingPage, setShowLandingPage] = useState(!activePlanId);

  const handleComplete = () => {
    navigate("/dashboard");
  };

  // Função removida: não precisamos mais abrir o diálogo de criação de plano

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#0367A6]"></div>
      </div>
    );
  }

  if (showLandingPage) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-grow">
          {/* Hero Section */}
          <section className="bg-gradient-to-br from-[#010D26] to-[#022859] text-white">
            <div className="max-w-7xl mx-auto px-4 py-20 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div>
                  <h1 className="text-4xl md:text-5xl font-bold mb-6">
                    <span className="text-[#0367A6]">IA</span> <span className="text-[#F2A007]">MarketingHub</span>
                  </h1>
                  <p className="text-xl mb-8 text-gray-200">
                    Crie estratégias eficientes de marketing digital usando a IAM (<span className="text-[#0367A6]">Inteligência Artificial</span> de <span className="text-[#F2A007]">Marketing</span>) 
                    em 4 passos, transformando dados em ações concretas e resultados mensuráveis para seu negócio.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <Link href="/register">
                      <Button 
                        size="lg" 
                        className="bg-[#F2A007] hover:bg-[#BF5B04] text-white border-none"
                      >
                        Criar Meu Plano Agora
                      </Button>
                    </Link>
                    <Link href="/about">
                      <Button 
                        variant="outline" 
                        size="lg"
                        className="border-[#0367A6] text-white hover:bg-[#0367A6]/20"
                      >
                        Saiba Mais
                      </Button>
                    </Link>
                  </div>
                </div>
                <div className="hidden md:block">
                  <div className="bg-[#0367A6]/10 p-6 rounded-lg border border-[#0367A6]/20 shadow-xl">
                    <img 
                      src="/canvas-marketing.svg" 
                      alt="Canvas de IA MarketingHub" 
                      className="w-full rounded-md"
                      // Fallback se a imagem não existir
                      onError={(e) => {
                        e.currentTarget.src = "https://placehold.co/600x400/0367A6/FFFFFF?text=Canvas+de+Marketing";
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Conheça IAM */}
          <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h2 className="text-3xl font-bold text-[#010D26] mb-4">
                  Conheça IAM - Seu Novo Gerente de Marketing Digital
                </h2>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                  Revolucione seus resultados com a mais avançada <span className="text-[#0367A6]">Inteligência Artificial</span> de <span className="text-[#F2A007]">Marketing</span>
                </p>
              </div>

              <div className="bg-gradient-to-r from-[#f5f7fa] to-white rounded-xl shadow-lg overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
                  <div className="flex items-center justify-center order-2 md:order-1">
                    <div className="bg-white p-6 rounded-full shadow-lg h-64 w-64 flex items-center justify-center">
                      <img 
                        src="/images/Imagem_IAM.png" 
                        alt="IAM - Inteligência Artificial de Marketing" 
                        className="rounded-full h-56 w-56 object-cover"
                        onError={(e) => {
                          console.error("Erro ao carregar imagem IAM");
                          e.currentTarget.src = "https://placehold.co/400x400/0367A6/FFFFFF?text=IAM";
                        }}
                      />
                    </div>
                  </div>

                  <div className="flex flex-col justify-center order-1 md:order-2">
                    <div className="bg-white p-6 rounded-lg shadow-md">
                      <div className="flex items-center mb-4">
                        <div className="w-10 h-10 rounded-full overflow-hidden mr-3 border-2 border-[#0367A6] flex-shrink-0 hidden md:block">
                          <img 
                            src="/images/Imagem_IAM.png" 
                            alt="IAM" 
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              e.currentTarget.src = "https://placehold.co/40x40/0367A6/FFFFFF?text=IAM";
                            }}
                          />
                        </div>
                        <h3 className="font-bold text-lg text-[#010D26]">IAM - <span className="text-[#0367A6]">Inteligência Artificial</span> de <span className="text-[#F2A007]">Marketing</span></h3>
                      </div>

                      <p className="text-gray-700 italic border-l-4 border-[#0367A6] pl-4">
                        "Olá, meu nome é IAM (<span className="text-[#0367A6]">Inteligência Artificial</span> de <span className="text-[#F2A007]">Marketing</span>), eu sou uma Meta IA criada pela 
                        integração das principais Inteligências Artificiais, ferramentas, metodologias e bases de dados 
                        focadas em ações de Marketing do mundo."
                      </p>

                      <div className="mt-6">
                        <p className="text-sm text-gray-700">
                          A IAM é uma Meta IA que integra diversas ferramentas de inteligência artificial
                          para oferecer soluções completas de marketing, sempre aprendendo com seus dados e 
                          otimizando suas estratégias.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Principais recursos */}
          <section className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h2 className="text-3xl font-bold text-[#010D26] mb-4">Metodologia Simplificada em 4 Etapas</h2>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                  Nossa plataforma guia você por todo o processo de marketing digital, 
                  desde o planejamento inicial até a avaliação de resultados.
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
                      Utilize o Canvas de IA MarketingHub para estruturar sua estratégia completa, 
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

              <div className="mt-12 bg-white p-6 rounded-lg shadow-lg">
                <h3 className="text-xl font-bold text-[#010D26] mb-4 text-center">
                  Ferramentas de Aprendizado e Aplicação
                </h3>
                <p className="text-gray-600 mb-6 text-center max-w-3xl mx-auto">
                  Em cada etapa da metodologia, você encontrará dois tipos de botões interativos 
                  que transformam sua experiência de aprendizado:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-[#0367A6]/10 p-6 rounded-lg">
                    <span className="font-bold text-[#0367A6] block mb-3 text-center text-xl">Aprenda</span>
                    <p className="text-gray-600">
                      Acesse videoaulas, tutoriais e materiais educativos sobre cada elemento do Canvas. 
                      Entenda conceitos, metodologias e cases de sucesso para desenvolver seu conhecimento teórico.
                    </p>
                  </div>
                  <div className="bg-[#F2A007]/10 p-6 rounded-lg">
                    <span className="font-bold text-[#F2A007] block mb-3 text-center text-xl">Aplique</span>
                    <p className="text-gray-600">
                      Utilize ferramentas práticas para implementar o conhecimento em seu negócio: 
                      geradores de personas, modelos de análise SWOT, criador de calendário de conteúdo e muito mais.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Entenda Cada Etapa */}
          <section className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h2 className="text-3xl font-bold text-[#010D26] mb-4">Entenda + Cada Etapa</h2>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                  Conheça em detalhes como cada etapa da metodologia funciona e como ela pode 
                  transformar sua estratégia de marketing digital.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-12 mt-12">
                {/* Etapa 1 - Planejamento */}
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                  <div className="grid grid-cols-1 md:grid-cols-2">
                    <div className="p-8 flex flex-col justify-center">
                      <h3 className="text-2xl font-bold text-[#010D26] mb-4 flex items-center">
                        <span className="bg-[#0367A6] text-white rounded-full w-8 h-8 flex items-center justify-center mr-3">1</span>
                        Planejamento: Canvas de Marketing Exponencial
                      </h3>
                      <p className="text-gray-600 mb-4">
                        Nosso canvas revolucionário é estruturado em três blocos principais horizontais que facilitam 
                        a visualização da sua estratégia:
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
                      <p className="text-gray-600 mt-4">
                        Na base do canvas, você define a estratégia para cada canal de marketing, 
                        conectando-os com seus objetivos e público-alvo.
                      </p>
                    </div>
                    <div className="bg-[#f5f7fa] p-8 flex items-center justify-center">
                      <img 
                        src="/canvas-marketing.svg" 
                        alt="Canvas de Marketing Exponencial" 
                        className="max-w-full rounded shadow-md"
                      />
                    </div>
                  </div>
                </div>

                {/* Etapa 2 - Campanhas */}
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
                    </div>
                  </div>
                </div>

                {/* Etapa 3 - Implementação */}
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
                      <p className="text-gray-600 mt-4">
                        Nosso sistema de notificações e lembretes mantém todos no time alinhados e focados nos prazos.
                      </p>
                    </div>
                    <div className="bg-[#f5f7fa] p-8 flex items-center justify-center">
                      <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-md">
                        <h4 className="text-xl font-bold text-[#0367A6] mb-4 flex justify-between">
                          <span>Checklist de Implementação</span>
                          <span className="text-sm text-[#F2A007]">75% concluído</span>
                        </h4>
                        <ul className="space-y-3">
                          <li className="flex items-center">
                            <div className="bg-green-100 text-green-500 p-1 rounded-md mr-3">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            </div>
                            <span className="line-through text-gray-500">Criar conteúdos para Instagram</span>
                          </li>
                          <li className="flex items-center">
                            <div className="bg-green-100 text-green-500 p-1 rounded-md mr-3">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            </div>
                            <span className="line-through text-gray-500">Configurar anúncios LinkedIn</span>
                          </li>
                          <li className="flex items-center">
                            <div className="bg-green-100 text-green-500 p-1 rounded-md mr-3">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            </div>
                            <span className="line-through text-gray-500">Preparar sequência de emails</span>
                          </li>
                          <li className="flex items-center">
                            <div className="bg-gray-200 p-1 rounded-md mr-3">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                              </svg>
                            </div>
                            <span>Criar landing page de conversão</span>
                          </li>
                          <li className="flex items-center opacity-50">
                            <div className="bg-gray-200 p-1 rounded-md mr-3">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8 9a1 1 0 00-1 1v2a1 1 0 001 1h4a1 1 0 001-1v-2a1 1 0 00-1-1H8z" clipRule="evenodd" />
                              </svg>
                            </div>
                            <span>Configurar automações de CRM</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Etapa 4 - Avaliação */}
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                  <div className="grid grid-cols-1 md:grid-cols-2">
                    <div className="bg-[#f5f7fa] p-8 flex items-center justify-center order-2 md:order-1">
                      <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-md">
                        <h4 className="text-xl font-bold text-[#0367A6] mb-4">Painel de Resultados</h4>
                        <div className="space-y-4">
                          <div>
                            <div className="flex justify-between text-sm mb-1">
                              <span className="font-medium">Novos Leads</span>
                              <span className="text-green-600 font-medium">128/100 (↑28%)</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2.5">
                              <div className="bg-green-600 h-2.5 rounded-full" style={{width: '100%'}}></div>
                            </div>
                          </div>
                          <div>
                            <div className="flex justify-between text-sm mb-1">
                              <span className="font-medium">Taxa de Conversão</span>
                              <span className="text-yellow-500 font-medium">2.4%/3.0% (↓20%)</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2.5">
                              <div className="bg-yellow-500 h-2.5 rounded-full" style={{width: '80%'}}></div>
                            </div>
                          </div>
                          <div>
                            <div className="flex justify-between text-sm mb-1">
                              <span className="font-medium">Custo por Aquisição</span>
                              <span className="text-green-600 font-medium">R$42/R$50 (↓16%)</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2.5">
                              <div className="bg-green-600 h-2.5 rounded-full" style={{width: '84%'}}></div>
                            </div>
                          </div>
                          <div>
                            <div className="flex justify-between text-sm mb-1">
                              <span className="font-medium">Engajamento</span>
                              <span className="text-red-500 font-medium">3.2%/5.0% (↓36%)</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2.5">
                              <div className="bg-red-500 h-2.5 rounded-full" style={{width: '64%'}}></div>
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
                      <p className="text-gray-600 mt-4">
                        Exporte relatórios completos para apresentações ou compartilhe diretamente com stakeholders.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>



          {/* Seção de Preços */}
          <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h2 className="text-3xl font-bold text-[#010D26] mb-4">Planos e Preços</h2>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                  Escolha o plano ideal para suas necessidades de marketing digital
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Plano Grátis */}
                <div className="border rounded-lg overflow-hidden transition-all duration-300 hover:shadow-xl">
                  <div className="bg-[#0367A6]/10 p-6 text-center">
                    <h3 className="text-xl font-bold text-[#010D26]">Plano Grátis</h3>
                    <div className="mt-4 text-4xl font-bold text-[#0367A6]">R$ 0</div>
                    <p className="text-gray-600 mt-2">Acesso básico</p>
                  </div>
                  <div className="p-6">
                    <ul className="space-y-4">
                      <li className="flex items-start">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500 mr-2 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span>Conteúdos educativos</span>
                      </li>
                      <li className="flex items-start">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500 mr-2 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span>Videoaulas explicativas</span>
                      </li>
                      <li className="flex items-start">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500 mr-2 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span>Exemplos práticos</span>
                      </li>
                      <li className="flex items-start">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500 mr-2 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span>Canvas de Marketing Exponencial</span>
                      </li>
                      <li className="flex items-start opacity-50">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-300 mr-2 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                        <span>Planejamento com IA</span>
                      </li>
                      <li className="flex items-start opacity-50">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-300 mr-2 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                        <span>Módulos avançados</span>
                      </li>
                    </ul>
                    <Link href="/register">
                      <Button 
                        className="w-full mt-8 bg-[#0367A6] hover:bg-[#022859]"
                      >
                        Comece Grátis
                      </Button>
                    </Link>
                  </div>
                </div>

                {/* Plano Plus */}
                <div className="border border-[#F2A007] rounded-lg overflow-hidden shadow-lg relative transition-all duration-300 hover:shadow-xl">
                  <div className="absolute top-0 right-0 bg-[#F2A007] text-white px-3 py-1 text-sm font-semibold">
                    POPULAR
                  </div>
                  <div className="bg-[#F2A007]/10 p-6 text-center">
                    <h3 className="text-xl font-bold text-[#010D26]">Plano Plus</h3>
                    <div className="mt-4 text-4xl font-bold text-[#F2A007]">R$ 49,90</div>
                    <p className="text-gray-600 mt-2">por mês</p>
                  </div>
                  <div className="p-6">
                    <ul className="space-y-4">
                      <li className="flex items-start">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500 mr-2 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span><strong>Tudo do plano Grátis</strong></span>
                      </li>
                      <li className="flex items-start">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500 mr-2 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span><strong>Planejamento com IA</strong></span>
                      </li>
                      <li className="flex items-start">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500 mr-2 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span>Geração de Personas automatizada</span>
                      </li>
                      <li className="flex items-start">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500 mr-2 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span>Análise SWOT inteligente</span>
                      </li>
                      <li className="flex items-start">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500 mr-2 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span>Sugestão de canais e táticas</span>
                      </li>
                      <li className="flex items-start opacity-50">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-300 mr-2 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                        <span>Módulos avançados de campanha</span>
                      </li>
                    </ul>
                    <Button 
                      className="w-full mt-8 bg-[#F2A007] hover:bg-[#BF5B04]"
                    >
                      Assinar Plus
                    </Button>
                  </div>
                </div>

                {/* Plano Pro */}
                <div className="border rounded-lg overflow-hidden transition-all duration-300 hover:shadow-xl">
                  <div className="bg-[#022859]/10 p-6 text-center">
                    <h3 className="text-xl font-bold text-[#010D26]">Plano Pro</h3>
                    <div className="mt-4 text-4xl font-bold text-[#022859]">R$ 99,00</div>
                    <p className="text-gray-600 mt-2">por mês</p>
                  </div>
                  <div className="p-6">
                    <ul className="space-y-4">
                      <li className="flex items-start">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500 mr-2 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span><strong>Tudo do plano Plus</strong></span>
                      </li>
                      <li className="flex items-start">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500 mr-2 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span><strong>Acesso a todos os módulos:</strong></span>
                      </li>
                      <li className="flex items-start">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500 mr-2 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span>Campanhas</span>
                      </li>
                      <li className="flex items-start">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500 mr-2 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span>Implementação</span>
                      </li>
                      <li className="flex items-start">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500 mr-2 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span>Avaliação</span>
                      </li>
                      <li className="flex items-start">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500 mr-2 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span>Relatórios avançados</span>
                      </li>
                    </ul>
                    <Button 
                      className="w-full mt-8 bg-[#022859] hover:bg-[#010D26]"
                    >
                      Assinar Pro
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Ferramentas de Marketing Section */}
          <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-neutral-800 mb-2">
                  Ferramentas de Marketing
                </h2>
                <p className="text-neutral-600 max-w-2xl mx-auto">
                  Use estas ferramentas para impulsionar sua estratégia de marketing digital com a ajuda da inteligência artificial.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Gerador de Personas */}
                <div className="bg-white rounded-lg shadow hover:shadow-md transition-all p-6 border border-gray-100">
                  <div className="flex justify-center mb-4">
                    <div className="rounded-full bg-[#0367A6]/10 w-16 h-16 flex items-center justify-center">
                      <Users className="h-8 w-8 text-[#0367A6]" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-center mb-2">Gerador de Personas</h3>
                  <p className="text-gray-600 text-center mb-6">
                    Crie personas detalhadas para seu negócio com a ajuda da inteligência artificial.
                  </p>
                  <div className="flex justify-center">
                    <Link href="/register">
                      <Button>
                        Acessar Ferramenta
                      </Button>
                    </Link>
                  </div>
                </div>

                {/* Análise de Concorrentes */}
                <div className="bg-white rounded-lg shadow hover:shadow-md transition-all p-6 border border-gray-100">
                  <div className="flex justify-center mb-4">
                    <div className="rounded-full bg-[#0367A6]/10 w-16 h-16 flex items-center justify-center">
                      <PieChart className="h-8 w-8 text-[#0367A6]" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-center mb-2">Análise de Concorrentes</h3>
                  <p className="text-gray-600 text-center mb-6">
                    Compare seu negócio com a concorrência e encontre oportunidades de diferenciação.
                  </p>
                  <div className="flex justify-center">
                    <Link href="/register">
                      <Button>
                        Acessar Ferramenta
                      </Button>
                    </Link>
                  </div>
                </div>

                {/* Análise SWOT */}
                <div className="bg-white rounded-lg shadow hover:shadow-md transition-all p-6 border border-gray-100">
                  <div className="flex justify-center mb-4">
                    <div className="rounded-full bg-[#0367A6]/10 w-16 h-16 flex items-center justify-center">
                      <Target className="h-8 w-8 text-[#0367A6]" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-center mb-2">Análise SWOT</h3>
                  <p className="text-gray-600 text-center mb-6">
                    Identifique forças, fraquezas, oportunidades e ameaças do seu negócio.
                  </p>
                  <div className="flex justify-center">
                    <Link href="/register">
                      <Button>
                        Acessar Ferramenta
                      </Button>
                    </Link>
                  </div>
                </div>

                {/* Ideias de Campanhas */}
                <div className="bg-white rounded-lg shadow hover:shadow-md transition-all p-6 border border-gray-100">
                  <div className="flex justify-center mb-4">
                    <div className="rounded-full bg-[#0367A6]/10 w-16 h-16 flex items-center justify-center">
                      <Lightbulb className="h-8 w-8 text-[#0367A6]" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-center mb-2">Ideias de Campanhas</h3>
                  <p className="text-gray-600 text-center mb-6">
                    Receba sugestões de campanhas e estratégias para seus objetivos específicos.
                  </p>
                  <div className="flex justify-center">
                    <Link href="/register">
                      <Button>
                        Acessar Ferramenta
                      </Button>
                    </Link>
                  </div>
                </div>

                {/* Gerador de Conteúdo */}
                <div className="bg-white rounded-lg shadow hover:shadow-md transition-all p-6 border border-gray-100">
                  <div className="flex justify-center mb-4">
                    <div className="rounded-full bg-[#0367A6]/10 w-16 h-16 flex items-center justify-center">
                      <Megaphone className="h-8 w-8 text-[#0367A6]" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-center mb-2">Gerador de Conteúdo</h3>
                  <p className="text-gray-600 text-center mb-6">
                    Crie textos para redes sociais, e-mails e blog com base em sua estratégia.
                  </p>
                  <div className="flex justify-center">
                    <Link href="/register">
                      <Button>
                        Acessar Ferramenta
                      </Button>
                    </Link>
                  </div>
                </div>

                {/* Fluxo de Trabalho */}
                <div className="bg-white rounded-lg shadow hover:shadow-md transition-all p-6 border border-gray-100">
                  <div className="flex justify-center mb-4">
                    <div className="rounded-full bg-[#0367A6]/10 w-16 h-16 flex items-center justify-center">
                      <Workflow className="h-8 w-8 text-[#0367A6]" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-center mb-2">Fluxo de Trabalho</h3>
                  <p className="text-gray-600 text-center mb-6">
                    Organize e acompanhe as tarefas da sua estratégia de marketing.
                  </p>
                  <div className="flex justify-center">
                    <Link href="/register">
                      <Button>
                        Acessar Ferramenta
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Estratégia de Canais */}
          <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h2 className="text-3xl font-bold text-[#010D26] mb-4">Estratégia de Canais Integrada</h2>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                  Planeje e gerencie suas estratégias de canais digitais em uma única plataforma,
                  adaptando sua mensagem para cada plataforma com a ajuda da IA.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <Card className="hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-4">
                    <div className="flex justify-center mb-4">
                      <div className="rounded-full bg-[#0367A6]/10 w-16 h-16 flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#0367A6]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                          <circle cx="12" cy="12" r="3"></circle>
                          <circle cx="17" cy="7" r="1"></circle>
                        </svg>
                      </div>
                    </div>
                    <CardTitle className="text-center text-xl">Instagram Estratégico</CardTitle>
                    <CardDescription className="text-center">
                      Análise de perfil, geração de conteúdo e estratégias de hashtags otimizadas.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="list-disc pl-5 space-y-1 text-sm text-gray-600 mb-4">
                      <li>Análise de engajamento e alcance</li>
                      <li>Calendário de publicações otimizado</li>
                      <li>Análise de competidores</li>
                      <li>Geração de ideias de conteúdo</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-4">
                    <div className="flex justify-center mb-4">
                      <div className="rounded-full bg-[#0367A6]/10 w-16 h-16 flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#0367A6]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M17 2h-3a4 4 0 0 0-4 4v3"></path>
                          <path d="M8 11V7a4 4 0 0 1 4-4h7a2 2 0 0 1 2 2v7a4 4 0 0 1-4 4h-3"></path>
                          <circle cx="8" cy="16" r="5"></circle>
                          <path d="M9.8 17.7l-2.3 2.3-1.3-1.3"></path>
                        </svg>
                      </div>
                    </div>
                    <CardTitle className="text-center text-xl">LinkedIn Profissional</CardTitle>
                    <CardDescription className="text-center">
                      Desenvolvimento de presença profissional com conteúdo B2B de alto valor.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="list-disc pl-5 space-y-1 text-sm text-gray-600 mb-4">
                      <li>Otimização de perfil empresarial</li>
                      <li>Estratégias para geração de leads</li>
                      <li>Conteúdo para networking qualificado</li>
                      <li>Planejamento de campanhas pagas</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-4">
                    <div className="flex justify-center mb-4">
                      <div className="rounded-full bg-[#0367A6]/10 w-16 h-16 flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#0367A6]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
                          <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
                        </svg>
                      </div>
                    </div>
                    <CardTitle className="text-center text-xl">YouTube e Vídeo</CardTitle>
                    <CardDescription className="text-center">
                      Estratégias de vídeo marketing para engajamento e autoridade de marca.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="list-disc pl-5 space-y-1 text-sm text-gray-600 mb-4">
                      <li>Planejamento de pautas com SEO</li>
                      <li>Estratégias de descrição e tags</li>
                      <li>Criação de miniaturas que convertem</li>
                      <li>Análise de retenção e conversão</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>

          {/* Funcionalidades de Campanhas */}
          <section className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h2 className="text-3xl font-bold text-[#010D26] mb-4">Campanhas que Convertem</h2>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                  Crie, gerencie e otimize campanhas de marketing digital com funcionalidades integradas
                  que maximizam resultados em todos os canais.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-lg shadow-md">
                  <h3 className="text-xl font-bold text-[#010D26] mb-4">Orgânico & Pago Integrados</h3>
                  <div className="flex items-start mb-4">
                    <div className="mr-4 rounded-full bg-[#0367A6]/10 w-12 h-12 flex items-center justify-center flex-shrink-0">
                      <Megaphone className="h-6 w-6 text-[#0367A6]" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-[#010D26] mb-2">Estratégia Omnichannel</h4>
                      <p className="text-gray-600 text-sm">
                        Gerencie facilmente campanhas orgânicas e pagas em uma única plataforma, mantendo
                        consistência de mensagem e otimizando o investimento em cada canal.
                      </p>
                      <ul className="mt-3 space-y-1 text-sm text-gray-600">
                        <li className="flex items-center">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2 text-green-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                            <polyline points="22 4 12 14.01 9 11.01"></polyline>
                          </svg>
                          Planejamento simultâneo de conteúdo orgânico e anúncios
                        </li>
                        <li className="flex items-center">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2 text-green-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                            <polyline points="22 4 12 14.01 9 11.01"></polyline>
                          </svg>
                          Reaproveitamento inteligente de conteúdo entre canais
                        </li>
                      </ul>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="mr-4 rounded-full bg-[#0367A6]/10 w-12 h-12 flex items-center justify-center flex-shrink-0">
                      <Target className="h-6 w-6 text-[#0367A6]" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-[#010D26] mb-2">Segmentação Avançada</h4>
                      <p className="text-gray-600 text-sm">
                        Utilize segmentação baseada em dados comportamentais e demográficos para
                        atingir o público certo com a mensagem certa, no momento ideal.
                      </p>
                      <ul className="mt-3 space-y-1 text-sm text-gray-600">
                        <li className="flex items-center">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2 text-green-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                            <polyline points="22 4 12 14.01 9 11.01"></polyline>
                          </svg>
                          Personalização de conteúdo para diferentes segmentos
                        </li>
                        <li className="flex items-center">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2 text-green-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                            <polyline points="22 4 12 14.01 9 11.01"></polyline>
                          </svg>
                          Teste A/B automatizado para otimização de conversão
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-8 rounded-lg shadow-md">
                  <h3 className="text-xl font-bold text-[#010D26] mb-4">Gestão e Automação</h3>
                  
                  <div className="flex items-start mb-4">
                    <div className="mr-4 rounded-full bg-[#0367A6]/10 w-12 h-12 flex items-center justify-center flex-shrink-0">
                      <Workflow className="h-6 w-6 text-[#0367A6]" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-[#010D26] mb-2">Fluxos de Trabalho Automatizados</h4>
                      <p className="text-gray-600 text-sm">
                        Automatize tarefas repetitivas e mantenha seus processos de marketing organizados
                        com checklists e fluxos de trabalho inteligentes.
                      </p>
                      <ul className="mt-3 space-y-1 text-sm text-gray-600">
                        <li className="flex items-center">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2 text-green-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                            <polyline points="22 4 12 14.01 9 11.01"></polyline>
                          </svg>
                          Checklists automatizados para campanhas
                        </li>
                        <li className="flex items-center">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2 text-green-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                            <polyline points="22 4 12 14.01 9 11.01"></polyline>
                          </svg>
                          Calendário de publicação centralizado
                        </li>
                      </ul>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="mr-4 rounded-full bg-[#0367A6]/10 w-12 h-12 flex items-center justify-center flex-shrink-0">
                      <Users className="h-6 w-6 text-[#0367A6]" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-[#010D26] mb-2">Colaboração em Equipe</h4>
                      <p className="text-gray-600 text-sm">
                        Facilite a colaboração entre membros da equipe com ferramentas de aprovação,
                        comentários e atribuição de tarefas integradas.
                      </p>
                      <ul className="mt-3 space-y-1 text-sm text-gray-600">
                        <li className="flex items-center">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2 text-green-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                            <polyline points="22 4 12 14.01 9 11.01"></polyline>
                          </svg>
                          Fluxos de aprovação para campanhas
                        </li>
                        <li className="flex items-center">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2 text-green-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                            <polyline points="22 4 12 14.01 9 11.01"></polyline>
                          </svg>
                          Compartilhamento de insights e resultados
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          
          {/* Processo de Avaliação */}
          <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h2 className="text-3xl font-bold text-[#010D26] mb-4">Processo de Avaliação Completo</h2>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                  Visualize o desempenho de suas estratégias com métricas claras e relatórios detalhados,
                  transformando dados em decisões estratégicas.
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <Card className="hover:shadow-lg transition-all border-t-4 border-t-[#0367A6]">
                  <CardHeader>
                    <div className="rounded-full bg-[#0367A6]/10 w-12 h-12 flex items-center justify-center mb-4">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#0367A6]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="18" y1="20" x2="18" y2="10"></line>
                        <line x1="12" y1="20" x2="12" y2="4"></line>
                        <line x1="6" y1="20" x2="6" y2="14"></line>
                      </svg>
                    </div>
                    <CardTitle>KPIs Personalizáveis</CardTitle>
                    <CardDescription>
                      Configure e acompanhe indicadores de desempenho alinhados aos seus objetivos específicos
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600">
                      Defina suas métricas de sucesso com base em seus objetivos de negócio e 
                      acompanhe sua evolução em tempo real. Visualize tendências e tome decisões 
                      baseadas em dados concretos.                      
                    </p>
                  </CardContent>
                </Card>
                
                <Card className="hover:shadow-lg transition-all border-t-4 border-t-[#F2A007]">
                  <CardHeader>
                    <div className="rounded-full bg-[#0367A6]/10 w-12 h-12 flex items-center justify-center mb-4">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#0367A6]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z"></path>
                        <path d="m17.8 19.2-2.8-2.8"></path>
                        <path d="m6.2 19.2 2.8-2.8"></path>
                        <path d="m6.2 4.8 2.8 2.8"></path>
                        <path d="m17.8 4.8-2.8 2.8"></path>
                      </svg>
                    </div>
                    <CardTitle>Análise Multichannel</CardTitle>
                    <CardDescription>
                      Compare o desempenho entre diferentes canais e campanhas em uma única interface
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600">
                      Identifique quais canais geram melhor ROI e otimize sua distribuição de recursos. 
                      Entenda como as diferentes plataformas se complementam na jornada do cliente.
                    </p>
                  </CardContent>
                </Card>
                
                <Card className="hover:shadow-lg transition-all border-t-4 border-t-[#0367A6]">
                  <CardHeader>
                    <div className="rounded-full bg-[#0367A6]/10 w-12 h-12 flex items-center justify-center mb-4">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#0367A6]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m3 7 5 5 5-5"></path>
                        <path d="m16 7 5 5-5-5"></path>
                        <path d="m3 17 5-5 5 5"></path>
                        <path d="m16 17 5-5-5 5"></path>
                      </svg>
                    </div>
                    <CardTitle>Relatórios Automatizados</CardTitle>
                    <CardDescription>
                      Receba relatórios periódicos com insights acionáveis sobre suas campanhas
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600">
                      Economize tempo com relatórios gerados automaticamente e personalizados para 
                      diferentes stakeholders. Transforme dados em narrativas estratégicas para 
                      apresentar resultados.
                    </p>
                  </CardContent>
                </Card>
              </div>
              
              <div className="mt-12 p-8 bg-gradient-to-r from-[#010D26] to-[#022859] rounded-lg shadow-lg text-white">
                <div className="flex flex-col md:flex-row items-center gap-8">
                  <div className="md:w-2/3">
                    <h3 className="text-xl font-bold mb-4">Análise Inteligente com IA</h3>
                    <p className="mb-4">
                      Nossa inteligência artificial analisa dados de suas campanhas e sugere otimizações 
                      baseadas em padrões de desempenho e melhores práticas do mercado.
                    </p>
                    <ul className="space-y-2">
                      <li className="flex items-start">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-[#F2A007]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                          <polyline points="22 4 12 14.01 9 11.01"></polyline>
                        </svg>
                        <span>Detecta padrões e tendências que passariam despercebidos</span>
                      </li>
                      <li className="flex items-start">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-[#F2A007]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                          <polyline points="22 4 12 14.01 9 11.01"></polyline>
                        </svg>
                        <span>Recomenda ajustes específicos para melhorar o desempenho</span>
                      </li>
                      <li className="flex items-start">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-[#F2A007]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                          <polyline points="22 4 12 14.01 9 11.01"></polyline>
                        </svg>
                        <span>Prevê resultados futuros com base em dados históricos</span>
                      </li>
                    </ul>
                  </div>
                  <div className="md:w-1/3 flex justify-center">
                    <div className="bg-white/10 p-5 rounded-full w-48 h-48 flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 text-[#F2A007]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 2a8 8 0 0 1 8 8v12H4V10a8 8 0 0 1 8-8z"></path>
                        <path d="M10 16v-3a2 2 0 1 1 4 0v3"></path>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="bg-[#022859] text-white py-16">
            <div className="max-w-7xl mx-auto px-4 text-center sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold mb-6">Pronto para transformar seu marketing?</h2>
              <p className="text-xl mb-8 max-w-3xl mx-auto">
                Junte-se a milhares de profissionais que estão simplificando suas estratégias 
                de marketing digital e alcançando resultados melhores.
              </p>
              <Link href="/register">
                <Button 
                  size="lg" 
                  className="bg-[#F2A007] hover:bg-[#BF5B04] text-white px-8 py-6 text-lg"
                >
                  Comece Gratuitamente
                </Button>
              </Link>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <StepProgress 
        currentStep={currentStep} 
        onStepClick={(step) => goToStep(step)}
      />

      <main className="flex-grow">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          {currentStep === 1 && (
            <PlanningSection onNextStep={nextStep} />
          )}

          {currentStep === 2 && (
            <CampaignSection 
              onNextStep={nextStep} 
              onPrevStep={prevStep} 
            />
          )}

          {currentStep === 3 && (
            <ImplementationSection 
              onNextStep={nextStep} 
              onPrevStep={prevStep} 
            />
          )}

          {currentStep === 4 && (
<EvaluationSection 
              onPrevStep={prevStep}
              onComplete={handleComplete} 
            />
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}