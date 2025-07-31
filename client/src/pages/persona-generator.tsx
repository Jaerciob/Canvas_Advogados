import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { ChevronLeft } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { check_secrets, ask_secrets } from "@/utils/secretsHelper";

export default function PersonaGenerator() {
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [loading, setLoading] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [error, setError] = useState("");
  const [resultContent, setResultContent] = useState("");
  const [hasApiKey, setHasApiKey] = useState(false);
  const [formData, setFormData] = useState({
    currentMarket: "",
    personaInfo: "",
    site1: "",
    site2: ""
  });
  
  // Verificar se a API key já existe quando o componente for montado
  useEffect(() => {
    async function checkApiKey() {
      try {
        const secretsAvailable = await check_secrets(["OPENAI_API_KEY"]);
        setHasApiKey(secretsAvailable["OPENAI_API_KEY"] || false);
      } catch (error) {
        console.error("Erro ao verificar disponibilidade da API key:", error);
      }
    }
    
    checkApiKey();
  }, []);
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleGeneratePersona = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    setShowResult(false);
    
    // Validações básicas
    if (!formData.currentMarket || !formData.personaInfo || !formData.site1 || !formData.site2) {
      setError("Por favor, preencha todos os campos obrigatórios.");
      setLoading(false);
      return;
    }
    
    if (!formData.site1.startsWith("http") || !formData.site2.startsWith("http")) {
      setError("Os sites devem começar com http:// ou https://");
      setLoading(false);
      return;
    }
    
    // Verificar se temos a chave da API
    if (!hasApiKey) {
      try {
        const success = await ask_secrets(
          ["OPENAI_API_KEY"],
          "Para gerar personas com inteligência artificial, precisamos da chave de API da OpenAI. Por favor, forneça sua OPENAI_API_KEY para continuar."
        );
        
        if (success) {
          setHasApiKey(true);
          toast({
            title: "API Key adicionada",
            description: "Agora você pode gerar personas!",
          });
        } else {
          setError("É necessário fornecer uma API key da OpenAI para gerar personas.");
          setLoading(false);
          return;
        }
      } catch (error) {
        console.error("Erro ao solicitar API key:", error);
        setError("Erro ao solicitar a chave da API. Tente novamente.");
        setLoading(false);
        return;
      }
    }
    
    try {
      // Em um ambiente real, aqui faríamos uma chamada para a API do OpenAI
      // Como é um exemplo, vamos simular a resposta
      
      // Simular a resposta de uma API
      setTimeout(() => {
        setResultContent(`# Persona: Sofia Mendes

## Informações Básicas
**Nome:** Sofia Mendes
**Idade:** 32 anos
**Gênero:** Feminino
**Localização:** São Paulo, SP
**Ocupação:** Gerente de Marketing Digital
**Empresa:** Agência de marketing boutique

## Perfil Profissional
Sofia trabalha há 8 anos com marketing digital e se especializou em estratégias para empresas de médio porte. Formada em Publicidade com MBA em Marketing Digital, ela busca constantemente atualização através de cursos online e eventos do setor.

## Características Pessoais
- Organizada e metódica
- Focada em resultados
- Boa comunicadora
- Entusiasta de novidades tecnológicas
- Valoriza o equilíbrio entre vida pessoal e profissional

## Objetivos
- Implementar estratégias data-driven para seus clientes
- Aumentar a visibilidade das marcas que gerencia
- Manter-se atualizada sobre tendências de marketing
- Crescer profissionalmente na sua agência atual

## Desafios
- Provar o ROI das estratégias de marketing para clientes céticos
- Gerenciar múltiplos projetos simultaneamente
- Acompanhar as constantes mudanças nos algoritmos das redes sociais
- Conciliar demandas de trabalho com vida pessoal`);
        setLoading(false);
        setShowResult(true);
        
        toast({
          title: "Persona gerada com sucesso!",
          description: "Confira o resultado abaixo.",
        });
      }, 1500);
    } catch (error) {
      console.error("Erro ao gerar persona:", error);
      setError("Ocorreu um erro ao gerar a persona. Por favor, tente novamente.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-6">
          <Button 
            variant="ghost" 
            onClick={() => setLocation("/")}
            className="flex items-center gap-2"
          >
            <ChevronLeft className="h-4 w-4" />
            Voltar ao Canvas
          </Button>
        </div>
        
        <h1 className="text-3xl font-bold text-center mb-6">Ferramenta de Criação de Personas</h1>
        
        <form onSubmit={handleGeneratePersona}>
          <Card>
            <CardHeader>
              <CardTitle>Informações da Persona</CardTitle>
              <CardDescription>Preencha os dados para gerar uma persona personalizada</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="currentMarket">Mercado atual</Label>
                <Input 
                  id="currentMarket" 
                  placeholder="Ex: Marketing digital, E-commerce, SaaS..." 
                  value={formData.currentMarket}
                  onChange={handleInputChange}
                />
              </div>
              
              <div>
                <Label htmlFor="personaInfo">Informações sobre a possível persona</Label>
                <Textarea 
                  id="personaInfo" 
                  placeholder="Descreva o que você já sabe sobre sua persona ideal..." 
                  rows={3}
                  value={formData.personaInfo}
                  onChange={handleInputChange}
                />
              </div>
              
              <div>
                <Label htmlFor="site1">Site que a persona utiliza</Label>
                <Input 
                  id="site1" 
                  placeholder="https://exemplo.com" 
                  value={formData.site1}
                  onChange={handleInputChange}
                />
              </div>
              
              <div>
                <Label htmlFor="site2">Site do principal concorrente</Label>
                <Input 
                  id="site2" 
                  placeholder="https://concorrente.com" 
                  value={formData.site2}
                  onChange={handleInputChange}
                />
              </div>
              
              {error && <p className="text-red-500 text-sm">{error}</p>}
              
              <div className="flex justify-center pt-4">
                <Button type="submit" disabled={loading}>
                  {loading ? "Gerando..." : "Gerar Persona"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </form>
        
        {showResult && (
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Persona Gerada</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="prose max-w-none">
                <div dangerouslySetInnerHTML={{ 
                  __html: resultContent.replace(/\n/g, '<br />') 
                }} />
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}