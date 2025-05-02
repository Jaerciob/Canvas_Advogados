import React, { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation, useRoute } from "wouter";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { UserProfile } from "@/components/profile/UserProfile";
import { LearningPathProgress } from "@/components/profile/LearningPathProgress";
import { BadgeDisplay } from "@/components/profile/BadgeDisplay";
import { useLearningPath } from "@/hooks/use-learning-path";
import { useToast } from "@/hooks/use-toast";
import type { User, Badge, LearningModule, LearningProgress } from "@shared/schema";

export default function UserProfilePage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  // Obter informações do usuário autenticado
  const { 
    data: user,
    isLoading: isLoadingUser,
    error: userError
  } = useQuery<User>({
    queryKey: ['/api/auth/status'],
    retry: false,
  });
  
  // Usar o hook de caminho de aprendizado
  const {
    allBadges,
    userBadges,
    learningModules,
    learningProgress,
    isLoadingBadges,
    isLoadingUserBadges,
    isLoadingModules,
    isLoadingProgress,
    completeModule,
    updateProgress
  } = useLearningPath();
  
  // Fornecer valores padrão com tipagem correta
  const badgesList = (allBadges || []) as Badge[];
  const userBadgesList = (userBadges || []) as Badge[];
  const modulesList = (learningModules || []) as LearningModule[];
  const userProgress = learningProgress as LearningProgress | undefined;
  
  // Redirecionar para login se não estiver autenticado
  useEffect(() => {
    if (userError) {
      toast({
        title: "Acesso negado",
        description: "Você precisa estar logado para acessar esta página",
        variant: "destructive"
      });
      setLocation("/login");
    }
  }, [userError, setLocation, toast]);
  
  // Handlers para interações com o caminho de aprendizado
  const handleStartModule = (moduleId: string) => {
    if (!user) return;
    
    updateProgress({
      userId: user.id,
      progress: {
        currentModule: moduleId
      }
    });
  };
  
  const handleContinueModule = (moduleId: string) => {
    if (!user) return;
    
    // Aqui você pode redirecionar para o conteúdo do módulo
    setLocation(`/learning/${moduleId}`);
  };
  
  // Loading state
  if (isLoadingUser || isLoadingBadges || isLoadingModules) {
    return (
      <div className="container py-8">
        <div className="w-full h-64 flex items-center justify-center">
          <p className="text-muted-foreground">Carregando perfil...</p>
        </div>
      </div>
    );
  }
  
  // Check if user is authenticated
  if (!user) {
    return null; // O useEffect acima vai redirecionar
  }

  return (
    <div className="container py-8">
      <h1 className="text-3xl font-bold mb-6">Seu Perfil</h1>
      
      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-1">
          <UserProfile 
            user={user} 
            badges={userBadgesList} 
          />
        </div>
        
        <div className="md:col-span-2">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Progresso de Aprendizado</h2>
            <button
              onClick={() => setLocation('/learning-path')}
              className="flex items-center gap-2 px-4 py-2 bg-[#0367A6] text-white rounded-md hover:bg-[#0367A6]/90 transition-colors"
            >
              <span>Ver Caminho Completo</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14"></path>
                <path d="m12 5 7 7-7 7"></path>
              </svg>
            </button>
          </div>
          
          <Tabs defaultValue="learning">
            <TabsList className="mb-4">
              <TabsTrigger value="learning">Aprendizado</TabsTrigger>
              <TabsTrigger value="badges">Conquistas</TabsTrigger>
            </TabsList>
            
            <TabsContent value="learning">
              <LearningPathProgress 
                modules={modulesList}
                userProgress={userProgress}
                onStartModule={handleStartModule}
                onContinueModule={handleContinueModule}
              />
            </TabsContent>
            
            <TabsContent value="badges">
              <div className="bg-white p-6 rounded-lg shadow">
                <h2 className="text-xl font-bold mb-4">Conquistas</h2>
                
                {userBadgesList.length > 0 ? (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {userBadgesList.map(badge => (
                      <BadgeDisplay 
                        key={badge.id} 
                        badge={badge} 
                        size="lg"
                      />
                    ))}
                  </div>
                ) : (
                  <p className="text-center py-6 text-muted-foreground">
                    Você ainda não conquistou nenhuma badge. Complete módulos de aprendizado e tarefas para ganhar conquistas!
                  </p>
                )}
                
                <div className="mt-8">
                  <h3 className="text-lg font-semibold mb-3">Próximas conquistas</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-4 opacity-50">
                    {badgesList
                      .filter(badge => !userBadgesList.some(userBadge => userBadge.id === badge.id))
                      .slice(0, 4)
                      .map(badge => (
                        <BadgeDisplay 
                          key={badge.id} 
                          badge={badge} 
                          size="md"
                        />
                      ))
                    }
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}