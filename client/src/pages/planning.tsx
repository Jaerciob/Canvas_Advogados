import { useState } from "react";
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
import { useToast } from "@/hooks/use-toast";

export default function Planning() {
  const [, navigate] = useLocation();
  const { isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [selectedExample, setSelectedExample] = useState<string | null>(null);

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
    
    // Redirecionar para a ferramenta específica
    switch (toolName) {
      case "canvas":
        navigate("/new-canvas");
        break;
      case "export":
        toast({
          title: "Exportar Canvas",
          description: "Funcionalidade de exportação em desenvolvimento",
        });
        break;
      case "save":
        toast({
          title: "Salvar Canvas",
          description: "Faça login e crie um canvas para salvar",
        });
        break;
      default:
        break;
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
              <CardContent className="p-8">
                {/* Canvas Preview Area */}
                <div className="bg-gray-50 rounded-lg p-8 mb-6 min-h-[400px] flex items-center justify-center">
                  <div className="text-center">
                    <div className="bg-[#0367A6]/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Play className="h-10 w-10 text-[#0367A6]" />
                    </div>
                    <h3 className="text-xl font-semibold text-[#010D26] mb-2">
                      Área do Canvas Interativo
                    </h3>
                    <p className="text-gray-600 mb-4">
                      Aqui você desenvolverá sua estratégia de marketing usando nosso canvas estruturado
                    </p>
                    <div className="space-y-2 text-left max-w-md mx-auto">
                      <div className="flex items-center text-sm text-gray-600">
                        <div className="w-2 h-2 bg-[#F2A007] rounded-full mr-2"></div>
                        Análise de mercado e concorrência
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <div className="w-2 h-2 bg-[#F2A007] rounded-full mr-2"></div>
                        Definição de personas e objetivos
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <div className="w-2 h-2 bg-[#F2A007] rounded-full mr-2"></div>
                        Estratégia de posicionamento
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap justify-center gap-4">
                  <Button 
                    onClick={() => handleApplyTool("canvas")}
                    className="bg-[#F2A007] hover:bg-[#BF5B04] text-white flex items-center"
                  >
                    {!isAuthenticated && <Lock className="w-4 h-4 mr-2" />}
                    <Play className="w-4 h-4 mr-2" />
                    Criar Canvas
                  </Button>
                  
                  <Button 
                    variant="outline"
                    onClick={() => handleApplyTool("export")}
                    className="border-[#0367A6] text-[#0367A6] hover:bg-[#0367A6] hover:text-white flex items-center"
                  >
                    {!isAuthenticated && <Lock className="w-4 h-4 mr-2" />}
                    Exportar PDF
                  </Button>

                  <Button 
                    variant="outline"
                    onClick={() => handleApplyTool("save")}
                    className="border-[#0367A6] text-[#0367A6] hover:bg-[#0367A6] hover:text-white flex items-center"
                  >
                    {!isAuthenticated && <Lock className="w-4 h-4 mr-2" />}
                    Salvar Canvas
                  </Button>
                </div>

                {!isAuthenticated && (
                  <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <p className="text-sm text-yellow-800 text-center">
                      💡 <strong>Dica:</strong> Faça login para acessar todas as ferramentas de criação e personalização do canvas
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