import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Loader2, ArrowLeft, TrendingUp, Users, Target } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

type BusinessType = 'e-commerce' | 'saas' | 'infoproduto' | 'consultoria' | 'afiliados' | 'marketplace' | 'aplicativos' | 'webinarios' | 'membros' | 'dropshipping' | 'outro';

type ConversionRates = {
  [key in BusinessType]: {
    leads: number;
    sales: number;
  };
};

type SalesFunnelStage = {
  title: string;
  strategy: string;
  budgetPercentage: number;
  channels: string[];
};

type StrategyData = {
  primaryObjective: string;
  secondaryObjectives: string[];
  salesFunnel: {
    tofu: SalesFunnelStage;
    mofu: SalesFunnelStage;
    bofu: SalesFunnelStage;
  };
};

type FormData = {
  businessType: BusinessType;
  businessName: string;
  budget: string;
  salesGoal: string;
  leadRate: string;
  saleRate: string;
  otherObjectives: string[];
  customObjective: string;
};

export default function SalesFunnel() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  const [formData, setFormData] = useState<FormData>({
    businessType: 'e-commerce',
    businessName: '',
    budget: '',
    salesGoal: '50',
    leadRate: '20.0',
    saleRate: '2.0',
    otherObjectives: [],
    customObjective: ''
  });

  const [projectionData, setProjectionData] = useState({
    visitors: 0,
    leads: 0,
    sales: 0
  });

  const [isLoading, setIsLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [strategyData, setStrategyData] = useState<StrategyData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const conversionRates: ConversionRates = {
    'e-commerce': { leads: 20.0, sales: 2.0 },
    'saas': { leads: 15.0, sales: 5.0 },
    'infoproduto': { leads: 30.0, sales: 4.0 },
    'consultoria': { leads: 25.0, sales: 10.0 },
    'afiliados': { leads: 17.5, sales: 2.5 },
    'marketplace': { leads: 11.5, sales: 2.0 },
    'aplicativos': { leads: 17.5, sales: 3.0 },
    'webinarios': { leads: 37.5, sales: 8.5 },
    'membros': { leads: 25.0, sales: 6.0 },
    'dropshipping': { leads: 17.5, sales: 2.0 },
    'outro': { leads: 10.0, sales: 5.0 }
  };

  const businessTypeOptions = [
    { value: 'e-commerce', label: 'E-commerce' },
    { value: 'saas', label: 'SaaS (Software as a Service)' },
    { value: 'infoproduto', label: 'Infoproduto (Cursos, E-books)' },
    { value: 'consultoria', label: 'Consultoria Online' },
    { value: 'afiliados', label: 'Marketing de Afiliados' },
    { value: 'marketplace', label: 'Marketplace' },
    { value: 'aplicativos', label: 'Aplicativos e Softwares' },
    { value: 'webinarios', label: 'Webinários e Eventos Online' },
    { value: 'membros', label: 'Membros/Assinaturas' },
    { value: 'dropshipping', label: 'Dropshipping' },
    { value: 'outro', label: 'Outro' }
  ];

  const objectiveOptions = [
    'Aumentar Reconhecimento da Marca',
    'Gerar Leads Qualificados',
    'Aumentar o Tráfego do Site',
    'Aumentar Engajamento nas Redes Sociais'
  ];

  // Update business details when type changes
  useEffect(() => {
    const rates = conversionRates[formData.businessType];
    const selectedOption = businessTypeOptions.find(opt => opt.value === formData.businessType);
    
    setFormData(prev => ({
      ...prev,
      businessName: formData.businessType === 'outro' ? '' : selectedOption?.label || '',
      leadRate: rates.leads.toFixed(1),
      saleRate: rates.sales.toFixed(1)
    }));
  }, [formData.businessType]);

  // Calculate funnel projection
  useEffect(() => {
    const salesGoal = parseFloat(formData.salesGoal) || 0;
    const leadRate = parseFloat(formData.leadRate) || 0;
    const saleRate = parseFloat(formData.saleRate) || 0;

    if (salesGoal > 0 && leadRate > 0 && saleRate > 0) {
      const leadsNeeded = Math.ceil(salesGoal / (saleRate / 100));
      const visitorsNeeded = Math.ceil(leadsNeeded / (leadRate / 100));

      setProjectionData({
        visitors: visitorsNeeded,
        leads: leadsNeeded,
        sales: salesGoal
      });
    }
  }, [formData.salesGoal, formData.leadRate, formData.saleRate]);

  const handleInputChange = (field: keyof FormData, value: string | string[]) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleObjectiveChange = (objective: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      otherObjectives: checked 
        ? [...prev.otherObjectives, objective]
        : prev.otherObjectives.filter(obj => obj !== objective)
    }));
  };

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('pt-BR').format(num);
  };

  const handleGenerateStrategy = async () => {
    // Validation
    if (!formData.budget || isNaN(Number(formData.budget)) || Number(formData.budget) <= 0) {
      setError("Por favor, insira um valor de orçamento válido.");
      return;
    }
    
    if (!formData.salesGoal || isNaN(Number(formData.salesGoal)) || Number(formData.salesGoal) <= 0) {
      setError("Por favor, insira uma meta de vendas válida.");
      return;
    }
    
    if (!formData.businessName.trim()) {
      setError("Por favor, defina o nome do seu negócio.");
      return;
    }

    setError(null);
    setIsLoading(true);
    setShowResults(true);

    try {
      const objectives = [...formData.otherObjectives];
      if (formData.customObjective.trim()) {
        objectives.push(formData.customObjective);
      }

      const prompt = `
        Como um especialista em marketing digital, crie uma estratégia completa com base nas seguintes informações:
        - Tipo de Negócio: ${formData.businessName}
        - Orçamento Total: R$ ${formData.budget}
        - Objetivo Principal: Gerar ${formData.salesGoal} vendas.
        - Outros Objetivos de Apoio: ${objectives.join(', ') || 'Nenhum'}
        - Taxas de Conversão do Negócio: ${formData.leadRate}% de Visitantes para Leads, e ${formData.saleRate}% de Leads para Vendas.

        A resposta DEVE ser um objeto JSON.
        Com base em TODOS os dados acima, defina um 'primaryObjective' (objetivo principal) claro e conciso.
        Defina de 2 a 3 'secondaryObjectives' (objetivos secundários).
        Estruture um 'salesFunnel' (funil de vendas) com as etapas Topo (ToFu), Meio (MoFu) e Fundo (BoFu). A alocação de verba deve ser inteligente e considerar as taxas de conversão do setor.
        Para cada etapa do funil, forneça:
        1. 'title': O nome da etapa.
        2. 'strategy': Uma descrição da estratégia para aquela etapa.
        3. 'budgetPercentage': A porcentagem do orçamento a ser alocada (soma deve ser 100).
        4. 'channels': Um array com os canais de marketing recomendados.
      `;

      const response = await fetch('/api/generate-content', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt })
      });

      if (!response.ok) {
        throw new Error('Falha na comunicação com a API');
      }

      const result = await response.json();

      if (result.content) {
        const strategyData = JSON.parse(result.content);
        setStrategyData(strategyData);
      } else {
        throw new Error("Resposta inválida da API");
      }

    } catch (error) {
      console.error("Erro ao gerar estratégia:", error);
      setError(`Não foi possível gerar a estratégia. Tente novamente.`);
    } finally {
      setIsLoading(false);
    }
  };

  const renderFunnelStage = (stage: SalesFunnelStage, stageKey: string, color: string) => {
    const totalBudget = parseFloat(formData.budget) || 0;
    const stageBudget = (totalBudget * (stage.budgetPercentage / 100)).toLocaleString('pt-BR', { 
      style: 'currency', 
      currency: 'BRL' 
    });

    return (
      <Card key={stageKey} className={`bg-white shadow-md border-t-4 ${color}`}>
        <CardContent className="p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-3">{stage.title}</h3>
          <div className="mb-4">
            <div className="flex justify-between items-center mb-1">
              <span className="text-sm font-medium text-gray-700">Orçamento: {stageBudget}</span>
              <span className="text-sm font-medium text-blue-700">{stage.budgetPercentage}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div 
                className="bg-blue-600 h-2.5 rounded-full" 
                style={{ width: `${stage.budgetPercentage}%` }}
              ></div>
            </div>
          </div>
          <div className="mb-4">
            <h4 className="font-semibold text-gray-700 mb-2">Estratégia:</h4>
            <p className="text-gray-600 text-sm">{stage.strategy}</p>
          </div>
          <div>
            <h4 className="font-semibold text-gray-700 mb-2">Canais Sugeridos:</h4>
            <div className="flex flex-wrap gap-2">
              {stage.channels.map((channel, index) => (
                <span 
                  key={index}
                  className="bg-gray-200 text-gray-800 text-xs font-medium px-2.5 py-1 rounded-full"
                >
                  {channel}
                </span>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <Button 
            variant="outline" 
            onClick={() => setLocation('/planning')}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar ao Canvas
          </Button>
          <h1 className="text-3xl font-bold text-gray-900">Gerador de Estratégia de Marketing Digital</h1>
        </div>
        
        <p className="text-lg text-gray-600 mb-8 text-center">
          Defina seus objetivos e estruture seu funil de vendas com base no seu negócio e orçamento.
        </p>

        {/* Form */}
        <Card className="bg-white shadow-lg mb-8">
          <CardContent className="p-6">
            <div className="grid md:grid-cols-3 gap-8">
              
              {/* Business Type */}
              <div>
                <Label htmlFor="business-type" className="text-xl font-semibold mb-4 text-gray-800">
                  1. Tipo de Negócio
                </Label>
                <Select 
                  value={formData.businessType} 
                  onValueChange={(value) => handleInputChange('businessType', value as BusinessType)}
                >
                  <SelectTrigger className="w-full mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {businessTypeOptions.map(option => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Budget */}
              <div>
                <Label className="text-xl font-semibold mb-4 text-gray-800">2. Orçamento</Label>
                <div className="relative mt-2">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">R$</span>
                  <Input 
                    type="number" 
                    placeholder="Ex: 5000"
                    value={formData.budget}
                    onChange={(e) => handleInputChange('budget', e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              {/* Sales Goal */}
              <div>
                <Label className="text-xl font-semibold mb-4 text-gray-800">3. Meta de Vendas</Label>
                <Input 
                  type="number" 
                  placeholder="Ex: 50"
                  value={formData.salesGoal}
                  onChange={(e) => handleInputChange('salesGoal', e.target.value)}
                  className="mt-2"
                />
              </div>

              {/* Business Details */}
              <div>
                <Label htmlFor="business-name" className="font-medium text-gray-700">Nome do Negócio</Label>
                <Input 
                  id="business-name"
                  value={formData.businessName}
                  onChange={(e) => handleInputChange('businessName', e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="lead-rate" className="font-medium text-gray-700">Taxa de Leads (%)</Label>
                <Input 
                  id="lead-rate"
                  type="number" 
                  step="0.1"
                  value={formData.leadRate}
                  onChange={(e) => handleInputChange('leadRate', e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="sale-rate" className="font-medium text-gray-700">Taxa de Vendas (%)</Label>
                <Input 
                  id="sale-rate"
                  type="number" 
                  step="0.1"
                  value={formData.saleRate}
                  onChange={(e) => handleInputChange('saleRate', e.target.value)}
                  className="mt-1"
                />
              </div>

              {/* Other Objectives */}
              <div className="md:col-span-3">
                <Label className="font-medium text-gray-700 mb-2 block">Outros objetivos de apoio</Label>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                  {objectiveOptions.map(objective => (
                    <div key={objective} className="flex items-center space-x-2">
                      <Checkbox 
                        checked={formData.otherObjectives.includes(objective)}
                        onCheckedChange={(checked) => handleObjectiveChange(objective, checked as boolean)}
                      />
                      <span className="text-sm text-gray-700">{objective.replace('Aumentar ', '')}</span>
                    </div>
                  ))}
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      checked={formData.customObjective.trim() !== ''}
                      onCheckedChange={(checked) => {
                        if (!checked) handleInputChange('customObjective', '');
                      }}
                    />
                    <span className="text-sm text-gray-700">Outro</span>
                  </div>
                </div>
                {formData.customObjective.trim() !== '' && (
                  <Input 
                    placeholder="Digite seu objetivo personalizado"
                    value={formData.customObjective}
                    onChange={(e) => handleInputChange('customObjective', e.target.value)}
                    className="mt-2 md:w-1/2"
                  />
                )}
              </div>
            </div>

            {/* Funnel Projection */}
            <div className="mt-8 pt-6 border-t">
              <h2 className="text-2xl font-bold text-gray-900 mb-2 text-center flex items-center justify-center gap-2">
                <TrendingUp className="h-6 w-6" />
                Projeção do Funil de Conversão
              </h2>
              <div className="text-center text-gray-600 mb-4">
                Taxas de conversão para <strong>{formData.businessName || "Negócio"}</strong>: 
                <strong> {formData.leadRate}%</strong> (Visitantes para Leads) e <strong> {formData.saleRate}%</strong> (Leads para Vendas).
              </div>
              
              <div className="flex justify-center items-end gap-4 h-64 mb-4">
                <div className="flex flex-col items-center justify-end text-white bg-blue-500 rounded-t-lg px-4 py-2" style={{ height: '100%' }}>
                  <div className="font-bold text-lg">{formatNumber(projectionData.visitors)}</div>
                  <div className="text-sm">Visitantes</div>
                </div>
                <div className="flex flex-col items-center justify-end text-white bg-green-500 rounded-t-lg px-4 py-2" style={{ height: `${projectionData.visitors > 0 ? (projectionData.leads / projectionData.visitors) * 100 : 0}%` }}>
                  <div className="font-bold text-lg">{formatNumber(projectionData.leads)}</div>
                  <div className="text-sm">Leads</div>
                </div>
                <div className="flex flex-col items-center justify-end text-white bg-red-500 rounded-t-lg px-4 py-2" style={{ height: `${projectionData.visitors > 0 ? (projectionData.sales / projectionData.visitors) * 100 : 0}%` }}>
                  <div className="font-bold text-lg">{formatNumber(projectionData.sales)}</div>
                  <div className="text-sm">Vendas</div>
                </div>
              </div>
            </div>

            {/* Generate Button */}
            <div className="mt-8 text-center">
              <Button 
                onClick={handleGenerateStrategy}
                disabled={isLoading}
                className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 text-lg"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Gerando Estratégia...
                  </>
                ) : (
                  "Gerar Estratégia com IA"
                )}
              </Button>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mt-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
                <strong className="font-bold">Erro!</strong>
                <span className="block sm:inline"> {error}</span>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Results */}
        {showResults && strategyData && (
          <div className="space-y-8">
            {/* Objectives */}
            <Card className="bg-white shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                  <Target className="h-6 w-6" />
                  Seus Objetivos Estratégicos
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-blue-500">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Objetivo Principal</h3>
                    <p className="text-gray-600">{strategyData.primaryObjective}</p>
                  </div>
                  <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-green-500 md:col-span-2">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Objetivos Secundários</h3>
                    <ul className="list-disc list-inside text-gray-600 space-y-1">
                      {strategyData.secondaryObjectives.map((obj, index) => (
                        <li key={index}>{obj}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Sales Funnel */}
            <Card className="bg-white shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                  <Users className="h-6 w-6" />
                  Funil de Vendas Sugerido pela IA
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6">
                  {renderFunnelStage(strategyData.salesFunnel.tofu, 'tofu', 'border-cyan-400')}
                  {renderFunnelStage(strategyData.salesFunnel.mofu, 'mofu', 'border-teal-400')}
                  {renderFunnelStage(strategyData.salesFunnel.bofu, 'bofu', 'border-emerald-400')}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}