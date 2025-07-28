import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Progress } from "@/components/ui/progress";
import { Info, X, Plus, Loader2, FileText, RefreshCcw, Send, Save } from "lucide-react";
import { exportToPdf } from "@/utils/pdf-export";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

export default function SwotAnalysis() {
  const [activeTab, setActiveTab] = useState("company");
  const [companyDescription, setCompanyDescription] = useState("");
  const [competitors, setCompetitors] = useState([{ name: "", site: "", description: "" }]);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(false);
  const [sendingToCanvas, setSendingToCanvas] = useState(false);
  const [swotAnalysis, setSwotAnalysis] = useState({
    strengths: [] as string[],
    weaknesses: [] as string[],
    opportunities: [] as string[],
    threats: [] as string[]
  });
  const [newItem, setNewItem] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("strengths");
  const { toast } = useToast();

  // Exemplos para preencher o campo de descrição da empresa
  const examples = {
    "ecommerce": "E-commerce de Moda: Empresa fundada em 2020, focada em roupas sustentáveis, com 50 funcionários, faturamento anual de R$5M, presença em 3 estados, concorrendo com grandes varejistas online.",
    "edtech": "Startup de EdTech: Plataforma de cursos online para profissionais de TI, 20 colaboradores, R$2M de receita em 2024, concorrentes como Udemy e Coursera, mercado em crescimento de 15% ao ano.",
    "saas": "SaaS de Gestão: Software para PMEs do setor varejista, 15 desenvolvedores, R$1M de ARR, clientes em 5 países, competindo com soluções globais como Shopify e soluções locais personalizadas."
  };

  const fillDescription = (exampleKey: string) => {
    setCompanyDescription(examples[exampleKey as keyof typeof examples]);
    updateProgress();
  };

  const addCompetitor = () => {
    setCompetitors([...competitors, { name: "", site: "", description: "" }]);
  };

  const removeCompetitor = (index: number) => {
    const newCompetitors = [...competitors];
    newCompetitors.splice(index, 1);
    setCompetitors(newCompetitors);
    updateProgress();
  };

  const updateCompetitor = (index: number, field: string, value: string) => {
    const newCompetitors = [...competitors];
    newCompetitors[index] = { ...newCompetitors[index], [field]: value };
    setCompetitors(newCompetitors);
    updateProgress();
  };

  const updateProgress = () => {
    let total = 0;
    
    // Descrição da empresa vale 50% do progresso
    if (companyDescription.length > 50) {
      total += 50;
    } else if (companyDescription.length > 0) {
      total += 25;
    }
    
    // Cada concorrente com nome e descrição vale até 16.6% (total de 50% para 3 concorrentes)
    const competitorWeight = 50 / 3;
    competitors.forEach(comp => {
      if (comp.name && comp.description) {
        total += competitorWeight;
      } else if (comp.name || comp.description) {
        total += competitorWeight / 2;
      }
    });
    
    setProgress(Math.min(100, Math.round(total)));
  };

  const addSwotItem = () => {
    if (!newItem.trim()) return;
    
    setSwotAnalysis(prev => ({
      ...prev,
      [selectedCategory]: [...prev[selectedCategory as keyof typeof prev], newItem]
    }));
    
    setNewItem("");
  };

  const removeSwotItem = (category: string, index: number) => {
    setSwotAnalysis(prev => {
      const newItems = [...prev[category as keyof typeof prev]];
      newItems.splice(index, 1);
      return {
        ...prev,
        [category]: newItems
      };
    });
  };

  const generateSwotAnalysis = async () => {
    setLoading(true);
    
    try {
      const promptData = {
        company: companyDescription,
        competitors: competitors.filter(c => c.name || c.description)
      };
      
      // Usa o endpoint que criamos no back-end ao invés de chamar diretamente a OpenAI
      // Isso permite que o backend faça controle de erro e fallback para serviço mock quando necessário
      const response = await fetch('/api/generate-swot', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(promptData)
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || `Erro na API: ${response.statusText}`);
      }
      
      const data = await response.json();
      const result = JSON.parse(data.choices[0].message.content);
      
      setSwotAnalysis({
        strengths: result.strengths || [],
        weaknesses: result.weaknesses || [],
        opportunities: result.opportunities || [],
        threats: result.threats || []
      });
      
      // Muda para a tab de análise SWOT
      setActiveTab("swot");
      
    } catch (error) {
      console.error("Erro ao gerar análise SWOT:", error);
      alert(`Erro ao gerar análise SWOT: ${(error as Error).message}`);
    } finally {
      setLoading(false);
    }
  };

  const sendToCanvas = async () => {
    setSendingToCanvas(true);
    
    try {
      // Verifica se há dados de SWOT para enviar
      const hasSwotData = swotAnalysis.strengths.length > 0 || 
                         swotAnalysis.weaknesses.length > 0 || 
                         swotAnalysis.opportunities.length > 0 || 
                         swotAnalysis.threats.length > 0;
      
      if (!hasSwotData) {
        toast({
          title: "Nenhum dado para enviar",
          description: "Gere uma análise SWOT primeiro ou adicione itens manualmente.",
          variant: "destructive"
        });
        return;
      }

      // Prepara os dados para enviar ao Canvas
      const swotData = {
        swotAnalysis,
        companyDescription,
        competitors: competitors.filter(c => c.name || c.description)
      };

      console.log("Enviando dados SWOT para Canvas:", swotData);

      // Salva os dados no localStorage para serem acessados pelo Canvas
      localStorage.setItem('swotDataForCanvas', JSON.stringify(swotData));
      
      console.log("Dados salvos no localStorage:", localStorage.getItem('swotDataForCanvas'));
      
      toast({
        title: "Enviado para o Canvas!",
        description: "Os dados da análise SWOT foram enviados para o Canvas. Redirecionando...",
      });

      // Redireciona para a página de planejamento de marketing
      setTimeout(() => {
        window.location.href = '/planning';
      }, 1500);
      
    } catch (error) {
      console.error("Erro ao enviar para o Canvas:", error);
      toast({
        title: "Erro ao enviar",
        description: "Não foi possível enviar os dados para o Canvas. Tente novamente.",
        variant: "destructive"
      });
    } finally {
      setSendingToCanvas(false);
    }
  };

  const saveSwotAnalysis = async () => {
    try {
      const swotData = {
        swotAnalysis,
        companyDescription,
        competitors: competitors.filter(c => c.name || c.description),
        savedAt: new Date().toISOString()
      };

      // Salva no localStorage (pode ser expandido para salvar no backend)
      localStorage.setItem('savedSwotAnalysis', JSON.stringify(swotData));
      
      toast({
        title: "Análise salva!",
        description: "Sua análise SWOT foi salva com sucesso.",
      });
      
    } catch (error) {
      console.error("Erro ao salvar análise:", error);
      toast({
        title: "Erro ao salvar",
        description: "Não foi possível salvar a análise. Tente novamente.",
        variant: "destructive"
      });
    }
  };

  // Atualiza o progresso quando os campos são alterados
  useEffect(() => {
    updateProgress();
  }, [companyDescription, competitors]);

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-center">Gerador de Análise SWOT Completo</h1>
        
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="w-full mb-6">
            <TabsTrigger value="company" className="flex-1">Descrição da Empresa</TabsTrigger>
            <TabsTrigger value="swot" className="flex-1">Análise SWOT</TabsTrigger>
            <TabsTrigger value="manual" className="flex-1">Adicionar Itens</TabsTrigger>
          </TabsList>
          
          <TabsContent value="company">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  Descrição da Sua Empresa
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger>
                        <Info className="h-4 w-4 ml-2" />
                      </TooltipTrigger>
                      <TooltipContent>
                        Quanto mais detalhes você fornecer, mais precisa será a análise
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </CardTitle>
                <CardDescription>
                  <div className="text-right text-sm text-muted-foreground">
                    {companyDescription.length}/1000 caracteres
                  </div>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Textarea 
                  placeholder="Exemplo: Empresa de tecnologia fundada em 2018, especializada em soluções SaaS para o varejo. Atualmente com 50 funcionários e faturamento anual de R$10 milhões. Principais concorrentes incluem..."
                  value={companyDescription}
                  onChange={(e) => setCompanyDescription(e.target.value)}
                  className="min-h-[150px]"
                  maxLength={1000}
                />
                
                <div className="mt-2">
                  <p className="text-sm text-muted-foreground mb-2">Exemplos para preenchimento rápido:</p>
                  <div className="flex flex-wrap gap-2">
                    <Button variant="outline" size="sm" onClick={() => fillDescription("ecommerce")}>E-commerce</Button>
                    <Button variant="outline" size="sm" onClick={() => fillDescription("edtech")}>EdTech</Button>
                    <Button variant="outline" size="sm" onClick={() => fillDescription("saas")}>SaaS</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="flex items-center">
                  Informações sobre Concorrentes
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger>
                        <Info className="h-4 w-4 ml-2" />
                      </TooltipTrigger>
                      <TooltipContent>
                        Adicione detalhes sobre os principais concorrentes para uma análise mais completa
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {competitors.map((competitor, index) => (
                    <div key={index} className="p-4 border rounded-md relative">
                      {index > 0 && (
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="absolute top-2 right-2 h-6 w-6"
                          onClick={() => removeCompetitor(index)}
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      )}
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <label className="text-sm font-medium">Nome do Concorrente</label>
                          <Input 
                            value={competitor.name} 
                            onChange={(e) => updateCompetitor(index, 'name', e.target.value)}
                            className="mt-1"
                          />
                        </div>
                        
                        <div>
                          <label className="text-sm font-medium">Site (opcional)</label>
                          <Input 
                            value={competitor.site} 
                            onChange={(e) => updateCompetitor(index, 'site', e.target.value)}
                            className="mt-1"
                            placeholder="https://..."
                          />
                        </div>
                        
                        <div className="md:col-span-3">
                          <label className="text-sm font-medium">Pontos fortes e diferenciais</label>
                          <Textarea 
                            value={competitor.description} 
                            onChange={(e) => updateCompetitor(index, 'description', e.target.value)}
                            className="mt-1"
                            placeholder="Descreva os pontos fortes deste concorrente"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  <Button 
                    variant="outline" 
                    onClick={addCompetitor}
                    className="w-full flex items-center justify-center gap-1"
                    disabled={competitors.length >= 5}
                  >
                    <Plus className="h-4 w-4" />
                    Adicionar Concorrente
                  </Button>
                </div>
              </CardContent>
            </Card>
            
            <div className="mt-6">
              <div className="mb-2 flex justify-between text-sm">
                <span>Progresso da análise</span>
                <span>{progress}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>
            
            <div className="mt-6 flex justify-end">
              <Button 
                onClick={generateSwotAnalysis} 
                disabled={loading || companyDescription.length < 20}
                className="flex items-center gap-2"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                Gerar análise swot completa
              </Button>
            </div>
          </TabsContent>
          
          <TabsContent value="manual">
            <Card>
              <CardHeader>
                <CardTitle>Adicionar Itens Manualmente</CardTitle>
                <CardDescription>
                  Adicione seus próprios itens à análise SWOT manualmente
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <label className="text-sm font-medium">Categoria</label>
                    <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Selecione a categoria" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="strengths">Forças</SelectItem>
                        <SelectItem value="weaknesses">Fraquezas</SelectItem>
                        <SelectItem value="opportunities">Oportunidades</SelectItem>
                        <SelectItem value="threats">Ameaças</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="md:col-span-3 flex gap-2">
                    <Textarea 
                      placeholder="Digite um novo item para adicionar à análise..." 
                      value={newItem}
                      onChange={(e) => setNewItem(e.target.value)}
                      className="flex-1"
                    />
                    <Button 
                      onClick={addSwotItem}
                      disabled={!newItem.trim()}
                      className="mt-auto"
                    >
                      Adicionar
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <Card className="border-t-4 border-t-green-500 bg-green-50/50">
                <CardHeader>
                  <CardTitle>Forças</CardTitle>
                </CardHeader>
                <CardContent>
                  {swotAnalysis.strengths.length > 0 ? (
                    <ul className="list-disc pl-5 space-y-2">
                      {swotAnalysis.strengths.map((item, index) => (
                        <li key={index} className="group relative">
                          {item}
                          <Button
                            variant="ghost"
                            size="icon"
                            className="absolute h-6 w-6 right-0 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100"
                            onClick={() => removeSwotItem('strengths', index)}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-muted-foreground text-sm">Nenhum item adicionado</p>
                  )}
                </CardContent>
              </Card>
              
              <Card className="border-t-4 border-t-red-500 bg-red-50/50">
                <CardHeader>
                  <CardTitle>Fraquezas</CardTitle>
                </CardHeader>
                <CardContent>
                  {swotAnalysis.weaknesses.length > 0 ? (
                    <ul className="list-disc pl-5 space-y-2">
                      {swotAnalysis.weaknesses.map((item, index) => (
                        <li key={index} className="group relative">
                          {item}
                          <Button
                            variant="ghost"
                            size="icon"
                            className="absolute h-6 w-6 right-0 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100"
                            onClick={() => removeSwotItem('weaknesses', index)}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-muted-foreground text-sm">Nenhum item adicionado</p>
                  )}
                </CardContent>
              </Card>
              
              <Card className="border-t-4 border-t-blue-500 bg-blue-50/50">
                <CardHeader>
                  <CardTitle>Oportunidades</CardTitle>
                </CardHeader>
                <CardContent>
                  {swotAnalysis.opportunities.length > 0 ? (
                    <ul className="list-disc pl-5 space-y-2">
                      {swotAnalysis.opportunities.map((item, index) => (
                        <li key={index} className="group relative">
                          {item}
                          <Button
                            variant="ghost"
                            size="icon"
                            className="absolute h-6 w-6 right-0 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100"
                            onClick={() => removeSwotItem('opportunities', index)}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-muted-foreground text-sm">Nenhum item adicionado</p>
                  )}
                </CardContent>
              </Card>
              
              <Card className="border-t-4 border-t-amber-500 bg-amber-50/50">
                <CardHeader>
                  <CardTitle>Ameaças</CardTitle>
                </CardHeader>
                <CardContent>
                  {swotAnalysis.threats.length > 0 ? (
                    <ul className="list-disc pl-5 space-y-2">
                      {swotAnalysis.threats.map((item, index) => (
                        <li key={index} className="group relative">
                          {item}
                          <Button
                            variant="ghost"
                            size="icon"
                            className="absolute h-6 w-6 right-0 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100"
                            onClick={() => removeSwotItem('threats', index)}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-muted-foreground text-sm">Nenhum item adicionado</p>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>
          
          <TabsContent value="swot">
            <div className="flex justify-end gap-2 mb-4">
              <Button 
                className="flex items-center gap-2"
                onClick={sendToCanvas}
                disabled={sendingToCanvas}
              >
                {sendingToCanvas ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                Envie para Canvas
              </Button>
              
              <Button 
                variant="outline" 
                className="flex items-center gap-2"
                onClick={saveSwotAnalysis}
              >
                <Save className="h-4 w-4" />
                Salve
              </Button>
              
              <Button 
                variant="outline" 
                className="flex items-center gap-2"
                onClick={() => exportToPdf('swot-analysis-content', 'Análise SWOT')}
              >
                <FileText className="h-4 w-4" />
                PDF
              </Button>
              
              <Button
                variant="outline"
                className="flex items-center gap-2"
                onClick={() => {
                  setSwotAnalysis({
                    strengths: [],
                    weaknesses: [],
                    opportunities: [],
                    threats: []
                  });
                  setCompanyDescription("");
                  setCompetitors([{ name: "", site: "", description: "" }]);
                  setActiveTab("company");
                }}
              >
                <RefreshCcw className="h-4 w-4" />
                Reiniciar Análise
              </Button>
            </div>
            
            <div id="swot-analysis-content" className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-t-4 border-t-green-500 bg-green-50/50">
                <CardHeader>
                  <CardTitle>Forças (Strengths)</CardTitle>
                </CardHeader>
                <CardContent>
                  {swotAnalysis.strengths.length > 0 ? (
                    <ul className="list-disc pl-5 space-y-2">
                      {swotAnalysis.strengths.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-muted-foreground">
                      Nenhuma força identificada. Utilize a aba "Descrição da Empresa" para gerar a análise ou adicione itens manualmente.
                    </p>
                  )}
                </CardContent>
              </Card>
              
              <Card className="border-t-4 border-t-red-500 bg-red-50/50">
                <CardHeader>
                  <CardTitle>Fraquezas (Weaknesses)</CardTitle>
                </CardHeader>
                <CardContent>
                  {swotAnalysis.weaknesses.length > 0 ? (
                    <ul className="list-disc pl-5 space-y-2">
                      {swotAnalysis.weaknesses.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-muted-foreground">
                      Nenhuma fraqueza identificada. Utilize a aba "Descrição da Empresa" para gerar a análise ou adicione itens manualmente.
                    </p>
                  )}
                </CardContent>
              </Card>
              
              <Card className="border-t-4 border-t-blue-500 bg-blue-50/50">
                <CardHeader>
                  <CardTitle>Oportunidades (Opportunities)</CardTitle>
                </CardHeader>
                <CardContent>
                  {swotAnalysis.opportunities.length > 0 ? (
                    <ul className="list-disc pl-5 space-y-2">
                      {swotAnalysis.opportunities.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-muted-foreground">
                      Nenhuma oportunidade identificada. Utilize a aba "Descrição da Empresa" para gerar a análise ou adicione itens manualmente.
                    </p>
                  )}
                </CardContent>
              </Card>
              
              <Card className="border-t-4 border-t-amber-500 bg-amber-50/50">
                <CardHeader>
                  <CardTitle>Ameaças (Threats)</CardTitle>
                </CardHeader>
                <CardContent>
                  {swotAnalysis.threats.length > 0 ? (
                    <ul className="list-disc pl-5 space-y-2">
                      {swotAnalysis.threats.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-muted-foreground">
                      Nenhuma ameaça identificada. Utilize a aba "Descrição da Empresa" para gerar a análise ou adicione itens manualmente.
                    </p>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}