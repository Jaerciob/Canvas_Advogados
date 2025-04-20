import React, { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation, useRoute } from "wouter";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { UserProfile } from "@/components/profile/UserProfile";
import { LearningPathProgress } from "@/components/profile/LearningPathProgress";
import { BadgeDisplay } from "@/components/profile/BadgeDisplay";
import { useLearningPath } from "@/hooks/use-learning-path";
import { useToast } from "@/hooks/use-toast";
import type { User } from "@shared/schema";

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
    allBadges = [],
    userBadges = [],
    learningModules = [],
    learningProgress,
    isLoadingBadges,
    isLoadingUserBadges,
    isLoadingModules,
    isLoadingProgress,
    completeModule,
    updateProgress
  } = useLearningPath();
  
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
            badges={userBadges || []} 
          />
        </div>
        
        <div className="md:col-span-2">
          <Tabs defaultValue="learning">
            <TabsList className="mb-4">
              <TabsTrigger value="learning">Aprendizado</TabsTrigger>
              <TabsTrigger value="badges">Conquistas</TabsTrigger>
            </TabsList>
            
            <TabsContent value="learning">
              <LearningPathProgress 
                modules={learningModules || []}
                userProgress={learningProgress}
                onStartModule={handleStartModule}
                onContinueModule={handleContinueModule}
              />
            </TabsContent>
            
            <TabsContent value="badges">
              <div className="bg-white p-6 rounded-lg shadow">
                <h2 className="text-xl font-bold mb-4">Conquistas</h2>
                
                {userBadges && userBadges.length > 0 ? (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {userBadges.map(badge => (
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
                    {allBadges && userBadges && allBadges
                      .filter(badge => !userBadges.some(userBadge => userBadge.id === badge.id))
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