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
              <CardContent className="p-0">
                {/* Canvas Button */}
                <div className="p-6 border-b">
                  <div className="text-center">
                    <Button 
                      onClick={() => handleApplyTool("canvas")}
                      className="bg-[#0367A6] hover:bg-[#022859] text-white flex items-center mx-auto"
                    >
                      {!isAuthenticated && <Lock className="w-4 h-4 mr-2" />}
                      Inicie o seu Canvas com IAM ✏️
                    </Button>
                  </div>
                </div>

                {/* Canvas Sections Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-6">
                  {/* Mercado Section */}
                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="font-semibold text-blue-900">Mercado</h3>
                        <p className="text-sm text-blue-700">Entenda o Mercado</p>
                      </div>
                      <Badge variant="secondary" className="bg-blue-200 text-blue-800">
                        Progresso: 0%
                      </Badge>
                    </div>

                    {/* Matriz SWOT */}
                    <Card className="mb-4">
                      <CardHeader className="pb-2">
                        <div className="flex items-center text-sm font-medium">
                          <Target className="w-4 h-4 mr-1" />
                          Matriz SWOT
                        </div>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <p className="text-sm text-gray-600 mb-3">
                          Análise SWOT (Forças, Fraquezas, Oportunidades e Ameaças)
                        </p>
                        
                        <div className="space-y-2 mb-3">
                          <div>
                            <label className="text-xs font-medium text-gray-700">Forças (Strengths):</label>
                            <div className="bg-gray-50 p-2 rounded text-xs text-gray-600">
                              Ex: Equipe qualificada, tecnologia proprietária, base de clientes fiel
                            </div>
                          </div>
                          <div>
                            <label className="text-xs font-medium text-gray-700">Fraquezas (Weaknesses):</label>
                            <div className="bg-gray-50 p-2 rounded text-xs text-gray-600">
                              Ex: Recursos limitados, baixa presença digital, processos manuais
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" className="text-xs flex-1">
                            <Play className="w-3 h-3 mr-1" />
                            Aprenda
                          </Button>
                          <Button 
                            size="sm" 
                            onClick={() => handleApplyTool("swot")}
                            className="text-xs flex-1 bg-blue-600 hover:bg-blue-700"
                          >
                            {!isAuthenticated && <Lock className="w-3 h-3 mr-1" />}
                            Aplique
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Objetivos Section */}
                  <div className="bg-red-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="font-semibold text-red-900">Objetivos</h3>
                        <p className="text-sm text-red-700">Defina Onde Quer Chegar</p>
                      </div>
                      <Badge variant="secondary" className="bg-red-200 text-red-800">
                        Progresso: 25%
                      </Badge>
                    </div>

                    {/* Objetivo do Plano */}
                    <Card className="mb-4">
                      <CardHeader className="pb-2">
                        <div className="flex items-center text-sm font-medium">
                          <Target className="w-4 h-4 mr-1 text-red-600" />
                          Objetivo do Plano
                        </div>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <label className="text-xs font-medium text-gray-700">Objetivo Principal do Plano</label>
                        <div className="bg-blue-100 p-2 rounded text-xs text-gray-700 mb-3">
                          Aumentar exposição da marca
                        </div>

                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" className="text-xs flex-1">
                            <Play className="w-3 h-3 mr-1" />
                            Aprenda
                          </Button>
                          <Button 
                            size="sm" 
                            onClick={() => handleApplyTool("objective")}
                            className="text-xs flex-1 bg-red-600 hover:bg-red-700"
                          >
                            {!isAuthenticated && <Lock className="w-3 h-3 mr-1" />}
                            Aplique
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Objetivos Principais */}
                    <Card>
                      <CardHeader className="pb-2">
                        <div className="flex items-center text-sm font-medium">
                          <Users className="w-4 h-4 mr-1 text-red-600" />
                          Objetivos Principais
                        </div>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <label className="text-xs font-medium text-gray-700">Objetivos Principais</label>
                        <div className="bg-blue-100 p-2 rounded text-xs text-gray-700 mb-3 max-h-16 overflow-y-auto">
                          Ex:
                          1. Aumentar vendas online em 30% nos próximos 6 meses
                          2. Melhorar reconhecimento da marca
                        </div>

                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" className="text-xs flex-1">
                            <Play className="w-3 h-3 mr-1" />
                            Aprenda
                          </Button>
                          <Button 
                            size="sm" 
                            onClick={() => handleApplyTool("objectives")}
                            className="text-xs flex-1 bg-red-600 hover:bg-red-700"
                          >
                            {!isAuthenticated && <Lock className="w-3 h-3 mr-1" />}
                            Aplique
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Estratégia Section */}
                  <div className="bg-green-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="font-semibold text-green-900">Estratégia</h3>
                        <p className="text-sm text-green-700">Defina Como Chegar</p>
                      </div>
                      <Badge variant="secondary" className="bg-green-200 text-green-800">
                        Progresso: 17%
                      </Badge>
                    </div>

                    {/* Frase de Posicionamento */}
                    <Card className="mb-4">
                      <CardHeader className="pb-2">
                        <div className="flex items-center text-sm font-medium">
                          <Target className="w-4 h-4 mr-1 text-green-600" />
                          Frase de Posicionamento
                        </div>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <label className="text-xs font-medium text-gray-700">Frase de Posicionamento</label>
                        <div className="bg-gray-50 p-2 rounded text-xs text-gray-600 mb-3 max-h-20 overflow-y-auto">
                          Ex: Para [sua persona] que busca [necessidade principal], [sua marca/produto] é a [categoria] que oferece [benefício principal] ao contrário de [concorrência], [diferencial principal]
                        </div>

                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" className="text-xs flex-1">
                            <Play className="w-3 h-3 mr-1" />
                            Aprenda
                          </Button>
                          <Button 
                            size="sm" 
                            onClick={() => handleApplyTool("positioning")}
                            className="text-xs flex-1 bg-green-600 hover:bg-green-700"
                          >
                            {!isAuthenticated && <Lock className="w-3 h-3 mr-1" />}
                            Aplique
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Mensagem */}
                    <Card>
                      <CardHeader className="pb-2">
                        <div className="flex items-center text-sm font-medium">
                          <TrendingUp className="w-4 h-4 mr-1 text-green-600" />
                          Mensagem
                        </div>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <label className="text-xs font-medium text-gray-700">Mensagem da Marca</label>
                        <div className="bg-gray-50 p-2 rounded text-xs text-gray-600 mb-3">
                          Mensagem Principal:
                          Ex: Transforme resultados com estratégias de marketing que realmente funcionam
                        </div>

                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" className="text-xs flex-1">
                            <Play className="w-3 h-3 mr-1" />
                            Aprenda
                          </Button>
                          <Button 
                            size="sm" 
                            onClick={() => handleApplyTool("message")}
                            className="text-xs flex-1 bg-green-600 hover:bg-green-700"
                          >
                            {!isAuthenticated && <Lock className="w-3 h-3 mr-1" />}
                            Aplique
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap justify-center gap-4 p-6 border-t">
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
                  <div className="mx-6 mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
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