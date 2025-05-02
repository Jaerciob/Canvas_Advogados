import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Clock, Lock, BookOpen } from "lucide-react";
import { useLocation } from "wouter";
import type { LearningModule, LearningProgress } from "@shared/schema";

interface RoadmapProps {
  modules: LearningModule[];
  userProgress?: LearningProgress;
  onStart?: (moduleId: string) => void;
  onContinue?: (moduleId: string) => void;
}

export function LearningRoadmap({ modules, userProgress, onStart, onContinue }: RoadmapProps) {
  const [, navigate] = useLocation();
  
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
    
    if (isModuleLocked({ id: moduleId } as LearningModule)) {
      return "locked";
    }
    
    return "not-started";
  };

  // Agrupar módulos por categoria e ordenar
  const modulesByCategory = modules.reduce((acc, module) => {
    const category = module.category;
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(module);
    return acc;
  }, {} as Record<string, LearningModule[]>);
  
  // Formatar nome da categoria
  const getCategoryTitle = (category: string) => {
    const titles: Record<string, string> = {
      "planning": "1. Planejamento",
      "campaign": "2. Campanhas",
      "implementation": "3. Implementação",
      "evaluation": "4. Avaliação", 
      "special": "Especial"
    };
    return titles[category] || category;
  };
  
  // Definir cores por categoria
  const categoryColors: Record<string, string> = {
    "planning": "bg-blue-500",
    "campaign": "bg-orange-500",
    "implementation": "bg-green-500",
    "evaluation": "bg-purple-500",
    "special": "bg-gray-500"
  };
  
  // Ordenar categorias na sequência correta
  const orderedCategories = ["planning", "campaign", "implementation", "evaluation", "special"];
  
  return (
    <div className="space-y-8">
      {orderedCategories.map(category => {
        const categoryModules = modulesByCategory[category];
        if (!categoryModules || categoryModules.length === 0) return null;
        
        return (
          <div key={category} className="relative">
            <div className="flex items-center mb-4">
              <div className={`w-8 h-8 rounded-full ${categoryColors[category]} flex items-center justify-center text-white font-bold mr-3`}>
                {category === "planning" ? "1" : 
                 category === "campaign" ? "2" : 
                 category === "implementation" ? "3" : 
                 category === "evaluation" ? "4" : "S"}
              </div>
              <h2 className="text-xl font-bold">{getCategoryTitle(category)}</h2>
            </div>
            
            <div className="space-y-4">
              {categoryModules.map((module, index) => {
                const status = getModuleStatus(module.id);
                const isLocked = status === "locked";
                
                return (
                  <Card key={module.id} className={`border-l-4 ${isLocked ? 'border-l-gray-300' : `border-l-${categoryColors[category].split('-')[1]}-500`}`}>
                    <CardHeader className="p-4 pb-2">
                      <div className="flex justify-between items-start">
                        <div className="flex items-center gap-2">
                          {status === "completed" && <CheckCircle className="h-5 w-5 text-green-500" />}
                          {status === "in-progress" && <Clock className="h-5 w-5 text-blue-500" />}
                          {status === "locked" && <Lock className="h-5 w-5 text-gray-400" />}
                          {status === "not-started" && <BookOpen className="h-5 w-5 text-gray-500" />}
                          
                          <CardTitle className={`text-lg ${isLocked ? 'text-gray-400' : ''}`}>
                            {module.title}
                          </CardTitle>
                        </div>
                        
                        <Badge variant={isLocked ? "outline" : "secondary"} className={isLocked ? "text-gray-400" : ""}>
                          +{module.xpReward} XP
                        </Badge>
                      </div>
                    </CardHeader>
                    
                    <CardContent className="p-4 pt-2">
                      <p className={`text-sm mb-4 ${isLocked ? 'text-gray-400' : 'text-gray-600'}`}>
                        {module.description}
                      </p>
                      
                      <div className="flex justify-between items-center">
                        <div>
                          {status === "completed" && (
                            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                              Concluído
                            </Badge>
                          )}
                          
                          {status === "in-progress" && (
                            <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                              Em progresso
                            </Badge>
                          )}
                        </div>
                        
                        <div>
                          {status === "completed" ? (
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => navigate(`/learning/${module.id}`)}
                            >
                              Revisar
                            </Button>
                          ) : status === "in-progress" ? (
                            <Button 
                              variant="default" 
                              size="sm"
                              onClick={() => onContinue?.(module.id)}
                            >
                              Continuar
                            </Button>
                          ) : status === "not-started" ? (
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => onStart?.(module.id)}
                            >
                              Iniciar
                            </Button>
                          ) : (
                            <Button variant="outline" size="sm" disabled>
                              Bloqueado
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}