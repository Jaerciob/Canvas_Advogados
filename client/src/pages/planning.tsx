import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { 
  ShoppingBag, 
  Rocket, 
  Users, 
  Play,
  Lock,
  ArrowRight,
  Lightbulb,
  Target,
  TrendingUp
} from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useCanvasPersistence } from "@/hooks/use-canvas-persistence";
import { useToast } from "@/hooks/use-toast";
import CanvasMarketing from "@/components/planning/CanvasMarketing";
import { Canvas } from "@shared/schema";

export default function Planning() {
  const [, navigate] = useLocation();
  // Removido requisito de autenticação
  const isAuthenticated = true;
  const { toast } = useToast();
  const [selectedExample, setSelectedExample] = useState<string | null>(null);
  const [businessDescription, setBusinessDescription] = useState<string>("");
  
  // Hook para persistência do canvas
  const { getTemporaryCanvas, hasTemporaryData } = useCanvasPersistence();

  // Business description examples
  const businessDescriptions = {
    ecommerce: "Somos uma loja online de moda que foca em peças sustentáveis e com estilo único. Nossa marca valoriza a qualidade, a praticidade e a consciência ambiental, oferecendo uma curadoria exclusiva de produtos que combinam tendências com responsabilidade social. Atendemos mulheres de 25 a 40 anos que buscam se expressar através da moda de forma consciente e elegante.",
    
    startup: "A EduMind é uma plataforma educacional baseada em IA que personaliza a experiência de aprendizado para cada aluno. Nossa tecnologia proprietária analisa o perfil do estudante, seus pontos fortes e fracos, e cria um caminho de aprendizagem adaptativo que maximiza o potencial de cada um. Atendemos escolas e instituições educacionais com um sistema completo que aumenta engajamento, melhora resultados acadêmicos e facilita o trabalho do professor.",
    
    saas: "A UniFlow é uma plataforma SaaS de gestão empresarial que oferece um dashboard unificado capaz de integrar todos os sistemas internos de PMEs. Nosso software centraliza dados de finanças, vendas, marketing, RH e operações em uma única interface intuitiva, eliminando a necessidade de alternar entre múltiplos programas. Com implementação rápida em apenas 48 horas e suporte 24/7, ajudamos empresas a economizar tempo, reduzir erros e tomar decisões mais estratégicas."
  };

  const examples = [
    {
      id: "ecommerce",
      title: "E-commerce de Moda",
      icon: ShoppingBag,
      description: "Estratégia completa para loja online de moda sustentável",
      color: "bg-blue-500",
      tags: ["Varejo", "Sustentabilidade", "Online"]
    },
    {
      id: "startup",
      title: "Startup de EdTech",
      icon: Rocket,
      description: "Plano de lançamento para plataforma educacional",
      color: "bg-purple-500",
      tags: ["Tecnologia", "Educação", "B2B"]
    },
    {
      id: "saas",
      title: "SaaS de Gestão",
      icon: Users,
      description: "Estratégia de crescimento para software empresarial",
      color: "bg-green-500",
      tags: ["Software", "B2B", "Gestão"]
    }
  ];

  // Canvas inicialmente vazio com apenas exemplos simples nos placeholders
  const [canvasData, setCanvasData] = useState<Canvas>({
    marketBlockCompleted: false,
    objectivesBlockCompleted: false,
    strategyBlockCompleted: false,
    
    // Campos inicialmente vazios
    business: "",
    strengths: "",
    weaknesses: "",
    opportunities: "",
    threats: "",
    mainCompetitors: "",
    competitiveEdge: "",
    personas: "",
    personaName: "",
    demographics: "",
    behaviors: "",
    pains: "",
    objectives: "",
    awarenessGoals: "",
    considerationGoals: "",
    purchaseGoals: "",
    positioning: "",
    mainMessage: "",
    secondaryMessages: "",
    acquisitionKPIs: "",
    engagementKPIs: "",
    channels: [],
    brandPersonality: "",
    brandLanguage: "",
    brandTone: "",
    brandPurpose: "",
    content: "",
    differentiator: "",
    metrics: "",
    budget: "",
    callsToAction: "",
    isExampleApplied: false
  });

  // Carregar dados temporários quando a página carrega
  useEffect(() => {
    // Se há dados temporários salvos, usá-los ao invés dos exemplos
    if (hasTemporaryData()) {
      const temporaryData = getTemporaryCanvas();
      if (temporaryData) {
        console.log('[Planning] Carregando dados temporários:', temporaryData);
        setCanvasData(temporaryData);
        toast({
          title: "Dados recuperados!",
          description: "Seus dados anteriores foram carregados automaticamente.",
        });
      }
    }
  }, [hasTemporaryData, getTemporaryCanvas, toast]);

  const handleApplyTool = (toolName: string) => {
    if (!isAuthenticated) {
      toast({
        title: "Login necessário",
        description: "Faça login para acessar as ferramentas de planejamento",
        variant: "destructive",
      });
      navigate("/login");
      return;
    }
    
    navigate("/new-canvas");
  };

  const handleSaveCanvas = () => {
    if (!isAuthenticated) {
      toast({
        title: "Login necessário",
        description: "Faça login para salvar o canvas",
        variant: "destructive",
      });
      navigate("/login");
      return;
    }
  };

  const handleExampleSelect = (exampleId: string) => {
    const exampleDescription = businessDescriptions[exampleId as keyof typeof businessDescriptions];
    if (exampleDescription) {
      setBusinessDescription(exampleDescription);
      setSelectedExample(exampleId);
      toast({
        title: "Exemplo selecionado",
        description: "A descrição foi preenchida automaticamente. Clique em 'Preencher Canvas com IA' para continuar.",
      });
    }
  };

  const handleFillCanvasWithAI = async () => {
    if (!businessDescription.trim()) {
      toast({
        title: "Descrição vazia",
        description: "Por favor, preencha a descrição do seu negócio.",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Processando descrição do negócio",
      description: "A IA está analisando sua descrição e preenchendo o canvas.",
    });

    try {
      const response = await fetch('/api/generate-canvas', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ description: businessDescription }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Erro ao processar descrição com IA');
      }

      const responseData = await response.json();

      // Guarantee that we are cleaning the previous canvas and using only the new data
      const updatedCanvas = {
        // Start with a base canvas to clean all previous fields
        marketBlockCompleted: false,
        objectivesBlockCompleted: false,
        strategyBlockCompleted: false,
        personas: "",
        objectives: "",
        channels: [],
        content: "",
        differentiator: "",
        metrics: "",
        // Add the new AI data
        ...responseData,
        // Mark as applied
        isExampleApplied: true
      };
      
      setCanvasData(updatedCanvas);

      toast({
        title: "Canvas preenchido com sucesso!",
        description: "A IA do Marketing (IAM) preencheu o seu canvas com base na descrição fornecida.",
      });
    } catch (error) {
      console.error('Erro ao gerar canvas com IA:', error);
      toast({
        title: "Erro ao processar descrição",
        description: error instanceof Error ? error.message : 'Ocorreu um erro ao processar sua solicitação',
        variant: "destructive"
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow bg-gradient-to-br from-blue-50 to-indigo-100">
        {/* Hero Section */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold text-[#010D26] mb-4">
                Planejamento de Marketing
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Desenvolva estratégias de marketing exponencial com nosso Canvas interativo. 
                Explore exemplos e ferramentas para acelerar seus resultados.
              </p>
            </div>
          </div>
        </section>

        {/* Business Description Section */}
        <section className="py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Card>
              <CardHeader>
                <CardTitle className="text-[#010D26]">Descreva o seu negócio</CardTitle>
                <p className="text-gray-600">
                  Quanto mais detalhada for a sua descrição, mais vamos te ajudar a avançar o seu negócio.
                </p>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="business-description">Descrição do Negócio</Label>
                    <Textarea
                      id="business-description"
                      value={businessDescription}
                      onChange={(e) => setBusinessDescription(e.target.value)}
                      placeholder="Exemplo: Somos uma loja online de moda que foca em peças sustentáveis e com estilo único. Nossa marca valoriza a qualidade, a praticidade e a consciência ambiental..."
                      className="mt-1 min-h-[120px]"
                    />
                  </div>
                  
                  <div className="text-center">
                    <Button 
                      onClick={handleFillCanvasWithAI}
                      className="bg-[#0367A6] hover:bg-[#022859] text-white px-8 py-3"
                      disabled={!businessDescription.trim()}
                    >
                      <div className="flex items-center gap-2">
                        <span>Preencher Canvas com IA</span>
                        <img src="/images/iam_icon.png" alt="IAM" className="w-5 h-5" />
                      </div>
                    </Button>
                  </div>

                  <div className="mt-6">
                    <p className="text-gray-600 mb-4 text-center">
                      💡 Precisa de inspiração? Use um dos nossos exemplos:
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {examples.map((example) => (
                        <Card
                          key={example.id}
                          className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${
                            selectedExample === example.id ? 'ring-2 ring-[#0367A6]' : ''
                          }`}
                          onClick={() => handleExampleSelect(example.id)}
                        >
                          <CardContent className="p-4 text-center">
                            <div className={`${example.color} w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3`}>
                              <example.icon className="h-6 w-6 text-white" />
                            </div>
                            <h3 className="font-semibold text-[#010D26] mb-2">{example.title}</h3>
                            <p className="text-sm text-gray-600 mb-3">{example.description}</p>
                            <div className="flex flex-wrap gap-1 justify-center">
                              {example.tags.map((tag) => (
                                <Badge key={tag} variant="secondary" className="text-xs">
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Canvas Introduction */}
        <section className="py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Card className="mb-8 border-l-4 border-l-[#F2A007]">
              <CardHeader>
                <CardTitle className="flex items-center text-[#010D26]">
                  <Lightbulb className="mr-2 h-6 w-6 text-[#F2A007]" />
                  Inicie o seu Canvas com IAM ✏️
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-center">
                  Após preencher a descrição do seu negócio acima, o canvas será automaticamente preenchido pela IA.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Canvas Tools Section */}
        <section className="py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Card className="bg-white shadow-lg">
              <CardHeader className="bg-gradient-to-r from-[#0367A6] to-[#022859] text-white rounded-t-lg">
                <CardTitle className="text-center text-2xl">
                  Canvas de Marketing Exponencial
                </CardTitle>
                <div className="flex justify-center space-x-4 mt-4">
                  <Badge variant="secondary" className="bg-white/20 text-white">
                    <Target className="w-4 h-4 mr-1" />
                    1. Planejamento
                  </Badge>
                  <Badge variant="secondary" className="bg-white/20 text-white">
                    <TrendingUp className="w-4 h-4 mr-1" />
                    2. Campanhas
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                {/* Canvas Button */}
                <div className="text-center mb-6">
                  <Button 
                    onClick={() => handleApplyTool("canvas")}
                    className="bg-[#0367A6] hover:bg-[#022859] text-white flex items-center mx-auto"
                  >
                    {!isAuthenticated && <Lock className="w-4 h-4 mr-2" />}
                    Inicie o seu Canvas com IAM ✏️
                  </Button>
                </div>

                {/* Canvas Component */}
                <div className="canvas-container">
                  <CanvasMarketing 
                    onSave={handleSaveCanvas}
                    canvasData={{...canvasData, business: businessDescription}}
                    planId={undefined}
                  />
                </div>

                {!isAuthenticated && (
                  <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <p className="text-sm text-yellow-800 text-center">
                      💡 <strong>Dica:</strong> Faça login para acessar todas as ferramentas interativas do canvas (botões "Aplique")
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </section>



        {/* CTA Section */}
        <section className="py-12 bg-gradient-to-r from-[#010D26] to-[#022859] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-4">
              Pronto para Acelerar seu Marketing?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Crie seu primeiro canvas e descubra como nossa metodologia pode transformar seus resultados
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button 
                onClick={() => handleApplyTool("canvas")}
                size="lg" 
                className="bg-[#F2A007] hover:bg-[#BF5B04] text-white border-none"
              >
                {!isAuthenticated && <Lock className="w-4 h-4 mr-2" />}
                Criar Meu Canvas Agora
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              {!isAuthenticated && (
                <Button 
                  onClick={() => navigate("/register")}
                  variant="outline" 
                  size="lg"
                  className="border-white text-white hover:bg-white/10"
                >
                  Criar Conta Grátis
                </Button>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}