import { useState, useEffect } from "react";
import { useParams } from "wouter";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { useMarketingPlan } from "@/hooks/use-marketing-plan";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Canvas, ChannelStrategy } from "@shared/schema";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInstagram, faFacebookF, faYoutube, faLinkedinIn, faTiktok } from "@fortawesome/free-brands-svg-icons";

export default function ChannelPlanner() {
  const { id } = useParams<{ id: string }>();
  const planId = parseInt(id || '0', 10);
  const { marketingPlan, isLoading } = useMarketingPlan(planId);
  const { toast } = useToast();
  const [selectedChannel, setSelectedChannel] = useState<string>('instagram');
  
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
        onClick={() => window.history.back()}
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
          <p className="text-gray-600">{marketingPlan.name}</p>
        </div>
        <Button 
          onClick={() => window.history.back()}
          variant="outline"
        >
          Voltar ao Canvas
        </Button>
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
                  <h3 className="text-lg font-medium">Objetivos do Canal</h3>
                  <p className="text-gray-600 mb-4">Defina os objetivos específicos para {selectedChannel}.</p>
                  <div className="bg-blue-50 p-4 rounded-md border border-blue-100">
                    <p className="text-blue-800">
                      Cada canal tem um propósito único. Por exemplo, Instagram pode ser melhor para brand awareness, 
                      enquanto LinkedIn funciona melhor para leads B2B.
                    </p>
                  </div>
                </TabsContent>
                <TabsContent value="content" className="space-y-4 mt-4">
                  <h3 className="text-lg font-medium">Estratégia de Conteúdo</h3>
                  <p className="text-gray-600 mb-4">Defina os formatos e tópicos para {selectedChannel}.</p>
                  <div className="bg-blue-50 p-4 rounded-md border border-blue-100">
                    <p className="text-blue-800">
                      Para {selectedChannel}, considere os formatos específicos da plataforma. 
                      Por exemplo, Instagram usa Reels, Stories e posts no feed.
                    </p>
                  </div>
                </TabsContent>
                <TabsContent value="calendar" className="space-y-4 mt-4">
                  <h3 className="text-lg font-medium">Calendário Editorial</h3>
                  <p className="text-gray-600 mb-4">Planeje as publicações para {selectedChannel}.</p>
                  <div className="bg-blue-50 p-4 rounded-md border border-blue-100">
                    <p className="text-blue-800">
                      Um calendário consistente é essencial para manter o engajamento. 
                      Defina a frequência ideal para {selectedChannel}.
                    </p>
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