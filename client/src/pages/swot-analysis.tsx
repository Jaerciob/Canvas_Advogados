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
import { Info, X, Plus, Loader2, FileText, RefreshCcw } from "lucide-react";
import { exportToPdf } from "@/utils/pdf-export";

export default function SwotAnalysis() {
  const [activeTab, setActiveTab] = useState("company");
  const [companyDescription, setCompanyDescription] = useState("");
  const [competitors, setCompetitors] = useState([{ name: "", site: "", description: "" }]);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(false);
  const [swotAnalysis, setSwotAnalysis] = useState({
    strengths: [] as string[],
    weaknesses: [] as string[],
    opportunities: [] as string[],
    threats: [] as string[]
  });
  const [newItem, setNewItem] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("strengths");
  const [needsApiKey, setNeedsApiKey] = useState(false);
  // Usando a chave API fornecida pelo cliente como padrão
  const [apiKey, setApiKey] = useState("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");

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
    if (!apiKey && needsApiKey) {
      alert("Por favor, forneça uma chave API OpenAI válida para continuar.");
      return;
    }
    
    setLoading(true);
    
    try {
      const promptData = {
        company: companyDescription,
        competitors: competitors.filter(c => c.name || c.description)
      };
      
      // Constrói o prompt para a API OpenAI com foco em dados de mercado e concorrentes
      const prompt = `
        Realize uma análise SWOT detalhada e estratégica para a seguinte empresa:
        
        ${promptData.company}
        
        ${promptData.competitors.length > 0 ? 'Informações sobre concorrentes:' : ''}
        ${promptData.competitors.map(c => `
          - ${c.name} ${c.site ? `(${c.site})` : ''}
          ${c.description}
        `).join('\\n')}
        
        IMPORTANTE: Inclua análises profundas sobre:
        1. Dados de Mercado: Crescimento do setor, tendências atuais e futuras, oportunidades emergentes, mudanças no comportamento do consumidor, e projeções econômicas relevantes para o negócio.
        
        2. Análise Competitiva: Avalie o posicionamento de mercado dos concorrentes, participação de mercado estimada, estratégias de diferenciação, vantagens competitivas, e como a empresa pode se posicionar melhor em relação a eles.
        
        Forneça uma análise SWOT completa com pelo menos 7 itens para cada categoria:
        1. Forças (Strengths) - Vantagens internas da empresa
        2. Fraquezas (Weaknesses) - Desvantagens internas da empresa
        3. Oportunidades (Opportunities) - Fatores externos favoráveis, incluindo tendências de mercado
        4. Ameaças (Threats) - Fatores externos desfavoráveis, incluindo ações dos concorrentes
        
        Para cada item, forneça um título conciso seguido de uma breve explicação ou contexto.
        
        Formato desejado: retorne apenas um objeto JSON com os resultados organizados nas chaves "strengths", "weaknesses", "opportunities" e "threats" como arrays de strings.
      `;
      
      const apiUrl = "https://api.openai.com/v1/chat/completions";
      
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: "gpt-4o",
          messages: [
            {
              role: "system",
              content: "Você é um consultor especializado em análise SWOT para empresas. Retorne sempre no formato JSON solicitado."
            },
            {
              role: "user",
              content: prompt
            }
          ],
          temperature: 0.7,
          response_format: { type: "json_object" }
        })
      });
      
      if (!response.ok) {
        if (response.status === 401) {
          setNeedsApiKey(true);
          throw new Error("Chave de API inválida. Por favor, verifique sua chave OpenAI API.");
        }
        throw new Error(`Erro na API: ${response.statusText}`);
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
            <TabsTrigger value="manual" className="flex-1">Adicionar Itens</TabsTrigger>
            <TabsTrigger value="swot" className="flex-1">Análise SWOT</TabsTrigger>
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
                
                <div className="mt-4 p-4 bg-muted rounded-md">
                  <h4 className="text-sm font-medium mb-2">Precisa de inspiração? Use um dos nossos exemplos:</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                    <Button variant="outline" onClick={() => fillDescription("ecommerce")}>
                      E-commerce de Moda
                    </Button>
                    <Button variant="outline" onClick={() => fillDescription("edtech")}>
                      Startup de EdTech
                    </Button>
                    <Button variant="outline" onClick={() => fillDescription("saas")}>
                      SaaS de Gestão
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="flex items-center">
                  Concorrentes Principais
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger>
                        <Info className="h-4 w-4 ml-2" />
                      </TooltipTrigger>
                      <TooltipContent>
                        Adicione informações sobre seus concorrentes para uma análise mais completa
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {competitors.map((competitor, index) => (
                  <div key={index} className="relative border rounded-md p-4 mb-4">
                    <Button 
                      variant="destructive" 
                      size="icon" 
                      className="absolute top-2 right-2 h-6 w-6"
                      onClick={() => removeCompetitor(index)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                    
                    <div className="space-y-3">
                      <div>
                        <label className="text-sm font-medium">Nome do Concorrente</label>
                        <Input 
                          placeholder="Ex: Amazon" 
                          value={competitor.name}
                          onChange={(e) => updateCompetitor(index, 'name', e.target.value)}
                        />
                      </div>
                      
                      <div>
                        <label className="text-sm font-medium">Site</label>
                        <Input 
                          placeholder="Ex: www.amazon.com.br" 
                          value={competitor.site}
                          onChange={(e) => updateCompetitor(index, 'site', e.target.value)}
                        />
                      </div>
                      
                      <div>
                        <label className="text-sm font-medium">Pontos fortes e diferenciais</label>
                        <Textarea 
                          placeholder="Descreva os pontos fortes deste concorrente" 
                          value={competitor.description}
                          onChange={(e) => updateCompetitor(index, 'description', e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                ))}
                
                <Button variant="outline" onClick={addCompetitor} className="flex items-center">
                  <Plus className="mr-2 h-4 w-4" /> Adicionar Concorrente
                </Button>
              </CardContent>
            </Card>
            
            {needsApiKey && (
              <Card className="mt-6 border-amber-500">
                <CardContent className="pt-6">
                  <Alert className="bg-amber-50">
                    <AlertDescription className="text-amber-800">
                      Esta ferramenta requer uma chave API do OpenAI para funcionar. Por favor, insira sua chave API abaixo:
                    </AlertDescription>
                  </Alert>
                  <div className="mt-4">
                    <label className="text-sm font-medium">OpenAI API Key</label>
                    <Input 
                      type="password"
                      placeholder="sk-..." 
                      value={apiKey}
                      onChange={(e) => setApiKey(e.target.value)}
                      className="mt-1"
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      Sua chave API é usada apenas para esta requisição e não é armazenada em nossos servidores.
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}
            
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
                className="w-full md:w-auto"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Gerando análise...
                  </>
                ) : (
                  'Gerar Análise SWOT Completa'
                )}
              </Button>
            </div>
          </TabsContent>
          
          <TabsContent value="manual">
            <Card>
              <CardHeader>
                <CardTitle>Adicionar Itens Manualmente</CardTitle>
                <CardDescription>
                  Selecione uma categoria e adicione itens personalizados à sua análise SWOT
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                  <div className="md:col-span-1">
                    <label className="text-sm font-medium">Categoria:</label>
                    <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione uma categoria" />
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
            <div className="mb-6 flex flex-wrap justify-end gap-4">
              <Button 
                variant="outline" 
                className="flex items-center gap-2"
                onClick={() => exportToPdf('swot-analysis-content', 'Análise SWOT')}
              >
                <FileText className="h-4 w-4" />
                Salvar em PDF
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