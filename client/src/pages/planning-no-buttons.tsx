import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/hooks/use-auth";
import { useCanvasPersistence } from "@/hooks/use-canvas-persistence";
import { useToast } from "@/hooks/use-toast";
import CanvasMarketing from "@/components/planning/CanvasMarketing";
import { Canvas } from "@shared/schema";

export default function PlanningNoButtons() {
  const [, navigate] = useLocation();
  const isAuthenticated = true;
  const { toast } = useToast();

  const [businessDescription, setBusinessDescription] = useState<string>("");

  const { getTemporaryCanvas, hasTemporaryData } = useCanvasPersistence();

  const [canvasData, setCanvasData] = useState<Canvas>({
    marketBlockCompleted: false,
    objectivesBlockCompleted: false,
    strategyBlockCompleted: false,
    business: "",
    strengths: "",
    weaknesses: "",
    opportunities: "",
    threats: "",
    mainCompetitors: "",
    competitiveEdge: "",
    personas: "",
    personaName: "",
    demographics: "",
    behaviors: "",
    pains: "",
    objectives: "",
    awarenessGoals: "",
    considerationGoals: "",
    purchaseGoals: "",
    positioning: "",
    mainMessage: "",
    secondaryMessages: "",
    acquisitionKPIs: "",
    engagementKPIs: "",
    channels: [],
    brandPersonality: "",
    brandLanguage: "",
    brandTone: "",
    brandPurpose: "",
    content: "",
    differentiator: "",
    metrics: "",
    budget: "",
    callsToAction: "",
    isExampleApplied: false
  });

  useEffect(() => {
    if (hasTemporaryData()) {
      const temporaryData = getTemporaryCanvas();
      if (temporaryData) {
        console.log('[PlanningNoButtons] Carregando dados temporários:', temporaryData);
        setCanvasData(temporaryData);
        toast({
          title: "Dados recuperados!",
          description: "Seus dados anteriores foram carregados automaticamente.",
        });
      }
    }
  }, [hasTemporaryData, getTemporaryCanvas, toast]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow bg-gradient-to-br from-blue-50 to-indigo-100">
        {/* Hero Section */}
        <section className="pt-12 pb-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold text-[#010D26] mb-4">
                Planeje Seus Resultados com o Canvas de Marketing Digital
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Desenvolva estratégias de marketing exponencial com nosso Canvas interativo.
              </p>
            </div>
          </div>
        </section>

        {/* Canvas Tools Section */}
        <section className="py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Card className="bg-white shadow-lg">
              <CardHeader className="bg-gradient-to-r from-[#0367A6] to-[#022859] text-white rounded-t-lg">
                <CardTitle className="text-center text-2xl text-white">
                  Canvas de Marketing (Sem Botões)
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">

                {/* Canvas Component */}
                <div className="canvas-container">
                  <CanvasMarketing 
                    onSave={() => {}} // Remove funcionalidade de salvar
                    canvasData={{...canvasData, business: businessDescription}}
                    planId={undefined}
                  />
                </div>

                {!isAuthenticated && (
                  <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <p className="text-sm text-yellow-800 text-center">
                      💡 <strong>Dica:</strong> Faça login para acessar todas as ferramentas interativas do canvas.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
