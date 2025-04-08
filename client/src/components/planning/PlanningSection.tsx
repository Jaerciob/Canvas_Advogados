import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useMarketingPlan } from "@/hooks/use-marketing-plan";
import { Canvas } from "@shared/schema";
import { Play, ArrowRight } from "lucide-react";
import CanvasMarketing from "./CanvasMarketing";

type PlanningProps = {
  onNextStep: () => void;
};

export default function PlanningSection({ onNextStep }: PlanningProps) {
  const { marketingPlan, saveCanvas, isPlanLoading } = useMarketingPlan();
  
  const [canvasData, setCanvasData] = useState<Canvas>({
    personas: "",
    objectives: "",
    channels: [],
    content: "",
    differentiator: "",
    metrics: "",
    opportunities: "",
    threats: "",
    mainCompetitors: "",
    competitiveEdge: "",
    personaName: "",
    demographics: "",
    behaviors: "",
    pains: "",
    budget: "",
    awarenessGoals: "",
    considerationGoals: "",
    purchaseGoals: "",
    acquisitionKPIs: "",
    engagementKPIs: "",
    positioning: "",
    mainMessage: "",
    secondaryMessages: "",
    callsToAction: "",
    brandPersonality: "",
    brandLanguage: "",
    brandTone: "",
    brandPurpose: ""
  });

  useEffect(() => {
    // Só atualiza se não estiver carregando e tiver dados de marketingPlan
    if (!isPlanLoading && marketingPlan) {
      // Garantir que marketingPlan é um objeto e tem a propriedade canvas
      try {
        // @ts-ignore - Ignoramos o erro de TypeScript aqui já que sabemos que a estrutura está correta
        const canvasFromPlan = marketingPlan.canvas;
        if (canvasFromPlan) {
          setCanvasData(canvasFromPlan);
        }
      } catch (error) {
        console.error("Erro ao acessar canvas:", error);
      }
    }
  }, [marketingPlan, isPlanLoading]);

  const handleSaveCanvas = async (updatedCanvas: Canvas) => {
    await saveCanvas(updatedCanvas);
  };

  return (
    <div className="mb-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-neutral-800">
          1. Planejamento com Canvas de Marketing Exponencial - {marketingPlan?.name || "Novo Canvas"}
        </h2>
      </div>
      
      <div className="bg-white shadow-sm rounded-lg p-6 mb-6">
        <blockquote className="border-l-4 border-[#F2A007] pl-4 italic text-gray-700 mb-4">
          "Se você não planeja, está planejando falhar" - Benjamin Franklin
        </blockquote>
        
        <p className="text-neutral-600 mb-4">
          O Canvas de Marketing Digital é uma ferramenta visual que organiza de forma clara as análises, 
          estratégias e ações de marketing. Ele ajuda a definir público, canais, conteúdos e métricas, 
          proporcionando mais foco e alinhamento. Ao planejar com o Canvas, surgem insights, oportunidades 
          e melhorias que aumentam a eficácia e os resultados das ações.
        </p>
        
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1">
            <div className="bg-[#F2A007] bg-opacity-10 border border-[#F2A007] rounded-md p-4 mb-4">
              <h3 className="font-medium text-[#022859] mb-2">Dica do especialista</h3>
              <p className="text-sm text-neutral-800">
                Antes de começar a preencher o canvas, defina claramente seus objetivos de marketing. 
                Isso ajudará a guiar todas as suas decisões estratégicas.
              </p>
            </div>
          </div>
          
          <div className="flex-1">
            <h3 className="font-medium text-neutral-700 mb-4">Vídeo Tutorial: Como usar o Canvas</h3>
            <div className="aspect-w-16 aspect-h-9 bg-neutral-100 rounded-md overflow-hidden">
              <iframe 
                className="w-full h-full"
                src="https://www.youtube.com/embed/tvyKWgAT-xs" 
                title="Vídeo Tutorial - Como usar o Canvas"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
        
        {/* Novo Canvas de Marketing Digital */}
        <CanvasMarketing 
          canvasData={canvasData}
          onSave={handleSaveCanvas}
        />
      </div>
      
      <div className="flex justify-between mt-8">
        <Button variant="outline" className="flex items-center gap-2" disabled>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Voltar
        </Button>
        <Button 
          onClick={() => {
            handleSaveCanvas(canvasData);
            onNextStep();
          }}
          className="flex items-center gap-2"
        >
          Próximo: Construção de Campanhas
          <ArrowRight className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );
}
