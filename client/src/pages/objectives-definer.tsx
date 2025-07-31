import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { ChevronLeft, ChevronRight, Download, RotateCcw, Home } from "lucide-react";
import { Link } from "wouter";

interface UserData {
  objetivoPrincipal?: string;
  outroObjetivo?: string;
  tipoPublico?: string;
  faixasEtarias?: string[];
  regiao?: string;
  metricas?: string[];
  prazoResultados?: string;
  prazoObjetivo?: string;
  orcamento?: string;
  canais?: string[];
  diferencial?: string;
}

export default function ObjectivesDefiner() {
  const [currentStep, setCurrentStep] = useState(0);
  const totalSteps = 7;
  const [userData, setUserData] = useState<UserData>({});
  const [showOtherObjective, setShowOtherObjective] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);
  const [showSummary, setShowSummary] = useState(false);
  const [selectedMetrics, setSelectedMetrics] = useState<string[]>([]);
  const [selectedChannels, setSelectedChannels] = useState<string[]>([]);
  const [selectedAgeRanges, setSelectedAgeRanges] = useState<string[]>([]);
  const [errors, setErrors] = useState<string>("");

  useEffect(() => {
    // Carregar dados salvos se existirem
    const savedData = localStorage.getItem('objectivesDefinierData');
    if (savedData) {
      setUserData(JSON.parse(savedData));
    }
  }, []);

  const saveData = () => {
    localStorage.setItem('objectivesDefinierData', JSON.stringify(userData));
  };

  const validateStep = (step: number): boolean => {
    setErrors("");
    
    switch (step) {
      case 1:
        if (!userData.objetivoPrincipal) {
          setErrors("Por favor, selecione um objetivo principal.");
          return false;
        }
        if (userData.objetivoPrincipal === "outro" && !userData.outroObjetivo) {
          setErrors("Por favor, descreva seu objetivo específico.");
          return false;
        }
        break;
      case 2:
        if (!userData.tipoPublico || selectedAgeRanges.length === 0 || !userData.regiao) {
          setErrors("Por favor, complete todas as informações do público-alvo.");
          return false;
        }
        break;
      case 3:
        if (selectedMetrics.length === 0) {
          setErrors("Por favor, selecione pelo menos uma métrica importante.");
          return false;
        }
        break;
      case 4:
        if (!userData.prazoResultados || !userData.prazoObjetivo) {
          setErrors("Por favor, selecione ambos os prazos.");
          return false;
        }
        break;
      case 5:
        if (!userData.orcamento) {
          setErrors("Por favor, selecione uma faixa de orçamento.");
          return false;
        }
        break;
      case 6:
        if (selectedChannels.length === 0) {
          setErrors("Por favor, selecione pelo menos um canal de marketing.");
          return false;
        }
        break;
      case 7:
        if (!userData.diferencial) {
          setErrors("Por favor, descreva o diferencial do seu negócio.");
          return false;
        }
        break;
    }
    return true;
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setUserData(prev => ({ 
        ...prev, 
        faixasEtarias: selectedAgeRanges,
        metricas: selectedMetrics,
        canais: selectedChannels 
      }));
      
      if (currentStep < totalSteps) {
        setCurrentStep(currentStep + 1);
      } else {
        finishApp();
      }
      saveData();
    }
  };

  const previousStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const startApp = () => {
    setShowWelcome(false);
    setCurrentStep(1);
  };

  const finishApp = () => {
    setShowSummary(true);
    saveData();
  };

  const restartApp = () => {
    setUserData({});
    setSelectedMetrics([]);
    setSelectedChannels([]);
    setSelectedAgeRanges([]);
    setCurrentStep(0);
    setShowWelcome(true);
    setShowSummary(false);
    setShowOtherObjective(false);
    localStorage.removeItem('objectivesDefinierData');
  };

  const downloadSummary = () => {
    window.print();
  };

  const handleMetricChange = (metric: string, checked: boolean) => {
    if (checked && selectedMetrics.length < 3) {
      setSelectedMetrics([...selectedMetrics, metric]);
    } else if (!checked) {
      setSelectedMetrics(selectedMetrics.filter(m => m !== metric));
    }
  };

  const handleChannelChange = (channel: string, checked: boolean) => {
    if (checked && selectedChannels.length < 4) {
      setSelectedChannels([...selectedChannels, channel]);
    } else if (!checked) {
      setSelectedChannels(selectedChannels.filter(c => c !== channel));
    }
  };

  const handleAgeRangeChange = (range: string, checked: boolean) => {
    if (checked) {
      setSelectedAgeRanges([...selectedAgeRanges, range]);
    } else {
      setSelectedAgeRanges(selectedAgeRanges.filter(r => r !== range));
    }
  };

  const progressPercentage = (currentStep / totalSteps) * 100;

  if (showWelcome) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center p-4">
        <Card className="max-w-2xl w-full p-8 text-center">
          <div className="mb-6">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              📈 Definidor de Objetivos de Marketing Digital
            </h1>
            <p className="text-lg text-gray-600">
              Descubra como criar uma estratégia de marketing digital eficaz para o seu negócio em apenas 7 passos simples.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="flex flex-col items-center">
              <span className="text-3xl mb-2">🎯</span>
              <span className="font-medium">Objetivos claros e mensuráveis</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-3xl mb-2">📊</span>
              <span className="font-medium">Métricas personalizadas</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-3xl mb-2">💡</span>
              <span className="font-medium">Recomendações práticas</span>
            </div>
          </div>
          
          <Button onClick={startApp} size="lg" className="px-8 py-3 text-lg">
            Começar Agora
          </Button>
          
          <div className="mt-6">
            <Link href="/">
              <Button variant="outline" className="flex items-center gap-2">
                <Home className="h-4 w-4" />
                Voltar ao Canvas
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    );
  }

  if (showSummary) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-4">
        <div className="max-w-4xl mx-auto">
          <Card className="p-8">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                🎉 Resumo dos Seus Objetivos de Marketing Digital
              </h1>
              <p className="text-gray-600">
                Aqui está o seu plano personalizado baseado nas suas respostas
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-lg mb-2">Objetivo Principal:</h3>
                <p className="text-gray-700">
                  {userData.objetivoPrincipal === "outro" ? userData.outroObjetivo : userData.objetivoPrincipal}
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">Público-Alvo:</h3>
                <p className="text-gray-700">
                  Tipo: {userData.tipoPublico}<br/>
                  Faixa Etária: {selectedAgeRanges.join(", ")}<br/>
                  Região: {userData.regiao}
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">Métricas Importantes:</h3>
                <p className="text-gray-700">{selectedMetrics.join(", ")}</p>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">Prazos:</h3>
                <p className="text-gray-700">
                  Primeiros resultados: {userData.prazoResultados}<br/>
                  Objetivo principal: {userData.prazoObjetivo}
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">Orçamento:</h3>
                <p className="text-gray-700">{userData.orcamento}</p>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">Canais de Marketing:</h3>
                <p className="text-gray-700">{selectedChannels.join(", ")}</p>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">Diferencial:</h3>
                <p className="text-gray-700">{userData.diferencial}</p>
              </div>
            </div>

            <div className="flex justify-center gap-4 mt-8">
              <Button onClick={downloadSummary} className="flex items-center gap-2">
                <Download className="h-4 w-4" />
                Baixar Resumo
              </Button>
              <Button onClick={restartApp} variant="outline" className="flex items-center gap-2">
                <RotateCcw className="h-4 w-4" />
                Recomeçar
              </Button>
              <Link href="/">
                <Button variant="outline" className="flex items-center gap-2">
                  <Home className="h-4 w-4" />
                  Voltar ao Canvas
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header com progresso */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <Link href="/">
              <Button variant="outline" size="sm" className="flex items-center gap-2">
                <Home className="h-4 w-4" />
                Voltar ao Canvas
              </Button>
            </Link>
            <div className="text-sm text-gray-600">
              Etapa {currentStep} de {totalSteps}
            </div>
          </div>
          <Progress value={progressPercentage} className="h-2" />
        </div>

        <Card className="p-8">
          {errors && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-md text-red-700">
              {errors}
            </div>
          )}

          {/* Etapa 1: Objetivo Principal */}
          {currentStep === 1 && (
            <div>
              <h2 className="text-2xl font-bold mb-4">🎯 Qual é o seu objetivo principal com marketing digital?</h2>
              <p className="text-gray-600 mb-6">Escolha o objetivo que melhor representa o que você deseja alcançar:</p>
              
              <RadioGroup 
                value={userData.objetivoPrincipal} 
                onValueChange={(value) => {
                  setUserData({...userData, objetivoPrincipal: value});
                  setShowOtherObjective(value === "outro");
                }}
                className="space-y-4"
              >
                <div className="flex items-start space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                  <RadioGroupItem value="Aumentar vendas online" id="vendas" className="mt-1" />
                  <div className="flex-1">
                    <Label htmlFor="vendas" className="font-medium">Aumentar vendas online</Label>
                    <p className="text-sm text-gray-600">Foco em conversões e receita</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                  <RadioGroupItem value="Gerar mais leads qualificados" id="leads" className="mt-1" />
                  <div className="flex-1">
                    <Label htmlFor="leads" className="font-medium">Gerar mais leads qualificados</Label>
                    <p className="text-sm text-gray-600">Capturar potenciais clientes interessados</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                  <RadioGroupItem value="Melhorar reconhecimento da marca" id="marca" className="mt-1" />
                  <div className="flex-1">
                    <Label htmlFor="marca" className="font-medium">Melhorar reconhecimento da marca</Label>
                    <p className="text-sm text-gray-600">Aumentar visibilidade e awareness</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                  <RadioGroupItem value="Aumentar engajamento nas redes sociais" id="engajamento" className="mt-1" />
                  <div className="flex-1">
                    <Label htmlFor="engajamento" className="font-medium">Aumentar engajamento nas redes sociais</Label>
                    <p className="text-sm text-gray-600">Mais interações e comunidade ativa</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                  <RadioGroupItem value="Fidelizar clientes existentes" id="fidelizar" className="mt-1" />
                  <div className="flex-1">
                    <Label htmlFor="fidelizar" className="font-medium">Fidelizar clientes existentes</Label>
                    <p className="text-sm text-gray-600">Manter e fortalecer relacionamentos</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                  <RadioGroupItem value="Expandir para novos mercados" id="expandir" className="mt-1" />
                  <div className="flex-1">
                    <Label htmlFor="expandir" className="font-medium">Expandir para novos mercados</Label>
                    <p className="text-sm text-gray-600">Alcançar novos públicos e regiões</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                  <RadioGroupItem value="outro" id="outro" className="mt-1" />
                  <div className="flex-1">
                    <Label htmlFor="outro" className="font-medium">Outro objetivo</Label>
                    <p className="text-sm text-gray-600">Especifique seu objetivo personalizado</p>
                  </div>
                </div>
              </RadioGroup>

              {showOtherObjective && (
                <div className="mt-4">
                  <Input
                    placeholder="Descreva seu objetivo específico..."
                    value={userData.outroObjetivo || ""}
                    onChange={(e) => setUserData({...userData, outroObjetivo: e.target.value})}
                  />
                </div>
              )}
            </div>
          )}

          {/* Etapa 2: Público-Alvo */}
          {currentStep === 2 && (
            <div>
              <h2 className="text-2xl font-bold mb-4">👥 Quem é o seu público-alvo principal?</h2>
              <p className="text-gray-600 mb-6">Identifique o tipo de público que deseja atingir:</p>
              
              <div className="space-y-6">
                <div>
                  <h3 className="font-medium mb-3">Tipo de Público:</h3>
                  <RadioGroup 
                    value={userData.tipoPublico} 
                    onValueChange={(value) => setUserData({...userData, tipoPublico: value})}
                    className="space-y-2"
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="Empresas (B2B)" id="b2b" />
                      <Label htmlFor="b2b">Empresas (B2B) - Vendas para outras empresas</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="Consumidores finais (B2C)" id="b2c" />
                      <Label htmlFor="b2c">Consumidores finais (B2C) - Vendas diretas ao consumidor</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="Ambos (B2B e B2C)" id="ambos" />
                      <Label htmlFor="ambos">Ambos (B2B e B2C) - Atendimento a empresas e consumidores</Label>
                    </div>
                  </RadioGroup>
                </div>

                <div>
                  <h3 className="font-medium mb-3">Faixa Etária do Público (selecione todas que se aplicam):</h3>
                  <div className="space-y-2">
                    {["18-25 anos", "26-35 anos", "36-45 anos", "46-55 anos", "55+ anos"].map((range) => (
                      <div key={range} className="flex items-center space-x-2">
                        <Checkbox
                          id={range}
                          checked={selectedAgeRanges.includes(range)}
                          onCheckedChange={(checked) => handleAgeRangeChange(range, checked as boolean)}
                        />
                        <Label htmlFor={range}>{range}</Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-medium mb-3">Região de Atuação:</h3>
                  <RadioGroup 
                    value={userData.regiao} 
                    onValueChange={(value) => setUserData({...userData, regiao: value})}
                    className="space-y-2"
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="Local/Regional" id="local" />
                      <Label htmlFor="local">Local/Regional</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="Nacional" id="nacional" />
                      <Label htmlFor="nacional">Nacional</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="Internacional" id="internacional" />
                      <Label htmlFor="internacional">Internacional</Label>
                    </div>
                  </RadioGroup>
                </div>
              </div>
            </div>
          )}

          {/* Etapa 3: Métricas */}
          {currentStep === 3 && (
            <div>
              <h2 className="text-2xl font-bold mb-4">📊 Quais métricas são mais importantes para você?</h2>
              <p className="text-gray-600 mb-2">Selecione até 3 métricas que melhor avaliarão seu sucesso:</p>
              <p className="text-sm text-blue-600 mb-6">{selectedMetrics.length}/3 selecionadas</p>
              
              <div className="space-y-4">
                {[
                  { name: "ROI (Retorno sobre Investimento)", desc: "Quanto lucro cada real investido gera" },
                  { name: "Número de leads gerados", desc: "Quantidade de potenciais clientes captados" },
                  { name: "Taxa de conversão", desc: "Percentual de visitantes que se tornam clientes" },
                  { name: "Tráfego do site", desc: "Número de visitantes no seu site" },
                  { name: "Engajamento nas redes sociais", desc: "Curtidas, comentários e compartilhamentos" },
                  { name: "Custo por aquisição (CPA)", desc: "Quanto custa para adquirir um novo cliente" },
                  { name: "Lifetime Value (LTV)", desc: "Valor total que um cliente gera ao longo do tempo" }
                ].map((metric) => (
                  <div key={metric.name} className={`flex items-start space-x-3 p-4 border rounded-lg hover:bg-gray-50 ${selectedMetrics.length >= 3 && !selectedMetrics.includes(metric.name) ? 'opacity-50' : ''}`}>
                    <Checkbox
                      id={metric.name}
                      checked={selectedMetrics.includes(metric.name)}
                      onCheckedChange={(checked) => handleMetricChange(metric.name, checked as boolean)}
                      disabled={selectedMetrics.length >= 3 && !selectedMetrics.includes(metric.name)}
                    />
                    <div className="flex-1">
                      <Label htmlFor={metric.name} className="font-medium">{metric.name}</Label>
                      <p className="text-sm text-gray-600">{metric.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Etapa 4: Prazos */}
          {currentStep === 4 && (
            <div>
              <h2 className="text-2xl font-bold mb-4">⏰ Qual é o seu prazo para resultados?</h2>
              <p className="text-gray-600 mb-6">Defina expectativas realistas para seu projeto:</p>
              
              <div className="space-y-6">
                <div>
                  <h3 className="font-medium mb-3">Quando espera ver os primeiros resultados?</h3>
                  <RadioGroup 
                    value={userData.prazoResultados} 
                    onValueChange={(value) => setUserData({...userData, prazoResultados: value})}
                    className="space-y-2"
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="1-2 meses" id="prazo1" />
                      <Label htmlFor="prazo1">1-2 meses</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="3-6 meses" id="prazo2" />
                      <Label htmlFor="prazo2">3-6 meses</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="6-12 meses" id="prazo3" />
                      <Label htmlFor="prazo3">6-12 meses</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="Mais de 1 ano" id="prazo4" />
                      <Label htmlFor="prazo4">Mais de 1 ano</Label>
                    </div>
                  </RadioGroup>
                </div>

                <div>
                  <h3 className="font-medium mb-3">Em quanto tempo deseja atingir seu objetivo principal?</h3>
                  <RadioGroup 
                    value={userData.prazoObjetivo} 
                    onValueChange={(value) => setUserData({...userData, prazoObjetivo: value})}
                    className="space-y-2"
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="3-6 meses" id="objetivo1" />
                      <Label htmlFor="objetivo1">3-6 meses</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="6-12 meses" id="objetivo2" />
                      <Label htmlFor="objetivo2">6-12 meses</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="1-2 anos" id="objetivo3" />
                      <Label htmlFor="objetivo3">1-2 anos</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="Mais de 2 anos" id="objetivo4" />
                      <Label htmlFor="objetivo4">Mais de 2 anos</Label>
                    </div>
                  </RadioGroup>
                </div>
              </div>
            </div>
          )}

          {/* Etapa 5: Orçamento */}
          {currentStep === 5 && (
            <div>
              <h2 className="text-2xl font-bold mb-4">💰 Qual é o seu orçamento mensal para marketing digital?</h2>
              <p className="text-gray-600 mb-6">Selecione a faixa que melhor representa seu investimento:</p>
              
              <RadioGroup 
                value={userData.orcamento} 
                onValueChange={(value) => setUserData({...userData, orcamento: value})}
                className="space-y-3"
              >
                <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                  <RadioGroupItem value="Até R$ 500" id="orc1" />
                  <Label htmlFor="orc1" className="font-medium">Até R$ 500</Label>
                </div>
                <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                  <RadioGroupItem value="R$ 500 - R$ 1.500" id="orc2" />
                  <Label htmlFor="orc2" className="font-medium">R$ 500 - R$ 1.500</Label>
                </div>
                <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                  <RadioGroupItem value="R$ 1.500 - R$ 5.000" id="orc3" />
                  <Label htmlFor="orc3" className="font-medium">R$ 1.500 - R$ 5.000</Label>
                </div>
                <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                  <RadioGroupItem value="R$ 5.000 - R$ 15.000" id="orc4" />
                  <Label htmlFor="orc4" className="font-medium">R$ 5.000 - R$ 15.000</Label>
                </div>
                <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                  <RadioGroupItem value="Acima de R$ 15.000" id="orc5" />
                  <Label htmlFor="orc5" className="font-medium">Acima de R$ 15.000</Label>
                </div>
              </RadioGroup>
            </div>
          )}

          {/* Etapa 6: Canais */}
          {currentStep === 6 && (
            <div>
              <h2 className="text-2xl font-bold mb-4">📱 Quais canais de marketing pretende usar?</h2>
              <p className="text-gray-600 mb-2">Selecione até 4 canais que fazem mais sentido para seu negócio:</p>
              <p className="text-sm text-blue-600 mb-6">{selectedChannels.length}/4 selecionados</p>
              
              <div className="space-y-4">
                {[
                  { name: "Google Ads (Links Patrocinados)", desc: "Anúncios nos resultados de busca do Google" },
                  { name: "Facebook e Instagram Ads", desc: "Publicidade nas redes sociais do Meta" },
                  { name: "SEO (Otimização para Buscas)", desc: "Melhorar posicionamento orgânico no Google" },
                  { name: "Email Marketing", desc: "Campanhas via email para nutrir leads" },
                  { name: "Marketing de Conteúdo", desc: "Blog, vídeos e materiais educativos" },
                  { name: "LinkedIn Ads", desc: "Publicidade focada em profissionais e empresas" },
                  { name: "YouTube Ads", desc: "Anúncios em vídeos na plataforma do Google" },
                  { name: "TikTok Ads", desc: "Publicidade na rede social de vídeos curtos" },
                  { name: "Influencer Marketing", desc: "Parcerias com influenciadores digitais" },
                  { name: "Marketing de Afiliados", desc: "Rede de parceiros para promover produtos" }
                ].map((channel) => (
                  <div key={channel.name} className={`flex items-start space-x-3 p-4 border rounded-lg hover:bg-gray-50 ${selectedChannels.length >= 4 && !selectedChannels.includes(channel.name) ? 'opacity-50' : ''}`}>
                    <Checkbox
                      id={channel.name}
                      checked={selectedChannels.includes(channel.name)}
                      onCheckedChange={(checked) => handleChannelChange(channel.name, checked as boolean)}
                      disabled={selectedChannels.length >= 4 && !selectedChannels.includes(channel.name)}
                    />
                    <div className="flex-1">
                      <Label htmlFor={channel.name} className="font-medium">{channel.name}</Label>
                      <p className="text-sm text-gray-600">{channel.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Etapa 7: Diferencial */}
          {currentStep === 7 && (
            <div>
              <h2 className="text-2xl font-bold mb-4">✨ Qual é o diferencial do seu negócio?</h2>
              <p className="text-gray-600 mb-6">Descreva o que torna sua empresa única no mercado:</p>
              
              <div>
                <Textarea
                  placeholder="Ex: Atendimento personalizado 24h, tecnologia exclusiva, 15 anos de experiência no mercado, garantia estendida..."
                  value={userData.diferencial || ""}
                  onChange={(e) => setUserData({...userData, diferencial: e.target.value})}
                  className="min-h-[120px]"
                />
                <p className="text-sm text-gray-500 mt-2">
                  {userData.diferencial?.length || 0}/200 caracteres
                </p>
              </div>
            </div>
          )}

          {/* Navegação */}
          <div className="flex justify-between mt-8">
            <Button
              onClick={previousStep}
              variant="outline"
              disabled={currentStep === 1}
              className="flex items-center gap-2"
            >
              <ChevronLeft className="h-4 w-4" />
              Voltar
            </Button>
            
            <Button
              onClick={currentStep === totalSteps ? finishApp : nextStep}
              className="flex items-center gap-2"
            >
              {currentStep === totalSteps ? "Finalizar" : "Próximo"}
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}