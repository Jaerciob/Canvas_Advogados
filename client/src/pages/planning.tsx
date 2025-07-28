import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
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
  
  // Hook para persistência do canvas
  const { getTemporaryCanvas, hasTemporaryData } = useCanvasPersistence();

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

  // Canvas inicialmente vazio, será preenchido com dados temporários ou dados de exemplo
  const [canvasData, setCanvasData] = useState<Canvas>({
    marketBlockCompleted: true,
    objectivesBlockCompleted: true,
    strategyBlockCompleted: true,
    
    // SWOT Analysis
    strengths: "Marca com presença digital consolidada, variedade de produtos, logística eficiente, atendimento ao cliente diferenciado, parcerias com influenciadores.",
    weaknesses: "Alta competitividade no setor, margens de lucro reduzidas, dependência de plataformas de terceiros, dificuldade em fidelizar clientes.",
    opportunities: "Crescimento do mercado de moda online, aumento do uso de redes sociais para compras, possibilidade de expansão para novos nichos (moda sustentável, plus size), uso de tecnologia para personalização.",
    threats: "Concorrência de grandes marketplaces, mudanças nas tendências de moda, instabilidade econômica, aumento de custos logísticos.",

    // Competidores
    mainCompetitors: "Grandes marketplaces (ex: Mercado Livre, Amazon), outros e-commerces de moda (ex: Dafiti, Zattini), lojas físicas com presença online.",
    competitiveEdge: "Curadoria exclusiva de produtos, atendimento personalizado, experiência de compra diferenciada, programas de fidelidade, foco em moda sustentável.",

    // Persona
    personas: "Mulheres de 25 a 40 anos, classe média/alta, que valorizam moda sustentável",
    personaName: "Ana Silva",
    demographics: "Mulher, 32 anos, formada em administração, renda mensal de R$ 8.000, mora em São Paulo",
    behaviors: "Ativa nas redes sociais, busca produtos de qualidade, preocupa-se com sustentabilidade, faz compras online frequentemente",
    pains: "Dificuldade de encontrar roupas que combinem estilo e sustentabilidade, falta de tempo para ir a lojas físicas, incerteza sobre qualidade ao comprar online",

    // Objetivos
    objectives: "Aumentar vendas online em 30% nos próximos 6 meses, melhorar reconhecimento da marca, expandir base de clientes para o público jovem (18-25 anos)",
    awarenessGoals: "Aumentar reconhecimento da marca em 40% no público-alvo, gerar 500 mil impressões mensais",
    considerationGoals: "Obter 50 mil visitantes únicos no site por mês, conseguir 10 mil seguidores nas redes sociais",
    purchaseGoals: "Converter 3% dos visitantes em compradores, aumentar ticket médio em 20%",

    // Estratégia de Posicionamento
    positioning: "Para mulheres modernas que buscam estilo sem abrir mão da sustentabilidade, nossa marca é a opção de moda online que oferece peças exclusivas e eco-friendly, ao contrário da fast fashion, garantindo qualidade e responsabilidade ambiental.",
    mainMessage: "Moda consciente para mulheres que fazem a diferença no mundo",
    secondaryMessages: "Estilo único, planeta preservado; Qualidade que você vê, sustentabilidade que você sente; Sua moda, nossa responsabilidade",

    // Métricas e Canais
    acquisitionKPIs: "CAC (Custo de Aquisição de Cliente), taxa de conversão, número de novos clientes",
    engagementKPIs: "Taxa de engajamento nas redes sociais, tempo no site, taxa de rejeição",
    channels: ["Instagram", "Facebook", "Google Ads", "E-mail Marketing", "Influencers"],

    // Personalidade da Marca
    brandPersonality: "Autêntica, responsável, inovadora, próxima, inspiradora",
    brandLanguage: "Tom conversacional, próximo e inspirador, com foco em empoderamento feminino e consciência ambiental",
    brandTone: "Positivo, encorajador e educativo",
    brandPurpose: "Democratizar a moda sustentável e empoderar mulheres através de escolhas conscientes",

    // Campos obrigatórios
    content: "",
    differentiator: "",
    metrics: "",
    budget: "",
    callsToAction: ""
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
                <p className="text-gray-600 mb-4">
                  💡 Precisa de inspiração? Use um dos nossos exemplos:
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  {examples.map((example) => (
                    <Card
                      key={example.id}
                      className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${
                        selectedExample === example.id ? 'ring-2 ring-[#0367A6]' : ''
                      }`}
                      onClick={() => setSelectedExample(example.id)}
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
                    canvasData={canvasData}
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

        {/* Business Description Section */}
        <section className="py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Card>
              <CardHeader>
                <CardTitle className="text-[#010D26]">Descreva o seu negócio</CardTitle>
                <p className="text-gray-600">
                  Quanto mais detalhado for a sua descrição, mais vamos te ajudar a avançar o seu negócio.
                </p>
              </CardHeader>
              <CardContent>
                <div className="bg-gray-50 rounded-lg p-6 min-h-[200px] flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-gray-600 mb-4">
                      Área para descrição detalhada do negócio
                    </p>
                    <Button 
                      onClick={() => handleApplyTool("canvas")}
                      className="bg-[#0367A6] hover:bg-[#022859] text-white"
                    >
                      {!isAuthenticated && <Lock className="w-4 h-4 mr-2" />}
                      Começar Planejamento
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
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