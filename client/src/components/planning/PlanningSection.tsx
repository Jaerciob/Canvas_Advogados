import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { exportToPdf } from "@/utils/pdf-export";
import { useMarketingPlan } from "@/hooks/use-marketing-plan";
import { Canvas } from "@shared/schema";
import { Tooltip } from "@/components/ui/tooltip";
import { 
  TooltipContent, 
  TooltipProvider, 
  TooltipTrigger 
} from "@/components/ui/tooltip";
import { 
  Save, 
  Download, 
  Share, 
  ArrowRight, 
  Play,
  PlusCircle
} from "lucide-react";

type PlanningProps = {
  onNextStep: () => void;
};

export default function PlanningSection({ onNextStep }: PlanningProps) {
  const { toast } = useToast();
  const { marketingPlan, saveCanvas, isPlanLoading } = useMarketingPlan();
  
  const [canvasData, setCanvasData] = useState<Canvas>({
    personas: "",
    objectives: "",
    channels: [],
    content: "",
    differentiator: "",
    metrics: "",
  });

  const availableChannels = [
    "Instagram",
    "Facebook",
    "Email Marketing",
    "Google Ads",
    "LinkedIn",
    "TikTok",
    "YouTube",
    "WhatsApp"
  ];

  const [newChannel, setNewChannel] = useState("");
  const [showNewChannelInput, setShowNewChannelInput] = useState(false);

  useEffect(() => {
    if (marketingPlan?.canvas && !isPlanLoading) {
      setCanvasData(marketingPlan.canvas);
    }
  }, [marketingPlan, isPlanLoading]);

  const handleTextChange = (
    field: keyof Omit<Canvas, "channels">,
    value: string
  ) => {
    setCanvasData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleToggleChannel = (channel: string) => {
    setCanvasData((prev) => {
      const channels = prev.channels || [];
      if (channels.includes(channel)) {
        return { ...prev, channels: channels.filter((c) => c !== channel) };
      } else {
        return { ...prev, channels: [...channels, channel] };
      }
    });
  };

  const handleAddChannel = () => {
    if (!newChannel.trim()) return;
    
    setCanvasData((prev) => ({
      ...prev,
      channels: [...(prev.channels || []), newChannel],
    }));
    
    setNewChannel("");
    setShowNewChannelInput(false);
  };

  const handleSaveCanvas = async () => {
    try {
      await saveCanvas(canvasData);
      toast({
        title: "Canvas salvo com sucesso!",
        description: "Seu progresso foi salvo.",
        variant: "default",
      });
    } catch (error) {
      toast({
        title: "Erro ao salvar",
        description: "Ocorreu um erro ao salvar o canvas.",
        variant: "destructive",
      });
    }
  };

  const handleExportPdf = () => {
    exportToPdf(
      "canvas-marketing-digital",
      `Canvas de Marketing Digital - ${new Date().toLocaleDateString()}`
    );
    
    toast({
      title: "PDF gerado com sucesso!",
      description: "Seu canvas foi exportado como PDF.",
    });
  };

  return (
    <div className="mb-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-neutral-800">
          1. Planejamento com Canvas de Marketing Digital
        </h2>
        <div>
          <Button 
            variant="outline" 
            className="flex items-center gap-2"
            onClick={handleSaveCanvas}
          >
            <Save className="h-5 w-5" />
            Salvar progresso
          </Button>
        </div>
      </div>
      
      <div className="bg-white shadow-sm rounded-lg p-6 mb-6">
        <p className="text-neutral-600 mb-4">
          O Canvas de Marketing Digital é uma ferramenta visual que ajuda você a planejar 
          sua estratégia de marketing de forma estruturada e eficiente.
        </p>
        
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1">
            <div className="bg-primary bg-opacity-10 rounded-md p-4 mb-4">
              <h3 className="font-medium text-primary mb-2">Dica do especialista</h3>
              <p className="text-sm text-neutral-600">
                Antes de começar a preencher o canvas, defina claramente seus objetivos de marketing. 
                Isso ajudará a guiar todas as suas decisões estratégicas.
              </p>
            </div>
            
            <div className="border border-neutral-200 rounded-md p-4">
              <h3 className="font-medium text-neutral-700 mb-3">Exemplos de Canvas</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="group cursor-pointer">
                  <div className="aspect-w-16 aspect-h-9 bg-neutral-100 rounded-md mb-2 overflow-hidden flex items-center justify-center">
                    <svg className="w-12 h-12 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <p className="text-sm font-medium text-neutral-700">Canvas para E-commerce</p>
                </div>
                <div className="group cursor-pointer">
                  <div className="aspect-w-16 aspect-h-9 bg-neutral-100 rounded-md mb-2 overflow-hidden flex items-center justify-center">
                    <svg className="w-12 h-12 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <p className="text-sm font-medium text-neutral-700">Canvas para Serviços</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex-1">
            <h3 className="font-medium text-neutral-700 mb-4">Vídeo Tutorial: Como usar o Canvas</h3>
            <div className="aspect-w-16 aspect-h-9 bg-neutral-100 rounded-md overflow-hidden">
              <div className="flex items-center justify-center h-full w-full bg-neutral-200 relative">
                <Play className="h-16 w-16 text-primary opacity-80" />
                <div className="absolute bottom-4 left-4 text-sm font-medium text-neutral-700 bg-white bg-opacity-70 px-2 py-1 rounded">
                  3:42
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Interactive Canvas Tool */}
        <div className="border border-neutral-200 rounded-lg overflow-hidden">
          <div className="bg-neutral-50 px-4 py-3 border-b border-neutral-200">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-medium text-neutral-700">Meu Canvas de Marketing Digital</h3>
              <div className="flex space-x-2">
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex items-center gap-1"
                        onClick={handleExportPdf}
                      >
                        <Download className="h-4 w-4" />
                        Exportar PDF
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Exportar o canvas como PDF</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
                
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="outline" size="sm" className="flex items-center gap-1">
                        <Share className="h-4 w-4" />
                        Compartilhar
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Compartilhar o canvas com sua equipe</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
            </div>
          </div>
          
          <div className="p-6" id="canvas-marketing-digital">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Personas */}
              <div className="bg-white border border-neutral-200 rounded-md shadow-sm hover:shadow-md transition-shadow">
                <div className="bg-primary px-4 py-2 text-white font-medium rounded-t-md">
                  Personas
                </div>
                <div className="p-4">
                  <p className="text-sm text-neutral-500 mb-3">
                    Defina para quem você está criando sua estratégia de marketing.
                  </p>
                  <Textarea
                    value={canvasData.personas || ""}
                    onChange={(e) => handleTextChange("personas", e.target.value)}
                    className="w-full min-h-[6rem]"
                    placeholder="Descreva suas personas (público-alvo) aqui..."
                  />
                </div>
              </div>
              
              {/* Objetivos */}
              <div className="bg-white border border-neutral-200 rounded-md shadow-sm hover:shadow-md transition-shadow">
                <div className="bg-primary px-4 py-2 text-white font-medium rounded-t-md">
                  Objetivos
                </div>
                <div className="p-4">
                  <p className="text-sm text-neutral-500 mb-3">
                    Quais são suas metas mensuráveis de marketing?
                  </p>
                  <Textarea
                    value={canvasData.objectives || ""}
                    onChange={(e) => handleTextChange("objectives", e.target.value)}
                    className="w-full min-h-[6rem]"
                    placeholder="Liste seus objetivos SMART aqui..."
                  />
                </div>
              </div>
              
              {/* Canais */}
              <div className="bg-white border border-neutral-200 rounded-md shadow-sm hover:shadow-md transition-shadow">
                <div className="bg-primary px-4 py-2 text-white font-medium rounded-t-md">
                  Canais
                </div>
                <div className="p-4">
                  <p className="text-sm text-neutral-500 mb-3">
                    Quais plataformas você utilizará para alcançar seu público?
                  </p>
                  <div className="space-y-2">
                    {availableChannels.map((channel) => (
                      <div key={channel} className="flex items-center">
                        <Checkbox
                          id={`channel-${channel.toLowerCase()}`}
                          checked={(canvasData.channels || []).includes(channel)}
                          onCheckedChange={() => handleToggleChannel(channel)}
                        />
                        <Label
                          htmlFor={`channel-${channel.toLowerCase()}`}
                          className="ml-2 text-sm text-neutral-700"
                        >
                          {channel}
                        </Label>
                      </div>
                    ))}
                    
                    {/* Custom channels added by user */}
                    {(canvasData.channels || [])
                      .filter(channel => !availableChannels.includes(channel))
                      .map(channel => (
                        <div key={channel} className="flex items-center">
                          <Checkbox
                            id={`channel-${channel.toLowerCase()}`}
                            checked={true}
                            onCheckedChange={() => handleToggleChannel(channel)}
                          />
                          <Label
                            htmlFor={`channel-${channel.toLowerCase()}`}
                            className="ml-2 text-sm text-neutral-700"
                          >
                            {channel}
                          </Label>
                        </div>
                      ))
                    }
                    
                    {showNewChannelInput ? (
                      <div className="flex items-center gap-2 mt-2">
                        <input
                          type="text"
                          value={newChannel}
                          onChange={(e) => setNewChannel(e.target.value)}
                          className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors"
                          placeholder="Nome do canal"
                        />
                        <Button 
                          type="button" 
                          size="sm"
                          onClick={handleAddChannel}
                        >
                          Adicionar
                        </Button>
                      </div>
                    ) : (
                      <Button
                        type="button"
                        variant="link"
                        size="sm"
                        className="p-0 h-auto text-primary mt-2"
                        onClick={() => setShowNewChannelInput(true)}
                      >
                        <PlusCircle className="h-4 w-4 mr-1" />
                        Adicionar outro canal
                      </Button>
                    )}
                  </div>
                </div>
              </div>
              
              {/* Conteúdos */}
              <div className="bg-white border border-neutral-200 rounded-md shadow-sm hover:shadow-md transition-shadow">
                <div className="bg-primary px-4 py-2 text-white font-medium rounded-t-md">
                  Conteúdos
                </div>
                <div className="p-4">
                  <p className="text-sm text-neutral-500 mb-3">
                    Quais tipos de conteúdo você irá criar?
                  </p>
                  <Textarea
                    value={canvasData.content || ""}
                    onChange={(e) => handleTextChange("content", e.target.value)}
                    className="w-full min-h-[6rem]"
                    placeholder="Ex: artigos de blog, vídeos, posts para redes sociais..."
                  />
                </div>
              </div>
              
              {/* Diferencial */}
              <div className="bg-white border border-neutral-200 rounded-md shadow-sm hover:shadow-md transition-shadow">
                <div className="bg-primary px-4 py-2 text-white font-medium rounded-t-md">
                  Diferencial
                </div>
                <div className="p-4">
                  <p className="text-sm text-neutral-500 mb-3">
                    O que torna sua marca única no mercado?
                  </p>
                  <Textarea
                    value={canvasData.differentiator || ""}
                    onChange={(e) => handleTextChange("differentiator", e.target.value)}
                    className="w-full min-h-[6rem]"
                    placeholder="Descreva sua proposta de valor única..."
                  />
                </div>
              </div>
              
              {/* Métricas */}
              <div className="bg-white border border-neutral-200 rounded-md shadow-sm hover:shadow-md transition-shadow">
                <div className="bg-primary px-4 py-2 text-white font-medium rounded-t-md">
                  Métricas
                </div>
                <div className="p-4">
                  <p className="text-sm text-neutral-500 mb-3">
                    Como você medirá o sucesso?
                  </p>
                  <Textarea
                    value={canvasData.metrics || ""}
                    onChange={(e) => handleTextChange("metrics", e.target.value)}
                    className="w-full min-h-[6rem]"
                    placeholder="Ex: conversões, ROI, engajamento, tráfego..."
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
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
            handleSaveCanvas();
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
