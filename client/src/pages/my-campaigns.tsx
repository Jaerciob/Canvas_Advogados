import { useState, useEffect } from "react";
import { useLocation, Link } from "wouter";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Campaign } from "@shared/schema";
import { Grid2X2, Image, PlusCircle, Megaphone, Edit, Calendar, Target, Users, DollarSign } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function MyCampaigns() {
  const [location, navigate] = useLocation();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("visual");
  const [visualCampaigns, setVisualCampaigns] = useState<any[]>([]);
  const [organicCampaigns, setOrganicCampaigns] = useState<Campaign[]>([]);

  // Fetch all marketing plans to extract campaigns
  const { data: marketingPlans, isLoading, error } = useQuery({
    queryKey: ["/api/marketing-plans"],
    queryFn: async () => {
      console.log("Fetching marketing plans to extract campaigns");
      return await apiRequest("GET", "/api/marketing-plans");
    },
  });

  // Fetch visual campaigns (from campaign-creator)
  const { data: visualCampaignData, isLoading: isLoadingVisual } = useQuery({
    queryKey: ["/api/visual-campaigns"],
    queryFn: async () => {
      console.log("Fetching visual campaigns");
      try {
        return await apiRequest("GET", "/api/visual-campaigns");
      } catch (error) {
        console.error("Error fetching visual campaigns:", error);
        // Se a API falhar, retornar um array vazio para não quebrar a interface
        return [];
      }
    },
  });

  useEffect(() => {
    if (visualCampaignData) {
      setVisualCampaigns(visualCampaignData);
    }
  }, [visualCampaignData]);

  useEffect(() => {
    if (marketingPlans && marketingPlans.length > 0) {
      // Extrai todas as campanhas de todos os planos de marketing
      const allCampaigns = marketingPlans.reduce((acc: Campaign[], plan: any) => {
        if (plan.campaigns && Array.isArray(plan.campaigns)) {
          return [...acc, ...plan.campaigns];
        }
        return acc;
      }, []);
      
      setOrganicCampaigns(allCampaigns);
    }
  }, [marketingPlans]);

  function handleCreateNewCampaign() {
    if (activeTab === "visual") {
      navigate("/campaign-creator");
    } else {
      navigate("/new-campaign");
    }
  }

  function handleEditCampaign(campaignId: string, type: "visual" | "organic") {
    if (type === "visual") {
      navigate(`/campaign-creator?id=${campaignId}`);
    } else {
      navigate(`/edit-campaign/${campaignId}`);
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Minhas Campanhas</h1>
          <Button 
            onClick={handleCreateNewCampaign}
            className="flex items-center gap-2"
          >
            <PlusCircle className="h-4 w-4" />
            {activeTab === "visual" ? "Nova Campanha Visual" : "Nova Campanha Orgânica"}
          </Button>
        </div>

        <Tabs 
          value={activeTab} 
          onValueChange={setActiveTab}
          className="mb-6"
        >
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="visual" className="flex items-center gap-2">
              <Image className="h-4 w-4" />
              Campanhas Visuais
            </TabsTrigger>
            <TabsTrigger value="organic" className="flex items-center gap-2">
              <Megaphone className="h-4 w-4" />
              Campanhas Orgânicas
            </TabsTrigger>
          </TabsList>

          <TabsContent value="visual" className="mt-6">
            {isLoadingVisual ? (
              <div className="text-center py-10">
                <div className="animate-spin rounded-full h-10 w-10 border-4 border-primary border-t-transparent mx-auto mb-4"></div>
                <p>Carregando campanhas visuais...</p>
              </div>
            ) : visualCampaigns.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {visualCampaigns.map((campaign) => (
                  <Card key={campaign.id} className="overflow-hidden">
                    <div className="aspect-video w-full overflow-hidden bg-neutral-100">
                      {campaign.imageUrl ? (
                        <img 
                          src={campaign.imageUrl} 
                          alt={campaign.name} 
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.currentTarget.src = "https://placehold.co/600x400/0367A6/FFFFFF?text=Imagem+não+disponível";
                          }}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Image className="h-10 w-10 text-neutral-300" />
                        </div>
                      )}
                    </div>
                    <CardHeader>
                      <CardTitle>{campaign.name}</CardTitle>
                      <CardDescription>
                        {campaign.platform} - {campaign.contentFormat}
                      </CardDescription>
                    </CardHeader>
                    <CardFooter className="flex justify-between">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleEditCampaign(campaign.id, "visual")}
                      >
                        <Edit className="h-4 w-4 mr-1" />
                        Editar
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => toast({
                          title: "Compartilhar campanha",
                          description: "Esta funcionalidade será implementada em breve."
                        })}
                      >
                        Compartilhar
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 border border-dashed rounded-lg bg-neutral-50">
                <Grid2X2 className="h-12 w-12 text-neutral-300 mx-auto mb-4" />
                <h3 className="text-xl font-medium text-neutral-800 mb-2">Nenhuma campanha visual encontrada</h3>
                <p className="text-neutral-500 mb-6 max-w-md mx-auto">
                  Crie campanhas visuais para Instagram, Facebook, LinkedIn e outras redes sociais.
                </p>
                <Button
                  onClick={() => navigate("/campaign-creator")}
                  variant="outline"
                >
                  <PlusCircle className="h-4 w-4 mr-2" />
                  Criar Campanha Visual
                </Button>
              </div>
            )}
          </TabsContent>

          <TabsContent value="organic" className="mt-6">
            {isLoading ? (
              <div className="text-center py-10">
                <div className="animate-spin rounded-full h-10 w-10 border-4 border-primary border-t-transparent mx-auto mb-4"></div>
                <p>Carregando campanhas orgânicas...</p>
              </div>
            ) : organicCampaigns.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {organicCampaigns.map((campaign) => (
                  <Card key={campaign.id} className="overflow-hidden">
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-base">{campaign.name}</CardTitle>
                          <CardDescription>{campaign.type}</CardDescription>
                        </div>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-light bg-opacity-20 text-primary">
                          {campaign.channel}
                        </span>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-start gap-2">
                          <Target className="h-4 w-4 text-neutral-500 mt-0.5" />
                          <div>
                            <span className="font-medium block">Objetivo:</span> 
                            <p>{campaign.objective}</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <Users className="h-4 w-4 text-neutral-500 mt-0.5" />
                          <div>
                            <span className="font-medium block">Público-alvo:</span>
                            <p>{campaign.audience}</p>
                          </div>
                        </div>
                        {campaign.budget && (
                          <div className="flex items-start gap-2">
                            <DollarSign className="h-4 w-4 text-neutral-500 mt-0.5" />
                            <div>
                              <span className="font-medium block">Orçamento:</span>
                              <p>{campaign.budget}</p>
                            </div>
                          </div>
                        )}
                        {(campaign.startDate || campaign.endDate) && (
                          <div className="flex items-start gap-2">
                            <Calendar className="h-4 w-4 text-neutral-500 mt-0.5" />
                            <div>
                              <span className="font-medium block">Período:</span>
                              <p>
                                {campaign.startDate && campaign.endDate
                                  ? `${campaign.startDate} até ${campaign.endDate}`
                                  : campaign.startDate || campaign.endDate}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    </CardContent>
                    <CardFooter className="flex justify-between border-t pt-4">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleEditCampaign(campaign.id, "organic")}
                      >
                        <Edit className="h-4 w-4 mr-1" />
                        Editar
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => toast({
                          title: "Compartilhar campanha",
                          description: "Esta funcionalidade será implementada em breve."
                        })}
                      >
                        Compartilhar
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 border border-dashed rounded-lg bg-neutral-50">
                <Megaphone className="h-12 w-12 text-neutral-300 mx-auto mb-4" />
                <h3 className="text-xl font-medium text-neutral-800 mb-2">Nenhuma campanha orgânica encontrada</h3>
                <p className="text-neutral-500 mb-6 max-w-md mx-auto">
                  Crie campanhas orgânicas para definir seus objetivos, público-alvo, mensagens-chave e mais.
                </p>
                <Button
                  onClick={() => navigate("/new-campaign")}
                  variant="outline"
                >
                  <PlusCircle className="h-4 w-4 mr-2" />
                  Criar Campanha Orgânica
                </Button>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>

      <Footer />
    </div>
  );
}
