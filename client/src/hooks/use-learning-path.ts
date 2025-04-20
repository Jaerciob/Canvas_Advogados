import { useMutation, useQuery } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Badge, LearningModule, LearningProgress } from "@shared/schema";

export function useLearningPath() {
  // Obter todas as badges disponíveis
  const {
    data: allBadges,
    isLoading: isLoadingBadges,
    error: badgesError
  } = useQuery({
    queryKey: ['/api/badges'],
    enabled: true,
  });

  // Obter badges do usuário atual
  const {
    data: userBadges,
    isLoading: isLoadingUserBadges,
    error: userBadgesError
  } = useQuery({
    queryKey: ['/api/users', 'current', 'badges'],
    enabled: false, // Será ativado apenas quando o usuário estiver autenticado
  });

  // Obter todos os módulos de aprendizado
  const {
    data: learningModules,
    isLoading: isLoadingModules,
    error: modulesError
  } = useQuery({
    queryKey: ['/api/learning-modules'],
    enabled: true,
  });

  // Obter progresso de aprendizado do usuário
  const {
    data: learningProgress,
    isLoading: isLoadingProgress,
    error: progressError
  } = useQuery({
    queryKey: ['/api/users', 'current', 'learning-progress'],
    enabled: false, // Será ativado apenas quando o usuário estiver autenticado
  });

  // Mutação para completar um módulo
  const completeModuleMutation = useMutation({
    mutationFn: async ({ userId, moduleId }: { userId: number, moduleId: string }) => {
      return apiRequest(`/api/users/${userId}/complete-module/${moduleId}`, {
        method: 'POST'
      });
    },
    onSuccess: (_, variables) => {
      // Invalidar os queries relevantes após a conclusão bem-sucedida
      queryClient.invalidateQueries({ queryKey: ['/api/users', variables.userId, 'learning-progress'] });
      queryClient.invalidateQueries({ queryKey: ['/api/users', variables.userId, 'badges'] });
    }
  });

  // Mutação para adicionar XP a um usuário
  const addXpMutation = useMutation({
    mutationFn: async ({ userId, xpAmount }: { userId: number, xpAmount: number }) => {
      return apiRequest(`/api/users/${userId}/add-xp`, {
        method: 'POST',
        body: JSON.stringify({ xpAmount })
      });
    },
    onSuccess: (_, variables) => {
      // Invalidar os queries relevantes após a conclusão bem-sucedida
      queryClient.invalidateQueries({ queryKey: ['/api/users', variables.userId, 'badges'] });
      queryClient.invalidateQueries({ queryKey: ['/api/auth/status'] });
    }
  });

  // Mutação para atualizar o progresso de aprendizado
  const updateProgressMutation = useMutation({
    mutationFn: async ({ userId, progress }: { userId: number, progress: Partial<LearningProgress> }) => {
      return apiRequest(`/api/users/${userId}/learning-progress`, {
        method: 'PATCH',
        body: JSON.stringify(progress)
      });
    },
    onSuccess: (_, variables) => {
      // Invalidar os queries relevantes após a conclusão bem-sucedida
      queryClient.invalidateQueries({ queryKey: ['/api/users', variables.userId, 'learning-progress'] });
    }
  });

  return {
    // Dados
    allBadges,
    userBadges,
    learningModules,
    learningProgress,
    
    // Status de carregamento
    isLoadingBadges,
    isLoadingUserBadges,
    isLoadingModules,
    isLoadingProgress,
    
    // Erros
    badgesError,
    userBadgesError,
    modulesError,
    progressError,
    
    // Mutações
    completeModule: completeModuleMutation.mutate,
    isCompletingModule: completeModuleMutation.isPending,
    
    addXp: addXpMutation.mutate,
    isAddingXp: addXpMutation.isPending,
    
    updateProgress: updateProgressMutation.mutate,
    isUpdatingProgress: updateProgressMutation.isPending
  };
}