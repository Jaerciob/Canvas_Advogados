import React, { useEffect, useState } from "react";
import { useLocation, useRoute, Link } from "wouter";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Progress } from "@/components/ui/progress";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLearningPath } from "@/hooks/use-learning-path";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";
import type { User } from "@shared/schema";
import type { LearningModule } from "@shared/schema";

export default function LearningModulePage() {
  const [, setLocation] = useLocation();
  const [match, params] = useRoute("/learning/:moduleId");
  const moduleId = params?.moduleId;
  const { toast } = useToast();
  
  const [currentContentIndex, setCurrentContentIndex] = useState(0);
  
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
    learningModules = [],
    learningProgress,
    isLoadingModules,
    isLoadingProgress,
    completeModule,
    isCompletingModule,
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
  
  // Obter o módulo atual
  const currentModule = moduleId && learningModules 
    ? learningModules.find(m => m.id === moduleId)
    : undefined;
  
  // Verificar se todos os conteúdos estão completos
  const areAllContentsCompleted = currentModule?.content.every(item => item.completed);
  
  // Atualizar progresso quando um item de conteúdo é concluído
  const markContentAsCompleted = (contentIndex: number) => {
    if (!currentModule || !user) return;
    
    // Clone o módulo atual e marque o conteúdo como concluído
    const updatedContent = [...currentModule.content];
    updatedContent[contentIndex] = {
      ...updatedContent[contentIndex],
      completed: true
    };
    
    // TODO: Na implementação real, isso enviaria uma atualização para o backend
    toast({
      title: "Progresso atualizado",
      description: "Este item foi marcado como concluído"
    });
  };
  
  // Concluir o módulo
  const handleCompleteModule = async () => {
    if (!currentModule || !user) return;
    
    try {
      await completeModule({
        userId: user.id,
        moduleId: currentModule.id
      });
      
      toast({
        title: "Módulo concluído",
        description: `Você ganhou ${currentModule.xpReward} XP!`
      });
      
      // Redirecionar para o perfil do usuário
      setLocation("/user-profile");
    } catch (error) {
      console.error("Erro ao completar módulo:", error);
      toast({
        title: "Erro",
        description: "Não foi possível completar o módulo",
        variant: "destructive"
      });
    }
  };
  
  // Navegar entre os conteúdos
  const goToNextContent = () => {
    if (!currentModule) return;
    
    if (currentContentIndex < currentModule.content.length - 1) {
      setCurrentContentIndex(prev => prev + 1);
    }
  };
  
  const goToPreviousContent = () => {
    if (currentContentIndex > 0) {
      setCurrentContentIndex(prev => prev - 1);
    }
  };
  
  // Renderizar conteúdo atual
  const renderCurrentContent = () => {
    if (!currentModule || !currentModule.content[currentContentIndex]) {
      return <div>Conteúdo não encontrado</div>;
    }
    
    const content = currentModule.content[currentContentIndex];
    
    switch (content.type) {
      case "text":
        return (
          <div className="prose prose-blue max-w-none">
            <h2>{content.title}</h2>
            <p>{content.data}</p>
          </div>
        );
        
      case "video":
        return (
          <div>
            <h2 className="text-xl font-bold mb-4">{content.title}</h2>
            <div className="aspect-video">
              <iframe
                width="100%"
                height="100%"
                src={content.data}
                title={content.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        );
        
      case "quiz":
        return (
          <div>
            <h2 className="text-xl font-bold mb-4">{content.title}</h2>
            <p>Implementação de quiz estará disponível em breve!</p>
          </div>
        );
        
      case "exercise":
      case "challenge":
        return (
          <div>
            <h2 className="text-xl font-bold mb-4">{content.title}</h2>
            <p className="mb-4">{content.data}</p>
            <Button onClick={() => markContentAsCompleted(currentContentIndex)}>
              Marcar como concluído
            </Button>
          </div>
        );
        
      default:
        return <div>Tipo de conteúdo não suportado</div>;
    }
  };
  
  // Loading state
  if (isLoadingUser || isLoadingModules || isLoadingProgress) {
    return (
      <div className="container py-8">
        <div className="w-full h-64 flex items-center justify-center">
          <p className="text-muted-foreground">Carregando módulo...</p>
        </div>
      </div>
    );
  }
  
  // Check if user is authenticated
  if (!user) {
    return null; // O useEffect acima vai redirecionar
  }
  
  // Check if module exists
  if (!currentModule) {
    return (
      <div className="container py-8">
        <h1 className="text-2xl font-bold mb-4">Módulo não encontrado</h1>
        <p className="text-muted-foreground">O módulo solicitado não foi encontrado.</p>
        <Button asChild className="mt-4">
          <Link href="/user-profile">Voltar ao Perfil</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container py-8">
      <Breadcrumb className="mb-6">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Início</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/user-profile">Seu Perfil</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink>{currentModule.title}</BreadcrumbLink>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>{currentModule.title}</CardTitle>
          <CardDescription>{currentModule.description}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm">Progresso no módulo</span>
            <span className="text-sm">{currentContentIndex + 1} de {currentModule.content.length}</span>
          </div>
          <Progress 
            value={(currentContentIndex + 1) / currentModule.content.length * 100} 
            className="h-2 mb-6" 
          />
          
          {renderCurrentContent()}
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button
            variant="outline"
            onClick={goToPreviousContent}
            disabled={currentContentIndex === 0}
          >
            <ChevronLeft className="mr-2 h-4 w-4" />
            Anterior
          </Button>
          
          {currentContentIndex === currentModule.content.length - 1 ? (
            <Button
              onClick={handleCompleteModule}
              disabled={isCompletingModule}
            >
              Concluir Módulo
            </Button>
          ) : (
            <Button
              onClick={goToNextContent}
            >
              Próximo
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}