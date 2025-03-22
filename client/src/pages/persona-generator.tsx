import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Progress } from "@/components/ui/progress";

export default function PersonaGenerator() {
  const [loading, setLoading] = useState(false);
  const [generateImage, setGenerateImage] = useState(true);
  const [showResult, setShowResult] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");
  const [resultData, setResultData] = useState<any>(null);

  const handleGeneratePersona = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    setShowResult(false);
    setProgress(0);
    
    // Simulando o progresso
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, 500);

    // Simulando uma resposta após 5 segundos
    setTimeout(() => {
      clearInterval(interval);
      setProgress(100);
      setLoading(false);
      setShowResult(true);
      
      // Dados fictícios da persona
      setResultData({
        name: "Mariana Silva",
        age: 34,
        occupation: "Gerente de Marketing",
        location: "São Paulo, SP",
        income: "R$ 8.500,00",
        education: "Pós-graduação em Marketing Digital",
        familyStatus: "Casada, 1 filho",
        personalityTraits: [
          "Prática e objetiva",
          "Busca constante aprendizado",
          "Valoriza equilíbrio entre vida pessoal e profissional"
        ],
        goals: [
          "Aumentar o ROI das campanhas de marketing",
          "Implementar estratégias data-driven",
          "Desenvolver a equipe"
        ],
        challenges: [
          "Tempo limitado para análise aprofundada",
          "Orçamento reduzido",
          "Demonstrar resultados à diretoria"
        ],
        behaviors: [
          "Consulta dados antes de tomar decisões",
          "Prioriza ferramentas que otimizam tempo",
          "Participa de webinars e eventos do setor"
        ],
        decisionFactors: [
          "Relação custo-benefício",
          "Facilidade de implementação",
          "Suporte técnico disponível"
        ],
        channels: [
          "LinkedIn",
          "Email",
          "Webinars especializados",
          "Grupos de WhatsApp profissionais"
        ],
        imageUrl: "https://i.imgur.com/0oqV3mU.png"
      });
    }, 5000);
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-3xl font-bold text-center mb-6">Gerador de Personas</h1>
      
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Opções de geração</CardTitle>
          <CardDescription>Configure as opções para gerar sua persona de marketing</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2 mb-4">
            <Checkbox 
              id="gerarImagem" 
              checked={generateImage}
              onCheckedChange={(checked) => setGenerateImage(checked as boolean)} 
            />
            <Label htmlFor="gerarImagem">Gerar imagem da persona</Label>
          </div>
          {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
        </CardContent>
      </Card>
      
      <form onSubmit={handleGeneratePersona}>
        <Card>
          <CardContent className="pt-6">
            <Tabs defaultValue="basico" className="w-full">
              <TabsList className="grid grid-cols-3 mb-4">
                <TabsTrigger value="basico">Informações Básicas</TabsTrigger>
                <TabsTrigger value="demografico">Dados Demográficos</TabsTrigger>
                <TabsTrigger value="comportamentos">Comportamentos</TabsTrigger>
              </TabsList>
              
              <TabsContent value="basico">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="objetivo">Objetivo da Persona</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione um objetivo..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="produto">Criação de produto</SelectItem>
                        <SelectItem value="marketing">Marketing</SelectItem>
                        <SelectItem value="vendas">Vendas</SelectItem>
                        <SelectItem value="ux">UX/UI</SelectItem>
                        <SelectItem value="estrategia">Estratégia de negócios</SelectItem>
                        <SelectItem value="atendimento">Atendimento ao cliente</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label htmlFor="segmento">Segmento ou Área de Atuação</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione um segmento..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ecommerce">E-commerce</SelectItem>
                        <SelectItem value="saas">SaaS</SelectItem>
                        <SelectItem value="financas">Finanças</SelectItem>
                        <SelectItem value="saude">Saúde</SelectItem>
                        <SelectItem value="educacao">Educação</SelectItem>
                        <SelectItem value="alimentacao">Alimentação</SelectItem>
                        <SelectItem value="moda">Moda</SelectItem>
                        <SelectItem value="tecnologia">Tecnologia</SelectItem>
                        <SelectItem value="midia">Mídia/Entretenimento</SelectItem>
                        <SelectItem value="imobiliario">Imobiliário</SelectItem>
                        <SelectItem value="varejo">Varejo</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="demografico">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="faixaEtaria">Faixa Etária</Label>
                    <Select defaultValue="25-34">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="18-24">18-24 anos</SelectItem>
                        <SelectItem value="25-34">25-34 anos</SelectItem>
                        <SelectItem value="35-44">35-44 anos</SelectItem>
                        <SelectItem value="45-54">45-54 anos</SelectItem>
                        <SelectItem value="55-64">55-64 anos</SelectItem>
                        <SelectItem value="65+">65+ anos</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label htmlFor="genero">Gênero</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="feminino">Feminino</SelectItem>
                        <SelectItem value="masculino">Masculino</SelectItem>
                        <SelectItem value="nao-binario">Não-binário</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label htmlFor="localizacao">Localização</Label>
                    <Input id="localizacao" placeholder="Ex: São Paulo, Brasil" />
                  </div>
                  
                  <div>
                    <Label htmlFor="renda">Faixa de Renda</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ate-2000">Até R$ 2.000</SelectItem>
                        <SelectItem value="2001-5000">R$ 2.001 a R$ 5.000</SelectItem>
                        <SelectItem value="5001-10000">R$ 5.001 a R$ 10.000</SelectItem>
                        <SelectItem value="10001-20000">R$ 10.001 a R$ 20.000</SelectItem>
                        <SelectItem value="acima-20000">Acima de R$ 20.000</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label htmlFor="demograficos">Outros dados demográficos (opcional)</Label>
                    <Textarea id="demograficos" placeholder="Ex: estado civil, escolaridade, etc." rows={2} />
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="comportamentos">
                <div className="space-y-4">
                  <h3 className="font-medium border-b pb-2 text-sm">Selecione os comportamentos relevantes:</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex items-center space-x-2 rounded border p-3 hover:bg-slate-50">
                      <Checkbox id="comportamento1" />
                      <Label htmlFor="comportamento1" className="cursor-pointer">Uso intenso de redes sociais</Label>
                    </div>
                    <div className="flex items-center space-x-2 rounded border p-3 hover:bg-slate-50">
                      <Checkbox id="comportamento2" />
                      <Label htmlFor="comportamento2" className="cursor-pointer">Compras online frequentes</Label>
                    </div>
                    <div className="flex items-center space-x-2 rounded border p-3 hover:bg-slate-50">
                      <Checkbox id="comportamento3" />
                      <Label htmlFor="comportamento3" className="cursor-pointer">Valoriza sustentabilidade</Label>
                    </div>
                    <div className="flex items-center space-x-2 rounded border p-3 hover:bg-slate-50">
                      <Checkbox id="comportamento4" />
                      <Label htmlFor="comportamento4" className="cursor-pointer">Busca por novidades</Label>
                    </div>
                    <div className="flex items-center space-x-2 rounded border p-3 hover:bg-slate-50">
                      <Checkbox id="comportamento5" />
                      <Label htmlFor="comportamento5" className="cursor-pointer">Preocupação com preço</Label>
                    </div>
                    <div className="flex items-center space-x-2 rounded border p-3 hover:bg-slate-50">
                      <Checkbox id="comportamento6" />
                      <Label htmlFor="comportamento6" className="cursor-pointer">Fidelidade a marcas</Label>
                    </div>
                    <div className="flex items-center space-x-2 rounded border p-3 hover:bg-slate-50">
                      <Checkbox id="comportamento7" />
                      <Label htmlFor="comportamento7" className="cursor-pointer">Busca por praticidade</Label>
                    </div>
                    <div className="flex items-center space-x-2 rounded border p-3 hover:bg-slate-50">
                      <Checkbox id="comportamento8" />
                      <Label htmlFor="comportamento8" className="cursor-pointer">Orientado a tecnologia</Label>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
            
            <div className="mt-6 flex justify-center">
              <Button type="submit" size="lg" disabled={loading}>
                {loading ? "Gerando..." : "Gerar Persona"}
              </Button>
            </div>
            
            {loading && (
              <div className="mt-6">
                <Progress value={progress} className="w-full" />
                <p className="text-center mt-2 text-sm text-gray-500">
                  {progress < 100 ? "Gerando persona..." : "Concluído!"}
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </form>
      
      {showResult && resultData && (
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="text-center">Persona Gerada</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-shrink-0 flex flex-col items-center">
                <img 
                  src={resultData.imageUrl} 
                  alt={resultData.name} 
                  className="w-40 h-40 object-cover rounded-full border-4 border-primary"
                />
                <h2 className="text-xl font-bold mt-3">{resultData.name}</h2>
                <p className="text-gray-500">{resultData.occupation}</p>
              </div>
              
              <div className="flex-grow">
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="demograficos">
                    <AccordionTrigger>Dados Demográficos</AccordionTrigger>
                    <AccordionContent>
                      <ul className="space-y-2">
                        <li><span className="font-medium">Idade:</span> {resultData.age} anos</li>
                        <li><span className="font-medium">Localização:</span> {resultData.location}</li>
                        <li><span className="font-medium">Faixa de Renda:</span> {resultData.income}</li>
                        <li><span className="font-medium">Educação:</span> {resultData.education}</li>
                        <li><span className="font-medium">Estado Civil:</span> {resultData.familyStatus}</li>
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                  
                  <AccordionItem value="personalidade">
                    <AccordionTrigger>Personalidade e Comportamentos</AccordionTrigger>
                    <AccordionContent>
                      <div className="mb-3">
                        <h3 className="font-medium mb-1">Traços de Personalidade:</h3>
                        <ul className="list-disc pl-5">
                          {resultData.personalityTraits.map((trait: string, i: number) => (
                            <li key={i}>{trait}</li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h3 className="font-medium mb-1">Comportamentos:</h3>
                        <ul className="list-disc pl-5">
                          {resultData.behaviors.map((behavior: string, i: number) => (
                            <li key={i}>{behavior}</li>
                          ))}
                        </ul>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                  
                  <AccordionItem value="objetivos">
                    <AccordionTrigger>Objetivos e Desafios</AccordionTrigger>
                    <AccordionContent>
                      <div className="mb-3">
                        <h3 className="font-medium mb-1">Objetivos:</h3>
                        <ul className="list-disc pl-5">
                          {resultData.goals.map((goal: string, i: number) => (
                            <li key={i}>{goal}</li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h3 className="font-medium mb-1">Desafios:</h3>
                        <ul className="list-disc pl-5">
                          {resultData.challenges.map((challenge: string, i: number) => (
                            <li key={i}>{challenge}</li>
                          ))}
                        </ul>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                  
                  <AccordionItem value="decisao">
                    <AccordionTrigger>Processo de Decisão</AccordionTrigger>
                    <AccordionContent>
                      <div className="mb-3">
                        <h3 className="font-medium mb-1">Fatores de Decisão:</h3>
                        <ul className="list-disc pl-5">
                          {resultData.decisionFactors.map((factor: string, i: number) => (
                            <li key={i}>{factor}</li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h3 className="font-medium mb-1">Canais Preferidos:</h3>
                        <ul className="list-disc pl-5">
                          {resultData.channels.map((channel: string, i: number) => (
                            <li key={i}>{channel}</li>
                          ))}
                        </ul>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>
            </div>
            
            <div className="flex justify-center mt-6">
              <Button variant="outline" type="button" onClick={() => window.print()}>
                Exportar PDF
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}