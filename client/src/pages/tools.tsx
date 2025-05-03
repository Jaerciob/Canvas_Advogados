import React, { useEffect, useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { apiRequest } from "@/lib/queryClient";
import { 
  PieChart, 
  Users, 
  Lightbulb, 
  Megaphone, 
  Target,
  Workflow,
  BarChart,
  Instagram,
  Linkedin,
  Youtube,
  BarChartHorizontal,
  ListChecks
} from "lucide-react";

export default function Tools() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Verificar se o usuário está autenticado
    const checkAuth = async () => {
      try {
        const userData = await apiRequest("GET", "/api/auth/status");
        setIsAuthenticated(true);
      } catch (error) {
        console.error("Erro ao verificar status de autenticação:", error);
        setIsAuthenticated(false);
      }
    };

    checkAuth();
  }, []);

  const tools = [
    // Ferramentas de Planejamento
    {
      title: "Gerador de Personas",
      description: "Crie personas detalhadas para seu negócio com a ajuda da inteligência artificial.",
      icon: <Users className="h-10 w-10 text-[#0367A6]" />,
      link: "/persona-generator"
    },
    {
      title: "Análise de Concorrentes",
      description: "Compare seu negócio com a concorrência e encontre oportunidades de diferenciação.",
      icon: <PieChart className="h-10 w-10 text-[#0367A6]" />,
      link: "/competitor-analysis"
    },
    {
      title: "Análise SWOT",
      description: "Identifique forças, fraquezas, oportunidades e ameaças do seu negócio.",
      icon: <Target className="h-10 w-10 text-[#0367A6]" />,
      link: "/swot-analysis"
    },
    
    // Estratégia de Canais
    {
      title: "Instagram Estratégico",
      description: "Desenvolva estratégias eficazes para Instagram com análise e planejamento de conteúdo.",
      icon: <Instagram className="h-10 w-10 text-[#0367A6]" />,
      link: "/channel-planner/instagram"
    },
    {
      title: "LinkedIn Profissional",
      description: "Crie uma presença profissional no LinkedIn com foco em networking e geração de leads.",
      icon: <Linkedin className="h-10 w-10 text-[#0367A6]" />,
      link: "/channel-planner/linkedin"
    },
    {
      title: "YouTube & Vídeo",
      description: "Planeje sua estratégia de conteúdo em vídeo para maximizar visualizações e conversões.",
      icon: <Youtube className="h-10 w-10 text-[#0367A6]" />,
      link: "/channel-planner/youtube"
    },
    
    // Campanhas
    {
      title: "Predição de Performance",
      description: "Preveja o desempenho do seu conteúdo nas redes sociais antes de publicar.",
      icon: <BarChart className="h-10 w-10 text-[#0367A6]" />,
      link: "/content-performance"
    },
    {
      title: "Ideias de Campanhas",
      description: "Receba sugestões de campanhas e estratégias para seus objetivos específicos.",
      icon: <Lightbulb className="h-10 w-10 text-[#0367A6]" />,
      link: "/campaign-ideas"
    },
    {
      title: "Gerador de Conteúdo",
      description: "Crie textos para redes sociais, e-mails e blog com base em sua estratégia.",
      icon: <Megaphone className="h-10 w-10 text-[#0367A6]" />,
      link: "/content-generator"
    },
    
    // Implementação e Avaliação
    {
      title: "Fluxo de Trabalho",
      description: "Organize e acompanhe as tarefas da sua estratégia de marketing.",
      icon: <Workflow className="h-10 w-10 text-[#0367A6]" />,
      link: "/workflow"
    },
    {
      title: "Avaliação de Campanhas",
      description: "Meça e analise os resultados das suas campanhas com relatórios detalhados.",
      icon: <BarChartHorizontal className="h-10 w-10 text-[#0367A6]" />,
      link: "/campaign-evaluation"
    },
    {
      title: "Checklist de Otimização",
      description: "Avalie e melhore suas campanhas com listas de verificação personalizadas.",
      icon: <ListChecks className="h-10 w-10 text-[#0367A6]" />,
      link: "/optimization-checklist"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow bg-neutral-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-3xl font-bold text-neutral-800 mb-2">
              Ferramentas de Marketing
            </h1>
            <p className="text-neutral-600 max-w-2xl mx-auto">
              Use estas ferramentas para impulsionar sua estratégia de marketing digital com a ajuda da inteligência artificial.
            </p>
          </div>

          {/* Ferramentas de Planejamento */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-[#010D26] mb-6 pb-2 border-b border-gray-200">Ferramentas de Planejamento</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tools.slice(0, 3).map((tool, index) => (
                <Card key={index} className="hover:shadow-md transition-all">
                  <CardHeader className="pb-4">
                    <div className="flex justify-center mb-4">
                      {tool.icon}
                    </div>
                    <CardTitle className="text-center text-xl">{tool.title}</CardTitle>
                    <CardDescription className="text-center">
                      {tool.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex justify-center pb-6">
                    <Link href={tool.link}>
                      <Button>
                        Acessar Ferramenta
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Estratégia de Canais */}
          <div className="mb-12 bg-gradient-to-r from-[#f5f7fa] to-white p-8 rounded-xl">
            <h2 className="text-2xl font-bold text-[#010D26] mb-6 pb-2 border-b border-gray-200">Estratégia de Canais Integrada</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {tools.slice(3, 6).map((tool, index) => (
                <Card key={index} className="hover:shadow-md transition-all border-t-4 border-t-[#0367A6]">
                  <CardHeader className="pb-4">
                    <div className="flex justify-center mb-4">
                      {tool.icon}
                    </div>
                    <CardTitle className="text-center text-xl">{tool.title}</CardTitle>
                    <CardDescription className="text-center">
                      {tool.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex justify-center pb-6">
                    <Link href={tool.link}>
                      <Button>
                        Acessar Ferramenta
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Campanhas */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-[#010D26] mb-6 pb-2 border-b border-gray-200">Campanhas que Convertem</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {tools.slice(6, 9).map((tool, index) => (
                <Card key={index} className="hover:shadow-md transition-all">
                  <CardHeader className="pb-4">
                    <div className="flex justify-center mb-4">
                      {tool.icon}
                    </div>
                    <CardTitle className="text-center text-xl">{tool.title}</CardTitle>
                    <CardDescription className="text-center">
                      {tool.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex justify-center pb-6">
                    <Link href={tool.link}>
                      <Button>
                        Acessar Ferramenta
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Avaliação */}
          <div className="mb-12 bg-gradient-to-r from-[#f5f7fa] to-white p-8 rounded-xl">
            <h2 className="text-2xl font-bold text-[#010D26] mb-6 pb-2 border-b border-gray-200">Processo de Avaliação</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {tools.slice(9, 12).map((tool, index) => (
                <Card key={index} className="hover:shadow-md transition-all border-t-4 border-t-[#F2A007]">
                  <CardHeader className="pb-4">
                    <div className="flex justify-center mb-4">
                      {tool.icon}
                    </div>
                    <CardTitle className="text-center text-xl">{tool.title}</CardTitle>
                    <CardDescription className="text-center">
                      {tool.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex justify-center pb-6">
                    <Link href={tool.link}>
                      <Button>
                        Acessar Ferramenta
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}