import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { useMarketingPlan } from "@/hooks/use-marketing-plan";
import { Campaign } from "@shared/schema";
import { 
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { nanoid } from "nanoid";
import { 
  ArrowRight, 
  ArrowLeft, 
  PlusCircle,
  Calendar,
  Trash2,
  Edit,
  Save,
  ChevronDown,
  Image,
  Palette
} from "lucide-react";

type CampaignSectionProps = {
  onNextStep: () => void;
  onPrevStep: () => void;
};

export default function CampaignSection({ onNextStep, onPrevStep }: CampaignSectionProps) {
  const { toast } = useToast();
  const { marketingPlan, updateCampaigns, isPlanLoading } = useMarketingPlan();
  const [_, navigate] = useLocation();
  
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingCampaign, setEditingCampaign] = useState<Campaign | null>(null);
  
  const campaignTypes = [
    "Aquisição",
    "Conversão",
    "Retenção",
    "Engajamento",
    "Reconhecimento de marca",
    "Lançamento de produto"
  ];
  
  const channelOptions = [
    "Instagram",
    "Facebook",
    "Email Marketing",
    "Google Ads",
    "LinkedIn",
    "TikTok",
    "YouTube",
    "WhatsApp"
  ];

  // Initialize with empty campaign form
  const emptyCampaign: Campaign = {
    id: nanoid(),
    name: "",
    type: "",
    channel: "",
    audience: "",
    objective: "",
    budget: "",
    startDate: "",
    endDate: "",
    keyMessages: [],
    assets: []
  };

  useEffect(() => {
    if (marketingPlan?.campaigns && !isPlanLoading) {
      setCampaigns(marketingPlan.campaigns);
    }
  }, [marketingPlan, isPlanLoading]);

  const handleOpenNewCampaign = () => {
    setEditingCampaign(emptyCampaign);
    setIsDialogOpen(true);
  };

  const handleEditCampaign = (campaign: Campaign) => {
    setEditingCampaign(campaign);
    setIsDialogOpen(true);
  };

  const handleSaveCampaign = () => {
    if (!editingCampaign) return;
    
    const updatedCampaigns = editingCampaign.id 
      ? campaigns.map(c => c.id === editingCampaign.id ? editingCampaign : c)
      : [...campaigns, editingCampaign];
    
    setCampaigns(updatedCampaigns);
    setIsDialogOpen(false);
    setEditingCampaign(null);
    
    // Save to backend
    updateCampaigns(updatedCampaigns);
    
    toast({
      title: "Campanha salva!",
      description: "Sua campanha foi salva com sucesso.",
    });
  };

  const handleDeleteCampaign = (id: string) => {
    const updatedCampaigns = campaigns.filter(c => c.id !== id);
    setCampaigns(updatedCampaigns);
    
    // Save to backend
    updateCampaigns(updatedCampaigns);
    
    toast({
      title: "Campanha removida",
      description: "A campanha foi removida com sucesso.",
    });
  };

  const handleInputChange = (field: keyof Campaign, value: string) => {
    if (!editingCampaign) return;
    
    setEditingCampaign({
      ...editingCampaign,
      [field]: value
    });
  };

  const handleKeyMessageChange = (index: number, value: string) => {
    if (!editingCampaign || !editingCampaign.keyMessages) return;
    
    const updatedMessages = [...editingCampaign.keyMessages];
    updatedMessages[index] = value;
    
    setEditingCampaign({
      ...editingCampaign,
      keyMessages: updatedMessages
    });
  };

  const handleAddKeyMessage = () => {
    if (!editingCampaign) return;
    
    setEditingCampaign({
      ...editingCampaign,
      keyMessages: [...(editingCampaign.keyMessages || []), ""]
    });
  };

  const handleRemoveKeyMessage = (index: number) => {
    if (!editingCampaign || !editingCampaign.keyMessages) return;
    
    const updatedMessages = editingCampaign.keyMessages.filter((_, i) => i !== index);
    
    setEditingCampaign({
      ...editingCampaign,
      keyMessages: updatedMessages
    });
  };

  const isCampaignFormValid = () => {
    if (!editingCampaign) return false;
    
    return (
      editingCampaign.name.trim() !== "" &&
      editingCampaign.type.trim() !== "" &&
      editingCampaign.channel.trim() !== "" &&
      editingCampaign.audience.trim() !== "" &&
      editingCampaign.objective.trim() !== ""
    );
  };

  const handleSaveAndContinue = async () => {
    try {
      await updateCampaigns(campaigns);
      onNextStep();
      
      toast({
        title: "Campanhas salvas!",
        description: "Suas campanhas foram salvas com sucesso.",
      });
    } catch (error) {
      toast({
        title: "Erro ao salvar",
        description: "Ocorreu um erro ao salvar as campanhas.",
        variant: "destructive",
      });
    }
  };
  
  const handleNavigateToCampaignCreator = () => {
    navigate('/campaign-creator');
  };
  
  const handleNavigateToRedesignedCampaignCreator = () => {
    navigate('/campaign-creator-redesign');
  };

  return (
    <div className="mb-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-neutral-800">
          2. Construção das Campanhas
        </h2>
        <Button 
          variant="outline" 
          className="flex items-center gap-2"
          onClick={() => updateCampaigns(campaigns)}
        >
          <Save className="h-5 w-5" />
          Salvar campanhas
        </Button>
      </div>
      
      <div className="bg-white shadow-sm rounded-lg p-6 mb-6">
        {/* Visual Campaign Creator Cards */}
        <div className="mb-6 space-y-4">
          {/* Nova versão - Card de destaque */}
          <div className="bg-gradient-to-r from-blue-600/20 to-blue-400/10 rounded-lg p-5 border border-blue-300/30 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-blue-500 text-white text-xs py-1 px-3 rounded-bl-md">Novo</div>
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <h3 className="font-medium text-lg text-blue-700">Criador de Campanhas Visuais (Nova Versão)</h3>
                <p className="text-sm text-blue-800/70 mt-1">
                  Experimente nossa nova interface reformulada para criar imagens com IA para suas campanhas! 
                  Design moderno, fluxo de trabalho simplificado e opções visuais melhoradas.
                </p>
              </div>
              <Button 
                onClick={handleNavigateToRedesignedCampaignCreator}
                className="min-w-[180px] flex items-center gap-2 bg-blue-600 hover:bg-blue-700"
                size="lg"
              >
                <Palette className="h-5 w-5" />
                Experimentar Novo Design
              </Button>
            </div>
          </div>
          
          {/* Versão Original */}
          <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg p-5 border border-primary/20">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <h3 className="font-medium text-lg text-primary">Criador de Campanhas Visuais (Versão Original)</h3>
                <p className="text-sm text-neutral-600 mt-1">
                  Utilize nossa ferramenta de IA para criar imagens e materiais visuais para suas campanhas de marketing.
                  Gere imagens personalizadas, escolha templates, edite e compartilhe facilmente.
                </p>
              </div>
              <Button 
                onClick={handleNavigateToCampaignCreator}
                className="min-w-[180px] flex items-center gap-2"
                size="lg"
                variant="outline"
              >
                <Palette className="h-5 w-5" />
                Usar Versão Original
              </Button>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 bg-primary bg-opacity-10 rounded-md p-4">
            <h3 className="font-medium text-primary mb-2">Sobre esta etapa</h3>
            <p className="text-sm text-neutral-600">
              Nesta etapa, você criará as campanhas específicas que irão compor sua estratégia de marketing digital. 
              Cada campanha deve estar alinhada com os objetivos e público-alvo definidos no seu Canvas.
            </p>
          </div>
          
          <div className="flex-1 border border-neutral-200 rounded-md p-4">
            <h3 className="font-medium text-neutral-700 mb-3">Dicas para criar campanhas eficazes</h3>
            <ul className="text-sm text-neutral-600 space-y-2 list-disc pl-4">
              <li>Defina objetivos específicos e mensuráveis para cada campanha</li>
              <li>Adapte sua mensagem para cada canal e público-alvo</li>
              <li>Estabeleça um cronograma realista e um orçamento adequado</li>
              <li>Planeje como você medirá o sucesso de cada campanha</li>
            </ul>
          </div>
        </div>
        
        {/* Campaign List */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium text-neutral-800">Minhas Campanhas</h3>
            <Button 
              onClick={handleOpenNewCampaign} 
              className="flex items-center gap-2"
              size="sm"
            >
              <PlusCircle className="h-4 w-4" />
              Nova Campanha
            </Button>
          </div>
          
          {campaigns.length === 0 ? (
            <div className="bg-neutral-50 border border-dashed border-neutral-200 rounded-lg p-8 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-neutral-100">
                <PlusCircle className="h-6 w-6 text-neutral-600" />
              </div>
              <h3 className="mt-4 text-sm font-medium text-neutral-900">Nenhuma campanha criada</h3>
              <p className="mt-2 text-sm text-neutral-500">
                Crie sua primeira campanha de marketing para começar a implementar sua estratégia.
              </p>
              <div className="mt-6">
                <Button onClick={handleOpenNewCampaign}>Criar Campanha</Button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {campaigns.map(campaign => (
                <Card key={campaign.id} className="overflow-hidden">
                  <CardHeader className="bg-neutral-50 pb-3">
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
                  <CardContent className="pt-4">
                    <div className="space-y-2 text-sm">
                      <div>
                        <span className="font-medium">Objetivo:</span> {campaign.objective}
                      </div>
                      <div>
                        <span className="font-medium">Público-alvo:</span> {campaign.audience}
                      </div>
                      {campaign.budget && (
                        <div>
                          <span className="font-medium">Orçamento:</span> {campaign.budget}
                        </div>
                      )}
                      {(campaign.startDate || campaign.endDate) && (
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4 text-neutral-500" />
                          <span>
                            {campaign.startDate && campaign.endDate
                              ? `${campaign.startDate} até ${campaign.endDate}`
                              : campaign.startDate || campaign.endDate}
                          </span>
                        </div>
                      )}
                    </div>
                  </CardContent>
                  <CardFooter className="flex justify-between border-t pt-4">
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      onClick={() => handleDeleteCampaign(campaign.id)}
                    >
                      <Trash2 className="h-4 w-4 mr-1" />
                      Excluir
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleEditCampaign(campaign)}
                    >
                      <Edit className="h-4 w-4 mr-1" />
                      Editar
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          )}
        </div>
        
        {/* Campaign Form Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{editingCampaign?.id ? 'Editar Campanha' : 'Nova Campanha'}</DialogTitle>
              <DialogDescription>
                Preencha os detalhes da campanha abaixo. Os campos marcados com * são obrigatórios.
              </DialogDescription>
            </DialogHeader>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4">
              <div className="col-span-2">
                <Label htmlFor="name">Nome da Campanha *</Label>
                <Input
                  id="name"
                  value={editingCampaign?.name || ''}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="Ex: Lançamento Produto X"
                  className="mt-1"
                />
              </div>
              
              <div>
                <Label htmlFor="type">Tipo de Campanha *</Label>
                <Select
                  value={editingCampaign?.type || ''}
                  onValueChange={(value) => handleInputChange('type', value)}
                >
                  <SelectTrigger id="type" className="mt-1">
                    <SelectValue placeholder="Selecione o tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    {campaignTypes.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="channel">Canal Principal *</Label>
                <Select
                  value={editingCampaign?.channel || ''}
                  onValueChange={(value) => handleInputChange('channel', value)}
                >
                  <SelectTrigger id="channel" className="mt-1">
                    <SelectValue placeholder="Selecione o canal" />
                  </SelectTrigger>
                  <SelectContent>
                    {channelOptions.map((channel) => (
                      <SelectItem key={channel} value={channel}>
                        {channel}
                      </SelectItem>
                    ))}
                    {marketingPlan?.canvas?.channels?.filter(c => !channelOptions.includes(c)).map((channel) => (
                      <SelectItem key={channel} value={channel}>
                        {channel}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="col-span-2">
                <Label htmlFor="audience">Público-Alvo *</Label>
                <Textarea
                  id="audience"
                  value={editingCampaign?.audience || ''}
                  onChange={(e) => handleInputChange('audience', e.target.value)}
                  placeholder="Descreva o público-alvo desta campanha"
                  className="mt-1"
                />
              </div>
              
              <div className="col-span-2">
                <Label htmlFor="objective">Objetivo da Campanha *</Label>
                <Textarea
                  id="objective"
                  value={editingCampaign?.objective || ''}
                  onChange={(e) => handleInputChange('objective', e.target.value)}
                  placeholder="Qual o objetivo específico desta campanha?"
                  className="mt-1"
                />
              </div>
              
              <div>
                <Label htmlFor="budget">Orçamento</Label>
                <Input
                  id="budget"
                  value={editingCampaign?.budget || ''}
                  onChange={(e) => handleInputChange('budget', e.target.value)}
                  placeholder="Ex: R$ 1.000,00"
                  className="mt-1"
                />
              </div>
              
              <div>
                <Label htmlFor="dates">Período</Label>
                <div className="grid grid-cols-2 gap-2 mt-1">
                  <Input
                    id="startDate"
                    type="date"
                    value={editingCampaign?.startDate || ''}
                    onChange={(e) => handleInputChange('startDate', e.target.value)}
                    placeholder="Data de início"
                  />
                  <Input
                    id="endDate"
                    type="date"
                    value={editingCampaign?.endDate || ''}
                    onChange={(e) => handleInputChange('endDate', e.target.value)}
                    placeholder="Data de término"
                  />
                </div>
              </div>
              
              <div className="col-span-2">
                <div className="flex items-center justify-between mb-2">
                  <Label>Mensagens-chave</Label>
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm" 
                    onClick={handleAddKeyMessage}
                    className="h-7 px-2"
                  >
                    <PlusCircle className="h-3.5 w-3.5 mr-1" />
                    Adicionar
                  </Button>
                </div>
                
                {editingCampaign?.keyMessages && editingCampaign.keyMessages.length > 0 ? (
                  <div className="space-y-2">
                    {editingCampaign.keyMessages.map((message, index) => (
                      <div key={index} className="flex gap-2">
                        <Input
                          value={message}
                          onChange={(e) => handleKeyMessageChange(index, e.target.value)}
                          placeholder="Mensagem principal para comunicar"
                        />
                        <Button 
                          type="button" 
                          variant="ghost" 
                          size="icon"
                          onClick={() => handleRemoveKeyMessage(index)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-sm text-neutral-500 italic">
                    Adicione mensagens-chave para sua campanha.
                  </div>
                )}
              </div>
            </div>
            
            <DialogFooter>
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => setIsDialogOpen(false)}
              >
                Cancelar
              </Button>
              <Button 
                type="button" 
                onClick={handleSaveCampaign}
                disabled={!isCampaignFormValid()}
              >
                Salvar Campanha
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
      
      <div className="flex justify-between mt-8">
        <Button 
          variant="outline" 
          className="flex items-center gap-2"
          onClick={onPrevStep}
        >
          <ArrowLeft className="h-5 w-5" />
          Voltar para Planejamento
        </Button>
        <Button 
          className="flex items-center gap-2"
          onClick={handleSaveAndContinue}
        >
          Próximo: Implantação
          <ArrowRight className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );
}
