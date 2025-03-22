import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

// Estilo para a página de análise SWOT
const styles = `
:root {
    --primary-color: #F2A007;
    --primary-dark: #d68c00; 
    --primary-light: #fff3da; 
    --text-primary: #1a1a1a;
    --text-secondary: #4b5563;
    --bg-primary: #f8fafc;
    --bg-secondary: #ffffff;
    --spacing-sm: 0.75rem;
    --spacing-md: 1.5rem;
    --spacing-lg: 2rem;
    --radius-sm: 6px;
    --radius-md: 12px;
    --shadow-sm: 0 2px 4px rgba(0,0,0,0.05);
    --shadow-md: 0 4px 6px rgba(0,0,0,0.1);
    --transition: all 0.3s ease;
    --font-main: 'Inter', system-ui, -apple-system, sans-serif;
}

.swot-container {
    width: 100%;
    max-width: 800px;
    margin: 0 auto;
    padding: var(--spacing-md);
}

.highlight-container {
    background: var(--bg-secondary);
    border-radius: var(--radius-md);
    padding: var(--spacing-lg);
    box-shadow: var(--shadow-md);
    transition: var(--transition);
    margin-bottom: 1.5rem;
}

.highlight-container:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 12px rgba(242, 160, 7, 0.12);
}

.highlight-header {
    display: flex;
    align-items: center;
    gap: 1rem;
    flex-wrap: wrap;
}

.highlight-number {
    width: 40px;
    height: 40px;
    min-width: 40px;
    border-radius: 50%;
    background: var(--primary-color);
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.25rem;
    font-weight: bold;
}

.highlight-subtitle {
    text-align: center;
    font-size: 1.25rem;
    font-weight: bold;
    color: var(--primary-color);
    padding: 0.5rem;
    border-radius: var(--radius-md);
    transition: var(--transition);
    flex: 1;
}

.toggle-icon {
    width: 24px;
    height: 24px;
    margin-left: auto;
    color: var(--primary-color);
    transition: transform 0.3s ease;
}

.highlight-container.active .toggle-icon {
    transform: rotate(180deg);
}

.form-group {
    margin-bottom: 1.5rem;
}

.form-group label {
    display: block;
    font-weight: 600;
    margin-bottom: 0.5rem;
    color: var(--text-primary);
}

.form-control {
    width: 100%;
    padding: 0.75rem;
    border: 1px solid #e6e6e6;
    border-radius: var(--radius-md);
    font-size: 0.95rem;
    font-family: var(--font-main);
    transition: var(--transition);
}

.form-control:focus {
    outline: none;
    border-color: var(--primary-color);
    box-shadow: 0 0 0 3px rgba(242, 160, 7, 0.15);
}

textarea.form-control {
    min-height: 100px;
    resize: vertical;
}

.competitor-entry {
    margin-bottom: 1rem;
    padding: 1rem;
    background: #f8f9fa;
    border-radius: var(--radius-md);
    border: 1px solid #e6e6e6;
    position: relative;
}

.competitor-fields {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.remove-competitor {
    position: absolute;
    top: 0.5rem;
    right: 0.5rem;
    background-color: #fee2e2;
    color: #ef4444;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: var(--transition);
}

.loading {
    display: none;
    text-align: center;
    margin-top: 2rem;
}

.loading.active {
    display: block;
}

.spinner {
    border: 4px solid rgba(0, 0, 0, 0.1);
    width: 36px;
    height: 36px;
    border-radius: 50%;
    border-left-color: var(--primary-color);
    animation: spin 1s linear infinite;
    margin: 0 auto 1rem;
}

@keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
}

.results {
    display: none;
    margin-top: 2rem;
}

.results.active {
    display: block;
}

.results-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 1.5rem;
}

.swot-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
}

.swot-section {
    padding: 1.5rem;
    background-color: #ffffff;
    border-radius: var(--radius-md);
    box-shadow: var(--shadow-sm);
    border-left: 5px solid;
    height: 100%;
}

.swot-section h3 {
    margin-bottom: 1rem;
    font-size: 1.25rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

.swot-item {
    font-size: 1rem;
    margin-bottom: 0.75rem;
    line-height: 1.5;
    position: relative;
    padding-left: 1.5rem;
}

.swot-item::before {
    content: "•";
    position: absolute;
    left: 0.5rem;
    color: var(--primary-color);
    font-weight: bold;
}

.swot-section.strengths {
    border-color: #22c55e;
    background-color: #f0fdf4;
}

.swot-section.weaknesses {
    border-color: #ef4444;
    background-color: #fef2f2;
}

.swot-section.opportunities {
    border-color: #eab308;
    background-color: #fefce8;
}

.swot-section.threats {
    border-color: #06b6d4;
    background-color: #ecfeff;
}

.digital-metrics {
    margin-top: 2rem;
    padding: 1.5rem;
    background: #f0f7ff;
    border-radius: var(--radius-md);
    border-left: 5px solid var(--primary-color);
}

.digital-metrics h3 {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 1rem;
    font-size: 1.25rem;
}

.chart-container {
    margin-top: 2rem;
    height: 300px;
}

.conclusion {
    margin-top: 2rem;
    padding: 1.5rem;
    background-color: #f8f9fa;
    border-radius: var(--radius-md);
    border-left: 5px solid #6366f1;
}

.tooltip {
    position: relative;
    display: inline-block;
    margin-left: 0.5rem;
    cursor: help;
}

.tooltip .tooltiptext {
    visibility: hidden;
    width: 200px;
    background-color: #333;
    color: #fff;
    text-align: center;
    border-radius: 6px;
    padding: 0.5rem;
    position: absolute;
    z-index: 1;
    bottom: 125%;
    left: 50%;
    margin-left: -100px;
    opacity: 0;
    transition: opacity 0.3s;
    font-size: 0.8rem;
    font-weight: normal;
}

.tooltip:hover .tooltiptext {
    visibility: visible;
    opacity: 1;
}

/* Responsividade */
@media (max-width: 992px) {
    .swot-container {
        padding: 1rem;
        max-width: 100%;
    }
    
    .highlight-container {
        padding: 1.5rem 1rem;
    }
}

@media (max-width: 768px) {
    .highlight-subtitle {
        font-size: 1.1rem;
    }
    
    .swot-grid {
        grid-template-columns: 1fr;
    }
}

@media (max-width: 576px) {
    .swot-container {
        padding: 0.5rem;
    }
}
`;

export default function SwotAnalysis() {
  // Injetar o estilo quando o componente montar
  useEffect(() => {
    const styleElement = document.createElement('style');
    styleElement.textContent = styles;
    document.head.appendChild(styleElement);

    // Limpar quando o componente desmontar
    return () => {
      document.head.removeChild(styleElement);
    };
  }, []);

  return (
    <div className="pb-16">
      <div className="swot-container">
        <div className="mb-4 flex items-center">
          <Link to="/">
            <Button variant="outline" size="sm">
              Voltar ao Canvas
            </Button>
          </Link>
          <h1 className="text-2xl font-bold text-primary ml-4">Análise SWOT com IA</h1>
        </div>

        <div className="highlight-container">
          <div className="highlight-header">
            <div className="highlight-number">1</div>
            <div className="highlight-subtitle">Seu Negócio / Produto</div>
          </div>
          <div className="content">
            <div className="form-group">
              <label htmlFor="business_description">Descreva seu negócio, produto ou serviço:</label>
              <textarea
                id="business_description"
                className="form-control"
                placeholder="Descreva detalhadamente seu negócio, produto ou serviço..."
                rows={4}
              ></textarea>
            </div>
            <div className="form-group">
              <label htmlFor="goals">Quais são seus principais objetivos e metas?</label>
              <textarea
                id="goals"
                className="form-control"
                placeholder="Exemplos: aumentar vendas, melhorar a retenção de clientes, expandir para novos mercados..."
                rows={3}
              ></textarea>
            </div>
            <div className="form-group">
              <label htmlFor="target_audience">Quem é seu público-alvo?</label>
              <textarea
                id="target_audience"
                className="form-control"
                placeholder="Descreva o perfil demográfico, comportamental e psicográfico de seu público ideal"
                rows={3}
              ></textarea>
            </div>
          </div>
        </div>

        <div className="highlight-container">
          <div className="highlight-header">
            <div className="highlight-number">2</div>
            <div className="highlight-subtitle">Análise de Concorrentes</div>
          </div>
          <div className="content">
            <div id="competitors-container">
              <div className="competitor-entry">
                <div className="competitor-fields">
                  <div className="form-group mb-2">
                    <label>Nome do concorrente:</label>
                    <input type="text" className="form-control" placeholder="Ex: Empresa X" />
                  </div>
                  <div className="form-group mb-0">
                    <label>Pontos fortes e fracos:</label>
                    <textarea
                      className="form-control"
                      placeholder="Descreva os principais pontos fortes e fracos deste concorrente..."
                      rows={3}
                    ></textarea>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-3">
              <Button 
                type="button" 
                variant="outline" 
                size="sm" 
                className="w-full"
                onClick={() => {
                  const container = document.getElementById('competitors-container');
                  if (container) {
                    const newEntry = document.createElement('div');
                    newEntry.className = 'competitor-entry';
                    newEntry.innerHTML = `
                      <div className="competitor-fields">
                        <div className="form-group mb-2">
                          <label>Nome do concorrente:</label>
                          <input type="text" className="form-control" placeholder="Ex: Empresa X" />
                        </div>
                        <div className="form-group mb-0">
                          <label>Pontos fortes e fracos:</label>
                          <textarea
                            className="form-control"
                            placeholder="Descreva os principais pontos fortes e fracos deste concorrente..."
                            rows={3}
                          ></textarea>
                        </div>
                      </div>
                    `;
                    container.appendChild(newEntry);
                  }
                }}
              >
                + Adicionar Concorrente
              </Button>
            </div>
          </div>
        </div>

        <div className="highlight-container">
          <div className="highlight-header">
            <div className="highlight-number">3</div>
            <div className="highlight-subtitle">Mercado e Ambiente</div>
          </div>
          <div className="content">
            <div className="form-group">
              <label htmlFor="market_trends">
                Tendências atuais no mercado:
              </label>
              <textarea
                id="market_trends"
                className="form-control"
                placeholder="Quais são as principais tendências no seu setor? Ex: digitalização, sustentabilidade, etc."
                rows={3}
              ></textarea>
            </div>
            <div className="form-group">
              <label htmlFor="external_factors">
                Fatores externos que podem impactar seu negócio:
              </label>
              <textarea
                id="external_factors"
                className="form-control"
                placeholder="Fatores econômicos, políticos, sociais, tecnológicos, ambientais ou legais..."
                rows={3}
              ></textarea>
            </div>
          </div>
        </div>

        <div className="mt-5 text-center">
          <Button 
            type="button" 
            className="w-full text-lg py-6"
            onClick={() => {
              const resultsSection = document.querySelector('.results');
              if (resultsSection) {
                resultsSection.classList.add('active');
                // Scroll para os resultados
                window.scrollTo({
                  top: resultsSection.getBoundingClientRect().top + window.scrollY - 100,
                  behavior: 'smooth'
                });
              }
            }}
          >
            Gerar Análise SWOT
          </Button>
        </div>

        <div className="loading" id="loading">
          <div className="spinner"></div>
          <p>Analisando dados e gerando sua análise SWOT...</p>
        </div>

        <div className="results">
          <div className="results-header">
            <h2 className="text-xl font-bold text-primary">Resultado da Análise SWOT</h2>
          </div>

          <div className="swot-grid">
            <div className="swot-section strengths">
              <h3>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14z"></path>
                  <path d="M7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path>
                </svg>
                Forças (S)
              </h3>
              <div className="swot-item">Expertise na criação de conteúdo digital e estratégias de marketing</div>
              <div className="swot-item">Time altamente qualificado e com experiência no setor</div>
              <div className="swot-item">Processos bem estruturados e metodologia comprovada</div>
              <div className="swot-item">Bom relacionamento com clientes existentes e alta taxa de retenção</div>
              <div className="swot-item">Portfolio diversificado de serviços complementares</div>
            </div>

            <div className="swot-section weaknesses">
              <h3>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3H10z"></path>
                  <path d="M17 2h3a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-3"></path>
                </svg>
                Fraquezas (W)
              </h3>
              <div className="swot-item">Escassez de recursos para investir em crescimento acelerado</div>
              <div className="swot-item">Falta de uma estratégia de presença digital própria consolidada</div>
              <div className="swot-item">Processos de vendas e marketing próprios não otimizados</div>
              <div className="swot-item">Dependência excessiva de alguns clientes-chave</div>
              <div className="swot-item">Pouca exploração de inteligência de dados para tomada de decisões</div>
            </div>

            <div className="swot-section opportunities">
              <h3>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#eab308" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="12" y1="8" x2="12" y2="16"></line>
                  <line x1="8" y1="12" x2="16" y2="12"></line>
                </svg>
                Oportunidades (O)
              </h3>
              <div className="swot-item">Crescente demanda por estratégias de marketing digital pós-pandemia</div>
              <div className="swot-item">Expansão para novos segmentos de mercado com potencial inexplorado</div>
              <div className="swot-item">Desenvolvimento de soluções baseadas em IA para análise de dados</div>
              <div className="swot-item">Parcerias estratégicas com empresas de tecnologia e plataformas digitais</div>
              <div className="swot-item">Oportunidade de criar produtos digitais escaláveis além de serviços</div>
            </div>

            <div className="swot-section threats">
              <h3>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
                  <line x1="12" y1="9" x2="12" y2="13"></line>
                  <line x1="12" y1="17" x2="12.01" y2="17"></line>
                </svg>
                Ameaças (T)
              </h3>
              <div className="swot-item">Aumento da concorrência com entrada de novos players no mercado</div>
              <div className="swot-item">Rápida evolução tecnológica exigindo constante atualização</div>
              <div className="swot-item">Instabilidade econômica afetando orçamentos de marketing dos clientes</div>
              <div className="swot-item">Mudanças nas políticas de privacidade digital impactando estratégias</div>
              <div className="swot-item">Crescente dificuldade em atrair e reter talentos especializados</div>
            </div>
          </div>

          <div className="digital-metrics">
            <h3>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F2A007" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="20" x2="18" y2="10"></line>
                <line x1="12" y1="20" x2="12" y2="4"></line>
                <line x1="6" y1="20" x2="6" y2="14"></line>
              </svg>
              Métricas Digitais Recomendadas
            </h3>
            <p>Baseado na sua análise SWOT, recomendamos monitorar as seguintes métricas para acompanhar seu progresso:</p>
            <ul className="mt-3 list-disc pl-5 space-y-1">
              <li><strong>Aquisição:</strong> Taxa de conversão de leads, CAC (Custo de Aquisição de Cliente), ROI de campanhas</li>
              <li><strong>Engajamento:</strong> Tempo no site, taxa de abertura de emails, interações nas redes sociais</li>
              <li><strong>Retenção:</strong> Churn rate, NPS (Net Promoter Score), LTV (Lifetime Value)</li>
              <li><strong>Crescimento:</strong> MRR (Monthly Recurring Revenue), taxa de crescimento de novos clientes</li>
            </ul>

            <div className="chart-container">
              <canvas id="metricsChart"></canvas>
            </div>
          </div>

          <div className="conclusion">
            <h3 className="text-xl font-bold mb-3">Conclusão e Próximos Passos</h3>
            <p className="mb-2">
              Sua análise SWOT revela uma posição favorável no mercado, com forças significativas em sua expertise e equipe. 
              Recomendamos focar inicialmente em mitigar suas principais fraquezas enquanto explora as oportunidades de mercado identificadas.
            </p>
            <p className="font-semibold mt-4">Ações Prioritárias:</p>
            <ol className="list-decimal pl-5 mt-2 space-y-1">
              <li>Desenvolver uma estratégia de marketing própria mais robusta para aumentar a visibilidade da marca</li>
              <li>Diversificar a base de clientes para reduzir a dependência de alguns clientes-chave</li>
              <li>Investir em capacitação em análise de dados e IA para aproveitar as tendências emergentes</li>
              <li>Estabelecer parcerias estratégicas para expandir seu alcance e complementar serviços</li>
              <li>Implementar um sistema de monitoramento das métricas recomendadas para acompanhar o progresso</li>
            </ol>
          </div>

          <div className="mt-6 flex gap-4">
            <Button variant="default" className="w-1/2">
              Baixar Análise SWOT
            </Button>
            <Button variant="outline" className="w-1/2">
              Voltar ao Canvas de Marketing
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}