import { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useLocation } from "wouter";

const PlatformIcons = {
  instagram: (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  ),
  facebook: (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  ),
  linkedin: (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  ),
  twitter: (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
    </svg>
  ),
  tiktok: (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 12a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" />
      <path d="M15 8h.01" />
      <path d="M15 2h-4c-2 0-5 1-7 3 0 0 2 2.5 2 5" />
      <path d="M19 2h-4" />
      <path d="M12 12c0-2.5 1.5-4 4-4" />
      <path d="M15 12h4" />
    </svg>
  ),
};

export default function Implementation() {
  const [, navigate] = useLocation();
  const [currentStep, setCurrentStep] = useState(0);
  const [platform, setPlatform] = useState("instagram");
  const [objective, setObjective] = useState("");
  const [accountType, setAccountType] = useState("");
  const [knowledgeLevel, setKnowledgeLevel] = useState("");
  
  // Passos do diagnóstico
  const steps = [
    "intro", // Introdução
    "objective", // Escolha do objetivo
    "account", // Tipo de conta
    "knowledge", // Nível de conhecimento
    "result" // Resultado
  ];

  // Avançar para o próximo passo
  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  // Voltar para o passo anterior
  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  // Renderizar o passo atual
  const renderStep = () => {
    const step = steps[currentStep];
    
    switch (step) {
      case "intro":
        return (
          <div className="flex flex-col items-center justify-center py-12">
            <div className="w-full max-w-3xl">
              <Card className="bg-gradient-to-br from-blue-50 to-white border border-blue-100 shadow-md">
                <CardHeader className="pb-4">
                  <CardTitle className="text-2xl text-center text-blue-800">
                    Diagnóstico de Implementação para {platform.charAt(0).toUpperCase() + platform.slice(1)}
                  </CardTitle>
                  <CardDescription className="text-center text-lg">
                    Vamos personalizar sua estratégia! Responda 4 perguntas rápidas.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex justify-center pb-8">
                  <div className="max-w-md text-center">
                    <div className="mb-8 mx-auto bg-blue-100 p-6 rounded-full w-32 h-32 flex items-center justify-center">
                      <div className="text-blue-600 w-16 h-16">
                        {PlatformIcons[platform as keyof typeof PlatformIcons]}
                      </div>
                    </div>
                    <p className="text-gray-700 mb-6">
                      Este diagnóstico irá ajudar a otimizar a execução das suas campanhas no {platform.charAt(0).toUpperCase() + platform.slice(1)}, 
                      com dicas práticas e baseadas em dados reais do mercado.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4 mt-6">
                      <Button 
                        className="bg-blue-600 hover:bg-blue-700 text-lg py-6 px-8 flex items-center justify-center gap-2"
                        onClick={nextStep}
                      >
                        Começar
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-1">
                          <line x1="5" y1="12" x2="19" y2="12"></line>
                          <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                      </Button>
                    </div>
                    <button 
                      className="mt-4 text-blue-600 hover:underline text-sm flex items-center mx-auto"
                      onClick={() => alert("Sem um diagnóstico adequado, 70% das campanhas falham na segmentação de público e definição de objetivos.")}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-1">
                        <circle cx="12" cy="12" r="10"></circle>
                        <line x1="12" y1="16" x2="12" y2="12"></line>
                        <line x1="12" y1="8" x2="12.01" y2="8"></line>
                      </svg>
                      Por que isso é importante?
                    </button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        );
      
      case "objective":
        return (
          <div className="flex flex-col items-center justify-center py-12">
            <div className="w-full max-w-4xl">
              <Card className="bg-white border border-blue-100 shadow-md">
                <CardHeader className="pb-4">
                  <CardTitle className="text-2xl text-center text-blue-800">
                    Qual o principal objetivo da sua campanha?
                  </CardTitle>
                  <CardDescription className="text-center">
                    A definição correta do objetivo impacta diretamente na estratégia e nos resultados.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Card Consciência */}
                    <div 
                      className={`cursor-pointer rounded-lg border p-6 transition-all hover:border-blue-300 hover:shadow ${objective === "awareness" ? 'border-blue-500 bg-blue-50 shadow-md' : 'border-gray-200'}`}
                      onClick={() => setObjective("awareness")}
                    >
                      <div className="flex items-center mb-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 mr-4">
                          <span className="text-2xl">🎯</span>
                        </div>
                        <h3 className="text-xl font-semibold text-blue-800">Consciência (Awareness)</h3>
                      </div>
                      
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-medium text-gray-800 mb-2">Objetivos:</h4>
                          <ul className="space-y-1">
                            <li className="flex items-start">
                              <span className="text-blue-500 mr-2">•</span>
                              <span>Reconhecimento de marca</span>
                            </li>
                            <li className="flex items-start">
                              <span className="text-blue-500 mr-2">•</span>
                              <span>Alcance máximo</span>
                            </li>
                          </ul>
                        </div>
                        
                        <div>
                          <h4 className="font-medium text-gray-800 mb-2">Vantagens:</h4>
                          <ul className="space-y-1">
                            <li className="flex items-start">
                              <span className="text-green-500 mr-2">✅</span>
                              <span>Alcance maior</span>
                            </li>
                            <li className="flex items-start">
                              <span className="text-green-500 mr-2">✅</span>
                              <span>Melhor visibilidade da marca</span>
                            </li>
                          </ul>
                        </div>
                      </div>
                      
                      <div className="mt-4 flex justify-center">
                        <Button 
                          variant={objective === "awareness" ? "default" : "outline"}
                          className={objective === "awareness" ? "bg-blue-600 hover:bg-blue-700" : "border-blue-200 text-blue-700"}
                        >
                          {objective === "awareness" ? "Selecionado" : "Selecionar"}
                        </Button>
                      </div>
                    </div>
                    
                    {/* Card Consideração */}
                    <div 
                      className={`cursor-pointer rounded-lg border p-6 transition-all hover:border-blue-300 hover:shadow ${objective === "consideration" ? 'border-blue-500 bg-blue-50 shadow-md' : 'border-gray-200'}`}
                      onClick={() => setObjective("consideration")}
                    >
                      <div className="flex items-center mb-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 mr-4">
                          <span className="text-2xl">🔄</span>
                        </div>
                        <h3 className="text-xl font-semibold text-blue-800">Consideração</h3>
                      </div>
                      
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-medium text-gray-800 mb-2">Objetivos:</h4>
                          <ul className="space-y-1">
                            <li className="flex items-start">
                              <span className="text-blue-500 mr-2">•</span>
                              <span>Tráfego</span>
                            </li>
                            <li className="flex items-start">
                              <span className="text-blue-500 mr-2">•</span>
                              <span>Engajamento</span>
                            </li>
                            <li className="flex items-start">
                              <span className="text-blue-500 mr-2">•</span>
                              <span>Instalações de apps</span>
                            </li>
                            <li className="flex items-start">
                              <span className="text-blue-500 mr-2">•</span>
                              <span>Visualizações de vídeo</span>
                            </li>
                            <li className="flex items-start">
                              <span className="text-blue-500 mr-2">•</span>
                              <span>Geração de leads</span>
                            </li>
                            <li className="flex items-start">
                              <span className="text-blue-500 mr-2">•</span>
                              <span>Mensagens</span>
                            </li>
                          </ul>
                        </div>
                      </div>
                      
                      <div className="mt-4 flex justify-center">
                        <Button 
                          variant={objective === "consideration" ? "default" : "outline"}
                          className={objective === "consideration" ? "bg-blue-600 hover:bg-blue-700" : "border-blue-200 text-blue-700"}
                        >
                          {objective === "consideration" ? "Selecionado" : "Selecionar"}
                        </Button>
                      </div>
                    </div>
                    
                    {/* Card Conversão */}
                    <div 
                      className={`cursor-pointer rounded-lg border p-6 transition-all hover:border-blue-300 hover:shadow ${objective === "conversion" ? 'border-blue-500 bg-blue-50 shadow-md' : 'border-gray-200'}`}
                      onClick={() => setObjective("conversion")}
                    >
                      <div className="flex items-center mb-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 mr-4">
                          <span className="text-2xl">💰</span>
                        </div>
                        <h3 className="text-xl font-semibold text-blue-800">Conversão</h3>
                      </div>
                      
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-medium text-gray-800 mb-2">Objetivos:</h4>
                          <ul className="space-y-1">
                            <li className="flex items-start">
                              <span className="text-blue-500 mr-2">•</span>
                              <span>Conversões</span>
                            </li>
                            <li className="flex items-start">
                              <span className="text-blue-500 mr-2">•</span>
                              <span>Vendas no catálogo</span>
                            </li>
                            <li className="flex items-start">
                              <span className="text-blue-500 mr-2">•</span>
                              <span>Tráfego para lojas físicas</span>
                            </li>
                          </ul>
                        </div>
                        
                        <div>
                          <h4 className="font-medium text-gray-800 mb-2">Vantagens:</h4>
                          <ul className="space-y-1">
                            <li className="flex items-start">
                              <span className="text-green-500 mr-2">✅</span>
                              <span>Resultados mensuráveis</span>
                            </li>
                            <li className="flex items-start">
                              <span className="text-green-500 mr-2">✅</span>
                              <span>ROI mais fácil de calcular</span>
                            </li>
                          </ul>
                        </div>
                      </div>
                      
                      <div className="mt-4 flex justify-center">
                        <Button 
                          variant={objective === "conversion" ? "default" : "outline"}
                          className={objective === "conversion" ? "bg-blue-600 hover:bg-blue-700" : "border-blue-200 text-blue-700"}
                        >
                          {objective === "conversion" ? "Selecionado" : "Selecionar"}
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-between pt-6">
                  <Button 
                    variant="outline" 
                    className="border-blue-200 text-blue-700"
                    onClick={prevStep}
                  >
                    Voltar
                  </Button>
                  <Button 
                    className="bg-blue-600 hover:bg-blue-700"
                    onClick={nextStep}
                    disabled={!objective}
                  >
                    Continuar
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        );
        
      case "account":
        return (
          <div className="flex flex-col items-center justify-center py-12">
            <div className="w-full max-w-4xl">
              <Card className="bg-white border border-blue-100 shadow-md">
                <CardHeader className="pb-4">
                  <CardTitle className="text-2xl text-center text-blue-800">
                    Que tipo de conta você utiliza no Instagram?
                  </CardTitle>
                  <CardDescription className="text-center">
                    Cada tipo de conta oferece recursos diferentes para marketing.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                      <thead>
                        <tr>
                          <th className="p-3 text-left bg-gray-50 border border-gray-200">Recurso</th>
                          <th className="p-3 text-center bg-gray-50 border border-gray-200">Pessoal</th>
                          <th className="p-3 text-center bg-gray-50 border border-gray-200">Business</th>
                          <th className="p-3 text-center bg-gray-50 border border-gray-200">Creator</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="p-3 border border-gray-200 font-medium">Anúncios</td>
                          <td className="p-3 border border-gray-200 text-center text-red-500">❌</td>
                          <td className="p-3 border border-gray-200 text-center text-green-500">✅</td>
                          <td className="p-3 border border-gray-200 text-center text-green-500">✅</td>
                        </tr>
                        <tr>
                          <td className="p-3 border border-gray-200 font-medium">Métricas</td>
                          <td className="p-3 border border-gray-200 text-center text-red-500">❌</td>
                          <td className="p-3 border border-gray-200 text-center text-green-500">✅</td>
                          <td className="p-3 border border-gray-200 text-center text-green-500">✅</td>
                        </tr>
                        <tr>
                          <td className="p-3 border border-gray-200 font-medium">Links no Stories</td>
                          <td className="p-3 border border-gray-200 text-center text-red-500">❌</td>
                          <td className="p-3 border border-gray-200 text-center text-green-500">✅</td>
                          <td className="p-3 border border-gray-200 text-center text-green-500">✅</td>
                        </tr>
                        <tr>
                          <td className="p-3 border border-gray-200 font-medium">Alcance Orgânico</td>
                          <td className="p-3 border border-gray-200 text-center text-green-500">✅</td>
                          <td className="p-3 border border-gray-200 text-center text-red-500">❌</td>
                          <td className="p-3 border border-gray-200 text-center text-yellow-500">➖</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  
                  <div className="mt-6 bg-blue-50 border border-blue-100 p-4 rounded-md">
                    <p className="text-sm text-blue-800">
                      <strong>Nota explicativa:</strong> Contas pessoais têm mais alcance orgânico, mas sem ferramentas profissionais. 
                      Para marketing efetivo, recomendamos contas Business ou Creator, dependendo do seu tipo de negócio.
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                    <div 
                      className={`cursor-pointer rounded-lg border p-4 transition-all hover:border-blue-300 hover:shadow ${accountType === "personal" ? 'border-blue-500 bg-blue-50 shadow-md' : 'border-gray-200'}`}
                      onClick={() => setAccountType("personal")}
                    >
                      <div className="text-center mb-2">
                        <span className="text-xl bg-blue-100 h-12 w-12 rounded-full inline-flex items-center justify-center text-blue-700">👤</span>
                      </div>
                      <h4 className="font-medium text-center mb-1">Pessoal</h4>
                      <p className="text-xs text-gray-600 text-center">Ideal para uso individual sem foco em marketing</p>
                    </div>
                    
                    <div 
                      className={`cursor-pointer rounded-lg border p-4 transition-all hover:border-blue-300 hover:shadow ${accountType === "business" ? 'border-blue-500 bg-blue-50 shadow-md' : 'border-gray-200'}`}
                      onClick={() => setAccountType("business")}
                    >
                      <div className="text-center mb-2">
                        <span className="text-xl bg-blue-100 h-12 w-12 rounded-full inline-flex items-center justify-center text-blue-700">🏢</span>
                      </div>
                      <h4 className="font-medium text-center mb-1">Business</h4>
                      <p className="text-xs text-gray-600 text-center">Para empresas e marcas que precisam de ferramentas de análise</p>
                    </div>
                    
                    <div 
                      className={`cursor-pointer rounded-lg border p-4 transition-all hover:border-blue-300 hover:shadow ${accountType === "creator" ? 'border-blue-500 bg-blue-50 shadow-md' : 'border-gray-200'}`}
                      onClick={() => setAccountType("creator")}
                    >
                      <div className="text-center mb-2">
                        <span className="text-xl bg-blue-100 h-12 w-12 rounded-full inline-flex items-center justify-center text-blue-700">🎬</span>
                      </div>
                      <h4 className="font-medium text-center mb-1">Creator</h4>
                      <p className="text-xs text-gray-600 text-center">Para influenciadores e criadores de conteúdo</p>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-between pt-6">
                  <Button 
                    variant="outline" 
                    className="border-blue-200 text-blue-700"
                    onClick={prevStep}
                  >
                    Voltar
                  </Button>
                  <Button 
                    className="bg-blue-600 hover:bg-blue-700"
                    onClick={nextStep}
                    disabled={!accountType}
                  >
                    Continuar
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        );
      
      case "knowledge":
        return (
          <div className="flex flex-col items-center justify-center py-12">
            <div className="w-full max-w-4xl">
              <Card className="bg-white border border-blue-100 shadow-md">
                <CardHeader className="pb-4">
                  <CardTitle className="text-2xl text-center text-blue-800">
                    Qual é o seu nível de conhecimento em marketing no Instagram?
                  </CardTitle>
                  <CardDescription className="text-center">
                    Isso nos ajudará a personalizar as recomendações ao seu nível de experiência.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 gap-4 max-w-2xl mx-auto">
                    <div 
                      className={`cursor-pointer rounded-lg border p-5 transition-all hover:border-blue-300 hover:shadow ${knowledgeLevel === "beginner" ? 'border-blue-500 bg-blue-50 shadow-md' : 'border-gray-200'}`}
                      onClick={() => setKnowledgeLevel("beginner")}
                    >
                      <div className="flex items-center">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 mr-4">
                          <span className="text-2xl">👶</span>
                        </div>
                        <div>
                          <h4 className="font-medium text-lg">Iniciante</h4>
                          <p className="text-gray-600">Sei postar, mas não entendo de anúncios.</p>
                        </div>
                      </div>
                      {knowledgeLevel === "beginner" && (
                        <div className="mt-3 bg-blue-100 p-3 rounded text-sm text-blue-800">
                          <strong>Exemplo de ajuda:</strong> Vamos te guiar desde o básico!
                        </div>
                      )}
                    </div>
                    
                    <div 
                      className={`cursor-pointer rounded-lg border p-5 transition-all hover:border-blue-300 hover:shadow ${knowledgeLevel === "intermediate" ? 'border-blue-500 bg-blue-50 shadow-md' : 'border-gray-200'}`}
                      onClick={() => setKnowledgeLevel("intermediate")}
                    >
                      <div className="flex items-center">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 mr-4">
                          <span className="text-2xl">🚀</span>
                        </div>
                        <div>
                          <h4 className="font-medium text-lg">Intermediário</h4>
                          <p className="text-gray-600">Já testei impulsionar posts.</p>
                        </div>
                      </div>
                      {knowledgeLevel === "intermediate" && (
                        <div className="mt-3 bg-blue-100 p-3 rounded text-sm text-blue-800">
                          <strong>Exemplo de ajuda:</strong> Focaremos em otimização.
                        </div>
                      )}
                    </div>
                    
                    <div 
                      className={`cursor-pointer rounded-lg border p-5 transition-all hover:border-blue-300 hover:shadow ${knowledgeLevel === "advanced" ? 'border-blue-500 bg-blue-50 shadow-md' : 'border-gray-200'}`}
                      onClick={() => setKnowledgeLevel("advanced")}
                    >
                      <div className="flex items-center">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 mr-4">
                          <span className="text-2xl">🧠</span>
                        </div>
                        <div>
                          <h4 className="font-medium text-lg">Avançado</h4>
                          <p className="text-gray-600">Uso Meta Ads Manager.</p>
                        </div>
                      </div>
                      {knowledgeLevel === "advanced" && (
                        <div className="mt-3 bg-blue-100 p-3 rounded text-sm text-blue-800">
                          <strong>Exemplo de ajuda:</strong> Mostrarei configurações profissionais.
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {knowledgeLevel && (
                    <div className="mt-6 px-4">
                      <h4 className="text-center text-sm font-medium text-gray-500 mb-3">Complexidade das Recomendações</h4>
                      <div className="w-full bg-gray-200 rounded-full h-2.5">
                        <div 
                          className="bg-blue-600 h-2.5 rounded-full" 
                          style={{
                            width: knowledgeLevel === "beginner" ? "33%" : knowledgeLevel === "intermediate" ? "66%" : "100%"
                          }}
                        ></div>
                      </div>
                    </div>
                  )}
                </CardContent>
                <CardFooter className="flex justify-between pt-6">
                  <Button 
                    variant="outline" 
                    className="border-blue-200 text-blue-700"
                    onClick={prevStep}
                  >
                    Voltar
                  </Button>
                  <Button 
                    className="bg-blue-600 hover:bg-blue-700"
                    onClick={nextStep}
                    disabled={!knowledgeLevel}
                  >
                    Continuar
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        );
        
      case "result":
        return (
          <div className="flex flex-col items-center justify-center py-12">
            <div className="w-full max-w-4xl">
              <Card className="bg-gradient-to-b from-blue-50 to-white border border-blue-100 shadow-md">
                <CardHeader className="pb-4">
                  <CardTitle className="text-2xl text-center text-blue-800">
                    Resultado do Diagnóstico
                  </CardTitle>
                  <CardDescription className="text-center">
                    Baseado nas suas respostas, criamos um plano personalizado para sua campanha no Instagram.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="bg-white rounded-lg border border-blue-100 p-6 shadow-sm">
                    <div className="mb-6">
                      <h3 className="text-lg font-medium text-blue-800 mb-3 flex items-center">
                        <span className="mr-2">📌</span> Seu Perfil:
                      </h3>
                      <ul className="space-y-3">
                        <li className="flex items-start">
                          <div className="h-6 w-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-800 mr-3 mt-0.5">
                            <span className="text-xs font-bold">1</span>
                          </div>
                          <div>
                            <strong className="text-gray-800">Objetivo:</strong> 
                            <span className="ml-1 text-gray-700">
                              {objective === "awareness" ? "Consciência (Awareness)" : 
                               objective === "consideration" ? "Consideração" : "Conversão"}
                            </span>
                          </div>
                        </li>
                        <li className="flex items-start">
                          <div className="h-6 w-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-800 mr-3 mt-0.5">
                            <span className="text-xs font-bold">2</span>
                          </div>
                          <div>
                            <strong className="text-gray-800">Conta:</strong> 
                            <span className="ml-1 text-gray-700">
                              {accountType === "personal" ? "Pessoal" : accountType === "business" ? "Business" : "Creator"}
                              {accountType === "personal" && (
                                <span className="ml-2 bg-yellow-100 text-yellow-800 text-xs py-0.5 px-2 rounded">
                                  Recomendação: Migre para Business! 
                                  <button className="ml-1 underline">Como fazer</button>
                                </span>
                              )}
                            </span>
                          </div>
                        </li>
                        <li className="flex items-start">
                          <div className="h-6 w-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-800 mr-3 mt-0.5">
                            <span className="text-xs font-bold">3</span>
                          </div>
                          <div>
                            <strong className="text-gray-800">Nível de conhecimento:</strong> 
                            <span className="ml-1 text-gray-700">
                              {knowledgeLevel === "beginner" ? "Iniciante" : knowledgeLevel === "intermediate" ? "Intermediário" : "Avançado"}
                            </span>
                            <span className="ml-2 bg-blue-100 text-blue-800 text-xs py-0.5 px-2 rounded">
                              Estratégia: {objective === "conversion" ? "Foco em conversão direta" : 
                               objective === "consideration" ? "Foco em engajamento e interatividade" : "Foco em visibilidade e reconhecimento"}
                            </span>
                          </div>
                        </li>
                      </ul>
                    </div>
                    
                    <div className="mb-6">
                      <h3 className="text-lg font-medium text-blue-800 mb-3 flex items-center">
                        <span className="mr-2">🎯</span> 3 Ações Imediatas:
                      </h3>
                      <ul className="space-y-4">
                        <li className="flex items-start">
                          <div className="h-6 w-6 rounded-full bg-green-100 flex items-center justify-center text-green-800 mr-3 mt-0.5">
                            <span className="text-xs font-bold">1</span>
                          </div>
                          <div>
                            {objective === "conversion" ? (
                              <span className="text-gray-700">
                                Teste um post com desconto (ex: "Use o cupom PRIMEIRACOMPRA").
                              </span>
                            ) : objective === "consideration" ? (
                              <span className="text-gray-700">
                                Crie conteúdo interativo como enquetes, perguntas e vídeos que incentivem comentários.
                              </span>
                            ) : (
                              <span className="text-gray-700">
                                Crie conteúdo mostrando os bastidores da sua marca e o processo de produção.
                              </span>
                            )}
                          </div>
                        </li>
                        <li className="flex items-start">
                          <div className="h-6 w-6 rounded-full bg-green-100 flex items-center justify-center text-green-800 mr-3 mt-0.5">
                            <span className="text-xs font-bold">2</span>
                          </div>
                          <div>
                            {objective === "conversion" ? (
                              <span className="text-gray-700">
                                Ative o botão "Compre Agora" no perfil e implemente o pixel para rastreamento de conversões.
                              </span>
                            ) : objective === "consideration" ? (
                              <span className="text-gray-700">
                                Configure um fluxo de mensagens automáticas para captar leads via WhatsApp ou Messenger.
                              </span>
                            ) : (
                              <span className="text-gray-700">
                                Estabeleça um calendário de conteúdo com postagens regulares (3-5x por semana).
                              </span>
                            )}
                          </div>
                        </li>
                        <li className="flex items-start">
                          <div className="h-6 w-6 rounded-full bg-green-100 flex items-center justify-center text-green-800 mr-3 mt-0.5">
                            <span className="text-xs font-bold">3</span>
                          </div>
                          <div>
                            <span className="text-gray-700">
                              {objective === "conversion" ? (
                                <span>
                                  Segmentação: Focada em compradores ativos com interesse em {platform === "instagram" ? "produtos similares aos seus" : "seu nicho específico"}.
                                </span>
                              ) : objective === "consideration" ? (
                                <span>
                                  Implemente remarketing para pessoas que interagiram com seu conteúdo nos últimos 30 dias.
                                </span>
                              ) : (
                                <span>
                                  Utilize hashtags relevantes e segmentação ampla para maximizar alcance e visibilidade.
                                </span>
                              )}
                            </span>
                          </div>
                        </li>
                      </ul>
                    </div>
                    
                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                      <h4 className="font-medium text-gray-800 mb-2">Glossário Rápido:</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                        <div className="flex items-start">
                          <span className="font-semibold text-blue-700 mr-2">CPC:</span>
                          <span className="text-gray-600">Custo por Clique - valor pago cada vez que alguém clica no seu anúncio. Meta: abaixo de R$ 1,00.</span>
                        </div>
                        <div className="flex items-start">
                          <span className="font-semibold text-blue-700 mr-2">CTR:</span>
                          <span className="text-gray-600">Taxa de Cliques - porcentagem de pessoas que clicam após verem seu anúncio. Meta: acima de 1%.</span>
                        </div>
                      </div>
                    </div>
                   
                    {/* Execução de Campanha Guiada */}
                    <div className="mt-6 bg-white rounded-lg border border-blue-100 p-6 shadow-sm">
                      <h3 className="text-lg font-medium text-blue-800 mb-4">Execução de Campanha Guiada</h3>
                      <div className="bg-blue-50 border border-blue-100 p-5 rounded-lg mb-4">
                        <h4 className="font-medium text-blue-800 mb-3">Passo a passo para execução eficiente</h4>
                        
                        <div className="space-y-4">
                          <div className="flex">
                            <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-800 mr-3 flex-shrink-0">
                              <span className="text-sm font-bold">1</span>
                            </div>
                            <div>
                              <h5 className="font-medium text-blue-800">Defina seu objetivo de marketing</h5>
                              <p className="text-sm text-gray-600 mt-1">
                                Escolha entre consciência, consideração ou conversão com base nos objetivos do seu negócio.
                                Cada objetivo usará diferentes métricas e estratégias criativas.                              
                              </p>
                            </div>
                          </div>
                          
                          <div className="flex">
                            <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-800 mr-3 flex-shrink-0">
                              <span className="text-sm font-bold">2</span>
                            </div>
                            <div>
                              <h5 className="font-medium text-blue-800">Configure sua conta de anúncios</h5>
                              <p className="text-sm text-gray-600 mt-1">
                                Certifique-se de que sua conta de negócios está configurada corretamente e conectada à sua página.
                                Para anúncios no Instagram, utilize o Facebook Business Manager.
                              </p>
                            </div>
                          </div>
                          
                          <div className="flex">
                            <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-800 mr-3 flex-shrink-0">
                              <span className="text-sm font-bold">3</span>
                            </div>
                            <div>
                              <h5 className="font-medium text-blue-800">Defina sua segmentação de público</h5>
                              <p className="text-sm text-gray-600 mt-1">
                                Crie uma segmentação precisa usando dados demográficos, interesses e comportamentos relevantes ao seu negócio.
                                Para resultados avançados, use públicos semelhantes baseados em seus clientes existentes.
                              </p>
                            </div>
                          </div>
                          
                          <div className="flex">
                            <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-800 mr-3 flex-shrink-0">
                              <span className="text-sm font-bold">4</span>
                            </div>
                            <div>
                              <h5 className="font-medium text-blue-800">Crie conteúdo persuasivo</h5>
                              <p className="text-sm text-gray-600 mt-1">
                                Desenvolva materiais visuais de alta qualidade seguindo os exemplos de anúncios eficientes mostrados acima.
                                Assegure-se de que seu texto tenha uma proposta de valor clara e um call-to-action forte.
                              </p>
                            </div>
                          </div>
                          
                          <div className="flex">
                            <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-800 mr-3 flex-shrink-0">
                              <span className="text-sm font-bold">5</span>
                            </div>
                            <div>
                              <h5 className="font-medium text-blue-800">Defina orçamento e cronograma</h5>
                              <p className="text-sm text-gray-600 mt-1">
                                Estabeleça um orçamento adequado aos seus objetivos e distribua-o ao longo do tempo para maximizar resultados.
                                Para novos anunciantes, recomendamos começar com campanhas de teste de pelo menos 5-7 dias.
                              </p>
                            </div>
                          </div>
                          
                          <div className="flex">
                            <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-800 mr-3 flex-shrink-0">
                              <span className="text-sm font-bold">6</span>
                            </div>
                            <div>
                              <h5 className="font-medium text-blue-800">Acompanhe e otimize</h5>
                              <p className="text-sm text-gray-600 mt-1">
                                Monitor seus resultados diariamente e faça ajustes quando necessário. Foque nas métricas 
                                relevantes ao seu objetivo (alcance para consciência, engajamento para consideração, conversões para vendas).
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Comparativo detalhado de anúncios */}
                  <div className="mt-6 bg-white rounded-lg border border-blue-100 p-6 shadow-sm">
                    <h3 className="text-lg font-medium text-blue-800 mb-4">Comparativo de Anúncios</h3>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <div>
                        <h4 className="text-center font-medium text-green-700 mb-2">Anúncio Eficiente</h4>
                        <div className="aspect-square bg-gray-100 rounded-md flex items-center justify-center border border-gray-200 mb-2">
                          <span className="text-gray-400 text-sm">[Imagem de Alta Qualidade]</span>
                        </div>
                        <div className="bg-green-50 border border-green-100 p-3 rounded-md mb-3">
                          <h5 className="font-medium text-green-800 mb-1">Exemplo: Curso de Marketing Digital</h5>
                          <div className="mb-2">
                            <span className="text-sm font-medium text-gray-700">Elemento visual:</span>
                            <p className="text-sm text-gray-600">Vídeo curto com legendas automáticas, mostrando uma transformação real (antes e depois) de um cliente.</p>
                          </div>
                          <div className="mb-2">
                            <span className="text-sm font-medium text-gray-700">Texto (caption):</span>
                            <p className="text-sm text-gray-600 italic">"Você quer atrair mais clientes usando o Instagram? Veja como a Ana dobrou suas vendas em 30 dias! 🔥 Inscreva-se no curso gratuito agora! Link na bio ou arraste pra cima."</p>
                          </div>
                          <div>
                            <span className="text-sm font-medium text-gray-700">Call-to-action:</span>
                            <p className="text-sm text-gray-600">Claro e direto: "Inscreva-se agora!" com botão "Saiba mais".</p>
                          </div>
                        </div>
                        <ul className="space-y-1 text-sm">
                          <li className="flex items-start">
                            <span className="text-green-500 mr-2">✅</span>
                            <span className="text-gray-700">Imagem nítida e bem iluminada</span>
                          </li>
                          <li className="flex items-start">
                            <span className="text-green-500 mr-2">✅</span>
                            <span className="text-gray-700">Call-to-action claro e direto</span>
                          </li>
                          <li className="flex items-start">
                            <span className="text-green-500 mr-2">✅</span>
                            <span className="text-gray-700">Texto conciso com valor claro</span>
                          </li>
                          <li className="flex items-start">
                            <span className="text-green-500 mr-2">✅</span>
                            <span className="text-gray-700">Segmentação com lookalike de compradores</span>
                          </li>
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="text-center font-medium text-red-700 mb-2">Anúncio Ineficiente</h4>
                        <div className="aspect-square bg-gray-100 rounded-md flex items-center justify-center border border-gray-200 mb-2">
                          <span className="text-gray-400 text-sm">[Imagem de Baixa Qualidade]</span>
                        </div>
                        <div className="bg-red-50 border border-red-100 p-3 rounded-md mb-3">
                          <h5 className="font-medium text-red-800 mb-1">Exemplo problemático:</h5>
                          <div className="mb-2">
                            <span className="text-sm font-medium text-gray-700">Elemento visual:</span>
                            <p className="text-sm text-gray-600">Imagem genérica de uma pessoa sorrindo com notebook.</p>
                          </div>
                          <div className="mb-2">
                            <span className="text-sm font-medium text-gray-700">Texto (caption):</span>
                            <p className="text-sm text-gray-600 italic">"Curso de marketing digital. Vagas abertas. Aproveite."</p>
                          </div>
                          <div>
                            <span className="text-sm font-medium text-gray-700">Call-to-action:</span>
                            <p className="text-sm text-gray-600">Ausente ou vago ("confira").</p>
                          </div>
                        </div>
                        <ul className="space-y-1 text-sm">
                          <li className="flex items-start">
                            <span className="text-red-500 mr-2">❌</span>
                            <span className="text-gray-700">Imagem genérica sem conexão emocional</span>
                          </li>
                          <li className="flex items-start">
                            <span className="text-red-500 mr-2">❌</span>
                            <span className="text-gray-700">Texto vago sem proposta de valor clara</span>
                          </li>
                          <li className="flex items-start">
                            <span className="text-red-500 mr-2">❌</span>
                            <span className="text-gray-700">Sem chamada para ação efetiva</span>
                          </li>
                          <li className="flex items-start">
                            <span className="text-red-500 mr-2">❌</span>
                            <span className="text-gray-700">Segmentação ampla e imprecisa</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                    
                    {/* Tabela de comparação */}
                    <div className="mt-6">
                      <h4 className="font-medium text-blue-800 mb-3">Comparação Detalhada</h4>
                      <div className="overflow-x-auto">
                        <table className="w-full border-collapse">
                          <thead>
                            <tr>
                              <th className="p-2 text-left bg-gray-50 border border-gray-200">Elemento</th>
                              <th className="p-2 text-left bg-gray-50 border border-gray-200">Anúncio Eficiente</th>
                              <th className="p-2 text-left bg-gray-50 border border-gray-200">Anúncio Ineficiente</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td className="p-2 border border-gray-200 font-medium">Visual</td>
                              <td className="p-2 border border-gray-200">Vídeo real com pessoa falando, gerando conexão</td>
                              <td className="p-2 border border-gray-200">Foto de banco de imagens, genérica e fria</td>
                            </tr>
                            <tr>
                              <td className="p-2 border border-gray-200 font-medium">Texto/Copy</td>
                              <td className="p-2 border border-gray-200">"Dobrei minhas vendas em 30 dias!" – Promessa clara</td>
                              <td className="p-2 border border-gray-200">"Curso de Marketing Digital. Vagas abertas." – Genérico</td>
                            </tr>
                            <tr>
                              <td className="p-2 border border-gray-200 font-medium">Emoção/Gatilho</td>
                              <td className="p-2 border border-gray-200">Mostra resultado real (prova social)</td>
                              <td className="p-2 border border-gray-200">Não desperta curiosidade ou urgência</td>
                            </tr>
                            <tr>
                              <td className="p-2 border border-gray-200 font-medium">Design</td>
                              <td className="p-2 border border-gray-200">Cores fortes, destaque para o CTA</td>
                              <td className="p-2 border border-gray-200">Tons neutros, sem destaque visual</td>
                            </tr>
                            <tr>
                              <td className="p-2 border border-gray-200 font-medium">Call to Action</td>
                              <td className="p-2 border border-gray-200">"Inscreva-se agora!" – Direto e com urgência</td>
                              <td className="p-2 border border-gray-200">Nenhum CTA visível</td>
                            </tr>
                            <tr>
                              <td className="p-2 border border-gray-200 font-medium">Objetivo claro</td>
                              <td className="p-2 border border-gray-200">Levar o usuário à conversão com promessa e ação</td>
                              <td className="p-2 border border-gray-200">Apenas informativo, não orientado à conversão</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                    
                    {/* Segundo exemplo */}
                    <div className="mt-6">
                      <h4 className="text-center font-medium text-blue-800 mb-3">Exemplo adicional: E-commerce de Roupas Fitness</h4>
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div className="bg-green-50 border border-green-100 p-3 rounded-md">
                          <h5 className="font-medium text-green-800 mb-1">Anúncio Eficiente:</h5>
                          <div className="mb-2">
                            <span className="text-sm font-medium text-gray-700">Visual:</span>
                            <p className="text-sm text-gray-600">Vídeo mostrando o produto em uso (modelo fazendo exercícios com a roupa).</p>
                          </div>
                          <div className="mb-2">
                            <span className="text-sm font-medium text-gray-700">Texto:</span>
                            <p className="text-sm text-gray-600 italic">"Legging Anticelulite + Cós Alto que não enrola! Conforto e estilo pra sua rotina fitness 💪. 20% OFF só hoje! Frete grátis pra todo Brasil."</p>
                          </div>
                          <div>
                            <span className="text-sm font-medium text-gray-700">Resultados:</span>
                            <p className="text-sm text-gray-600">Alto engajamento, boa taxa de conversão (CPA baixo).</p>
                          </div>
                        </div>
                        
                        <div className="bg-red-50 border border-red-100 p-3 rounded-md">
                          <h5 className="font-medium text-red-800 mb-1">Anúncio Ineficiente:</h5>
                          <div className="mb-2">
                            <span className="text-sm font-medium text-gray-700">Visual:</span>
                            <p className="text-sm text-gray-600">Foto do produto dobrado sobre uma mesa.</p>
                          </div>
                          <div className="mb-2">
                            <span className="text-sm font-medium text-gray-700">Texto:</span>
                            <p className="text-sm text-gray-600 italic">"Nova coleção de roupas fitness. Visite nosso site."</p>
                          </div>
                          <div>
                            <span className="text-sm font-medium text-gray-700">Resultados:</span>
                            <p className="text-sm text-gray-600">Baixo ROI, poucos cliques e vendas.</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-between pt-6">
                  <Button 
                    variant="outline" 
                    className="border-blue-200 text-blue-700"
                    onClick={prevStep}
                  >
                    Voltar
                  </Button>
                  <div className="flex gap-3">
                    <Button 
                      variant="outline"
                      className="border-blue-200 text-blue-700 hover:bg-blue-50"
                      onClick={() => alert("Funcionalidade de download em PDF será implementada em breve.")}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                        <polyline points="7 10 12 15 17 10"></polyline>
                        <line x1="12" y1="15" x2="12" y2="3"></line>
                      </svg>
                      Baixar PDF
                    </Button>
                    <Button 
                      className="bg-blue-600 hover:bg-blue-700"
                      onClick={() => alert("O tutorial passo a passo será implementado em breve.")}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
                        <polyline points="9 11 12 14 22 4"></polyline>
                        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
                      </svg>
                      Criar Campanha Guiada
                    </Button>
                  </div>
                </CardFooter>
              </Card>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 to-blue-100">
      <Header />
      
      <main className="flex-grow">
        <div className="max-w-7xl mx-auto px-4 py-10 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-blue-900">Implementação de Campanhas</h1>
            <p className="text-lg text-blue-700 mt-2">
              Otimize a execução das suas campanhas em todas as redes sociais de forma prática e didática.
            </p>
          </div>
          
          <div className="mb-8 bg-white rounded-xl border border-blue-200 p-6 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <div 
                className={`cursor-pointer rounded-lg border p-4 transition-all hover:border-blue-300 hover:bg-blue-50 ${platform === "instagram" ? 'border-blue-500 bg-blue-50 shadow-sm' : 'border-gray-200'}`}
                onClick={() => setPlatform("instagram")}
              >
                <div className="flex flex-col items-center justify-center">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white mb-2">
                    {PlatformIcons.instagram}
                  </div>
                  <h3 className="font-medium">Instagram</h3>
                </div>
              </div>
              
              <div 
                className={`cursor-pointer rounded-lg border p-4 transition-all hover:border-blue-300 hover:bg-blue-50 ${platform === "facebook" ? 'border-blue-500 bg-blue-50 shadow-sm' : 'border-gray-200'}`}
                onClick={() => setPlatform("facebook")}
              >
                <div className="flex flex-col items-center justify-center">
                  <div className="h-12 w-12 rounded-full bg-blue-600 flex items-center justify-center text-white mb-2">
                    {PlatformIcons.facebook}
                  </div>
                  <h3 className="font-medium">Facebook</h3>
                </div>
              </div>
              
              <div 
                className={`cursor-pointer rounded-lg border p-4 transition-all hover:border-blue-300 hover:bg-blue-50 ${platform === "linkedin" ? 'border-blue-500 bg-blue-50 shadow-sm' : 'border-gray-200'}`}
                onClick={() => setPlatform("linkedin")}
              >
                <div className="flex flex-col items-center justify-center">
                  <div className="h-12 w-12 rounded-full bg-blue-700 flex items-center justify-center text-white mb-2">
                    {PlatformIcons.linkedin}
                  </div>
                  <h3 className="font-medium">LinkedIn</h3>
                </div>
              </div>
              
              <div 
                className={`cursor-pointer rounded-lg border p-4 transition-all hover:border-blue-300 hover:bg-blue-50 ${platform === "twitter" ? 'border-blue-500 bg-blue-50 shadow-sm' : 'border-gray-200'}`}
                onClick={() => setPlatform("twitter")}
              >
                <div className="flex flex-col items-center justify-center">
                  <div className="h-12 w-12 rounded-full bg-black flex items-center justify-center text-white mb-2">
                    {PlatformIcons.twitter}
                  </div>
                  <h3 className="font-medium">Twitter/X</h3>
                </div>
              </div>
              
              <div 
                className={`cursor-pointer rounded-lg border p-4 transition-all hover:border-blue-300 hover:bg-blue-50 ${platform === "tiktok" ? 'border-blue-500 bg-blue-50 shadow-sm' : 'border-gray-200'}`}
                onClick={() => setPlatform("tiktok")}
              >
                <div className="flex flex-col items-center justify-center">
                  <div className="h-12 w-12 rounded-full bg-black flex items-center justify-center text-white mb-2">
                    {PlatformIcons.tiktok}
                  </div>
                  <h3 className="font-medium">TikTok</h3>
                </div>
              </div>
            </div>
            
            <div className="mt-6 text-center">
              <Button 
                className="bg-blue-600 hover:bg-blue-700 px-8 py-6 text-lg"
                onClick={() => setCurrentStep(0)}
              >
                Iniciar Diagnóstico para {platform.charAt(0).toUpperCase() + platform.slice(1)}
              </Button>
            </div>
          </div>
          
          {/* Conteúdo dinamico baseado no passo atual */}
          {renderStep()}
        </div>
      </main>
      
      <Footer />
    </div>
  );
}