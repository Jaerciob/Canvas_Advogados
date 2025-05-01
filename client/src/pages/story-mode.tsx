import { useState, useEffect } from "react";
import { useLocation, useRoute } from "wouter";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useMarketingPlan } from "@/hooks/use-marketing-plan";
import { MarketingPlan, Campaign } from "@shared/schema";
import { exportToPdf } from "@/utils/pdf-export";
import { 
  Layers, 
  Target, 
  Users, 
  TrendingUp, 
  MessageSquare,
  Share2,
  Download,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { 
  FacebookShareButton, 
  LinkedinShareButton, 
  TwitterShareButton,
  WhatsappShareButton,
  FacebookIcon,
  LinkedinIcon,
  TwitterIcon,
  WhatsappIcon,
} from "react-share";

export default function StoryMode() {
  const [match, params] = useRoute("/story/:id");
  const [, navigate] = useLocation();
  const { marketingPlans } = useMarketingPlan();
  const [currentPlan, setCurrentPlan] = useState<MarketingPlan | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [shareVisible, setShareVisible] = useState(false);
  
  const planId = match && params ? parseInt(params.id) : null;
  
  useEffect(() => {
    if (planId && marketingPlans) {
      const plan = marketingPlans.find(p => p.id === planId);
      if (plan) {
        setCurrentPlan(plan);
      } else {
        navigate("/dashboard");
      }
    }
  }, [planId, marketingPlans, navigate]);
  
  if (!currentPlan) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-xl font-semibold mb-2">Carregando...</h2>
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary mx-auto"></div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }
  
  const totalSteps = 5; // Canvas, Personas, Objetivos, Campanhas, Métricas
  
  const handleNextStep = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1);
    }
  };
  
  const handlePrevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };
  
  const handleExportPdf = async () => {
    await exportToPdf("story-mode-content", `${currentPlan.name.replace(/\s+/g, "_")}_story.pdf`);
  };
  
  // URL compartilhável para o story mode
  const shareUrl = typeof window !== 'undefined' 
    ? `${window.location.origin}/story/${planId}`
    : '';
  
  const shareTitle = `Plano de Marketing: ${currentPlan.name}`;
  const shareDescription = "Veja este plano de marketing criado com Intents Marketing";
  
  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-center mb-6">
              Visão Geral do Canvas
            </h2>
            
            <div className="bg-gradient-to-r from-[#010D26] to-[#0367A6] p-6 rounded-xl text-white mb-6 shadow-md relative">
              {/* Overlay para aumentar o contraste entre texto e fundo */}
              <div className="absolute inset-0 bg-black opacity-15 rounded-xl"></div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-xl font-semibold mb-3 flex items-center">
                    <Target className="h-5 w-5 mr-2" />
                    Negócio e Segmento
                  </h3>
                  <div className="bg-white/10 backdrop-blur p-4 rounded-lg">
                    <p className="font-medium mb-1">Negócio:</p>
                    <p className="mb-3">{currentPlan.canvas?.business || "Não definido"}</p>
                    <p className="font-medium mb-1">Segmento:</p>
                    <p>{currentPlan.canvas?.industry || "Não definido"}</p>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-3 flex items-center">
                    <MessageSquare className="h-5 w-5 mr-2" />
                    Diferencial
                  </h3>
                  <div className="bg-white/10 backdrop-blur p-4 rounded-lg h-full flex items-center">
                    <p>{currentPlan.canvas?.differentiator || "Diferencial não definido"}</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-3 flex items-center text-[#0367A6]">
                    <Users className="h-5 w-5 mr-2" />
                    Personas
                  </h3>
                  <p className="text-gray-700">
                    {currentPlan.canvas?.personas || "Personas não definidas"}
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-3 flex items-center text-[#0367A6]">
                    <TrendingUp className="h-5 w-5 mr-2" />
                    Objetivos
                  </h3>
                  <p className="text-gray-700">
                    {currentPlan.canvas?.objectives || "Objetivos não definidos"}
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        );
      
      case 1:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-center mb-6">
              Análise de Personas
            </h2>
            
            <div className="bg-gradient-to-r from-[#022859] to-[#0367A6] p-6 rounded-xl text-white mb-6 shadow-md relative">
              <div className="absolute inset-0 bg-black opacity-15 rounded-xl"></div>
              <div className="relative z-10">
                <h3 className="text-xl font-semibold mb-4 filter drop-shadow-sm">Perfil do Cliente Ideal</h3>
                <div className="bg-white/10 backdrop-blur p-4 rounded-lg">
                  <p className="text-lg">
                    {currentPlan.canvas?.personas 
                      ? currentPlan.canvas.personas 
                      : "As personas deste plano de marketing ainda não foram definidas. Para um marketing eficaz, é essencial entender profundamente quem são seus clientes ideais, quais são suas dores, necessidades e motivações."}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="bg-[#F8FAFC] border border-[#E2E8F0]">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-[#0367A6]/10 rounded-full flex items-center justify-center mb-4">
                    <Users className="h-8 w-8 text-[#0367A6]" />
                  </div>
                  <h4 className="text-lg font-medium mb-2">Comportamento</h4>
                  <p className="text-gray-600">
                    Entenda como seu público-alvo se comporta, seus hábitos e rotinas.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="bg-[#F8FAFC] border border-[#E2E8F0]">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-[#0367A6]/10 rounded-full flex items-center justify-center mb-4">
                    <Target className="h-8 w-8 text-[#0367A6]" />
                  </div>
                  <h4 className="text-lg font-medium mb-2">Necessidades</h4>
                  <p className="text-gray-600">
                    Identifique as dores, problemas e desafios que sua persona enfrenta.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="bg-[#F8FAFC] border border-[#E2E8F0]">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-[#0367A6]/10 rounded-full flex items-center justify-center mb-4">
                    <MessageSquare className="h-8 w-8 text-[#0367A6]" />
                  </div>
                  <h4 className="text-lg font-medium mb-2">Comunicação</h4>
                  <p className="text-gray-600">
                    Adapte sua mensagem para ressoar com os valores e linguagem do seu público.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        );
      
      case 2:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-center mb-6">
              Objetivos Estratégicos
            </h2>
            
            <div className="bg-gradient-to-r from-[#022859] to-[#0367A6] p-6 rounded-xl text-white mb-6 shadow-md relative">
              <div className="absolute inset-0 bg-black opacity-15 rounded-xl"></div>
              <div className="relative z-10">
                <h3 className="text-xl font-semibold mb-4 filter drop-shadow-sm">Metas de Marketing</h3>
                <div className="bg-white/10 backdrop-blur p-4 rounded-lg">
                  <p className="text-lg">
                    {currentPlan.canvas?.objectives 
                      ? currentPlan.canvas.objectives 
                      : "Os objetivos deste plano de marketing ainda não foram definidos. Objetivos claros e mensuráveis são fundamentais para orientar suas estratégias e medir o sucesso das suas iniciativas de marketing."}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="bg-[#F8FAFC] border border-[#E2E8F0]">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-3 text-[#0367A6]">Canais Prioritários</h3>
                  {currentPlan.canvas?.channels && currentPlan.canvas.channels.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {currentPlan.canvas.channels.map((channel, index) => (
                        <span key={index} className="bg-[#0367A6]/10 text-[#0367A6] px-3 py-1 rounded-full text-sm font-medium">
                          {channel}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-600">
                      Nenhum canal definido. Defina seus canais prioritários para direcionar seus esforços de marketing.
                    </p>
                  )}
                </CardContent>
              </Card>
              
              <Card className="bg-[#F8FAFC] border border-[#E2E8F0]">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-3 text-[#0367A6]">Conteúdo Estratégico</h3>
                  <p className="text-gray-700">
                    {currentPlan.canvas?.content || "Estratégia de conteúdo não definida. Desenvolva conteúdos alinhados com sua persona e objetivos."}
                  </p>
                </CardContent>
              </Card>
            </div>
            
            <Card className="bg-[#F8FAFC] border border-[#E2E8F0]">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-3 text-[#0367A6]">Métricas de Sucesso</h3>
                <p className="text-gray-700">
                  {currentPlan.canvas?.metrics || "Métricas não definidas. Estabeleça indicadores claros para medir o sucesso das suas estratégias."}
                </p>
              </CardContent>
            </Card>
          </div>
        );
      
      case 3:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-center mb-6">
              Campanhas de Marketing
            </h2>
            
            {currentPlan.campaigns && currentPlan.campaigns.length > 0 ? (
              <div className="space-y-6">
                {currentPlan.campaigns.map((campaign: Campaign, index: number) => (
                  <Card key={index} className="overflow-hidden border-t-4 border-t-[#0367A6]">
                    <CardContent className="p-0">
                      <div className="p-6">
                        <div className="flex justify-between items-start mb-4">
                          <h3 className="text-xl font-semibold text-[#010D26]">{campaign.name}</h3>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium
                            ${campaign.status === 'draft' ? 'bg-blue-50 text-blue-700' : 
                            campaign.status === 'active' ? 'bg-green-50 text-green-700' :
                            campaign.status === 'completed' ? 'bg-gray-50 text-gray-700' :
                            'bg-yellow-50 text-yellow-700'}`}>
                            {campaign.status}
                          </span>
                        </div>
                        
                        <p className="text-gray-600 mb-4">{campaign.description}</p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                          <div>
                            <p className="text-sm text-gray-500 mb-1">Objetivo:</p>
                            <p className="font-medium">{campaign.objective}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-500 mb-1">Canal:</p>
                            <p className="font-medium">{campaign.channel}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-500 mb-1">Orçamento:</p>
                            <p className="font-medium">R$ {campaign.budget}</p>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm text-gray-500 mb-1">Data de início:</p>
                            <p className="font-medium">{campaign.startDate ? new Date(campaign.startDate).toLocaleDateString('pt-BR') : 'Não definida'}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-500 mb-1">Data de término:</p>
                            <p className="font-medium">{campaign.endDate ? new Date(campaign.endDate).toLocaleDateString('pt-BR') : 'Não definida'}</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="border border-dashed border-gray-300 bg-gray-50">
                <CardContent className="p-10 text-center">
                  <h3 className="text-xl font-medium text-gray-500 mb-2">Nenhuma campanha criada</h3>
                  <p className="text-gray-500 mb-6">
                    Este plano ainda não possui campanhas definidas. Crie campanhas para implementar sua estratégia.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        );
      
      case 4:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-center mb-6">
              Avaliação e Resultados
            </h2>
            
            <div className="bg-gradient-to-r from-[#0367A6] to-[#F2A007] p-6 rounded-xl text-white mb-6 shadow-md relative">
              <div className="absolute inset-0 bg-black opacity-15 rounded-xl"></div>
              <div className="relative z-10">
                <h3 className="text-xl font-semibold mb-4 filter drop-shadow-sm">Métricas de Performance</h3>
                <div className="bg-white/10 backdrop-blur p-4 rounded-lg">
                  <p className="text-lg">
                    {currentPlan.canvas?.metrics 
                      ? currentPlan.canvas.metrics 
                      : "As métricas de avaliação deste plano ainda não foram definidas. Estabelecer KPIs claros é essencial para medir o sucesso e ROI das suas estratégias de marketing."}
                  </p>
                </div>
              </div>
            </div>
            
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4 text-[#0367A6]">Resultados Esperados</h3>
                
                <div className="space-y-4">
                  <div className="bg-[#F8FAFC] p-4 rounded-lg border border-[#E2E8F0]">
                    <h4 className="font-medium mb-2 flex items-center">
                      <div className="w-8 h-8 rounded-full bg-[#0367A6]/10 flex items-center justify-center mr-2">
                        <span className="text-[#0367A6] font-bold">1</span>
                      </div>
                      Aumento de Visibilidade
                    </h4>
                    <p className="text-gray-600 pl-10">
                      Ampliar o alcance e reconhecimento da marca nos canais definidos.
                    </p>
                  </div>
                  
                  <div className="bg-[#F8FAFC] p-4 rounded-lg border border-[#E2E8F0]">
                    <h4 className="font-medium mb-2 flex items-center">
                      <div className="w-8 h-8 rounded-full bg-[#0367A6]/10 flex items-center justify-center mr-2">
                        <span className="text-[#0367A6] font-bold">2</span>
                      </div>
                      Engajamento do Público
                    </h4>
                    <p className="text-gray-600 pl-10">
                      Aprimorar interações e relacionamento com a audiência-alvo.
                    </p>
                  </div>
                  
                  <div className="bg-[#F8FAFC] p-4 rounded-lg border border-[#E2E8F0]">
                    <h4 className="font-medium mb-2 flex items-center">
                      <div className="w-8 h-8 rounded-full bg-[#0367A6]/10 flex items-center justify-center mr-2">
                        <span className="text-[#0367A6] font-bold">3</span>
                      </div>
                      Conversão e Vendas
                    </h4>
                    <p className="text-gray-600 pl-10">
                      Transformar o interesse gerado em resultados concretos para o negócio.
                    </p>
                  </div>
                  
                  <div className="bg-[#F8FAFC] p-4 rounded-lg border border-[#E2E8F0]">
                    <h4 className="font-medium mb-2 flex items-center">
                      <div className="w-8 h-8 rounded-full bg-[#0367A6]/10 flex items-center justify-center mr-2">
                        <span className="text-[#0367A6] font-bold">4</span>
                      </div>
                      Retorno sobre Investimento
                    </h4>
                    <p className="text-gray-600 pl-10">
                      Maximizar o ROI das campanhas e ações de marketing implementadas.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        );
      
      default:
        return null;
    }
  };
  
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow bg-neutral-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between mb-8">
            <Button 
              variant="outline" 
              onClick={() => navigate("/dashboard")}
              className="flex items-center"
            >
              <ChevronLeft className="h-4 w-4 mr-1" />
              Voltar ao Dashboard
            </Button>
            
            <h1 className="text-2xl font-bold text-center text-[#010D26]">
              Story Mode: {currentPlan.name}
            </h1>
            
            <div className="relative">
              <Button 
                variant="outline" 
                onClick={() => setShareVisible(!shareVisible)}
                className="flex items-center"
              >
                <Share2 className="h-4 w-4 mr-1" />
                Compartilhar
              </Button>
              
              {shareVisible && (
                <div className="absolute right-0 top-full mt-2 bg-white p-3 rounded-lg shadow-lg border border-gray-200 z-10">
                  <div className="flex flex-col space-y-2">
                    <div className="flex space-x-2">
                      <FacebookShareButton url={shareUrl} title={shareTitle}>
                        <FacebookIcon size={32} round />
                      </FacebookShareButton>
                      
                      <TwitterShareButton url={shareUrl} title={shareTitle}>
                        <TwitterIcon size={32} round />
                      </TwitterShareButton>
                      
                      <LinkedinShareButton url={shareUrl} title={shareTitle} summary={shareDescription}>
                        <LinkedinIcon size={32} round />
                      </LinkedinShareButton>
                      
                      <WhatsappShareButton url={shareUrl} title={shareTitle}>
                        <WhatsappIcon size={32} round />
                      </WhatsappShareButton>
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={handleExportPdf}
                      className="flex items-center justify-center"
                    >
                      <Download className="h-4 w-4 mr-1" />
                      Exportar PDF
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
          
          <div 
            id="story-mode-content" 
            className="bg-white rounded-xl shadow-md overflow-hidden mb-8"
          >
            <div className="bg-gradient-to-r from-[#010D26] to-[#0367A6] px-6 py-10 text-center shadow-lg">
              <Layers className="h-12 w-12 mx-auto mb-4 text-white filter drop-shadow-md" />
              <h1 className="text-3xl font-bold mb-2 text-white filter drop-shadow-md">{currentPlan.name}</h1>
              <p className="text-lg text-white font-medium filter drop-shadow-sm">
                Plano de Marketing — {currentPlan.canvas?.business || ""}
              </p>
            </div>
            
            <div className="p-8">
              {renderStepContent()}
            </div>
          </div>
          
          <div className="flex justify-between items-center">
            <Button 
              variant="outline" 
              onClick={handlePrevStep}
              disabled={currentStep === 0}
              className="flex items-center"
            >
              <ChevronLeft className="h-4 w-4 mr-1" />
              Anterior
            </Button>
            
            <div className="flex space-x-2">
              {Array.from({ length: totalSteps }).map((_, index: number) => (
                <div 
                  key={index}
                  className={`h-2 w-2 rounded-full ${
                    currentStep === index 
                      ? "bg-[#0367A6]" 
                      : "bg-gray-300"
                  }`}
                ></div>
              ))}
            </div>
            
            <Button 
              variant="outline" 
              onClick={handleNextStep}
              disabled={currentStep === totalSteps - 1}
              className="flex items-center"
            >
              Próximo
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}