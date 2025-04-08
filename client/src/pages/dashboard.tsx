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
  Trash2,
  Layers,
  Target,
  MessageSquare,
  Megaphone,
  ChevronDown,
  ChevronUp,
  Share2
} from "lucide-react";
import { useState } from "react";
import { formatDistanceToNow } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Badge } from "@/components/ui/badge";
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from "@/components/ui/accordion";

export default function Dashboard() {
  const [, navigate] = useLocation();
  const { 
    marketingPlans, 
    createNewPlan, 
    setActivePlan, 
    isPlansLoading,
    deletePlan
  } = useMarketingPlan();
  
  const [isNewPlanDialogOpen, setIsNewPlanDialogOpen] = useState(false);
  const [newPlanName, setNewPlanName] = useState("Meu Plano de Marketing");
  
  const handleCreatePlan = async () => {
    setIsNewPlanDialogOpen(false);
    navigate("/new-canvas");
  };
  
  const handleContinuePlan = (planId: number) => {
    setActivePlan(planId);
    // Navegar para a página de planejamento com o Canvas de Marketing
    navigate("/planning");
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
            <Button 
              className="flex items-center gap-2"
              onClick={() => setIsNewPlanDialogOpen(true)}
            >
              <PlusCircle className="h-4 w-4" />
              Novo Plano
            </Button>
          </div>
          
          {isPlansLoading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
            </div>
          ) : marketingPlans && marketingPlans.length > 0 ? (
            <div className="space-y-8">
              {marketingPlans.map((plan) => (
                <Card key={plan.id} className="overflow-hidden hover:shadow-md transition-shadow">
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="flex items-center">
                          <Layers className="h-5 w-5 mr-2 text-[#0367A6]" /> 
                          {plan.name}
                        </CardTitle>
                        <CardDescription>
                          Atualizado {formatDate(plan.updatedAt)}
                        </CardDescription>
                      </div>
                      <Badge variant="outline" className={`px-2.5 py-0.5 rounded-full text-xs font-medium 
                        ${plan.currentStep === 1 ? "bg-blue-50 text-blue-700 border-blue-200" : 
                          plan.currentStep === 2 ? "bg-purple-50 text-purple-700 border-purple-200" :
                          plan.currentStep === 3 ? "bg-amber-50 text-amber-700 border-amber-200" :
                          "bg-green-50 text-green-700 border-green-200"}`}
                      >
                        {getStepIcon(plan.currentStep)}
                        <span className="ml-1">{getStepName(plan.currentStep)}</span>
                      </Badge>
                    </div>
                  </CardHeader>
                  
                  <CardContent>
                    <div className="mt-2">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm text-neutral-500">Progresso</span>
                        <span className="text-sm font-medium">{getStepProgress(plan.currentStep)}%</span>
                      </div>
                      <div className="w-full bg-neutral-200 rounded-full h-2.5">
                        <div 
                          className={`h-2.5 rounded-full ${
                            plan.currentStep === 1 ? "bg-blue-500" : 
                            plan.currentStep === 2 ? "bg-purple-500" :
                            plan.currentStep === 3 ? "bg-amber-500" :
                            "bg-green-500"
                          }`}
                          style={{ width: `${getStepProgress(plan.currentStep)}%` }}
                        ></div>
                      </div>
                    </div>
                    
                    <div className="mt-6">
                      <div className="flex flex-col">
                        <h3 className="text-sm font-medium mb-3 flex items-center">
                          <Target className="h-4 w-4 mr-1.5 text-[#0367A6]" />
                          Detalhes do Canvas
                        </h3>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mb-4">
                          <div className="bg-neutral-50 p-3 rounded-md border border-neutral-200">
                            <span className="text-xs text-neutral-500 block mb-1">Negócio</span>
                            <span className="text-sm font-medium truncate block">
                              {plan.canvas?.business || "Não definido"}
                            </span>
                          </div>
                          
                          <div className="bg-neutral-50 p-3 rounded-md border border-neutral-200">
                            <span className="text-xs text-neutral-500 block mb-1">Segmento</span>
                            <span className="text-sm font-medium truncate block">
                              {plan.canvas?.industry || "Não definido"}
                            </span>
                          </div>
                          
                          <div className="bg-neutral-50 p-3 rounded-md border border-neutral-200">
                            <span className="text-xs text-neutral-500 block mb-1">Objetivo do Plano</span>
                            <span className="text-sm font-medium truncate block">
                              {plan.canvas?.planObjective || "Não definido"}
                            </span>
                          </div>
                        </div>
                        
                        <Accordion type="single" collapsible className="w-full">
                          <AccordionItem value="canvas-details">
                            <AccordionTrigger className="text-sm py-2 px-0 hover:no-underline">
                              <span className="text-xs font-medium text-neutral-500">Ver mais detalhes do Canvas</span>
                            </AccordionTrigger>
                            <AccordionContent>
                              <div className="grid grid-cols-1 gap-3 mt-2">
                                <div className="bg-neutral-50 p-3 rounded-md border border-neutral-200">
                                  <span className="text-xs text-neutral-500 block mb-1">Personas</span>
                                  <span className="text-sm block">
                                    {plan.canvas?.personas || "Não definido"}
                                  </span>
                                </div>
                                
                                <div className="bg-neutral-50 p-3 rounded-md border border-neutral-200">
                                  <span className="text-xs text-neutral-500 block mb-1">Objetivos</span>
                                  <span className="text-sm block">
                                    {plan.canvas?.objectives || "Não definido"}
                                  </span>
                                </div>
                                
                                <div className="bg-neutral-50 p-3 rounded-md border border-neutral-200">
                                  <span className="text-xs text-neutral-500 block mb-1">Canais</span>
                                  <div className="flex flex-wrap gap-1.5 mt-1">
                                    {plan.canvas?.channels && plan.canvas.channels.length > 0 ? (
                                      plan.canvas.channels.map((channel, idx) => (
                                        <Badge key={idx} variant="secondary" className="text-xs">
                                          {channel}
                                        </Badge>
                                      ))
                                    ) : (
                                      <span className="text-sm text-neutral-500">Nenhum canal definido</span>
                                    )}
                                  </div>
                                </div>
                                
                                <div className="bg-neutral-50 p-3 rounded-md border border-neutral-200">
                                  <span className="text-xs text-neutral-500 block mb-1">Conteúdo</span>
                                  <span className="text-sm block">
                                    {plan.canvas?.content || "Não definido"}
                                  </span>
                                </div>
                                
                                <div className="bg-neutral-50 p-3 rounded-md border border-neutral-200">
                                  <span className="text-xs text-neutral-500 block mb-1">Métricas</span>
                                  <span className="text-sm block">
                                    {plan.canvas?.metrics || "Não definido"}
                                  </span>
                                </div>
                              </div>
                            </AccordionContent>
                          </AccordionItem>
                        </Accordion>
                      </div>
                      
                      {/* Campanhas */}
                      <div className="mt-6">
                        <h3 className="text-sm font-medium mb-3 flex items-center">
                          <Megaphone className="h-4 w-4 mr-1.5 text-[#F2A007]" />
                          Campanhas ({plan.campaigns?.length || 0})
                        </h3>
                        
                        {plan.campaigns && plan.campaigns.length > 0 ? (
                          <div className="space-y-3">
                            {plan.campaigns.map((campaign, idx) => (
                              <div key={idx} className="bg-neutral-50 p-3 rounded-md border border-neutral-200">
                                <div className="flex justify-between items-start mb-2">
                                  <h4 className="text-sm font-medium">{campaign.name}</h4>
                                  <Badge 
                                    variant="outline" 
                                    className={`text-xs ${
                                      campaign.status === 'planejada' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                                      campaign.status === 'em andamento' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                                      campaign.status === 'concluída' ? 'bg-green-50 text-green-700 border-green-200' :
                                      'bg-red-50 text-red-700 border-red-200'
                                    }`}
                                  >
                                    {campaign.status}
                                  </Badge>
                                </div>
                                
                                <Accordion type="single" collapsible className="w-full">
                                  <AccordionItem value={`campaign-${idx}`}>
                                    <AccordionTrigger className="text-xs py-1 px-0 hover:no-underline">
                                      <span className="text-xs font-medium text-neutral-500">Ver detalhes</span>
                                    </AccordionTrigger>
                                    <AccordionContent>
                                      <div className="space-y-2 pt-2">
                                        <div>
                                          <span className="text-xs text-neutral-500 block">Objetivo:</span>
                                          <span className="text-sm">{campaign.objective}</span>
                                        </div>
                                        
                                        <div>
                                          <span className="text-xs text-neutral-500 block">Público-alvo:</span>
                                          <span className="text-sm">{campaign.audience}</span>
                                        </div>
                                        
                                        <div>
                                          <span className="text-xs text-neutral-500 block">Canais:</span>
                                          <div className="flex flex-wrap gap-1.5 mt-1">
                                            {campaign.channels && campaign.channels.length > 0 ? (
                                              campaign.channels.map((channel, cidx) => (
                                                <Badge key={cidx} variant="secondary" className="text-xs">
                                                  {channel}
                                                </Badge>
                                              ))
                                            ) : (
                                              <span className="text-sm text-neutral-500">Nenhum canal definido</span>
                                            )}
                                          </div>
                                        </div>
                                        
                                        <div>
                                          <span className="text-xs text-neutral-500 block">Orçamento:</span>
                                          <span className="text-sm">R$ {campaign.budget}</span>
                                        </div>
                                        
                                        <div>
                                          <span className="text-xs text-neutral-500 block">KPIs:</span>
                                          <span className="text-sm">{campaign.kpis}</span>
                                        </div>
                                      </div>
                                    </AccordionContent>
                                  </AccordionItem>
                                </Accordion>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="bg-neutral-50 p-4 rounded-md border border-neutral-200 text-center">
                            <p className="text-sm text-neutral-500 mb-3">Nenhuma campanha criada para este plano</p>
                            <Button 
                              variant="outline" 
                              size="sm" 
                              className="text-xs"
                              onClick={() => {
                                setActivePlan(plan.id);
                                navigate("/new-campaign");
                              }}
                            >
                              <PlusCircle className="h-3.5 w-3.5 mr-1.5" />
                              Adicionar Campanha
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                  
                  <CardFooter className="flex justify-between pt-2 border-t">
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      onClick={() => deletePlan(plan.id)}
                    >
                      <Trash2 className="h-4 w-4 mr-1" />
                      Excluir Plano
                    </Button>
                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        size="sm"
                        className="flex items-center"
                        onClick={() => navigate(`/story/${plan.id}`)}
                      >
                        <Share2 className="h-4 w-4 mr-1" />
                        Visualizar
                      </Button>
                      <Button 
                        variant="default" 
                        size="sm"
                        className="flex items-center"
                        onClick={() => handleContinuePlan(plan.id)}
                      >
                        Continuar Plano
                        <ArrowRight className="h-4 w-4 ml-1" />
                      </Button>
                    </div>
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
      
      {/* Diálogo para criar novo plano */}
      <Dialog open={isNewPlanDialogOpen} onOpenChange={setIsNewPlanDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Criar novo plano de marketing</DialogTitle>
            <DialogDescription>
              Dê o primeiro passo para desenvolver sua estratégia de marketing digital.
            </DialogDescription>
          </DialogHeader>
          
          <div className="py-4">
            <div className="space-y-4">
              <div className="space-y-2">
                <Button 
                  className="w-full justify-start font-normal"
                  variant="outline"
                  onClick={() => {
                    setIsNewPlanDialogOpen(false);
                    navigate("/new-canvas");
                  }}
                >
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Criar Canvas de Marketing
                </Button>
              </div>
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsNewPlanDialogOpen(false)}>
              Cancelar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
