import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Campaign, MarketingPlan } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { useMarketingPlan } from "@/hooks/use-marketing-plan";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { cn } from "@/lib/utils";
import { CalendarIcon } from "lucide-react";

export default function NewCampaign() {
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const { marketingPlans, addCampaign } = useMarketingPlan();
  
  const [selectedPlanId, setSelectedPlanId] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [objective, setObjective] = useState("");
  const [channelType, setChannelType] = useState("");
  const [description, setDescription] = useState("");
  const [startDate, setStartDate] = useState<Date | undefined>(undefined);
  const [endDate, setEndDate] = useState<Date | undefined>(undefined);
  const [budget, setBudget] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (marketingPlans && marketingPlans.length > 0 && !selectedPlanId) {
      setSelectedPlanId(marketingPlans[0].id);
    }
  }, [marketingPlans, selectedPlanId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedPlanId || !name || !objective || !channelType || !startDate || !endDate) {
      toast({
        title: "Campos incompletos",
        description: "Por favor, preencha todos os campos obrigatórios.",
        variant: "destructive"
      });
      return;
    }

    if (endDate < startDate) {
      toast({
        title: "Data inválida",
        description: "A data de término deve ser posterior à data de início.",
        variant: "destructive"
      });
      return;
    }

    const campaign: Campaign = {
      id: `campaign-${Date.now()}`,
      name,
      objective,
      channel: channelType, // Usando channel em vez de channelType para corresponder ao schema
      type: "standard", // Tipo padrão
      audience: "Todos", // Público padrão
      description,
      startDate: startDate.toISOString(),
      endDate: endDate.toISOString(),
      budget: budget || "0", // Converte para string conforme esperado pelo esquema
      status: "planejada", // Status inicial
      metrics: [{ name: "Engajamento", target: "0", actual: "0" }], // Métricas iniciais
      channels: [channelType], // Canais como array começando com o canal principal
      kpis: "Aumentar visibilidade da marca" // KPIs iniciais
    };

    setIsLoading(true);
    try {
      await addCampaign({ 
        planId: selectedPlanId, 
        campaign 
      });
      toast({
        title: "Campanha criada",
        description: "Sua campanha foi criada com sucesso."
      });
      // Redirecionar para a segunda etapa (Construção de Campanhas) 
      const plan = getSelectedPlan();
      if (plan) {
        navigate("/campaigns");
      } else {
        navigate("/dashboard");
      }
    } catch (error) {
      console.error("Erro ao criar campanha:", error);
      toast({
        title: "Erro",
        description: "Ocorreu um erro ao criar a campanha.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const getSelectedPlan = (): MarketingPlan | undefined => {
    if (!selectedPlanId || !marketingPlans) return undefined;
    return marketingPlans.find(plan => plan.id === selectedPlanId);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow bg-neutral-50 py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-[#010D26]">Criar Nova Campanha</h1>
            <p className="text-gray-600 mt-2">
              Crie uma campanha para seu plano de marketing e defina suas estratégias
            </p>
          </div>
          
          <Card className="shadow-md">
            <CardHeader>
              <CardTitle>Detalhes da Campanha</CardTitle>
              <CardDescription>
                Defina as informações básicas para sua nova campanha de marketing
              </CardDescription>
            </CardHeader>
            
            <form onSubmit={handleSubmit}>
              <CardContent className="space-y-6">
                {marketingPlans && marketingPlans.length > 0 ? (
                  <div className="space-y-2">
                    <Label htmlFor="plan">Plano de Marketing</Label>
                    <Select 
                      value={selectedPlanId?.toString()} 
                      onValueChange={(value) => setSelectedPlanId(parseInt(value))}
                    >
                      <SelectTrigger id="plan">
                        <SelectValue placeholder="Selecione um plano" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          {marketingPlans.map((plan) => (
                            <SelectItem key={plan.id} value={plan.id.toString()}>
                              {plan.name}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </div>
                ) : (
                  <div className="bg-amber-50 border-l-4 border-amber-400 p-4 text-amber-700">
                    <p>Você precisa criar um plano de marketing antes de adicionar campanhas.</p>
                    <Button 
                      type="button" 
                      variant="link" 
                      onClick={() => navigate("/new-canvas")}
                      className="p-0 h-auto text-amber-700 underline"
                    >
                      Criar um plano agora
                    </Button>
                  </div>
                )}
                
                {selectedPlanId && (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="campaign-name">Nome da Campanha*</Label>
                      <Input
                        id="campaign-name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ex: Campanha de Lançamento Q1"
                        required
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="objective">Objetivo*</Label>
                      <Input
                        id="objective"
                        value={objective}
                        onChange={(e) => setObjective(e.target.value)}
                        placeholder="Ex: Aumentar vendas em 20%"
                        required
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="channel">Canal*</Label>
                      <Select 
                        value={channelType} 
                        onValueChange={setChannelType}
                        required
                      >
                        <SelectTrigger id="channel">
                          <SelectValue placeholder="Selecione um canal" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            <SelectItem value="social_media">Redes Sociais</SelectItem>
                            <SelectItem value="email">Email Marketing</SelectItem>
                            <SelectItem value="search">Google/Busca</SelectItem>
                            <SelectItem value="content">Marketing de Conteúdo</SelectItem>
                            <SelectItem value="influencer">Marketing de Influência</SelectItem>
                            <SelectItem value="offline">Marketing Offline</SelectItem>
                            <SelectItem value="other">Outro</SelectItem>
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="start-date">Data de Início*</Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              id="start-date"
                              variant="outline"
                              className={cn(
                                "w-full justify-start text-left font-normal",
                                !startDate && "text-muted-foreground"
                              )}
                            >
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {startDate ? (
                                format(startDate, "PPP", { locale: ptBR })
                              ) : (
                                <span>Selecione uma data</span>
                              )}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0">
                            <Calendar
                              mode="single"
                              selected={startDate}
                              onSelect={setStartDate}
                              initialFocus
                            />
                          </PopoverContent>
                        </Popover>
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="end-date">Data de Término*</Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              id="end-date"
                              variant="outline"
                              className={cn(
                                "w-full justify-start text-left font-normal",
                                !endDate && "text-muted-foreground"
                              )}
                            >
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {endDate ? (
                                format(endDate, "PPP", { locale: ptBR })
                              ) : (
                                <span>Selecione uma data</span>
                              )}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0">
                            <Calendar
                              mode="single"
                              selected={endDate}
                              onSelect={setEndDate}
                              initialFocus
                            />
                          </PopoverContent>
                        </Popover>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="budget">Orçamento (R$)</Label>
                      <Input
                        id="budget"
                        type="number"
                        min="0"
                        step="0.01"
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        placeholder="Ex: 1000.00"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="description">Descrição</Label>
                      <Textarea
                        id="description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Descreva sua campanha em detalhes..."
                        className="min-h-[100px]"
                      />
                    </div>
                  </>
                )}
              </CardContent>
              
              <CardFooter className="flex justify-between">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => navigate("/dashboard")}
                >
                  Cancelar
                </Button>
                <Button 
                  type="submit"
                  disabled={isLoading || !selectedPlanId || !name || !objective || !channelType || !startDate || !endDate}
                  className="bg-[#0367A6] hover:bg-[#022859]"
                >
                  {isLoading ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Criando...
                    </>
                  ) : "Criar Campanha"}
                </Button>
              </CardFooter>
            </form>
          </Card>
          
          {getSelectedPlan() && (
            <div className="mt-8 bg-white p-6 rounded-lg border border-gray-200">
              <h2 className="text-xl font-semibold text-[#010D26] mb-4">Plano Selecionado: {getSelectedPlan()?.name}</h2>
              
              {getSelectedPlan()?.campaigns && getSelectedPlan()?.campaigns.length > 0 ? (
                <>
                  <p className="text-sm text-gray-600 mb-2">Campanhas existentes neste plano:</p>
                  <ul className="list-disc pl-5 text-gray-700 space-y-1">
                    {getSelectedPlan()?.campaigns.map(campaign => (
                      <li key={campaign.id}>{campaign.name}</li>
                    ))}
                  </ul>
                </>
              ) : (
                <p className="text-gray-600">Este plano ainda não possui campanhas. Esta será a primeira!</p>
              )}
            </div>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
}