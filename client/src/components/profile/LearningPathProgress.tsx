import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { CheckCircle, Lock, PlayCircle } from "lucide-react";
import type { LearningModule, LearningProgress } from "@shared/schema";

interface LearningPathProgressProps {
  modules: LearningModule[];
  userProgress?: LearningProgress;
  onStartModule?: (moduleId: string) => void;
  onContinueModule?: (moduleId: string) => void;
  className?: string;
}

export function LearningPathProgress({ 
  modules, 
  userProgress, 
  onStartModule,
  onContinueModule,
  className 
}: LearningPathProgressProps) {
  // Calcular progresso geral
  const totalModules = modules.length;
  const completedModules = userProgress?.completedModules?.length || 0;
  const overallProgressPercentage = totalModules > 0 
    ? Math.round((completedModules / totalModules) * 100) 
    : 0;

  // Agrupar módulos por categoria
  const modulesByCategory = modules.reduce((acc, module) => {
    const category = module.category;
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(module);
    return acc;
  }, {} as Record<string, LearningModule[]>);

  // Verificar se um módulo está bloqueado (baseado em requisitos)
  const isModuleLocked = (module: LearningModule) => {
    if (!module.requiredBadges || module.requiredBadges.length === 0) {
      return false;
    }
    
    // Verificar se o usuário completou os módulos necessários
    const userCompletedModules = userProgress?.completedModules || [];
    return !module.requiredBadges.every(requiredModuleId => 
      userCompletedModules.includes(requiredModuleId)
    );
  };

  // Verificar status do módulo
  const getModuleStatus = (moduleId: string) => {
    if (!userProgress) {
      return "locked";
    }
    
    if (userProgress.completedModules.includes(moduleId)) {
      return "completed";
    }
    
    if (userProgress.currentModule === moduleId) {
      return "in-progress";
    }
    
    return "not-started";
  };

  // Formatação para nome de categoria
  const formatCategoryName = (category: string) => {
    const categoryMap: Record<string, string> = {
      "planning": "Planejamento",
      "campaign": "Campanhas",
      "implementation": "Implementação",
      "evaluation": "Avaliação",
      "special": "Especial"
    };
    
    return categoryMap[category] || category;
  };

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Seu Caminho de Aprendizado</CardTitle>
        <CardDescription>
          Complete módulos para ganhar XP e desbloquear badges
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="mb-6">
          <div className="flex justify-between text-sm mb-1">
            <span>Progresso Geral</span>
            <span>{completedModules} de {totalModules} módulos completos</span>
          </div>
          <Progress value={overallProgressPercentage} className="h-2" />
        </div>
        
        <Accordion type="single" collapsible className="w-full">
          {Object.entries(modulesByCategory).map(([category, categoryModules]) => (
            <AccordionItem key={category} value={category}>
              <AccordionTrigger className="font-semibold">
                {formatCategoryName(category)}
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-3 pt-2">
                  {categoryModules.map((module) => {
                    const moduleStatus = getModuleStatus(module.id);
                    const locked = isModuleLocked(module);
                    
                    return (
                      <div key={module.id} className="border rounded-md p-3 bg-card">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h4 className="font-medium text-sm flex items-center gap-2">
                              {moduleStatus === "completed" && (
                                <CheckCircle className="h-4 w-4 text-green-500" />
                              )}
                              {moduleStatus === "in-progress" && (
                                <PlayCircle className="h-4 w-4 text-blue-500" />
                              )}
                              {locked && (
                                <Lock className="h-4 w-4 text-gray-400" />
                              )}
                              <span>{module.title}</span>
                            </h4>
                            <p className="text-sm text-muted-foreground mt-1">
                              {module.description}
                            </p>
                          </div>
                          <div className="text-xs bg-primary/10 text-primary rounded-full px-2 py-1">
                            +{module.xpReward} XP
                          </div>
                        </div>
                        
                        {!locked && (
                          <div className="mt-3">
                            {moduleStatus === "completed" ? (
                              <Button variant="outline" size="sm" disabled>
                                Concluído
                              </Button>
                            ) : moduleStatus === "in-progress" ? (
                              <Button 
                                variant="default" 
                                size="sm"
                                onClick={() => onContinueModule?.(module.id)}
                              >
                                Continuar
                              </Button>
                            ) : (
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => onStartModule?.(module.id)}
                              >
                                Iniciar
                              </Button>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  );
}