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
import { Card, CardContent } from "@/components/ui/card";
import { 
  PieChart, 
  Lightbulb, 
  BarChart2, 
  Rocket 
} from "lucide-react";

export default function Home() {
  const [, navigate] = useLocation();
  const { marketingPlan, activePlanId, createNewPlan, isLoading } = useMarketingPlan();
  const { currentStep, goToStep, nextStep, prevStep } = useSteps();
  
  const [isNewPlanDialogOpen, setIsNewPlanDialogOpen] = useState(!activePlanId && !isLoading);
  const [newPlanName, setNewPlanName] = useState("Meu Plano de Marketing");
  // Estado para a página inicial comum vs. página de edição de plano
  const [showLandingPage, setShowLandingPage] = useState(!activePlanId);

  const handleCreatePlan = async () => {
    await createNewPlan(newPlanName);
    setIsNewPlanDialogOpen(false);
    setShowLandingPage(false);
  };

  const handleComplete = () => {
    navigate("/dashboard");
  };

  const handleStartCreatePlan = () => {
    setIsNewPlanDialogOpen(true);
  };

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
                    Planejamento de <span className="text-[#F2A007]">Marketing Digital</span> Simples e Eficaz
                  </h1>
                  <p className="text-xl mb-8 text-gray-200">
                    Crie estratégias eficientes de marketing digital em 4 passos, conectando objetivos, 
                    planejamento, implementação e análise em uma única plataforma.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <Button 
                      onClick={handleStartCreatePlan}
                      size="lg" 
                      className="bg-[#F2A007] hover:bg-[#BF5B04] text-white border-none"
                    >
                      Criar Meu Plano Agora
                    </Button>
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
                      src="/canvas-preview.svg" 
                      alt="Canvas de Marketing Digital" 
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

          {/* Principais recursos */}
          <section className="py-20 bg-white">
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
                      Utilize o Canvas de Marketing Digital para estruturar sua estratégia completa, 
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
          
          {/* CTA Section */}
          <section className="bg-[#022859] text-white py-16">
            <div className="max-w-7xl mx-auto px-4 text-center sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold mb-6">Pronto para transformar seu marketing?</h2>
              <p className="text-xl mb-8 max-w-3xl mx-auto">
                Junte-se a milhares de profissionais que estão simplificando suas estratégias 
                de marketing digital e alcançando resultados melhores.
              </p>
              <Button 
                onClick={handleStartCreatePlan}
                size="lg" 
                className="bg-[#F2A007] hover:bg-[#BF5B04] text-white px-8 py-6 text-lg"
              >
                Comece Gratuitamente
              </Button>
            </div>
          </section>
        </main>
        
        <Footer />
        
        {/* New Plan Dialog */}
        <Dialog open={isNewPlanDialogOpen} onOpenChange={setIsNewPlanDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Criar novo plano de marketing</DialogTitle>
              <DialogDescription>
                Vamos criar um novo plano de marketing digital. Você poderá personalizá-lo nas próximas etapas.
              </DialogDescription>
            </DialogHeader>
            
            <div className="py-4">
              <Label htmlFor="plan-name">Nome do plano</Label>
              <Input
                id="plan-name"
                value={newPlanName}
                onChange={(e) => setNewPlanName(e.target.value)}
                placeholder="Ex: Plano de Marketing 2023"
                className="mt-1"
              />
            </div>
            
            <DialogFooter>
              <Button onClick={handleCreatePlan} className="bg-[#0367A6] hover:bg-[#022859]">
                Criar Plano
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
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
      
      {/* New Plan Dialog */}
      <Dialog open={isNewPlanDialogOpen} onOpenChange={setIsNewPlanDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Criar novo plano de marketing</DialogTitle>
            <DialogDescription>
              Vamos criar um novo plano de marketing digital. Você poderá personalizá-lo nas próximas etapas.
            </DialogDescription>
          </DialogHeader>
          
          <div className="py-4">
            <Label htmlFor="plan-name">Nome do plano</Label>
            <Input
              id="plan-name"
              value={newPlanName}
              onChange={(e) => setNewPlanName(e.target.value)}
              placeholder="Ex: Plano de Marketing 2023"
              className="mt-1"
            />
          </div>
          
          <DialogFooter>
            <Button onClick={handleCreatePlan} className="bg-[#0367A6] hover:bg-[#022859]">
              Criar Plano
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
