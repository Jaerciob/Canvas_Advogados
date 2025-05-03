import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { 
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useMarketingPlan } from "@/hooks/use-marketing-plan";
import { Evaluation } from "@shared/schema";
import { nanoid } from "nanoid";
import { 
  ArrowLeft, 
  Save,
  PlusCircle,
  Trash,
  BarChart4,
  LineChart,
  PieChart,
  Download,
  Activity,
  FileText,
} from "lucide-react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip, 
  ResponsiveContainer,
  Legend,
} from 'recharts';
import SocialMediaAnalytics from "./SocialMediaAnalytics";
import { exportToPdf } from "@/utils/pdf-export";

type EvaluationSectionProps = {
  onPrevStep: () => void;
  onComplete: () => void;
};

type Metric = {
  id: string;
  name: string;
  target: string;
  actual: string;
};

export default function EvaluationSection({ onPrevStep, onComplete }: EvaluationSectionProps) {
  const { toast } = useToast();
  const { marketingPlan, updateEvaluation, isPlanLoading } = useMarketingPlan();
  
  const [evaluation, setEvaluation] = useState<Evaluation>({
    metrics: [],
    insights: "",
    nextSteps: "",
  });
  
  const [newMetric, setNewMetric] = useState<Metric>({
    id: nanoid(),
    name: "",
    target: "",
    actual: "",
  });

  useEffect(() => {
    if (marketingPlan?.evaluation && !isPlanLoading) {
      setEvaluation(marketingPlan.evaluation);
    }
  }, [marketingPlan, isPlanLoading]);

  const handleAddMetric = () => {
    if (!newMetric.name || !newMetric.target) return;
    
    setEvaluation(prev => ({
      ...prev,
      metrics: [...(prev.metrics || []), newMetric],
    }));
    
    setNewMetric({
      id: nanoid(),
      name: "",
      target: "",
      actual: "",
    });
  };

  const handleRemoveMetric = (id: string) => {
    setEvaluation(prev => ({
      ...prev,
      metrics: prev.metrics?.filter(metric => metric.id !== id) || [],
    }));
  };

  const handleUpdateMetric = (id: string, field: keyof Metric, value: string) => {
    setEvaluation(prev => ({
      ...prev,
      metrics: prev.metrics?.map(metric => 
        metric.id === id ? { ...metric, [field]: value } : metric
      ) || [],
    }));
  };

  const handleNewMetricChange = (field: keyof Metric, value: string) => {
    setNewMetric(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleTextChange = (field: 'insights' | 'nextSteps', value: string) => {
    setEvaluation(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSaveEvaluation = async () => {
    try {
      await updateEvaluation(evaluation);
      
      toast({
        title: "Avaliação salva!",
        description: "Sua avaliação foi salva com sucesso.",
      });
    } catch (error) {
      toast({
        title: "Erro ao salvar",
        description: "Ocorreu um erro ao salvar a avaliação.",
        variant: "destructive",
      });
    }
  };

  const getChartData = () => {
    return evaluation.metrics?.filter(metric => metric.actual).map(metric => ({
      name: metric.name,
      target: parseFloat(metric.target) || 0,
      actual: parseFloat(metric.actual || "0") || 0,
    })) || [];
  };

  const chartData = getChartData();

  const getCompletionPercentage = () => {
    const metrics = evaluation.metrics || [];
    if (metrics.length === 0) return { percentage: 0, status: 'neutral' };
    
    let metricsAchieved = 0;
    let totalMetrics = 0;
    
    metrics.forEach(metric => {
      if (metric.actual) {
        totalMetrics++;
        const actual = parseFloat(metric.actual);
        const target = parseFloat(metric.target);
        
        if (!isNaN(actual) && !isNaN(target) && actual >= target) {
          metricsAchieved++;
        }
      }
    });
    
    if (totalMetrics === 0) return { percentage: 0, status: 'neutral' };
    
    const percentage = Math.round((metricsAchieved / totalMetrics) * 100);
    
    let status = 'neutral';
    if (percentage >= 75) status = 'good';
    else if (percentage >= 40) status = 'medium';
    else status = 'poor';
    
    return { percentage, status };
  };

  const { percentage, status } = getCompletionPercentage();

  const handleExportPdf = () => {
    exportToPdf(
      "evaluation-report",
      `Relatório de Avaliação - ${new Date().toLocaleDateString()}`
    );
    
    toast({
      title: "PDF gerado com sucesso!",
      description: "Seu relatório foi exportado como PDF.",
    });
  };

  const handleFinish = async () => {
    await handleSaveEvaluation();
    onComplete();
    
    toast({
      title: "Estratégia finalizada!",
      description: "Sua estratégia de marketing digital foi concluída com sucesso.",
    });
  };

  return (
    <div className="mb-8" id="evaluation-report">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-neutral-800">
          4. Avaliação dos Resultados
        </h2>
        <div className="flex space-x-2">
          <Button 
            variant="outline" 
            className="flex items-center gap-2"
            onClick={handleExportPdf}
          >
            <Download className="h-5 w-5" />
            Exportar Relatório
          </Button>
          <Button 
            variant="outline" 
            className="flex items-center gap-2"
            onClick={handleSaveEvaluation}
          >
            <Save className="h-5 w-5" />
            Salvar Avaliação
          </Button>
        </div>
      </div>
      
      <div className="bg-white shadow-sm rounded-lg p-6 mb-6">
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 bg-primary bg-opacity-10 rounded-md p-4">
            <h3 className="font-medium text-primary mb-2">Sobre esta etapa</h3>
            <p className="text-sm text-neutral-600">
              Na fase de avaliação, você analisa os resultados das suas campanhas, 
              compara com os objetivos definidos e extrai insights para melhorar 
              suas estratégias futuras.
            </p>
          </div>
          
          <div className="flex-1">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Desempenho Geral</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between space-x-4">
                  <div className="text-center flex-1">
                    <div className="text-3xl font-bold">
                      {evaluation.metrics?.length || 0}
                    </div>
                    <div className="text-xs text-neutral-500">Métricas Definidas</div>
                  </div>
                  <div className="h-16 border-r border-neutral-200"></div>
                  <div className="text-center flex-1">
                    <div className={`text-3xl font-bold ${
                      status === 'good' ? 'text-accent' : 
                      status === 'medium' ? 'text-primary' : 
                      status === 'poor' ? 'text-secondary' : 'text-neutral-800'
                    }`}>
                      {percentage}%
                    </div>
                    <div className="text-xs text-neutral-500">Metas Alcançadas</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
        
        <Tabs defaultValue="metrics" className="w-full">
          <TabsList className="grid grid-cols-4 mb-6">
            <TabsTrigger value="metrics" className="flex items-center gap-2">
              <BarChart4 className="h-4 w-4" />
              Métricas
            </TabsTrigger>
            <TabsTrigger value="charts" className="flex items-center gap-2">
              <LineChart className="h-4 w-4" />
              Gráficos
            </TabsTrigger>
            <TabsTrigger value="analytics" className="flex items-center gap-2">
              <Activity className="h-4 w-4" />
              Redes Sociais
            </TabsTrigger>
            <TabsTrigger value="insights" className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Insights
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="metrics" className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-neutral-800">Métricas e Resultados</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div className="col-span-1">
                  <Label htmlFor="new-metric-name">Nome da Métrica</Label>
                  <Input
                    id="new-metric-name"
                    value={newMetric.name}
                    onChange={(e) => handleNewMetricChange("name", e.target.value)}
                    placeholder="Ex: Taxa de conversão"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="new-metric-target">Meta</Label>
                  <Input
                    id="new-metric-target"
                    value={newMetric.target}
                    onChange={(e) => handleNewMetricChange("target", e.target.value)}
                    placeholder="Ex: 5%"
                    className="mt-1"
                  />
                </div>
                <div className="flex items-end">
                  <Button 
                    onClick={handleAddMetric}
                    disabled={!newMetric.name || !newMetric.target}
                    className="h-10 w-full"
                  >
                    <PlusCircle className="h-4 w-4 mr-2" />
                    Adicionar Métrica
                  </Button>
                </div>
              </div>
              
              {evaluation.metrics && evaluation.metrics.length > 0 ? (
                <div className="border border-neutral-200 rounded-md overflow-hidden">
                  <table className="min-w-full divide-y divide-neutral-200">
                    <thead className="bg-neutral-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                          Métrica
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                          Meta
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                          Resultado
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-neutral-500 uppercase tracking-wider">
                          Ações
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-neutral-200">
                      {evaluation.metrics.map((metric) => {
                        const target = parseFloat(metric.target);
                        const actual = parseFloat(metric.actual || "0");
                        let status = "neutral";
                        
                        if (metric.actual) {
                          if (!isNaN(target) && !isNaN(actual)) {
                            if (actual >= target) status = "success";
                            else if (actual >= target * 0.8) status = "warning";
                            else status = "error";
                          }
                        }
                        
                        return (
                          <tr key={metric.id}>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-800">
                              {metric.name}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-800">
                              {metric.target}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm">
                              <Input
                                value={metric.actual || ""}
                                onChange={(e) => handleUpdateMetric(metric.id, "actual", e.target.value)}
                                placeholder="Resultado atual"
                                className="h-8"
                              />
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              {metric.actual ? (
                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                  status === "success" ? "bg-green-100 text-green-800" : 
                                  status === "warning" ? "bg-yellow-100 text-yellow-800" : 
                                  status === "error" ? "bg-red-100 text-red-800" :
                                  "bg-neutral-100 text-neutral-800"
                                }`}>
                                  {status === "success" ? "Alcançada" : 
                                  status === "warning" ? "Parcial" : 
                                  status === "error" ? "Não alcançada" :
                                  "Indefinido"}
                                </span>
                              ) : (
                                <span className="text-neutral-400 text-xs italic">
                                  Aguardando resultado
                                </span>
                              )}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleRemoveMetric(metric.id)}
                                className="text-red-500 hover:text-red-700"
                              >
                                <Trash className="h-4 w-4" />
                              </Button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center p-8 border border-dashed border-neutral-200 rounded-lg">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-neutral-100">
                    <BarChart4 className="h-6 w-6 text-neutral-400" />
                  </div>
                  <h3 className="mt-4 text-sm font-medium text-neutral-900">Nenhuma métrica adicionada</h3>
                  <p className="mt-2 text-sm text-neutral-500">
                    Adicione métricas para acompanhar os resultados das suas campanhas.
                  </p>
                </div>
              )}
            </div>
          </TabsContent>
          
          <TabsContent value="charts" className="space-y-6">
            <div>
              <h3 className="text-lg font-medium text-neutral-800 mb-4">Visualização dos Resultados</h3>
              
              {chartData.length > 0 ? (
                <div className="border border-neutral-200 p-4 rounded-md">
                  <h4 className="text-sm font-medium text-neutral-600 mb-4">Metas vs. Resultados</h4>
                  <div className="h-80 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart 
                        data={chartData}
                        margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <RechartsTooltip />
                        <Legend />
                        <Bar dataKey="target" name="Meta" fill="#4D94FF" />
                        <Bar dataKey="actual" name="Resultado" fill="#00C07F" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              ) : (
                <div className="text-center p-8 border border-dashed border-neutral-200 rounded-lg">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-neutral-100">
                    <LineChart className="h-6 w-6 text-neutral-400" />
                  </div>
                  <h3 className="mt-4 text-sm font-medium text-neutral-900">Nenhum dado disponível</h3>
                  <p className="mt-2 text-sm text-neutral-500">
                    Adicione métricas com resultados para visualizar os gráficos.
                  </p>
                </div>
              )}
            </div>
          </TabsContent>
          
          <TabsContent value="analytics" className="space-y-6">
            <SocialMediaAnalytics />
          </TabsContent>
          
          <TabsContent value="insights" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-medium text-neutral-800 mb-3">Insights</h3>
                <Textarea
                  value={evaluation.insights || ""}
                  onChange={(e) => handleTextChange("insights", e.target.value)}
                  placeholder="Quais conclusões você pode tirar dos resultados obtidos? O que funcionou bem e o que precisa ser melhorado?"
                  className="min-h-[200px]"
                />
              </div>
              
              <div>
                <h3 className="text-lg font-medium text-neutral-800 mb-3">Próximos Passos</h3>
                <Textarea
                  value={evaluation.nextSteps || ""}
                  onChange={(e) => handleTextChange("nextSteps", e.target.value)}
                  placeholder="Com base nos resultados, quais serão os próximos passos para sua estratégia de marketing digital?"
                  className="min-h-[200px]"
                />
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
      
      <div className="flex justify-between mt-8">
        <Button 
          variant="outline" 
          className="flex items-center gap-2"
          onClick={onPrevStep}
        >
          <ArrowLeft className="h-5 w-5" />
          Voltar para Implantação
        </Button>
        <Button 
          className="flex items-center gap-2 bg-accent hover:bg-accent-dark"
          onClick={handleFinish}
        >
          Finalizar Estratégia
        </Button>
      </div>
    </div>
  );
}
