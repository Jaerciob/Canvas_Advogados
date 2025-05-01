import { useState, useEffect, useCallback } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Canvas, Campaign, Implementation, Evaluation, MarketingPlan } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export function useMarketingPlan() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  // Get active plan ID from localStorage or create a new one
  const [activePlanId, setActivePlanId] = useState<number | null>(null);

  // Load the active plan ID from localStorage on component mount
  useEffect(() => {
    const storedPlanId = localStorage.getItem("activePlanId");
    if (storedPlanId) {
      setActivePlanId(parseInt(storedPlanId));
    }
  }, []);

  // Fetch all marketing plans
  const { data: marketingPlans, isLoading: isPlansLoading } = useQuery({
    queryKey: ["/api/marketing-plans"],
    enabled: true
  });

  // Fetch the active marketing plan
  const { data: marketingPlan, isLoading: isPlanLoading } = useQuery({
    queryKey: [`/api/marketing-plans/${activePlanId}`],
    enabled: !!activePlanId
  });

  // Create a new marketing plan
  const createPlanMutation = useMutation({
    mutationFn: async (planData: Partial<MarketingPlan>) => {
      const res = await apiRequest("/api/marketing-plans", "POST", planData);
      return await res.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/marketing-plans"] });
      setActivePlanId(data.id);
      localStorage.setItem("activePlanId", data.id.toString());
      toast({
        title: "Plano criado com sucesso!",
        description: "Seu plano de marketing foi criado.",
      });
    },
    onError: (error) => {
      toast({
        title: "Erro ao criar plano",
        description: error instanceof Error ? error.message : "Ocorreu um erro ao criar o plano",
        variant: "destructive",
      });
    }
  });

  // Create a new plan with default values
  const createNewPlan = useCallback(async (
    name: string = "Meu Plano de Marketing",
    additionalInfo?: { business?: string; industry?: string; planObjective?: string }
  ) => {
    await createPlanMutation.mutateAsync({
      name,
      currentStep: 1,
      canvas: {
        personas: "",
        objectives: "",
        channels: [],
        content: "",
        differentiator: "",
        metrics: "",
        business: additionalInfo?.business || "",
        industry: additionalInfo?.industry || "",
        planObjective: additionalInfo?.planObjective || "",
        // Novos campos de arquétipos
        primaryArchetype: "inocente",
        secondaryArchetype: "nenhum",
        archetypeDescription: ""
      }
    });
  }, [createPlanMutation]);

  // Set the active plan
  const setActivePlan = useCallback((planId: number) => {
    setActivePlanId(planId);
    localStorage.setItem("activePlanId", planId.toString());
  }, []);

  // Update canvas
  const canvasMutation = useMutation({
    mutationFn: async (canvas: Canvas) => {
      if (!activePlanId) throw new Error("No active plan");
      const res = await apiRequest(`/api/marketing-plans/${activePlanId}/canvas`, "PATCH", canvas);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [`/api/marketing-plans/${activePlanId}`] });
    },
    onError: (error) => {
      toast({
        title: "Erro ao salvar canvas",
        description: error instanceof Error ? error.message : "Ocorreu um erro ao salvar o canvas",
        variant: "destructive",
      });
    }
  });

  // Update campaigns
  const campaignsMutation = useMutation({
    mutationFn: async (campaigns: Campaign[]) => {
      if (!activePlanId) throw new Error("No active plan");
      const planData = { ...marketingPlan as any, campaigns };
      const res = await apiRequest(`/api/marketing-plans/${activePlanId}`, "PUT", planData);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [`/api/marketing-plans/${activePlanId}`] });
      queryClient.invalidateQueries({ queryKey: ["/api/marketing-plans"] });
    },
    onError: (error) => {
      toast({
        title: "Erro ao salvar campanhas",
        description: error instanceof Error ? error.message : "Ocorreu um erro ao salvar as campanhas",
        variant: "destructive",
      });
    }
  });
  
  // Add a single campaign to an existing plan
  const addCampaignMutation = useMutation({
    mutationFn: async ({ planId, campaign }: { planId: number, campaign: Campaign }) => {
      // Primeiro, buscamos o plano atual diretamente da API para garantir os dados mais recentes
      const response = await apiRequest(`/api/marketing-plans/${planId}`, "GET");
      if (!response.ok) throw new Error("Plano não encontrado");
      
      const plan = await response.json();
      
      // Inicializando campaigns como array vazio se for null
      const currentCampaigns = plan.campaigns || [];
      const updatedCampaigns = [...currentCampaigns, campaign];
      
      // Garantindo que a estrutura do plano esteja correta
      const planData = { 
        ...plan,
        // Garantindo que todos os campos obrigatórios estejam presentes
        name: plan.name,
        currentStep: plan.currentStep,
        canvas: plan.canvas,
        // Substituir campaigns com a versão atualizada
        campaigns: updatedCampaigns,
        // Manter implementation e evaluation como estão; o esquema agora aceita null
        implementation: plan.implementation,
        evaluation: plan.evaluation
      };
      
      const res = await apiRequest(`/api/marketing-plans/${planId}`, "PUT", planData);
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Erro ao adicionar campanha");
      }
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/marketing-plans"] });
      toast({
        title: "Campanha adicionada",
        description: "A campanha foi adicionada com sucesso ao plano",
      });
    },
    onError: (error) => {
      console.error("Erro ao adicionar campanha:", error);
      toast({
        title: "Erro ao adicionar campanha",
        description: error instanceof Error ? error.message : "Ocorreu um erro ao adicionar a campanha",
        variant: "destructive",
      });
    }
  });

  // Update implementation
  const implementationMutation = useMutation({
    mutationFn: async (implementation: Implementation) => {
      if (!activePlanId) throw new Error("No active plan");
      const planData = { ...marketingPlan as any, implementation };
      const res = await apiRequest(`/api/marketing-plans/${activePlanId}`, "PUT", planData);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [`/api/marketing-plans/${activePlanId}`] });
    },
    onError: (error) => {
      toast({
        title: "Erro ao salvar implementação",
        description: error instanceof Error ? error.message : "Ocorreu um erro ao salvar a implementação",
        variant: "destructive",
      });
    }
  });

  // Update evaluation
  const evaluationMutation = useMutation({
    mutationFn: async (evaluation: Evaluation) => {
      if (!activePlanId) throw new Error("No active plan");
      const planData = { ...marketingPlan as any, evaluation };
      const res = await apiRequest(`/api/marketing-plans/${activePlanId}`, "PUT", planData);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [`/api/marketing-plans/${activePlanId}`] });
    },
    onError: (error) => {
      toast({
        title: "Erro ao salvar avaliação",
        description: error instanceof Error ? error.message : "Ocorreu um erro ao salvar a avaliação",
        variant: "destructive",
      });
    }
  });

  // Update step
  const stepMutation = useMutation({
    mutationFn: async (step: number) => {
      if (!activePlanId) throw new Error("No active plan");
      const res = await apiRequest(`/api/marketing-plans/${activePlanId}/step`, "PATCH", { step });
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [`/api/marketing-plans/${activePlanId}`] });
    },
    onError: (error) => {
      toast({
        title: "Erro ao atualizar etapa",
        description: error instanceof Error ? error.message : "Ocorreu um erro ao atualizar a etapa",
        variant: "destructive",
      });
    }
  });
  
  // Delete plan
  const deletePlanMutation = useMutation({
    mutationFn: async (planId: number) => {
      await apiRequest(`/api/marketing-plans/${planId}`, "DELETE");
      return { success: true };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/marketing-plans"] });
      // Clear active plan if it was deleted
      if (activePlanId) {
        localStorage.removeItem("activePlanId");
        setActivePlanId(null);
      }
      toast({
        title: "Plano excluído",
        description: "O plano de marketing foi excluído com sucesso",
      });
    },
    onError: (error) => {
      toast({
        title: "Erro ao excluir plano",
        description: error instanceof Error ? error.message : "Ocorreu um erro ao excluir o plano",
        variant: "destructive",
      });
    }
  });

  return {
    marketingPlans,
    marketingPlan,
    isPlansLoading,
    isPlanLoading,
    isLoading: isPlansLoading || isPlanLoading,
    
    activePlanId,
    createNewPlan,
    setActivePlan,
    
    saveCanvas: canvasMutation.mutateAsync,
    updateCampaigns: campaignsMutation.mutateAsync,
    updateImplementation: implementationMutation.mutateAsync,
    updateEvaluation: evaluationMutation.mutateAsync,
    updateStep: stepMutation.mutateAsync,
    addCampaign: addCampaignMutation.mutateAsync,
    deletePlan: deletePlanMutation.mutateAsync,
    
    isSavingCanvas: canvasMutation.isPending,
    isSavingCampaigns: campaignsMutation.isPending,
    isSavingImplementation: implementationMutation.isPending,
    isSavingEvaluation: evaluationMutation.isPending,
    isSavingStep: stepMutation.isPending,
    isAddingCampaign: addCampaignMutation.isPending,
    isDeletingPlan: deletePlanMutation.isPending,
  };
}
