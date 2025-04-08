import { useState } from "react";
import { useLocation } from "wouter";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useMarketingPlan } from "@/hooks/use-marketing-plan";

export default function NewCanvas() {
  const [, navigate] = useLocation();
  const { createNewPlan } = useMarketingPlan();
  
  const [canvasName, setCanvasName] = useState("Meu Plano de Marketing");
  const [business, setBusinessName] = useState("");
  const [industry, setIndustry] = useState("");
  const [planObjective, setPlanObjective] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canvasName.trim()) return;

    setIsLoading(true);
    try {
      // Criar o plano e redirecionar para o Canvas Exponencial (Planejamento)
      await createNewPlan(canvasName, {
        business,
        industry,
        planObjective
      });
      navigate("/planning");
    } catch (error) {
      console.error("Erro ao criar plano:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow bg-neutral-50 py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-[#010D26]">Criar Novo Canvas de Marketing</h1>
            <p className="text-gray-600 mt-2">
              Comece seu planejamento de marketing criando um novo canvas
            </p>
          </div>
          
          <Card className="shadow-md">
            <CardHeader>
              <CardTitle>Informações Básicas</CardTitle>
              <CardDescription>
                Preencha as informações iniciais para começar seu planejamento
              </CardDescription>
            </CardHeader>
            
            <form onSubmit={handleSubmit}>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="canvas-name">Nome do Canvas</Label>
                  <Input
                    id="canvas-name"
                    value={canvasName}
                    onChange={(e) => setCanvasName(e.target.value)}
                    placeholder="Ex: Plano de Marketing Q1 2025"
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="business-name">Nome do Negócio</Label>
                  <Input
                    id="business-name"
                    value={business}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="Ex: Minha Empresa Ltda."
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="industry">Setor de Atuação</Label>
                  <Input
                    id="industry"
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    placeholder="Ex: Tecnologia, Saúde, Educação"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="plan-objective">Objetivo do Plano <span className="text-xs text-gray-500">(opcional)</span></Label>
                  <Input
                    id="plan-objective"
                    value={planObjective}
                    onChange={(e) => setPlanObjective(e.target.value)}
                    placeholder="Ex: Aumentar as vendas em 20% no próximo trimestre"
                  />
                </div>
              </CardContent>
              
              <CardFooter className="flex justify-between">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => navigate("/dashboard")}
                >
                  Cancelar
                </Button>
                <Button 
                  type="submit"
                  disabled={isLoading || !canvasName.trim()}
                  className="bg-[#0367A6] hover:bg-[#022859]"
                >
                  {isLoading ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Criando...
                    </>
                  ) : "Criar Canvas"}
                </Button>
              </CardFooter>
            </form>
          </Card>
          
          <div className="mt-12 bg-white p-6 rounded-lg border border-gray-200">
            <h2 className="text-xl font-semibold mb-4 text-[#010D26]">O que é o Canvas de Marketing?</h2>
            <p className="text-gray-600 mb-4">
              O Canvas de Marketing é uma ferramenta visual que ajuda a planejar 
              e visualizar todos os elementos importantes da sua estratégia de marketing 
              em um único lugar.
            </p>
            <p className="text-gray-600 mb-4">
              Com ele, você poderá definir sua persona, objetivos, canais de marketing, 
              estratégias de comunicação e métricas de sucesso de forma integrada.
            </p>
            <p className="text-gray-600">
              Após criar o canvas, você será guiado por nosso processo de 4 passos: 
              Planejamento, Construção, Implantação e Avaliação.
            </p>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}