import React, { useEffect } from "react";
import { useLocation } from "wouter";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LearningPathProgress } from "@/components/profile/LearningPathProgress";
import { BadgeDisplay } from "@/components/profile/BadgeDisplay";
import { useLearningPath } from "@/hooks/use-learning-path";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";
import type { User, Badge, LearningModule, LearningProgress } from "@shared/schema";
import { BookOpen, Award, Trophy, Brain, Rocket, BarChart } from "lucide-react";

// Componente para agrupar badges por categoria
const BadgeCategory = ({ title, icon, badges, userBadges, description }: {
  title: string;
  icon: React.ReactNode;
  badges: Badge[];
  userBadges: Badge[];
  description: string;
}) => {
  // Filtra os badges pela categoria
  const filteredBadges = badges.filter(badge => 
    badge.category === title.toLowerCase()
  );
  
  // Verificar quais badges o usuário já possui
  const earnedBadgeIds = userBadges.map(badge => badge.id);
  
  if (filteredBadges.length === 0) return null;
  
  return (
    <Card className="mb-6">
      <CardHeader>
        <div className="flex items-center gap-2">
          {icon}
          <CardTitle>{title}</CardTitle>
        </div>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filteredBadges.map(badge => {
            const isEarned = earnedBadgeIds.includes(badge.id);
            const earnedBadge = userBadges.find(b => b.id === badge.id);
            
            return (
              <div key={badge.id} className={`${isEarned ? '' : 'opacity-50'}`}>
                <BadgeDisplay 
                  badge={isEarned ? earnedBadge! : badge}
                  size="lg"
                />
                <p className="text-xs text-center mt-1">
                  {isEarned ? "Conquistado" : `+${badge.requiredXP} XP`}
                </p>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};

export default function LearningPathPage() {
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
  const badges = (allBadges || []) as Badge[];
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
          <p className="text-muted-foreground">Carregando caminho de aprendizado...</p>
        </div>
      </div>
    );
  }
  
  // Check if user is authenticated
  if (!user) {
    return null; // O useEffect acima vai redirecionar
  }

  // Calcular progresso geral
  const totalModules = modulesList.length;
  const completedModules = userProgress?.completedModules?.length || 0;
  const overallProgressPercentage = totalModules > 0 
    ? Math.round((completedModules / totalModules) * 100) 
    : 0;

  return (
    <div className="container py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Caminho de Aprendizado <span className="text-[#0367A6]">Intents</span> <span className="text-[#F2A007]">Marketing</span></h1>
        <Button variant="outline" onClick={() => setLocation('/user-profile')}>
          Voltar ao Perfil
        </Button>
      </div>
      
      <Card className="mb-8">
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-6 items-center">
            <div className="bg-[#0367A6]/10 rounded-full p-8">
              <div className="text-4xl font-bold text-[#0367A6]">{user.level}</div>
              <div className="text-sm text-center">Nível</div>
            </div>
            
            <div className="flex-1">
              <div className="flex justify-between text-sm mb-1">
                <span>XP: {user.xp}</span>
                <span>Próximo nível: {user.level * 100}</span>
              </div>
              <div className="h-2 w-full bg-gray-200 rounded-full mb-2 relative overflow-hidden">
                <div 
                  className="absolute top-0 left-0 h-full bg-[#0367A6]" 
                  style={{ width: `${Math.min(100, ((user.xp - ((user.level-1) * 100)) / 100) * 100)}%` }}
                ></div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
                <div className="bg-gray-50 rounded p-3 text-center">
                  <div className="text-lg font-semibold">{userBadgesList.length}</div>
                  <div className="text-xs text-gray-600">Conquistas</div>
                </div>
                <div className="bg-gray-50 rounded p-3 text-center">
                  <div className="text-lg font-semibold">{completedModules}</div>
                  <div className="text-xs text-gray-600">Módulos</div>
                </div>
                <div className="bg-gray-50 rounded p-3 text-center">
                  <div className="text-lg font-semibold">{user.xp}</div>
                  <div className="text-xs text-gray-600">XP Total</div>
                </div>
                <div className="bg-gray-50 rounded p-3 text-center">
                  <div className="text-lg font-semibold">{overallProgressPercentage}%</div>
                  <div className="text-xs text-gray-600">Progresso</div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Tabs defaultValue="modules">
        <TabsList className="mb-6">
          <TabsTrigger value="modules">
            <BookOpen className="h-4 w-4 mr-2" /> 
            Módulos de Aprendizado
          </TabsTrigger>
          <TabsTrigger value="badges">
            <Award className="h-4 w-4 mr-2" />
            Sistema de Conquistas
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="modules">
          <div className="mb-4 p-4 bg-[#0367A6]/10 rounded-lg">
            <h2 className="text-xl font-bold mb-2">Sua Jornada de Aprendizado</h2>
            <p className="text-gray-700">
              Complete os módulos em sequência para desenvolver suas habilidades de marketing digital.
              Cada módulo concluído dá XP e desbloqueia novas conquistas.  
            </p>
          </div>
          
          <LearningPathProgress 
            modules={modulesList}
            userProgress={userProgress}
            onStartModule={handleStartModule}
            onContinueModule={handleContinueModule}
          />
        </TabsContent>
        
        <TabsContent value="badges">
          <div className="mb-6 p-4 bg-[#F2A007]/10 rounded-lg">
            <h2 className="text-xl font-bold mb-2">Sistema de Conquistas</h2>
            <p className="text-gray-700">
              Ganhe badges completando módulos de aprendizado e realizando tarefas específicas no Intents Marketing.
              Cada badge dá acesso a novos recursos e aumenta seu nível de expertise.
            </p>
          </div>
          
          <BadgeCategory 
            title="Planning"
            icon={<Brain className="h-5 w-5 text-[#0367A6]" />}
            badges={badges}
            userBadges={userBadgesList}
            description="Conquistas relacionadas ao planejamento de marketing digital"
          />
          
          <BadgeCategory 
            title="Campaign"
            icon={<Rocket className="h-5 w-5 text-[#0367A6]" />}
            badges={badges}
            userBadges={userBadgesList}
            description="Conquistas relacionadas à criação de campanhas de marketing"
          />
          
          <BadgeCategory 
            title="Implementation"
            icon={<BarChart className="h-5 w-5 text-[#0367A6]" />}
            badges={badges}
            userBadges={userBadgesList}
            description="Conquistas relacionadas à implementação de estratégias"
          />
          
          <BadgeCategory 
            title="Evaluation"
            icon={<Trophy className="h-5 w-5 text-[#0367A6]" />}
            badges={badges}
            userBadges={userBadgesList}
            description="Conquistas relacionadas à avaliação de resultados"
          />
          
          <BadgeCategory 
            title="Special"
            icon={<Award className="h-5 w-5 text-[#F2A007]" />}
            badges={badges}
            userBadges={userBadgesList}
            description="Conquistas especiais para marcos importantes"
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}