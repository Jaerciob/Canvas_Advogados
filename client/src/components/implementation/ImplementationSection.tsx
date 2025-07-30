import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { 
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useMarketingPlan } from "@/hooks/use-marketing-plan";
import { Implementation } from "@shared/schema";
import { nanoid } from "nanoid";
import { 
  ArrowRight, 
  ArrowLeft, 
  Save,
  PlusCircle,
  Trash,
  CheckCircle2,
  AlertTriangle
} from "lucide-react";

type ImplementationSectionProps = {
  onNextStep: () => void;
  onPrevStep: () => void;
};

type ChecklistItem = {
  id: string;
  text: string;
  isCompleted: boolean;
};

export default function ImplementationSection({ onNextStep, onPrevStep }: ImplementationSectionProps) {
  const { toast } = useToast();
  const { marketingPlan, updateImplementation, isPlanLoading } = useMarketingPlan();
  
  const [implementation, setImplementation] = useState<Implementation>({
    checklistItems: [],
    notes: "",
  });
  
  const [newItemText, setNewItemText] = useState("");

  useEffect(() => {
    if (marketingPlan?.implementation && !isPlanLoading) {
      setImplementation(marketingPlan.implementation);
    }
  }, [marketingPlan, isPlanLoading]);

  const handleToggleChecklistItem = (id: string) => {
    setImplementation(prev => {
      const updatedItems = prev.checklistItems?.map(item => 
        item.id === id ? { ...item, isCompleted: !item.isCompleted } : item
      ) || [];
      
      return {
        ...prev,
        checklistItems: updatedItems,
      };
    });
  };

  const handleAddChecklistItem = () => {
    if (!newItemText.trim()) return;
    
    const newItem: ChecklistItem = {
      id: nanoid(),
      text: newItemText,
      isCompleted: false,
    };
    
    setImplementation(prev => ({
      ...prev,
      checklistItems: [...(prev.checklistItems || []), newItem],
    }));
    
    setNewItemText("");
  };

  const handleRemoveChecklistItem = (id: string) => {
    setImplementation(prev => ({
      ...prev,
      checklistItems: prev.checklistItems?.filter(item => item.id !== id) || [],
    }));
  };

  const handleNotesChange = (value: string) => {
    setImplementation(prev => ({
      ...prev,
      notes: value,
    }));
  };

  const handleSaveImplementation = async () => {
    try {
      await updateImplementation(implementation);
      
      toast({
        title: "Plano de implantação salvo!",
        description: "Seu plano de implantação foi salvo com sucesso.",
      });
    } catch (error) {
      toast({
        title: "Erro ao salvar",
        description: "Ocorreu um erro ao salvar o plano de implantação.",
        variant: "destructive",
      });
    }
  };

  const getCompletionPercentage = () => {
    const items = implementation.checklistItems || [];
    if (items.length === 0) return 0;
    
    const completedItems = items.filter(item => item.isCompleted).length;
    return Math.round((completedItems / items.length) * 100);
  };

  const completionPercentage = getCompletionPercentage();

  return (
    <div className="mb-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-neutral-800">
          3. Implantação
        </h2>
        <Button 
          variant="outline" 
          className="flex items-center gap-2"
          onClick={handleSaveImplementation}
        >
          <Save className="h-5 w-5" />
          Salvar progresso
        </Button>
      </div>
      
      <div className="bg-white shadow-sm rounded-lg p-6 mb-6">
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 bg-primary bg-opacity-10 rounded-md p-4">
            <h3 className="font-medium text-primary mb-2">Sobre esta etapa</h3>
            <p className="text-sm text-neutral-600">
              A fase de implantação é onde sua estratégia e campanhas ganham vida. 
              Use esta etapa para criar um checklist detalhado das tarefas necessárias 
              para colocar suas campanhas em funcionamento.
            </p>
          </div>
          
          <div className="flex-1">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Progresso da Implantação</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium">Tarefas completadas</span>
                      <span className="text-sm font-medium">{completionPercentage}%</span>
                    </div>
                    <div className="w-full bg-neutral-200 rounded-full h-2.5">
                      <div 
                        className={`h-2.5 rounded-full ${
                          completionPercentage >= 75 ? 'bg-accent' : 
                          completionPercentage >= 25 ? 'bg-primary' : 'bg-secondary'
                        }`}
                        style={{ width: `${completionPercentage}%` }}
                      />
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-center space-x-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold">
                        {implementation.checklistItems?.filter(item => item.isCompleted).length || 0}
                      </div>
                      <div className="text-xs text-neutral-500">Completadas</div>
                    </div>
                    <div className="h-10 border-r border-neutral-200"></div>
                    <div className="text-center">
                      <div className="text-2xl font-bold">
                        {implementation.checklistItems?.filter(item => !item.isCompleted).length || 0}
                      </div>
                      <div className="text-xs text-neutral-500">Pendentes</div>
                    </div>
                    <div className="h-10 border-r border-neutral-200"></div>
                    <div className="text-center">
                      <div className="text-2xl font-bold">
                        {implementation.checklistItems?.length || 0}
                      </div>
                      <div className="text-xs text-neutral-500">Total</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <h3 className="text-lg font-medium text-neutral-800 mb-4">Checklist de Implantação</h3>
            
            <div className="mb-4 flex gap-2">
              <div className="flex-1">
                <input
                  type="text"
                  value={newItemText}
                  onChange={(e) => setNewItemText(e.target.value)}
                  placeholder="Adicionar nova tarefa..."
                  className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      handleAddChecklistItem();
                    }
                  }}
                />
              </div>
              <Button 
                onClick={handleAddChecklistItem}
                disabled={!newItemText.trim()}
              >
                <PlusCircle className="h-4 w-4 mr-2" />
                Adicionar
              </Button>
            </div>
            
            {implementation.checklistItems && implementation.checklistItems.length > 0 ? (
              <div className="border border-neutral-200 rounded-md divide-y">
                {implementation.checklistItems.map((item) => (
                  <div 
                    key={item.id} 
                    className={`flex items-start p-3 ${item.isCompleted ? 'bg-neutral-50' : ''}`}
                  >
                    <Checkbox
                      id={`item-${item.id}`}
                      checked={item.isCompleted}
                      onCheckedChange={() => handleToggleChecklistItem(item.id)}
                      className="mt-1"
                    />
                    <div className="ml-3 flex-1">
                      <Label
                        htmlFor={`item-${item.id}`}
                        className={`text-sm ${item.isCompleted ? 'line-through text-neutral-500' : 'text-neutral-800'}`}
                      >
                        {item.text}
                      </Label>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleRemoveChecklistItem(item.id)}
                      className="h-8 w-8 text-neutral-500 hover:text-red-500"
                    >
                      <Trash className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center p-8 border border-dashed border-neutral-200 rounded-lg">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-neutral-100">
                  <CheckCircle2 className="h-6 w-6 text-neutral-400" />
                </div>
                <h3 className="mt-4 text-sm font-medium text-neutral-900">Nenhuma tarefa adicionada</h3>
                <p className="mt-2 text-sm text-neutral-500">
                  Adicione tarefas ao seu checklist para acompanhar a implementação das suas campanhas.
                </p>
              </div>
            )}
          </div>
          
          <div>
            <h3 className="text-lg font-medium text-neutral-800 mb-4">Sugestões para Implantação</h3>
            
            <Accordion type="single" collapsible className="border rounded-md">
              <AccordionItem value="item-1">
                <AccordionTrigger className="px-4">Campanhas em Redes Sociais</AccordionTrigger>
                <AccordionContent className="px-4 pb-4">
                  <ul className="space-y-2 text-sm text-neutral-600">
                    <li className="flex gap-2">
                      <CheckCircle2 className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                      <span>Criar e agendar todos os posts com antecedência</span>
                    </li>
                    <li className="flex gap-2">
                      <CheckCircle2 className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                      <span>Preparar imagens e vídeos nos formatos corretos para cada plataforma</span>
                    </li>
                    <li className="flex gap-2">
                      <CheckCircle2 className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                      <span>Configurar e testar anúncios pagos antes de lançá-los</span>
                    </li>
                  </ul>
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="item-2">
                <AccordionTrigger className="px-4">Email Marketing</AccordionTrigger>
                <AccordionContent className="px-4 pb-4">
                  <ul className="space-y-2 text-sm text-neutral-600">
                    <li className="flex gap-2">
                      <CheckCircle2 className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                      <span>Segmentar sua lista de email para mensagens personalizadas</span>
                    </li>
                    <li className="flex gap-2">
                      <CheckCircle2 className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                      <span>Criar e testar templates de email em diferentes dispositivos</span>
                    </li>
                    <li className="flex gap-2">
                      <CheckCircle2 className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                      <span>Definir sequência de automação de emails</span>
                    </li>
                  </ul>
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="item-3">
                <AccordionTrigger className="px-4">Google Ads</AccordionTrigger>
                <AccordionContent className="px-4 pb-4">
                  <ul className="space-y-2 text-sm text-neutral-600">
                    <li className="flex gap-2">
                      <CheckCircle2 className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                      <span>Pesquisar palavras-chave relevantes para seu negócio</span>
                    </li>
                    <li className="flex gap-2">
                      <CheckCircle2 className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                      <span>Criar anúncios com títulos e descrições atraentes</span>
                    </li>
                    <li className="flex gap-2">
                      <CheckCircle2 className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                      <span>Configurar conversões e acompanhamento de eventos</span>
                    </li>
                  </ul>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
            
            <div className="mt-6">
              <h3 className="text-lg font-medium text-neutral-800 mb-3">Notas de Implantação</h3>
              <Textarea
                value={implementation.notes || ""}
                onChange={(e) => handleNotesChange(e.target.value)}
                placeholder="Adicione notas ou observações sobre o processo de implantação..."
                className="min-h-[150px]"
              />
            </div>
            
            {marketingPlan?.campaigns?.length === 0 && (
              <div className="mt-6 p-4 bg-secondary bg-opacity-10 rounded-md border border-secondary border-opacity-20 flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-medium text-secondary">Nenhuma campanha criada</h4>
                  <p className="text-xs text-neutral-600 mt-1">
                    Retorne à etapa anterior para criar campanhas antes de prosseguir com a implantação.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      
      <div className="flex justify-between mt-8">
        <Button 
          variant="outline" 
          className="flex items-center gap-2"
          onClick={onPrevStep}
        >
          <ArrowLeft className="h-5 w-5" />
          Voltar para Campanhas
        </Button>
        <Button 
          className="flex items-center gap-2"
          onClick={() => {
            handleSaveImplementation();
            onNextStep();
          }}
        >
          Próximo: Avaliação
          <ArrowRight className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );
}
