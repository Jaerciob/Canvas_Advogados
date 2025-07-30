import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "../lib/queryClient";
import type { Canvas, MarketingPlan } from "../types/schema";
import { useLocation } from "wouter";
import { useToast } from "../hooks/use-toast";

interface AdditionalInfo {
  business?: string;
  industry?: string;
  planObjective?: string;
}

export function useMarketingPlan(id?: number | null) {
  const [, navigate] = useLocation();
  const { toast } = useToast();
  
  // Buscar todos os planos
  const {
    data: marketingPlans,
    isLoading: isPlansLoading,
  } = useQuery({
    queryKey: ["/api/marketing-plans"],
    queryFn: async () => {
      console.log("Making query request to: /api/marketing-plans");
      return await apiRequest("GET", "/api/marketing-plans");
    },
    refetchOnWindowFocus: false,
  });

  // Buscar plano específico por ID
  const {
    data: marketingPlan,
    isLoading: isPlanLoading,
  } = useQuery({
    queryKey: ["/api/marketing-plans", id],
    queryFn: async () => {
      if (!id) return undefined;
      try {
        return await apiRequest("GET", `/api/marketing-plans/${id}`);
      } catch (error) {
        console.error("Error fetching marketing plan:", error);
        return undefined;
      }
    },
    enabled: !!id,
    refetchOnWindowFocus: false,
  });

  // Criar novo plano
  const createNewPlanMutation = useMutation({
    mutationFn: async ({ name, additionalInfo }: { name: string, additionalInfo?: AdditionalInfo }) => {
      return await apiRequest("POST", "/api/marketing-plans", { 
        name,
        canvas: {
          businessDescription: additionalInfo?.business || "",
          industry: additionalInfo?.industry || "",
          objective: additionalInfo?.planObjective || "",
        },
      });
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/marketing-plans"] });
      toast({
        title: "Plano criado com sucesso",
        description: "Seu novo plano de marketing foi criado.",
      });
      navigate(`/plan/${data.id}`);
    },
    onError: (error) => {
      console.error("Error creating plan:", error);
      toast({
        title: "Erro ao criar plano",
        description: "Não foi possível criar o plano de marketing.",
        variant: "destructive",
      });
    },
  });

  // Atualizar canvas
  const updateCanvasMutation = useMutation({
    mutationFn: async (canvas: Canvas) => {
      if (!id) throw new Error("ID not provided");
      return await apiRequest("PATCH", `/api/marketing-plans/${id}/canvas`, { canvas });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/marketing-plans", id] });
      queryClient.invalidateQueries({ queryKey: ["/api/marketing-plans"] });
    },
    onError: (error) => {
      console.error("Error updating canvas:", error);
      toast({
        title: "Erro ao atualizar canvas",
        description: "Não foi possível atualizar o Canvas de Marketing.",
        variant: "destructive",
      });
    },
  });

  // Atualizar etapa atual
  const updateStepMutation = useMutation({
    mutationFn: async (step: number) => {
      if (!id) throw new Error("ID not provided");
      return await apiRequest("PATCH", `/api/marketing-plans/${id}/step`, { step });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/marketing-plans", id] });
      queryClient.invalidateQueries({ queryKey: ["/api/marketing-plans"] });
    },
    onError: (error) => {
      console.error("Error updating step:", error);
      toast({
        title: "Erro ao atualizar etapa",
        description: "Não foi possível atualizar a etapa atual.",
        variant: "destructive",
      });
    },
  });

  // Excluir plano
  const deletePlanMutation = useMutation({
    mutationFn: async () => {
      if (!id) throw new Error("ID not provided");
      await apiRequest("DELETE", `/api/marketing-plans/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/marketing-plans"] });
      toast({
        title: "Plano excluído",
        description: "O plano de marketing foi excluído com sucesso.",
      });
      navigate("/dashboard");
    },
    onError: (error) => {
      console.error("Error deleting plan:", error);
      toast({
        title: "Erro ao excluir plano",
        description: "Não foi possível excluir o plano de marketing.",
        variant: "destructive",
      });
    },
  });

  const createNewPlan = (name?: string, additionalInfo?: AdditionalInfo) => {
    createNewPlanMutation.mutate({ 
      name: name || "Meu Plano de Marketing", 
      additionalInfo
    });
  };

  const updateCanvas = async (canvas: Canvas) => {
    if (!id) {
      // Se não há ID, buscar o primeiro plano disponível ou criar um novo
      const firstPlan = marketingPlans?.[0];
      if (firstPlan) {
        // Usar o primeiro plano disponível
        console.log("Atualizando canvas do plano ID:", firstPlan.id);
        const result = await apiRequest("PATCH", `/api/marketing-plans/${firstPlan.id}/canvas`, { canvas });
        // Invalidar cache após atualização
        queryClient.invalidateQueries({ queryKey: ["/api/marketing-plans"] });
        queryClient.invalidateQueries({ queryKey: ["/api/marketing-plans", firstPlan.id] });
        return result;
      } else {
        throw new Error("No active plan");
      }
    }
    return updateCanvasMutation.mutateAsync(canvas);
  };

  const updateStep = (step: number) => {
    return updateStepMutation.mutateAsync(step);
  };

  const deletePlan = () => {
    deletePlanMutation.mutate();
  };

  return {
    marketingPlans,
    marketingPlan,
    isPlansLoading,
    isPlanLoading,
    isLoading: isPlansLoading || isPlanLoading,
    activePlanId: id,
    // Methods
    createNewPlan,
    updateCanvas,
    updateStep,
    deletePlan,
    // Mutation status
    isUpdatingCanvas: updateCanvasMutation.isPending,
    isUpdatingStep: updateStepMutation.isPending,
    isCreatingPlan: createNewPlanMutation.isPending,
    isDeletingPlan: deletePlanMutation.isPending,
  };
}