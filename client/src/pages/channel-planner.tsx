import { useState, useEffect } from "react";
import { useParams, useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { useMarketingPlan } from "@/hooks/use-marketing-plan";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Canvas } from "@shared/schema";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInstagram, faFacebookF, faYoutube, faLinkedinIn, faTiktok } from "@fortawesome/free-brands-svg-icons";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

type ChannelStrategyItem = {
  channel: string;
  objective: string;
  contentStrategy: string;
  frequency: string;
  formats: string[];
  topics: string[];
  metrics: string[];
};

export default function ChannelPlanner() {
  const { id } = useParams<{ id: string }>();
  const planId = parseInt(id || '0', 10);
  const { marketingPlan, updateCanvas, isLoading } = useMarketingPlan(planId);
  const { toast } = useToast();
  const [selectedChannel, setSelectedChannel] = useState<string>('instagram');
  const [strategy, setStrategy] = useState<ChannelStrategyItem>({
    channel: 'instagram',
    objective: '',
    contentStrategy: '',
    frequency: '',
    formats: [],
    topics: [],
    metrics: []
  });
  const [, navigate] = useLocation();
  
  // Inicializar dados do canal selecionado quando o plano é carregado
  useEffect(() => {
    if (marketingPlan?.canvas) {
      const channelStrategies = marketingPlan.canvas.channelStrategies || [];
      const existingStrategy = channelStrategies.find(s => s.channel === selectedChannel);
      
      if (existingStrategy) {
        setStrategy({
          channel: existingStrategy.channel,
          objective: existingStrategy.objective || '',
          contentStrategy: existingStrategy.contentStrategy || '',
          frequency: existingStrategy.frequency || '',
          formats: existingStrategy.formats || [],
          topics: existingStrategy.topics || [],
          metrics: existingStrategy.metrics || []
        });
      } else {
        // Reset para um novo canal
        setStrategy({
          channel: selectedChannel,
          objective: '',
          contentStrategy: '',
          frequency: '',
          formats: [],
          topics: [],
          metrics: []
        });
      }
    }
  }, [marketingPlan, selectedChannel]);
  
  // Atualizar o objetivo do canal
  const updateObjective = (objective: string) => {
    setStrategy(prev => ({ ...prev, objective }));
  };

  // Atualizar a estratégia de conteúdo
  const updateContentStrategy = (contentStrategy: string) => {
    setStrategy(prev => ({ ...prev, contentStrategy }));
  };

  // Salvar alterações no canvas
  const saveChanges = async () => {
    if (!marketingPlan) return;
    
    const canvas = { ...marketingPlan.canvas };
    const channelStrategies = canvas.channelStrategies || [];
    
    // Verificar se já existe uma estratégia para este canal
    const existingIndex = channelStrategies.findIndex(s => s.channel === selectedChannel);
    
    if (existingIndex >= 0) {
      // Atualizar estratégia existente
      channelStrategies[existingIndex] = strategy;
    } else {
      // Adicionar nova estratégia
      channelStrategies.push(strategy);
    }
    
    canvas.channelStrategies = channelStrategies;
    
    try {
      await updateCanvas(canvas);
      toast({
        title: "Estratégia salva",
        description: `As alterações em ${selectedChannel} foram salvas com sucesso.`,
      });
    } catch (error) {
      toast({
        title: "Erro ao salvar",
        description: "Ocorreu um erro ao salvar as alterações.",
        variant: "destructive"
      });
    }
  };
  
  if (isLoading) {
    return <div className="flex justify-center items-center min-h-screen">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
    </div>;
  }
  
  if (!marketingPlan) {
    return <div className="container mx-auto py-8">
      <h1 className="text-2xl font-bold mb-4">Plano de Marketing não encontrado</h1>
      <p>O plano de marketing solicitado não existe ou foi removido.</p>
      <Button 
        onClick={() => navigate("/planning")}
        className="mt-4"
      >
        Voltar
      </Button>
    </div>;
  }

  return (
    <div className="container mx-auto py-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Planejamento de Canais</h1>
          <p className="text-gray-600">{marketingPlan.name || "Plano de Marketing"}</p>
        </div>
        <div className="flex gap-3">
          <Button 
            onClick={saveChanges}
            variant="default"
          >
            Salvar Alterações
          </Button>
          <Button 
            onClick={() => navigate("/planning")}
            variant="outline"
          >
            Voltar ao Canvas
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Canais</CardTitle>
              <CardDescription>Selecione um canal para planejar</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col space-y-2">
                <Button 
                  variant={selectedChannel === 'instagram' ? 'default' : 'outline'}
                  className="justify-start"
                  onClick={() => setSelectedChannel('instagram')}
                >
                  <FontAwesomeIcon icon={faInstagram} className="mr-2 h-4 w-4" />
                  Instagram
                </Button>
                <Button 
                  variant={selectedChannel === 'facebook' ? 'default' : 'outline'}
                  className="justify-start"
                  onClick={() => setSelectedChannel('facebook')}
                >
                  <FontAwesomeIcon icon={faFacebookF} className="mr-2 h-4 w-4" />
                  Facebook
                </Button>
                <Button 
                  variant={selectedChannel === 'linkedin' ? 'default' : 'outline'}
                  className="justify-start"
                  onClick={() => setSelectedChannel('linkedin')}
                >
                  <FontAwesomeIcon icon={faLinkedinIn} className="mr-2 h-4 w-4" />
                  LinkedIn
                </Button>
                <Button 
                  variant={selectedChannel === 'youtube' ? 'default' : 'outline'}
                  className="justify-start"
                  onClick={() => setSelectedChannel('youtube')}
                >
                  <FontAwesomeIcon icon={faYoutube} className="mr-2 h-4 w-4" />
                  YouTube
                </Button>
                <Button 
                  variant={selectedChannel === 'tiktok' ? 'default' : 'outline'}
                  className="justify-start"
                  onClick={() => setSelectedChannel('tiktok')}
                >
                  <FontAwesomeIcon icon={faTiktok} className="mr-2 h-4 w-4" />
                  TikTok
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-3">
          <Card>
            <CardHeader>
              <CardTitle className="capitalize">{selectedChannel}</CardTitle>
              <CardDescription>Defina a estratégia para este canal</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="strategy">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="strategy">Estratégia</TabsTrigger>
                  <TabsTrigger value="content">Conteúdo</TabsTrigger>
                  <TabsTrigger value="calendar">Calendário</TabsTrigger>
                </TabsList>
                <TabsContent value="strategy" className="space-y-4 mt-4">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="objective">Objetivos do Canal</Label>
                      <Textarea 
                        id="objective" 
                        placeholder="Descreva o objetivo principal deste canal..." 
                        value={strategy.objective} 
                        onChange={(e) => updateObjective(e.target.value)}
                        className="mt-2"
                        rows={4}
                      />
                    </div>
                    
                    <div className="bg-blue-50 p-4 rounded-md border border-blue-100">
                      <p className="text-blue-800">
                        <strong>Dica:</strong> Cada canal tem um propósito único. Por exemplo, Instagram pode ser melhor para brand awareness, 
                        enquanto LinkedIn funciona melhor para leads B2B.
                      </p>
                    </div>
                  </div>
                </TabsContent>
                <TabsContent value="content" className="space-y-4 mt-4">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="contentStrategy">Estratégia de Conteúdo</Label>
                      <Textarea 
                        id="contentStrategy" 
                        placeholder="Defina sua estratégia de conteúdo para este canal..." 
                        value={strategy.contentStrategy} 
                        onChange={(e) => updateContentStrategy(e.target.value)}
                        className="mt-2"
                        rows={4}
                      />
                    </div>
                    
                    <div className="bg-blue-50 p-4 rounded-md border border-blue-100">
                      <p className="text-blue-800">
                        <strong>Dica:</strong> Para {selectedChannel}, considere os formatos específicos da plataforma. 
                        Por exemplo, Instagram usa Reels, Stories e posts no feed.
                      </p>
                    </div>
                  </div>
                </TabsContent>
                <TabsContent value="calendar" className="space-y-4 mt-4">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="frequency">Frequência de Publicação</Label>
                      <Textarea 
                        id="frequency" 
                        placeholder="Defina a frequência ideal de publicações..." 
                        value={strategy.frequency} 
                        onChange={(e) => setStrategy({...strategy, frequency: e.target.value})}
                        className="mt-2"
                        rows={2}
                      />
                    </div>
                    
                    <div className="bg-blue-50 p-4 rounded-md border border-blue-100">
                      <p className="text-blue-800">
                        <strong>Dica:</strong> Um calendário consistente é essencial para manter o engajamento. 
                        Defina a frequência ideal para {selectedChannel}.
                      </p>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}