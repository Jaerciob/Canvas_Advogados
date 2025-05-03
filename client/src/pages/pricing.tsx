import { useLocation } from "wouter";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { 
  CheckCircle,
  XCircle,
} from "lucide-react";

export default function Pricing() {
  const [, navigate] = useLocation();

  const Feature = ({ included }: { included: boolean }) => (
    included 
      ? <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" /> 
      : <XCircle className="h-5 w-5 text-gray-300 flex-shrink-0" />
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-[#010D26] to-[#022859] text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                <span className="text-[#0367A6]">Planos e</span> <span className="text-[#F2A007]">Preços</span>
              </h1>
              <p className="text-xl mb-8 text-gray-200 max-w-3xl mx-auto">
                Escolha o plano ideal para suas necessidades de marketing digital
              </p>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Plano Free */}
              <div className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-[#010D26] mb-2">Gratuito</h3>
                  <p className="text-gray-600 mb-6">Comece sua jornada de marketing digital</p>
                  <div className="flex items-baseline mb-6">
                    <span className="text-5xl font-extrabold text-[#010D26]">R$0</span>
                    <span className="text-gray-500 ml-2">/mês</span>
                  </div>
                  <Button 
                    onClick={() => navigate("/register")}
                    className="w-full bg-[#0367A6] hover:bg-[#022859] text-white"
                  >
                    Registrar Grátis
                  </Button>
                </div>
                <div className="p-6 bg-gray-50 border-t border-gray-100 space-y-4">
                  <h4 className="font-semibold text-[#010D26] mb-2">Inclui:</h4>
                  <div className="space-y-3">
                    <div className="flex items-start">
                      <Feature included={true} />
                      <span className="ml-2 text-gray-600">Acesso ao conteúdo educacional</span>
                    </div>
                    <div className="flex items-start">
                      <Feature included={true} />
                      <span className="ml-2 text-gray-600">Canvas de Marketing básico</span>
                    </div>
                    <div className="flex items-start">
                      <Feature included={true} />
                      <span className="ml-2 text-gray-600">1 projeto gratuito</span>
                    </div>
                    <div className="flex items-start">
                      <Feature included={false} />
                      <span className="ml-2 text-gray-500">Planejamento com IA</span>
                    </div>
                    <div className="flex items-start">
                      <Feature included={false} />
                      <span className="ml-2 text-gray-500">Avaliação avançada</span>
                    </div>
                    <div className="flex items-start">
                      <Feature included={false} />
                      <span className="ml-2 text-gray-500">Suporte prioritário</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Plano Pro */}
              <div className="bg-white border-2 border-[#0367A6] rounded-lg shadow-md relative z-10 transform md:-translate-y-4 scale-105">
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <span className="bg-[#0367A6] text-white px-4 py-1 rounded-full text-sm font-medium">Mais Popular</span>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-[#010D26] mb-2">IA Planner</h3>
                  <p className="text-gray-600 mb-6">Planejamento inteligente para seu negócio</p>
                  <div className="flex items-baseline mb-6">
                    <span className="text-5xl font-extrabold text-[#010D26]">R$49,90</span>
                    <span className="text-gray-500 ml-2">/mês</span>
                  </div>
                  <Button 
                    onClick={() => navigate("/register")}
                    className="w-full bg-[#F2A007] hover:bg-[#BF5B04] text-white"
                  >
                    Começar Agora
                  </Button>
                </div>
                <div className="p-8 bg-gray-50 border-t border-gray-100 space-y-4">
                  <h4 className="font-semibold text-[#010D26] mb-2">Tudo do plano gratuito, mais:</h4>
                  <div className="space-y-3">
                    <div className="flex items-start">
                      <Feature included={true} />
                      <span className="ml-2 text-gray-600">Planejamento assistido por IA</span>
                    </div>
                    <div className="flex items-start">
                      <Feature included={true} />
                      <span className="ml-2 text-gray-600">Sugestões personalizadas</span>
                    </div>
                    <div className="flex items-start">
                      <Feature included={true} />
                      <span className="ml-2 text-gray-600">Até 5 projetos simultâneos</span>
                    </div>
                    <div className="flex items-start">
                      <Feature included={true} />
                      <span className="ml-2 text-gray-600">Campanhas ilimitadas</span>
                    </div>
                    <div className="flex items-start">
                      <Feature included={true} />
                      <span className="ml-2 text-gray-600">Ferramenta de análise SWOT</span>
                    </div>
                    <div className="flex items-start">
                      <Feature included={false} />
                      <span className="ml-2 text-gray-500">Análise avançada de concorrência</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Plano Enterprise */}
              <div className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-[#010D26] mb-2">Marketing Expert</h3>
                  <p className="text-gray-600 mb-6">Solução completa para profissionais</p>
                  <div className="flex items-baseline mb-6">
                    <span className="text-5xl font-extrabold text-[#010D26]">R$99</span>
                    <span className="text-gray-500 ml-2">/mês</span>
                  </div>
                  <Button 
                    onClick={() => navigate("/register")}
                    className="w-full bg-[#0367A6] hover:bg-[#022859] text-white"
                  >
                    Contratar
                  </Button>
                </div>
                <div className="p-6 bg-gray-50 border-t border-gray-100 space-y-4">
                  <h4 className="font-semibold text-[#010D26] mb-2">Tudo do plano IA Planner, mais:</h4>
                  <div className="space-y-3">
                    <div className="flex items-start">
                      <Feature included={true} />
                      <span className="ml-2 text-gray-600">Acesso a todos os módulos</span>
                    </div>
                    <div className="flex items-start">
                      <Feature included={true} />
                      <span className="ml-2 text-gray-600">Projetos ilimitados</span>
                    </div>
                    <div className="flex items-start">
                      <Feature included={true} />
                      <span className="ml-2 text-gray-600">Análise avançada de concorrência</span>
                    </div>
                    <div className="flex items-start">
                      <Feature included={true} />
                      <span className="ml-2 text-gray-600">Relatórios detalhados</span>
                    </div>
                    <div className="flex items-start">
                      <Feature included={true} />
                      <span className="ml-2 text-gray-600">Exportação para PDF</span>
                    </div>
                    <div className="flex items-start">
                      <Feature included={true} />
                      <span className="ml-2 text-gray-600">Suporte prioritário</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Comparação de recursos */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-[#010D26] mb-12 text-center">Comparação de Recursos</h2>
            
            <div className="overflow-x-auto">
              <table className="min-w-full bg-white border border-gray-200 divide-y divide-gray-200 rounded-lg">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                      Recurso
                    </th>
                    <th scope="col" className="px-6 py-4 text-center text-sm font-semibold text-gray-600">
                      Gratuito
                    </th>
                    <th scope="col" className="px-6 py-4 text-center text-sm font-semibold text-[#0367A6]">
                      IA Planner
                    </th>
                    <th scope="col" className="px-6 py-4 text-center text-sm font-semibold text-gray-600">
                      Marketing Expert
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {/* Planejamento */}
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 text-sm font-semibold text-[#0367A6]">Planejamento</td>
                    <td className="px-6 py-4 text-center"></td>
                    <td className="px-6 py-4 text-center"></td>
                    <td className="px-6 py-4 text-center"></td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 text-sm text-gray-800">Canvas de Marketing</td>
                    <td className="px-6 py-4 text-center">Básico</td>
                    <td className="px-6 py-4 text-center">Completo</td>
                    <td className="px-6 py-4 text-center">Completo</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 text-sm text-gray-800">Projetos</td>
                    <td className="px-6 py-4 text-center">1</td>
                    <td className="px-6 py-4 text-center">5</td>
                    <td className="px-6 py-4 text-center">Ilimitados</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 text-sm text-gray-800">Planejamento com IA</td>
                    <td className="px-6 py-4 text-center">
                      <XCircle className="h-5 w-5 text-gray-300 inline-block" />
                    </td>
                    <td className="px-6 py-4 text-center">
                      <CheckCircle className="h-5 w-5 text-green-500 inline-block" />
                    </td>
                    <td className="px-6 py-4 text-center">
                      <CheckCircle className="h-5 w-5 text-green-500 inline-block" />
                    </td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 text-sm text-gray-800">Análise SWOT</td>
                    <td className="px-6 py-4 text-center">Manual</td>
                    <td className="px-6 py-4 text-center">Assistida por IA</td>
                    <td className="px-6 py-4 text-center">Assistida por IA</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 text-sm text-gray-800">Gerador de Personas</td>
                    <td className="px-6 py-4 text-center">
                      <XCircle className="h-5 w-5 text-gray-300 inline-block" />
                    </td>
                    <td className="px-6 py-4 text-center">Básico</td>
                    <td className="px-6 py-4 text-center">Avançado</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 text-sm text-gray-800">Análise de Concorrência</td>
                    <td className="px-6 py-4 text-center">
                      <XCircle className="h-5 w-5 text-gray-300 inline-block" />
                    </td>
                    <td className="px-6 py-4 text-center">Básica</td>
                    <td className="px-6 py-4 text-center">Avançada</td>
                  </tr>
                  
                  {/* Estratégia de Canais */}
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 text-sm font-semibold text-[#0367A6]">Estratégia de Canais</td>
                    <td className="px-6 py-4 text-center"></td>
                    <td className="px-6 py-4 text-center"></td>
                    <td className="px-6 py-4 text-center"></td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 text-sm text-gray-800">Instagram Estratégico</td>
                    <td className="px-6 py-4 text-center">
                      <XCircle className="h-5 w-5 text-gray-300 inline-block" />
                    </td>
                    <td className="px-6 py-4 text-center">Básico</td>
                    <td className="px-6 py-4 text-center">Avançado</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 text-sm text-gray-800">LinkedIn Profissional</td>
                    <td className="px-6 py-4 text-center">
                      <XCircle className="h-5 w-5 text-gray-300 inline-block" />
                    </td>
                    <td className="px-6 py-4 text-center">Básico</td>
                    <td className="px-6 py-4 text-center">Avançado</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 text-sm text-gray-800">YouTube & Vídeo</td>
                    <td className="px-6 py-4 text-center">
                      <XCircle className="h-5 w-5 text-gray-300 inline-block" />
                    </td>
                    <td className="px-6 py-4 text-center">
                      <XCircle className="h-5 w-5 text-gray-300 inline-block" />
                    </td>
                    <td className="px-6 py-4 text-center">Completo</td>
                  </tr>
                  
                  {/* Campanhas */}
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 text-sm font-semibold text-[#0367A6]">Campanhas</td>
                    <td className="px-6 py-4 text-center"></td>
                    <td className="px-6 py-4 text-center"></td>
                    <td className="px-6 py-4 text-center"></td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 text-sm text-gray-800">Predição de Performance</td>
                    <td className="px-6 py-4 text-center">
                      <XCircle className="h-5 w-5 text-gray-300 inline-block" />
                    </td>
                    <td className="px-6 py-4 text-center">Básica</td>
                    <td className="px-6 py-4 text-center">Avançada</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 text-sm text-gray-800">Ideias de Campanhas</td>
                    <td className="px-6 py-4 text-center">Limitado</td>
                    <td className="px-6 py-4 text-center">Completo</td>
                    <td className="px-6 py-4 text-center">Avançado</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 text-sm text-gray-800">Gerador de Conteúdo</td>
                    <td className="px-6 py-4 text-center">
                      <XCircle className="h-5 w-5 text-gray-300 inline-block" />
                    </td>
                    <td className="px-6 py-4 text-center">Limitado</td>
                    <td className="px-6 py-4 text-center">Ilimitado</td>
                  </tr>
                  
                  {/* Avaliação */}
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 text-sm font-semibold text-[#0367A6]">Avaliação</td>
                    <td className="px-6 py-4 text-center"></td>
                    <td className="px-6 py-4 text-center"></td>
                    <td className="px-6 py-4 text-center"></td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 text-sm text-gray-800">Relatórios Detalhados</td>
                    <td className="px-6 py-4 text-center">
                      <XCircle className="h-5 w-5 text-gray-300 inline-block" />
                    </td>
                    <td className="px-6 py-4 text-center">Limitados</td>
                    <td className="px-6 py-4 text-center">Completos</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 text-sm text-gray-800">Avaliação de Campanhas</td>
                    <td className="px-6 py-4 text-center">
                      <XCircle className="h-5 w-5 text-gray-300 inline-block" />
                    </td>
                    <td className="px-6 py-4 text-center">Básica</td>
                    <td className="px-6 py-4 text-center">Avançada</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 text-sm text-gray-800">Checklist de Otimização</td>
                    <td className="px-6 py-4 text-center">
                      <XCircle className="h-5 w-5 text-gray-300 inline-block" />
                    </td>
                    <td className="px-6 py-4 text-center">
                      <CheckCircle className="h-5 w-5 text-green-500 inline-block" />
                    </td>
                    <td className="px-6 py-4 text-center">
                      <CheckCircle className="h-5 w-5 text-green-500 inline-block" />
                    </td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 text-sm text-gray-800">Exportação para PDF</td>
                    <td className="px-6 py-4 text-center">
                      <XCircle className="h-5 w-5 text-gray-300 inline-block" />
                    </td>
                    <td className="px-6 py-4 text-center">
                      <XCircle className="h-5 w-5 text-gray-300 inline-block" />
                    </td>
                    <td className="px-6 py-4 text-center">
                      <CheckCircle className="h-5 w-5 text-green-500 inline-block" />
                    </td>
                  </tr>
                  
                  {/* Suporte */}
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 text-sm font-semibold text-[#0367A6]">Suporte</td>
                    <td className="px-6 py-4 text-center"></td>
                    <td className="px-6 py-4 text-center"></td>
                    <td className="px-6 py-4 text-center"></td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 text-sm text-gray-800">Suporte</td>
                    <td className="px-6 py-4 text-center">Email</td>
                    <td className="px-6 py-4 text-center">Email e Chat</td>
                    <td className="px-6 py-4 text-center">Prioritário</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-[#010D26] mb-12 text-center">Perguntas Frequentes</h2>
            
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold text-[#010D26] mb-2">Posso cancelar minha assinatura a qualquer momento?</h3>
                <p className="text-gray-600">
                  Sim, você pode cancelar sua assinatura a qualquer momento. Não há contratos de longo prazo 
                  e você não será cobrado no próximo ciclo de faturamento após o cancelamento.
                </p>
              </div>
              
              <div>
                <h3 className="text-xl font-bold text-[#010D26] mb-2">Quanto tempo levo para configurar uma estratégia?</h3>
                <p className="text-gray-600">
                  Com nossa plataforma intuitiva e a assistência da IAM, você pode criar uma estratégia básica em 
                  aproximadamente 30 minutos. Estratégias mais detalhadas podem levar algumas horas, dependendo da 
                  complexidade do seu negócio.
                </p>
              </div>
              
              <div>
                <h3 className="text-xl font-bold text-[#010D26] mb-2">Posso fazer upgrade ou downgrade do meu plano?</h3>
                <p className="text-gray-600">
                  Sim, você pode alterar seu plano a qualquer momento. Se fizer upgrade, a diferença será 
                  cobrada proporcionalmente ao tempo restante do seu ciclo de faturamento atual. Se fizer 
                  downgrade, o novo valor será aplicado no próximo ciclo de faturamento.
                </p>
              </div>
              
              <div>
                <h3 className="text-xl font-bold text-[#010D26] mb-2">A IAM realmente entende meu negócio?</h3>
                <p className="text-gray-600">
                  A IAM é projetada para aprender sobre seu negócio através das informações que você fornece. 
                  Quanto mais dados você compartilhar e quanto mais interagir com a plataforma, mais personalizada 
                  se tornará a experiência e as recomendações.
                </p>
              </div>
              
              <div>
                <h3 className="text-xl font-bold text-[#010D26] mb-2">Vocês oferecem demonstração do produto?</h3>
                <p className="text-gray-600">
                  Sim, oferecemos uma demonstração gratuita para empresas interessadas no plano Marketing Expert. 
                  Além disso, nosso plano gratuito permite que você experimente a plataforma e entenda seu funcionamento 
                  antes de fazer upgrade para um plano pago.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-br from-[#010D26] to-[#022859] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-6">
              Comece Sua Transformação Digital Hoje
            </h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Escolha o plano ideal e dê o primeiro passo para revolucionar sua estratégia de marketing
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button 
                onClick={() => navigate("/register")}
                size="lg" 
                className="bg-[#F2A007] hover:bg-[#BF5B04] text-white border-none"
              >
                Começar Gratuitamente
              </Button>
              <Button 
                onClick={() => window.location.href = "mailto:contato@marketingexponencial.com.br"}
                variant="outline" 
                size="lg"
                className="border-white text-white hover:bg-white/10"
              >
                Fale com Nossa Equipe
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}