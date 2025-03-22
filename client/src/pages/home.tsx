import { useState } from "react";
import { useLocation } from "wouter";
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

export default function Home() {
  const [, navigate] = useLocation();
  const { marketingPlan, activePlanId, createNewPlan, isLoading } = useMarketingPlan();
  const { currentStep, goToStep, nextStep, prevStep } = useSteps();
  
  const [isNewPlanDialogOpen, setIsNewPlanDialogOpen] = useState(!activePlanId && !isLoading);
  const [newPlanName, setNewPlanName] = useState("Meu Plano de Marketing");

  const handleCreatePlan = async () => {
    await createNewPlan(newPlanName);
    setIsNewPlanDialogOpen(false);
  };

  const handleComplete = () => {
    navigate("/dashboard");
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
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
            <Button onClick={handleCreatePlan}>Criar Plano</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
