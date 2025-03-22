import { useEffect } from "react";
import { useLocation } from "wouter";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { useMarketingPlan } from "@/hooks/use-marketing-plan";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { 
  PlusCircle, 
  Calendar, 
  PenLine, 
  BarChart4, 
  ArrowRight, 
  Trash2 
} from "lucide-react";
import { useState } from "react";
import { formatDistanceToNow } from "date-fns";
import { ptBR } from "date-fns/locale";

export default function Dashboard() {
  const [, navigate] = useLocation();
  const { 
    marketingPlans, 
    createNewPlan, 
    setActivePlan, 
    isPlansLoading 
  } = useMarketingPlan();
  
  const [isNewPlanDialogOpen, setIsNewPlanDialogOpen] = useState(false);
  const [newPlanName, setNewPlanName] = useState("Meu Plano de Marketing");
  
  const handleCreatePlan = async () => {
    await createNewPlan(newPlanName);
    setIsNewPlanDialogOpen(false);
    navigate("/");
  };
  
  const handleContinuePlan = (planId: number) => {
    setActivePlan(planId);
    navigate("/");
  };
  
  const getStepName = (step: number) => {
    switch (step) {
      case 1: return "Planejamento";
      case 2: return "Construção";
      case 3: return "Implantação";
      case 4: return "Avaliação";
      default: return "Desconhecido";
    }
  };
  
  const getStepIcon = (step: number) => {
    switch (step) {
      case 1: return <PenLine className="h-4 w-4" />;
      case 2: return <Calendar className="h-4 w-4" />;
      case 3: return <PlusCircle className="h-4 w-4" />;
      case 4: return <BarChart4 className="h-4 w-4" />;
      default: return <PenLine className="h-4 w-4" />;
    }
  };
  
  const getStepProgress = (step: number) => {
    const percentage = ((step - 1) / 3) * 100;
    return Math.round(percentage);
  };

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return formatDistanceToNow(date, { addSuffix: true, locale: ptBR });
    } catch (e) {
      return "Data desconhecida";
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-2xl font-bold text-neutral-800">Dashboard</h1>
              <p className="text-neutral-500">Gerencie seus planos de marketing digital</p>
            </div>
            <Dialog open={isNewPlanDialogOpen} onOpenChange={setIsNewPlanDialogOpen}>
              <DialogTrigger asChild>
                <Button className="flex items-center gap-2">
                  <PlusCircle className="h-4 w-4" />
                  Novo Plano
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Criar novo plano de marketing</DialogTitle>
                  <DialogDescription>
                    Vamos criar um novo plano de marketing digital. Você poderá personalizá-lo nas próximas etapas.
                  </DialogDescription>
                </DialogHeader>
                
                <div className="py-4">
                  <Input
                    value={newPlanName}
                    onChange={(e) => setNewPlanName(e.target.value)}
                    placeholder="Nome do plano"
                    className="w-full"
                  />
                </div>
                
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsNewPlanDialogOpen(false)}>
                    Cancelar
                  </Button>
                  <Button onClick={handleCreatePlan}>
                    Criar Plano
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
          
          {isPlansLoading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
            </div>
          ) : marketingPlans && marketingPlans.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {marketingPlans.map((plan) => (
                <Card key={plan.id} className="overflow-hidden hover:shadow-md transition-shadow">
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle>{plan.name}</CardTitle>
                        <CardDescription>
                          Atualizado {formatDate(plan.updatedAt)}
                        </CardDescription>
                      </div>
                      <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-light bg-opacity-20 text-primary">
                        {getStepName(plan.currentStep)}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="mt-2">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm text-neutral-500">Progresso</span>
                        <span className="text-sm font-medium">{getStepProgress(plan.currentStep)}%</span>
                      </div>
                      <div className="w-full bg-neutral-200 rounded-full h-2">
                        <div 
                          className="bg-primary h-2 rounded-full"
                          style={{ width: `${getStepProgress(plan.currentStep)}%` }}
                        ></div>
                      </div>
                    </div>
                    
                    <div className="mt-4 space-y-2">
                      <div className="flex items-center text-sm">
                        <div className="w-6 h-6 rounded-full bg-primary bg-opacity-10 flex items-center justify-center mr-2">
                          <PenLine className="h-3.5 w-3.5 text-primary" />
                        </div>
                        <span className="text-neutral-600">
                          {plan.canvas?.personas ? "Persona definida" : "Persona não definida"}
                        </span>
                      </div>
                      
                      <div className="flex items-center text-sm">
                        <div className="w-6 h-6 rounded-full bg-primary bg-opacity-10 flex items-center justify-center mr-2">
                          <Calendar className="h-3.5 w-3.5 text-primary" />
                        </div>
                        <span className="text-neutral-600">
                          {plan.campaigns && plan.campaigns.length > 0 
                            ? `${plan.campaigns.length} campanha${plan.campaigns.length > 1 ? 's' : ''}`
                            : "Nenhuma campanha"}
                        </span>
                      </div>
                      
                      <div className="flex items-center text-sm">
                        <div className="w-6 h-6 rounded-full bg-primary bg-opacity-10 flex items-center justify-center mr-2">
                          <PlusCircle className="h-3.5 w-3.5 text-primary" />
                        </div>
                        <span className="text-neutral-600">
                          {plan.implementation?.checklistItems && plan.implementation.checklistItems.length > 0
                            ? `${plan.implementation.checklistItems.filter(i => i.isCompleted).length}/${plan.implementation.checklistItems.length} tarefas`
                            : "Nenhuma tarefa de implantação"}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="flex justify-between pt-2 border-t">
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4 mr-1" />
                      Excluir
                    </Button>
                    <Button 
                      variant="default" 
                      size="sm"
                      className="flex items-center gap-1"
                      onClick={() => handleContinuePlan(plan.id)}
                    >
                      Continuar
                      <ArrowRight className="h-4 w-4 ml-1" />
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-lg border border-neutral-200 p-12 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary bg-opacity-10">
                <PlusCircle className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mt-4 text-lg font-medium text-neutral-900">Nenhum plano de marketing</h3>
              <p className="mt-2 text-neutral-500">
                Crie seu primeiro plano de marketing digital para começar a desenvolver sua estratégia.
              </p>
              <div className="mt-6">
                <Button onClick={() => setIsNewPlanDialogOpen(true)}>
                  Criar Plano de Marketing
                </Button>
              </div>
            </div>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
