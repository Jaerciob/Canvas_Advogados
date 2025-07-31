import React from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { CheckCircle2, TrendingUp, Target, Puzzle, Users } from "lucide-react";

interface PersonaAprendaStoryProps {
  onNavigateToAplique: () => void;
}

export default function PersonaAprendaStory({ onNavigateToAplique }: PersonaAprendaStoryProps) {
  return (
    <div className="max-w-4xl mx-auto">
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="text-3xl text-center text-[#010D26]">
            A história da Adriana: Transformando sua startup com personas
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-8">
          {/* Quem é Adriana */}
          <section>
            <h3 className="text-xl font-semibold mb-4 text-[#022859]">Quem é Adriana?</h3>
            <p className="text-gray-700 leading-relaxed">
              Adriana, 29 anos, é nutricionista e fundadora da "NutriGo", uma startup de delivery de alimentação saudável.
              Formada em nutrição com especialização em gastronomia funcional, ela iniciou seu negócio há 1 ano
              com a missão de tornar a alimentação saudável mais acessível e conveniente.
            </p>
          </section>

          {/* O Desafio */}
          <section>
            <h3 className="text-xl font-semibold mb-4 text-[#022859]">O Desafio</h3>
            <p className="text-gray-700 mb-4">
              Após seis meses de operação, Adriana percebeu que seus esforços de marketing não estavam gerando 
              os resultados esperados:
            </p>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                <span>Alto custo para adquirir novos clientes</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                <span>Dificuldade para criar conteúdo que engajasse seu público</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                <span>Incerteza sobre quais canais de marketing priorizar</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                <span>Taxa de conversão abaixo do esperado em suas campanhas</span>
              </li>
            </ul>
          </section>

          {/* A Descoberta das Personas */}
          <section>
            <h3 className="text-xl font-semibold mb-4 text-[#022859]">A Descoberta das Personas</h3>
            <p className="text-gray-700 mb-6">
              Em uma mentoria, Adriana aprendeu sobre a diferença entre ter um <strong>público-alvo amplo</strong> e 
              desenvolver <strong>personas detalhadas</strong>. Ela percebeu que estava tentando falar com "pessoas 
              interessadas em alimentação saudável" — um grupo genérico demais para criar conexões significativas.
            </p>
            
            <div className="bg-gray-50 p-6 rounded-lg border">
              <h4 className="font-semibold mb-4">Público-alvo vs. Persona:</h4>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <p className="font-medium text-blue-600">🎯 Público-alvo:</p>
                  <p className="text-sm text-gray-600 italic">
                    "Pessoas entre 25-45 anos, classe A/B, interessadas em alimentação saudável"
                  </p>
                </div>
                <div className="space-y-2">
                  <p className="font-medium text-purple-600">👤 Persona:</p>
                  <p className="text-sm text-gray-600 italic">
                    "Marina, 32 anos, executiva de marketing, renda R$ 8.000, mãe de 1 filho, pratica yoga 3x semana, prioriza praticidade e qualidade, sem tempo para cozinhar"
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* O Processo de Criação */}
          <section>
            <h3 className="text-xl font-semibold mb-4 text-[#022859]">O Processo de Criação da Persona</h3>
            <p className="text-gray-700 mb-6">
              Adriana seguiu um processo estruturado para criar sua primeira persona:
            </p>
            
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="p-4">
                  <h4 className="font-semibold mb-3">1. Coletou dados reais:</h4>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>Entrevistou 15 clientes frequentes</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>Analisou métricas do Instagram e site</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>Enviou questionários para sua base</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
              
              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="p-4">
                  <h4 className="font-semibold mb-3">2. Identificou padrões:</h4>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>Maioria mulheres (75%)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>Entre 28-35 anos (68%)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>Profissionais com agenda lotada</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>Preocupação com qualidade nutricional</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
              
              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="p-4">
                  <h4 className="font-semibold mb-3">3. Mapeou dores e objetivos:</h4>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>Falta de tempo para preparar refeições</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>Dificuldade em encontrar opções saudáveis</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>Preocupação com composição nutricional</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>Desejo de manter saúde e disposição</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
              
              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="p-4">
                  <h4 className="font-semibold mb-3">4. Estruturou a persona:</h4>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>Dados demográficos</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>Aspectos psicográficos</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>Comportamento de compra</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>Canais preferidos</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>Criou história e contexto</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* A Persona Marina */}
          <section>
            <h3 className="text-xl font-semibold mb-4 text-[#022859]">A Persona "Marina"</h3>
            
            <Card className="border-2 border-gray-200">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="md:w-1/4 flex justify-center">
                    <div className="w-32 h-32 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center">
                      <span className="text-4xl">👩‍💼</span>
                    </div>
                  </div>
                  <div className="md:w-3/4 space-y-4">
                    <h4 className="text-2xl font-bold text-gray-800">Marina Silva</h4>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">Idade:</span>
                        <p className="font-medium">32 anos</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Profissão:</span>
                        <p className="font-medium">Gerente de Marketing</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Estado Civil:</span>
                        <p className="font-medium">Casada, 1 filho</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Renda:</span>
                        <p className="font-medium">R$ 8.000 mensais</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Local:</span>
                        <p className="font-medium">São Paulo, SP</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Rotina:</span>
                        <p className="font-medium">Trabalho remoto + presencial</p>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <div>
                        <h5 className="text-gray-500 text-sm font-medium mb-2">Objetivos:</h5>
                        <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700">
                          <li>Alimentação saudável sem comprometer tempo</li>
                          <li>Manter energia para trabalho e família</li>
                          <li>Controlar peso após gravidez</li>
                        </ul>
                      </div>
                      
                      <div>
                        <h5 className="text-gray-500 text-sm font-medium mb-2">Dores:</h5>
                        <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700">
                          <li>Falta tempo para preparar refeições saudáveis</li>
                          <li>Alimentação afeta seu desempenho</li>
                          <li>Difícil encontrar opções práticas e nutritivas</li>
                        </ul>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <h5 className="text-gray-500 font-medium mb-1">Comportamento Digital:</h5>
                          <p className="text-gray-700">Instagram (2h/dia), WhatsApp, LinkedIn</p>
                        </div>
                        <div>
                          <h5 className="text-gray-500 font-medium mb-1">Valores:</h5>
                          <p className="text-gray-700">Saúde, eficiência, bem-estar familiar</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Resultados Obtidos */}
          <section>
            <h3 className="text-xl font-semibold mb-4 text-[#022859]">Resultados Obtidos</h3>
            <p className="text-gray-700 mb-6">
              Com a persona claramente definida, Adriana conseguiu transformar sua abordagem:
            </p>
            
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="border-green-200 bg-green-50">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <TrendingUp className="h-6 w-6 text-green-600" />
                    <h4 className="font-semibold text-green-800">Marketing direcionado</h4>
                  </div>
                  <p className="text-sm text-gray-700">
                    Mensagens focadas nas dores específicas da "Marina", 
                    comunicando os benefícios em termos de praticidade 
                    e qualidade nutricional, resultando em <strong>40% mais engajamento</strong>.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="border-green-200 bg-green-50">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <Target className="h-6 w-6 text-green-600" />
                    <h4 className="font-semibold text-green-800">Canais otimizados</h4>
                  </div>
                  <p className="text-sm text-gray-700">
                    Concentrou esforços no Instagram e parcerias com empresas,
                    períodos estratégicos de publicação (manhã cedo/noite),
                    reduzindo o CAC em <strong>35%</strong>.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="border-green-200 bg-green-50">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <Puzzle className="h-6 w-6 text-green-600" />
                    <h4 className="font-semibold text-green-800">Produto aperfeiçoado</h4>
                  </div>
                  <p className="text-sm text-gray-700">
                    Criou opções de planos semanais com entrega programada,
                    adicionou informações nutricionais detalhadas,
                    aumentando retenção em <strong>28%</strong>.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="border-green-200 bg-green-50">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <Users className="h-6 w-6 text-green-600" />
                    <h4 className="font-semibold text-green-800">Expansão segmentada</h4>
                  </div>
                  <p className="text-sm text-gray-700">
                    Identificou novas personas complementares 
                    (como "Rafael", executivo fitness), permitindo 
                    expansão controlada e eficiente.
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* CTA */}
          <div className="text-center pt-8 border-t border-gray-200">
            <p className="text-lg font-medium mb-6 text-gray-800">
              Pronto para transformar seu negócio com personas detalhadas?
            </p>
            <Button 
              onClick={onNavigateToAplique}
              size="lg"
              className="bg-[#F2A007] hover:bg-[#BF5B04] text-white px-8 py-3"
            >
              CRIE SUA PERSONA AGORA!
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}