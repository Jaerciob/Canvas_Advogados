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
  BarChart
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
    {
      title: "Fluxo de Trabalho",
      description: "Organize e acompanhe as tarefas da sua estratégia de marketing.",
      icon: <Workflow className="h-10 w-10 text-[#0367A6]" />,
      link: "/workflow"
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.map((tool, index) => (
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
                  <Link href={tool.link}> {/* Corrected redirect */}
                    <Button>
                      Acessar Ferramenta
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}