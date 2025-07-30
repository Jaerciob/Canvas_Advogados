import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Target, Users, TrendingUp } from "lucide-react";

interface CompetitorData {
  name: string;
  price: number;
  quality: number;
  customerService: number;
  brandRecognition: number;
}

export default function CompetitorAnalysis() {
  const [businessName, setBusinessName] = useState("");
  const [businessIndustry, setBusinessIndustry] = useState("");
  const [competitors, setCompetitors] = useState<CompetitorData[]>([
    { name: "", price: 0, quality: 0, customerService: 0, brandRecognition: 0 },
    { name: "", price: 0, quality: 0, customerService: 0, brandRecognition: 0 },
    { name: "", price: 0, quality: 0, customerService: 0, brandRecognition: 0 }
  ]);
  const [additionalNotes, setAdditionalNotes] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<string>("");
  const { toast } = useToast();

  const updateCompetitor = (index: number, field: keyof CompetitorData, value: string | number) => {
    const newCompetitors = [...competitors];
    newCompetitors[index] = { ...newCompetitors[index], [field]: value };
    setCompetitors(newCompetitors);
  };

  const generateAnalysis = async () => {
    if (!businessName || !businessIndustry) {
      toast({
        title: "Informações obrigatórias",
        description: "Preencha o nome do negócio e o setor antes de gerar a análise.",
        variant: "destructive",
      });
      return;
    }

    setIsGenerating(true);
    try {
      // Simulate API call - in a real app, this would call your AI service
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const analysisText = `
# Análise Competitiva - ${businessName}

## Panorama do Setor
O setor ${businessIndustry} apresenta características específicas que influenciam diretamente o posicionamento competitivo.

## Análise dos Concorrentes
${competitors.map((comp, idx) => 
  comp.name ? `
### ${comp.name}
- **Preço**: ${comp.price}/5 - ${comp.price >= 4 ? 'Premium' : comp.price >= 3 ? 'Médio' : 'Econômico'}
- **Qualidade**: ${comp.quality}/5 - ${comp.quality >= 4 ? 'Excelente' : comp.quality >= 3 ? 'Boa' : 'Básica'}
- **Atendimento**: ${comp.customerService}/5 - ${comp.customerService >= 4 ? 'Superior' : comp.customerService >= 3 ? 'Adequado' : 'Limitado'}
- **Marca**: ${comp.brandRecognition}/5 - ${comp.brandRecognition >= 4 ? 'Forte' : comp.brandRecognition >= 3 ? 'Moderada' : 'Fraca'}
` : ''
).join('')}

## Recomendações Estratégicas
1. **Diferenciação**: Identifique lacunas no mercado onde você pode se destacar
2. **Posicionamento**: Defina sua proposta de valor única
3. **Vantagem Competitiva**: Explore seus pontos fortes em relação aos concorrentes

${additionalNotes ? `## Observações Adicionais\n${additionalNotes}` : ''}
      `;
      
      setAnalysisResult(analysisText);
      
      toast({
        title: "Análise gerada com sucesso!",
        description: "Sua análise competitiva foi criada.",
      });
    } catch (error) {
      toast({
        title: "Erro ao gerar análise",
        description: "Tente novamente em alguns instantes.",
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const ratingOptions = [
    { value: "0", label: "Sem informação" },
    { value: "1", label: "1 - Muito inferior" },
    { value: "2", label: "2 - Inferior" },
    { value: "3", label: "3 - Na média" },
    { value: "4", label: "4 - Superior" },
    { value: "5", label: "5 - Muito superior" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Target className="h-8 w-8 text-blue-600" />
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
              Análise Competitiva
            </h1>
          </div>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Compare seu negócio com os concorrentes e identifique oportunidades estratégicas
          </p>
        </div>

        <div className="grid gap-6">
          {/* Business Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Informações do Negócio
              </CardTitle>
              <CardDescription>
                Defina as informações básicas do seu negócio
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="business-name">Nome do Negócio</Label>
                  <Input
                    id="business-name"
                    placeholder="Digite o nome do seu negócio"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="business-industry">Setor/Indústria</Label>
                  <Input
                    id="business-industry"
                    placeholder="Ex: Tecnologia, Varejo, Saúde"
                    value={businessIndustry}
                    onChange={(e) => setBusinessIndustry(e.target.value)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Competitor Analysis */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Matriz de Comparação Competitiva
              </CardTitle>
              <CardDescription>
                Avalie seus principais concorrentes nos critérios abaixo
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-gray-300 dark:border-gray-600">
                  <thead>
                    <tr className="bg-gray-50 dark:bg-gray-700">
                      <th className="border border-gray-300 dark:border-gray-600 p-3 text-left">Critério</th>
                      <th className="border border-gray-300 dark:border-gray-600 p-3 text-left">Seu Negócio</th>
                      {competitors.map((_, idx) => (
                        <th key={idx} className="border border-gray-300 dark:border-gray-600 p-3 text-left">
                          <Input
                            placeholder={`Concorrente ${idx + 1}`}
                            value={competitors[idx].name}
                            onChange={(e) => updateCompetitor(idx, 'name', e.target.value)}
                            className="min-w-[150px]"
                          />
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-gray-300 dark:border-gray-600 p-3 font-medium">Preço</td>
                      <td className="border border-gray-300 dark:border-gray-600 p-3">
                        <Select defaultValue="4">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {ratingOptions.map(option => (
                              <SelectItem key={option.value} value={option.value}>
                                {option.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </td>
                      {competitors.map((_, idx) => (
                        <td key={idx} className="border border-gray-300 dark:border-gray-600 p-3">
                          <Select 
                            value={competitors[idx].price.toString()}
                            onValueChange={(value) => updateCompetitor(idx, 'price', parseInt(value))}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {ratingOptions.map(option => (
                                <SelectItem key={option.value} value={option.value}>
                                  {option.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="border border-gray-300 dark:border-gray-600 p-3 font-medium">Qualidade</td>
                      <td className="border border-gray-300 dark:border-gray-600 p-3">
                        <Select defaultValue="4">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {ratingOptions.map(option => (
                              <SelectItem key={option.value} value={option.value}>
                                {option.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </td>
                      {competitors.map((_, idx) => (
                        <td key={idx} className="border border-gray-300 dark:border-gray-600 p-3">
                          <Select 
                            value={competitors[idx].quality.toString()}
                            onValueChange={(value) => updateCompetitor(idx, 'quality', parseInt(value))}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {ratingOptions.map(option => (
                                <SelectItem key={option.value} value={option.value}>
                                  {option.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="border border-gray-300 dark:border-gray-600 p-3 font-medium">Atendimento ao Cliente</td>
                      <td className="border border-gray-300 dark:border-gray-600 p-3">
                        <Select defaultValue="4">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {ratingOptions.map(option => (
                              <SelectItem key={option.value} value={option.value}>
                                {option.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </td>
                      {competitors.map((_, idx) => (
                        <td key={idx} className="border border-gray-300 dark:border-gray-600 p-3">
                          <Select 
                            value={competitors[idx].customerService.toString()}
                            onValueChange={(value) => updateCompetitor(idx, 'customerService', parseInt(value))}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {ratingOptions.map(option => (
                                <SelectItem key={option.value} value={option.value}>
                                  {option.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="border border-gray-300 dark:border-gray-600 p-3 font-medium">Reconhecimento da Marca</td>
                      <td className="border border-gray-300 dark:border-gray-600 p-3">
                        <Select defaultValue="3">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {ratingOptions.map(option => (
                              <SelectItem key={option.value} value={option.value}>
                                {option.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </td>
                      {competitors.map((_, idx) => (
                        <td key={idx} className="border border-gray-300 dark:border-gray-600 p-3">
                          <Select 
                            value={competitors[idx].brandRecognition.toString()}
                            onValueChange={(value) => updateCompetitor(idx, 'brandRecognition', parseInt(value))}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {ratingOptions.map(option => (
                                <SelectItem key={option.value} value={option.value}>
                                  {option.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="mt-6 space-y-2">
                <Label htmlFor="additional-notes">Observações Adicionais (Opcional)</Label>
                <Textarea
                  id="additional-notes"
                  placeholder="Inclua aqui informações relevantes adicionais sobre seu negócio ou sobre os concorrentes..."
                  value={additionalNotes}
                  onChange={(e) => setAdditionalNotes(e.target.value)}
                  rows={4}
                />
              </div>

              <div className="mt-6">
                <Button
                  onClick={generateAnalysis}
                  disabled={isGenerating || !businessName || !businessIndustry}
                  className="w-full"
                  size="lg"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Gerando análise...
                    </>
                  ) : (
                    'Gerar Análise Competitiva'
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Analysis Results */}
          {analysisResult && (
            <Card>
              <CardHeader>
                <CardTitle>Resultado da Análise</CardTitle>
                <CardDescription>
                  Insights e recomendações baseados na comparação competitiva
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="prose dark:prose-invert max-w-none">
                  <pre className="whitespace-pre-wrap text-sm bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                    {analysisResult}
                  </pre>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}