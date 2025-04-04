import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Link } from "wouter";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle2, LightbulbIcon, FastForward, Target, BarChart2, Users } from "lucide-react";

export default function About() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Banner Hero */}
          <div className="bg-[#010D26] text-white rounded-lg p-8 mb-12 gradient-bg">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-center">
              <span className="text-[#F2A007]">Intents</span> Marketing - <span className="text-gradient">Seu Parceiro de resultados de Marketing Digital</span>
            </h1>
            
            <div className="mb-10 text-center">
              <p className="text-xl mb-8 max-w-2xl mx-auto">
                Uma plataforma completa para desenvolver, implementar e avaliar estratégias de marketing digital eficazes.
              </p>
              <div className="flex justify-center gap-4 flex-wrap">
                <Link href="/register">
                  <Button size="lg" className="font-semibold bg-[#F2A007] hover:bg-[#BF5B04] text-white border-none">
                    Comece Gratuitamente
                  </Button>
                </Link>
                <Link href="/login">
                  <Button variant="outline" size="lg" className="font-semibold border-[#0367A6] text-white hover:bg-[#0367A6]/20">
                    Faça Login
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          <section className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Como Funciona</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2">
                    <LightbulbIcon className="h-5 w-5 text-primary" />
                    Aprenda
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p>
                    Acesse conteúdos educativos que explicam conceitos fundamentais de marketing digital, como análise SWOT, 
                    construção de persona, e estratégias de campanhas através de vídeos, tutoriais e guias passo a passo.
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5 text-primary" />
                    Aplique
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p>
                    Use ferramentas práticas e interativas que auxiliam na criação de seus próprios elementos de
                    marketing, como a análise de competidores, gerador de personas e matriz SWOT.
                  </p>
                </CardContent>
              </Card>
            </div>

            <Tabs defaultValue="planejamento" className="w-full">
              <TabsList className="grid grid-cols-2 md:grid-cols-4 w-full mb-8">
                <TabsTrigger value="planejamento">1. Planejamento</TabsTrigger>
                <TabsTrigger value="campanhas">2. Campanhas</TabsTrigger>
                <TabsTrigger value="implementacao">3. Implementação</TabsTrigger>
                <TabsTrigger value="avaliacao">4. Avaliação</TabsTrigger>
              </TabsList>
              
              <TabsContent value="planejamento" className="border p-6 rounded-lg">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Target className="h-5 w-5 text-primary" />
                  Canvas de Marketing Digital
                </h3>
                <p className="mb-3">
                  Desenvolva uma visão completa da sua estratégia de marketing utilizando nosso Canvas, 
                  dividido em três blocos principais:
                </p>
                <ul className="space-y-4 mb-4">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-semibold">Mercado:</span> Análise SWOT completa, mapeamento de competidores e criação de personas.
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-semibold">Objetivos:</span> Definição clara de metas, estruturação do funil de vendas e escolha de KPIs.
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-semibold">Estratégia:</span> Posicionamento de marca, desenvolvimento de mensagens e escolha de canais.
                    </div>
                  </li>
                </ul>
                <p>
                  Cada elemento do Canvas possui botões "Aprenda" e "Aplique" que dão acesso a recursos educativos
                  e ferramentas práticas para aprofundar seu conhecimento e aplicá-lo imediatamente.
                </p>
              </TabsContent>
              
              <TabsContent value="campanhas" className="border p-6 rounded-lg">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <FastForward className="h-5 w-5 text-primary" />
                  Estruturação de Campanhas
                </h3>
                <p className="mb-3">
                  Crie campanhas de marketing alinhadas com sua estratégia:
                </p>
                <ul className="space-y-4 mb-4">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-semibold">Objetivos específicos:</span> Defina metas mensuráveis para cada campanha.
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-semibold">Público-alvo:</span> Segmente suas campanhas de acordo com as personas criadas.
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-semibold">Escolha de canais:</span> Selecione os canais mais eficazes para cada campanha.
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-semibold">Cronograma:</span> Planeje quando e como suas campanhas serão executadas.
                    </div>
                  </li>
                </ul>
              </TabsContent>
              
              <TabsContent value="implementacao" className="border p-6 rounded-lg">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  Implementação Prática
                </h3>
                <p className="mb-3">
                  Acompanhe a execução de suas campanhas de marketing:
                </p>
                <ul className="space-y-4 mb-4">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-semibold">Checklists:</span> Crie e acompanhe tarefas específicas para cada campanha.
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-semibold">Priorização:</span> Organize suas atividades conforme sua importância e urgência.
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-semibold">Acompanhamento:</span> Monitore o progresso de implementação de cada elemento.
                    </div>
                  </li>
                </ul>
              </TabsContent>
              
              <TabsContent value="avaliacao" className="border p-6 rounded-lg">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <BarChart2 className="h-5 w-5 text-primary" />
                  Avaliação de Resultados
                </h3>
                <p className="mb-3">
                  Meça e analise os resultados obtidos com suas estratégias:
                </p>
                <ul className="space-y-4 mb-4">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-semibold">Métricas:</span> Adicione e acompanhe KPIs relevantes para seus objetivos.
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-semibold">Comparação:</span> Analise valores planejados versus resultados alcançados.
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-semibold">Insights:</span> Registre aprendizados e oportunidades de melhoria.
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-semibold">Relatórios:</span> Gere relatórios detalhados que podem ser exportados e compartilhados.
                    </div>
                  </li>
                </ul>
              </TabsContent>
            </Tabs>
          </section>

          <section className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Benefícios</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">Simplificação</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>
                    Transforme conceitos complexos de marketing em passos práticos e acessíveis, 
                    mesmo para quem está começando.
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">Aprendizado Contínuo</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>
                    Aprenda enquanto constrói sua estratégia, com recursos educativos integrados 
                    em cada etapa do processo.
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">Visão Integrada</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>
                    Mantenha todos os elementos da sua estratégia de marketing conectados e 
                    alinhados com seus objetivos de negócio.
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">Eficiência</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>
                    Economize tempo com ferramentas que automatizam processos de planejamento e
                    acompanhamento de campanhas.
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">Resultados Mensuráveis</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>
                    Acompanhe métricas relevantes e visualize o impacto real das suas 
                    estratégias de marketing.
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">Adaptabilidade</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>
                    Ajuste sua estratégia com base em dados reais e lições aprendidas ao 
                    longo do processo.
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>

          <section className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-8">Comece Sua Jornada</h2>
            <p className="text-xl mb-8">
              Transforme a maneira como você planeja e executa suas estratégias de marketing digital.
            </p>
            <Link href="/register">
              <Button size="lg" className="font-semibold">
                Criar Conta Gratuita
              </Button>
            </Link>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}