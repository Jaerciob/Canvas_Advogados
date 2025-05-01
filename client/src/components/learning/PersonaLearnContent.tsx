import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Users, Target, Brain, MessageSquare, PenSquare } from 'lucide-react';

export default function PersonaLearnContent() {
  const [activeTab, setActiveTab] = useState('visaoGeral');

  return (
    <div className="bg-neutral-50 p-6 rounded-lg shadow-sm border border-neutral-200">
      <h2 className="text-2xl font-bold text-center text-[#010D26] mb-4">O que são Personas?</h2>
      
      <p className="text-gray-700 mb-6">
        Personas são representações semi-fictícias do seu cliente ideal, baseadas em dados reais e pesquisas sobre comportamentos, motivações, objetivos e desafios. Elas humanizam seu público-alvo e permitem que você crie estratégias de marketing mais efetivas e personalizadas.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 mb-6">
        <Button 
          variant={activeTab === 'visaoGeral' ? 'default' : 'outline'}
          className={`${activeTab === 'visaoGeral' ? 'bg-blue-600' : ''}`}
          onClick={() => setActiveTab('visaoGeral')}
        >
          Visão Geral
        </Button>
        <Button 
          variant={activeTab === 'elementos' ? 'default' : 'outline'}
          className={`${activeTab === 'elementos' ? 'bg-green-600' : ''}`}
          onClick={() => setActiveTab('elementos')}
        >
          Elementos-Chave
        </Button>
        <Button 
          variant={activeTab === 'criacao' ? 'default' : 'outline'}
          className={`${activeTab === 'criacao' ? 'bg-rose-600' : ''}`}
          onClick={() => setActiveTab('criacao')}
        >
          Como Criar
        </Button>
        <Button 
          variant={activeTab === 'aplicacao' ? 'default' : 'outline'}
          className={`${activeTab === 'aplicacao' ? 'bg-amber-600' : ''}`}
          onClick={() => setActiveTab('aplicacao')}
        >
          Aplicações
        </Button>
      </div>

      <div className="bg-white rounded-lg p-6 shadow-sm">
        {activeTab === 'visaoGeral' && (
          <div>
            <h3 className="text-xl font-bold mb-4">Visão Geral das Personas</h3>
            
            <p className="mb-4">
              Personas vão além de simples dados demográficos, incorporando insights psicográficos e comportamentais para criar uma representação realista de quem é seu cliente ideal. Elas ajudam toda a equipe a compreender para quem estão criando produtos, serviços e comunicações.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                <h4 className="font-semibold text-blue-800 mb-2 flex items-center">
                  <Target className="h-5 w-5 mr-2" />
                  Por que criar personas?
                </h4>
                <ul className="list-disc pl-6 text-gray-700 space-y-1">
                  <li>Orienta decisões de marketing mais precisas</li>
                  <li>Facilita a criação de conteúdo relevante</li>
                  <li>Melhora a experiência do cliente</li>
                  <li>Ajuda a alinhar diferentes equipes em torno do mesmo público</li>
                  <li>Permite personalização efetiva de mensagens e ofertas</li>
                </ul>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                <h4 className="font-semibold text-blue-800 mb-2 flex items-center">
                  <Users className="h-5 w-5 mr-2" />
                  Personas vs. Segmentos
                </h4>
                <p className="text-gray-700 mb-2">
                  <span className="font-medium">Segmentos:</span> grupos amplos baseados principalmente em dados demográficos e mercadológicos (idade, renda, localização, etc).
                </p>
                <p className="text-gray-700">
                  <span className="font-medium">Personas:</span> representações detalhadas e humanizadas que incluem aspectos psicológicos, comportamentais, necessidades, desafios e motivações.
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'elementos' && (
          <div>
            <h3 className="text-xl font-bold mb-4">Elementos-Chave de uma Persona</h3>
            
            <p className="mb-4">
              Uma persona bem-desenvolvida deve incluir vários elementos que proporcionam uma visão completa e humanizada do cliente ideal. Estes são os principais componentes a serem considerados:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div className="bg-green-50 p-4 rounded-lg border border-green-100">
                <h4 className="font-semibold text-green-800 mb-2 flex items-center">
                  <Users className="h-5 w-5 mr-2" />
                  Informações Demográficas
                </h4>
                <ul className="list-disc pl-6 text-gray-700 space-y-1">
                  <li>Nome e foto (representativa)</li>
                  <li>Idade e gênero</li>
                  <li>Localização</li>
                  <li>Nível educacional</li>
                  <li>Ocupação e renda</li>
                  <li>Estado civil e família</li>
                </ul>
              </div>

              <div className="bg-green-50 p-4 rounded-lg border border-green-100">
                <h4 className="font-semibold text-green-800 mb-2 flex items-center">
                  <Brain className="h-5 w-5 mr-2" />
                  Perfil Psicográfico
                </h4>
                <ul className="list-disc pl-6 text-gray-700 space-y-1">
                  <li>Personalidade e valores</li>
                  <li>Interesses e hobbies</li>
                  <li>Estilo de vida</li>
                  <li>Atitudes e opiniões</li>
                  <li>Preferências e gostos</li>
                  <li>Comportamentos de consumo</li>
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-green-50 p-4 rounded-lg border border-green-100">
                <h4 className="font-semibold text-green-800 mb-2 flex items-center">
                  <Target className="h-5 w-5 mr-2" />
                  Objetivos e Desafios
                </h4>
                <ul className="list-disc pl-6 text-gray-700 space-y-1">
                  <li>Principais metas pessoais e profissionais</li>
                  <li>Dores e problemas a resolver</li>
                  <li>Obstáculos que enfrenta</li>
                  <li>Motivações para comprar</li>
                  <li>O que busca em uma solução</li>
                </ul>
              </div>

              <div className="bg-green-50 p-4 rounded-lg border border-green-100">
                <h4 className="font-semibold text-green-800 mb-2 flex items-center">
                  <MessageSquare className="h-5 w-5 mr-2" />
                  Comportamento e Comunicação
                </h4>
                <ul className="list-disc pl-6 text-gray-700 space-y-1">
                  <li>Canais de mídia preferidos</li>
                  <li>Hábitos de consumo de conteúdo</li>
                  <li>Processo de decisão de compra</li>
                  <li>Linguagem e terminologia utilizada</li>
                  <li>Como pesquisa informações</li>
                  <li>Influências nas decisões</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'criacao' && (
          <div>
            <h3 className="text-xl font-bold mb-4">Como Criar Personas Efetivas</h3>
            
            <p className="mb-4">
              A criação de personas efetivas envolve um processo estruturado de coleta de dados, análise e síntese. Siga estas etapas para desenvolver personas realistas e úteis:
            </p>

            <div className="bg-rose-50 p-4 rounded-lg border border-rose-100 mb-4">
              <h4 className="font-semibold text-rose-800 mb-2 flex items-center">
                <PenSquare className="h-5 w-5 mr-2" />
                Processo de Criação
              </h4>
              <ol className="list-decimal pl-6 text-gray-700 space-y-2">
                <li>
                  <span className="font-medium">Pesquisa e coleta de dados:</span>
                  <ul className="list-disc pl-6 mt-1 space-y-1">
                    <li>Entrevistas com clientes atuais</li>
                    <li>Pesquisas e questionários</li>
                    <li>Análise de dados analíticos</li>
                    <li>Feedback de vendas e atendimento</li>
                    <li>Pesquisa de mercado e concorrentes</li>
                  </ul>
                </li>
                <li>
                  <span className="font-medium">Identificação de padrões:</span>
                  <ul className="list-disc pl-6 mt-1 space-y-1">
                    <li>Agrupe dados similares</li>
                    <li>Identifique segmentos com características comuns</li>
                    <li>Busque correlações entre comportamentos e necessidades</li>
                  </ul>
                </li>
                <li>
                  <span className="font-medium">Criação de personas primárias:</span>
                  <ul className="list-disc pl-6 mt-1 space-y-1">
                    <li>Comece com 2-3 personas mais relevantes</li>
                    <li>Dê nomes e histórias realistas</li>
                    <li>Inclua citações diretas quando possível</li>
                  </ul>
                </li>
                <li>
                  <span className="font-medium">Validação:</span>
                  <ul className="list-disc pl-6 mt-1 space-y-1">
                    <li>Confirme com sua equipe e clientes reais</li>
                    <li>Verifique se há inconsistências</li>
                    <li>Ajuste conforme necessário</li>
                  </ul>
                </li>
              </ol>
            </div>

            <div className="bg-rose-50 p-4 rounded-lg border border-rose-100">
              <h4 className="font-semibold text-rose-800 mb-2">Dicas para personas efetivas:</h4>
              <ul className="list-disc pl-6 text-gray-700 space-y-1">
                <li>Baseie em dados reais, não em suposições</li>
                <li>Mantenha-as concisas e focadas</li>
                <li>Use linguagem natural e humanizada</li>
                <li>Inclua detalhes específicos e relevantes</li>
                <li>Atualize-as regularmente conforme seu público evolui</li>
                <li>Limite-se a 3-5 personas para evitar diluição do foco</li>
                <li>Compartilhe com toda a equipe para garantir alinhamento</li>
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'aplicacao' && (
          <div>
            <h3 className="text-xl font-bold mb-4">Aplicações de Personas no Marketing</h3>
            
            <p className="mb-4">
              Personas são ferramentas versáteis que podem ser aplicadas em praticamente todas as áreas do marketing digital e tradicional. Veja como utilizá-las para melhorar suas estratégias:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div className="bg-amber-50 p-4 rounded-lg border border-amber-100">
                <h4 className="font-semibold text-amber-800 mb-2">Estratégia de Conteúdo</h4>
                <ul className="list-disc pl-6 text-gray-700 space-y-1">
                  <li>Defina tópicos relevantes para cada persona</li>
                  <li>Adapte o tom e linguagem às preferências</li>
                  <li>Crie conteúdos que respondam às dúvidas específicas</li>
                  <li>Determine os formatos preferidos (vídeo, texto, podcast)</li>
                  <li>Desenvolva um calendário editorial orientado por personas</li>
                </ul>
              </div>

              <div className="bg-amber-50 p-4 rounded-lg border border-amber-100">
                <h4 className="font-semibold text-amber-800 mb-2">Estratégia de Canais</h4>
                <ul className="list-disc pl-6 text-gray-700 space-y-1">
                  <li>Identifique onde cada persona passa mais tempo</li>
                  <li>Priorize investimentos nos canais mais relevantes</li>
                  <li>Adapte a abordagem para cada plataforma</li>
                  <li>Determine horários ideais de publicação</li>
                  <li>Desenvolva estratégias de engajamento personalizadas</li>
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-amber-50 p-4 rounded-lg border border-amber-100">
                <h4 className="font-semibold text-amber-800 mb-2">Desenvolvimento de Produto/Serviço</h4>
                <ul className="list-disc pl-6 text-gray-700 space-y-1">
                  <li>Identifique recursos prioritários para cada persona</li>
                  <li>Resolva dores específicas em seu roadmap</li>
                  <li>Teste usabilidade com base em comportamentos</li>
                  <li>Desenvolva experiências personalizadas</li>
                  <li>Crie pacotes e ofertas direcionadas</li>
                </ul>
              </div>

              <div className="bg-amber-50 p-4 rounded-lg border border-amber-100">
                <h4 className="font-semibold text-amber-800 mb-2">Vendas e Conversão</h4>
                <ul className="list-disc pl-6 text-gray-700 space-y-1">
                  <li>Desenvolva argumentos de venda específicos</li>
                  <li>Crie jornadas de compra otimizadas</li>
                  <li>Treine a equipe para reconhecer e atender cada tipo</li>
                  <li>Elabore materiais de apoio à venda direcionados</li>
                  <li>Personalize páginas de destino e funis de conversão</li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="mt-6 bg-blue-50 p-4 rounded-lg border border-blue-100">
        <h3 className="font-bold text-blue-800 mb-2">Exemplo prático de persona:</h3>
        <div className="p-4 bg-white rounded border">
          <h4 className="font-bold text-lg mb-1">Ana Silva, 32 anos</h4>
          <p className="italic text-gray-600 mb-3">"Preciso de soluções práticas que me ajudem a equilibrar carreira e bem-estar."</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="mb-1"><span className="font-medium">Perfil:</span> Gerente de marketing em empresa de tecnologia</p>
              <p className="mb-1"><span className="font-medium">Localização:</span> São Paulo, SP</p>
              <p className="mb-1"><span className="font-medium">Educação:</span> Pós-graduação em Marketing Digital</p>
              <p className="mb-3"><span className="font-medium">Renda:</span> R$9.000 - R$12.000/mês</p>
              
              <p className="mb-1"><span className="font-medium">Objetivos:</span></p>
              <ul className="list-disc pl-6 text-gray-700 mb-3">
                <li>Crescer profissionalmente sem sacrificar qualidade de vida</li>
                <li>Manter-se atualizada sobre tendências de marketing</li>
                <li>Encontrar formas eficientes de gerenciar sua equipe</li>
              </ul>
            </div>
            
            <div>
              <p className="mb-1"><span className="font-medium">Desafios:</span></p>
              <ul className="list-disc pl-6 text-gray-700 mb-3">
                <li>Falta de tempo para atividades pessoais</li>
                <li>Estresse com prazos e entregas</li>
                <li>Dificuldade em medir ROI das estratégias</li>
              </ul>
              
              <p className="mb-1"><span className="font-medium">Canais preferidos:</span></p>
              <ul className="list-disc pl-6 text-gray-700 mb-3">
                <li>Instagram e LinkedIn (diário)</li>
                <li>Podcasts durante deslocamentos</li>
                <li>Newsletters por email (manhã)</li>
              </ul>
              
              <p><span className="font-medium">Como atender:</span> Oferecer conteúdo objetivo e prático, ferramentas que otimizem seu tempo, soluções que demonstrem resultados claros.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
