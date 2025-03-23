
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

// Estilo para a página de aprendizado sobre análise competitiva
const styles = `
.competitive-analysis-2024 {
    all: initial;
    font-family: 'Inter', sans-serif;
}

.competitive-analysis-2024 * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

/* Container principal */
.competitive-analysis-2024 .ca24-container {
    width: 100%;
    max-width: 800px;
    margin: 0 auto;
    padding: 1rem;
}

:root {
    --direct-color: #28a745;
    --indirect-color: #dc3545;
    --positioning-color: #007bff;
    --benchmarking-color: #ffc107;
    --border-color: #ddd;
    --text-color: #333;
    --hover-color: #004494;
}

.ca24-container {
    background-color: #f8f9fa;
    padding: clamp(10px, 3vw, 20px);
    border: 2px solid var(--border-color);
    border-radius: 10px;
    width: 100%;
    margin: auto;
    text-align: center;
}

.ca24-tabs {
    display: flex;
    flex-wrap: wrap;
    gap: clamp(5px, 1vw, 10px);
    justify-content: center;
    margin-bottom: 20px;
    border-bottom: 2px solid var(--border-color);
    padding-bottom: 10px;
}

.ca24-tab {
    padding: clamp(8px, 2vw, 10px);
    cursor: pointer;
    border: 1px solid transparent;
    border-radius: 5px;
    transition: all 0.3s ease;
    color: #ffffff;
    font-weight: bold;
    text-align: center;
    font-size: clamp(12px, 2.5vw, 16px);
    flex: 1;
    min-width: min(120px, 100%);
    max-width: 200px;
}

.ca24-tab:nth-child(1) { background-color: var(--direct-color); }
.ca24-tab:nth-child(2) { background-color: var(--indirect-color); }
.ca24-tab:nth-child(3) { background-color: var(--positioning-color); }
.ca24-tab:nth-child(4) { background-color: var(--benchmarking-color); color: #000000; }

.ca24-tab.active {
    background: #ffffff;
    color: var(--text-color);
    border-color: var(--border-color);
    box-shadow: 0px 4px 6px rgba(0, 0, 0, 0.1);
}

.ca24-content {
    display: none;
    padding: clamp(10px, 3vw, 20px);
    border: 1px solid var(--border-color);
    border-radius: 5px;
    background: #ffffff;
    min-height: 200px;
    text-align: left;
}

.ca24-content.active { display: block; }

.ca24-buttons {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: clamp(8px, 2vw, 15px);
    margin: clamp(15px, 4vw, 25px) 0;
}

.ca24-button {
    padding: clamp(8px, 2vw, 10px) clamp(15px, 3vw, 20px);
    border-radius: 6px;
    cursor: pointer;
    font-weight: 600;
    transition: all 0.3s ease;
    background-color: #f8f9fa;
    font-size: clamp(12px, 2.5vw, 16px);
    min-width: min(120px, 100%);
}

.ca24-button[data-tab="direct"] {
    border: 2px solid var(--direct-color);
    color: var(--direct-color);
}
.ca24-button[data-tab="indirect"] {
    border: 2px solid var(--indirect-color);
    color: var(--indirect-color);
}
.ca24-button[data-tab="positioning"] {
    border: 2px solid var(--positioning-color);
    color: var(--positioning-color);
}
.ca24-button[data-tab="benchmarking"] {
    border: 2px solid var(--benchmarking-color);
    color: var(--benchmarking-color);
}

.ca24-button:hover[data-tab="direct"] {
    background-color: var(--direct-color);
    color: white;
}
.ca24-button:hover[data-tab="indirect"] {
    background-color: var(--indirect-color);
    color: white;
}
.ca24-button:hover[data-tab="positioning"] {
    background-color: var(--positioning-color);
    color: white;
}
.ca24-button:hover[data-tab="benchmarking"] {
    background-color: var(--benchmarking-color);
    color: white;
}

.ca24-info-box {
    background: #f5f5f5;
    padding: clamp(12px, 3vw, 16px);
    border-radius: 5px;
    margin-top: clamp(8px, 2vw, 10px);
    font-size: clamp(12px, 2.5vw, 14px);
    display: none;
    border-left: 4px solid #ccc;
}

.ca24-info-box#conceito-direct,
.ca24-info-box#exemplos-direct {
    border-left-color: var(--direct-color);
}

.ca24-info-box#conceito-indirect,
.ca24-info-box#exemplos-indirect {
    border-left-color: var(--indirect-color);
}

.ca24-info-box#conceito-positioning,
.ca24-info-box#exemplos-positioning {
    border-left-color: var(--positioning-color);
}

.ca24-info-box#conceito-benchmarking,
.ca24-info-box#exemplos-benchmarking {
    border-left-color: var(--benchmarking-color);
}

.ca24-info-box.active { display: block; }

.ca24-video-container {
    display: none;
    text-align: center;
    margin-top: 20px;
    position: relative;
    padding-bottom: 56.25%;
    height: 0;
    overflow: hidden;
}

.ca24-video-container.active { display: block; }

.ca24-video-container iframe {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
}

.ca24-title {
    font-size: clamp(20px, 4vw, 28px);
    font-weight: bold;
    margin-bottom: clamp(15px, 3vw, 20px);
    color: #333;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
}

.ca24-circle-number {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 30px;
    height: 30px;
    background-color: #333;
    color: white;
    border-radius: 50%;
    font-weight: bold;
    font-size: 18px;
}

.ca24-content h2 {
    font-size: clamp(16px, 3vw, 22px);
    margin-bottom: 10px;
}

.ca24-content p {
    font-size: clamp(14px, 2.5vw, 16px);
    line-height: 1.5;
    margin-bottom: 15px;
}

.ca24-matrix {
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-template-rows: 1fr 1fr;
    gap: 10px;
    margin: 20px 0;
}

.ca24-matrix-item {
    padding: 15px;
    border-radius: 5px;
    color: white;
    font-weight: bold;
}

.ca24-matrix-item:nth-child(1) {
    background-color: var(--direct-color);
}

.ca24-matrix-item:nth-child(2) {
    background-color: var(--indirect-color);
}

.ca24-matrix-item:nth-child(3) {
    background-color: var(--positioning-color);
}

.ca24-matrix-item:nth-child(4) {
    background-color: var(--benchmarking-color);
    color: #000000;
}

.ca24-list {
    list-style-type: none;
    padding-left: 20px;
    margin-bottom: 15px;
}

.ca24-list li {
    position: relative;
    padding-left: 25px;
    margin-bottom: 8px;
    line-height: 1.5;
}

.ca24-list li:before {
    content: "✓";
    position: absolute;
    left: 0;
    color: #333;
    font-weight: bold;
}

@media (max-width: 480px) {
    .ca24-buttons {
        flex-direction: column;
        align-items: stretch;
    }

    .ca24-button {
        width: 100%;
    }

    .ca24-tabs {
        flex-direction: column;
    }

    .ca24-tab {
        max-width: 100%;
    }
    
    .ca24-matrix {
        grid-template-columns: 1fr;
        grid-template-rows: repeat(4, 1fr);
    }
}
`;

export default function CompetitorLearning() {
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

  // Inicializar os eventos após a montagem do componente
  useEffect(() => {
    // Mostrar a visão geral por padrão
    const overviewContent = document.getElementById('overview');
    if (overviewContent) {
      overviewContent.classList.add('active');
    }

    // Controle das tabs
    document.querySelectorAll('.ca24-tab').forEach(tab => {
      tab.addEventListener('click', (e) => {
        // Remove a visão geral
        const overviewContent = document.getElementById('overview');
        if (overviewContent) {
          overviewContent.classList.remove('active');
        }
        
        document.querySelectorAll('.ca24-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.ca24-content').forEach(tc => tc.classList.remove('active'));
        
        const clickedTab = e.currentTarget as HTMLElement;
        clickedTab.classList.add('active');
        const tabId = clickedTab.getAttribute('data-tab');
        const activeContent = document.getElementById(tabId || '');
        if (activeContent) {
          activeContent.classList.add('active');
        }

        // Esconde todas as info-boxes e video-containers
        document.querySelectorAll('.ca24-info-box, .ca24-video-container').forEach(el => {
          el.classList.remove('active');
        });
      });
    });

    // Controle dos botões de ação
    document.querySelectorAll('.ca24-button[data-action]').forEach(button => {
      button.addEventListener('click', (e) => {
        const clickedButton = e.currentTarget as HTMLElement;
        const tabId = clickedButton.getAttribute('data-tab');
        const action = clickedButton.getAttribute('data-action');
        const targetElement = document.getElementById(`${action}-${tabId}`);
        
        if (targetElement) {
          const isActive = targetElement.classList.contains('active');
          
          // Esconde todos os elementos do mesmo tipo na mesma tab
          document.querySelectorAll(`.ca24-info-box[id*="-${tabId}"], .ca24-video-container[id*="-${tabId}"]`).forEach(el => {
            el.classList.remove('active');
          });
          
          // Se não estava ativo, ativa
          if (!isActive) {
            targetElement.classList.add('active');
          }
        }
      });
    });
  }, []);

  return (
    <div className="pb-16">
      <div className="container mx-auto px-4 pt-8">
        <div className="mb-4 flex items-center">
          <Link to="/">
            <Button variant="outline" size="sm">
              Voltar ao Canvas
            </Button>
          </Link>
          <h1 className="text-2xl font-bold text-primary ml-4">Aprenda Análise da Concorrência</h1>
        </div>

        <div className="competitive-analysis-2024">
          <div className="ca24-container">
            <h1 className="ca24-title">Aprenda Análise da Concorrência</h1>
            
            <div id="overview" className="ca24-content">
              <h2>O que é Análise da Concorrência?</h2>
              <p>A análise da concorrência é um processo estratégico utilizado para avaliar concorrentes diretos, indiretos, posicionamento de mercado e benchmarking para identificar vantagens competitivas e oportunidades de crescimento.</p>
              
              <div className="ca24-matrix">
                <div className="ca24-matrix-item">Concorrentes Diretos</div>
                <div className="ca24-matrix-item">Concorrentes Indiretos</div>
                <div className="ca24-matrix-item">Posicionamento</div>
                <div className="ca24-matrix-item">Benchmarking</div>
              </div>
              
              <p>Clique nos elementos abaixo para entender cada componente da análise da concorrência:</p>
            </div>
            
            <div className="ca24-tabs">
              <div className="ca24-tab" data-tab="direct">Concorrentes Diretos</div>
              <div className="ca24-tab" data-tab="indirect">Concorrentes Indiretos</div>
              <div className="ca24-tab" data-tab="positioning">Posicionamento</div>
              <div className="ca24-tab" data-tab="benchmarking">Benchmarking</div>
            </div>

            <div id="direct" className="ca24-content">
              <h2>Concorrentes Diretos</h2>
              <p>Concorrentes diretos são empresas que oferecem produtos ou serviços semelhantes aos seus, atendendo o mesmo mercado-alvo e satisfazendo as mesmas necessidades dos clientes.</p>
              <div className="ca24-buttons">
                <button className="ca24-button" data-action="conceito" data-tab="direct">Conceito</button>
                <button className="ca24-button" data-action="exemplos" data-tab="direct">Exemplos</button>
                <button className="ca24-button" data-action="video" data-tab="direct">▶ Vídeo</button>
              </div>
              <div className="ca24-info-box" id="conceito-direct">
                <h3>Conceito de Concorrentes Diretos</h3>
                <p>Concorrentes diretos são empresas que oferecem produtos ou serviços muito similares aos seus, com propostas de valor parecidas e que competem pelo mesmo grupo de clientes.</p>
                <p>Ao identificar seus concorrentes diretos, você deve analisar fatores como preço, qualidade, características do produto, canais de distribuição e estratégias de marketing. Essa análise permite descobrir seus pontos fortes e fracos em relação à concorrência direta.</p>
              </div>
              <div className="ca24-info-box" id="exemplos-direct">
                <h3>Exemplos de Concorrentes Diretos</h3>
                <ul className="ca24-list">
                  <li><strong>Coca-Cola vs. Pepsi:</strong> Ambas oferecem refrigerantes de cola para o mesmo público</li>
                  <li><strong>McDonald's vs. Burger King:</strong> Redes de fast-food que vendem hambúrgueres e lanches rápidos</li>
                  <li><strong>Apple vs. Samsung:</strong> Fabricantes de smartphones premium com recursos e preços similares</li>
                  <li><strong>Netflix vs. Disney+:</strong> Plataformas de streaming de vídeo por assinatura</li>
                  <li><strong>Booking.com vs. Expedia:</strong> Sites de reserva de hospedagem e viagens</li>
                  <li><strong>Nike vs. Adidas:</strong> Marcas de artigos esportivos com linhas de produtos semelhantes</li>
                  <li><strong>BMW vs. Mercedes-Benz:</strong> Montadoras de automóveis de luxo alemãs</li>
                  <li><strong>Spotify vs. Apple Music:</strong> Serviços de streaming de música por assinatura</li>
                </ul>
              </div>
              <div className="ca24-video-container" id="video-direct">
                <iframe src="https://www.youtube.com/embed/X47KoHjK09s" frameBorder="0" allowFullScreen></iframe>
              </div>
            </div>

            <div id="indirect" className="ca24-content">
              <h2>Concorrentes Indiretos</h2>
              <p>Concorrentes indiretos são empresas que oferecem produtos ou serviços diferentes dos seus, mas que podem satisfazer as mesmas necessidades ou resolver os mesmos problemas dos clientes de maneiras alternativas.</p>
              <div className="ca24-buttons">
                <button className="ca24-button" data-action="conceito" data-tab="indirect">Conceito</button>
                <button className="ca24-button" data-action="exemplos" data-tab="indirect">Exemplos</button>
                <button className="ca24-button" data-action="video" data-tab="indirect">▶ Vídeo</button>
              </div>
              <div className="ca24-info-box" id="conceito-indirect">
                <h3>Conceito de Concorrentes Indiretos</h3>
                <p>Concorrentes indiretos são aqueles que satisfazem as mesmas necessidades dos clientes, mas com soluções ou abordagens diferentes. Eles não vendem produtos idênticos aos seus, mas oferecem alternativas que podem substituir sua oferta.</p>
                <p>Identificar concorrentes indiretos é crucial para entender ameaças potenciais ao seu negócio e oportunidades de diferenciação. Muitas vezes, a disrupção em um setor vem justamente de concorrentes indiretos que inovam na forma de resolver um problema.</p>
              </div>
              <div className="ca24-info-box" id="exemplos-indirect">
                <h3>Exemplos de Concorrentes Indiretos</h3>
                <ul className="ca24-list">
                  <li><strong>Netflix vs. Cinemas:</strong> Formas diferentes de consumir entretenimento audiovisual</li>
                  <li><strong>Restaurantes vs. Serviços de delivery:</strong> Diferentes formas de obter refeições</li>
                  <li><strong>Universidades tradicionais vs. Cursos online:</strong> Métodos distintos de educação</li>
                  <li><strong>Bancos tradicionais vs. Fintechs:</strong> Diferentes abordagens para serviços financeiros</li>
                  <li><strong>Táxis vs. Aplicativos de carona:</strong> Alternativas para transporte urbano</li>
                  <li><strong>Hotéis vs. Airbnb:</strong> Soluções diferentes para hospedagem</li>
                  <li><strong>Bibliotecas vs. Kindle/e-books:</strong> Formas alternativas de acesso à literatura</li>
                  <li><strong>TV a cabo vs. Serviços de streaming:</strong> Diferentes modelos de distribuição de conteúdo</li>
                </ul>
              </div>
              <div className="ca24-video-container" id="video-indirect">
                <iframe src="https://www.youtube.com/embed/X47KoHjK09s" frameBorder="0" allowFullScreen></iframe>
              </div>
            </div>

            <div id="positioning" className="ca24-content">
              <h2>Posicionamento</h2>
              <p>O posicionamento competitivo refere-se a como sua empresa se diferencia dos concorrentes na mente dos consumidores e como você define seu lugar único no mercado.</p>
              <div className="ca24-buttons">
                <button className="ca24-button" data-action="conceito" data-tab="positioning">Conceito</button>
                <button className="ca24-button" data-action="exemplos" data-tab="positioning">Exemplos</button>
                <button className="ca24-button" data-action="video" data-tab="positioning">▶ Vídeo</button>
              </div>
              <div className="ca24-info-box" id="conceito-positioning">
                <h3>Conceito de Posicionamento</h3>
                <p>O posicionamento é a estratégia de como você apresenta sua marca e seus produtos em relação aos concorrentes. É o espaço mental que você ocupa na mente dos consumidores, baseado em atributos como preço, qualidade, inovação, experiência do cliente, entre outros.</p>
                <p>Uma análise eficaz do posicionamento competitivo ajuda a identificar lacunas no mercado e oportunidades para se diferenciar, criando uma proposta de valor única que ressoará com seu público-alvo.</p>
              </div>
              <div className="ca24-info-box" id="exemplos-positioning">
                <h3>Exemplos de Posicionamento</h3>
                <ul className="ca24-list">
                  <li><strong>Apple:</strong> Produtos premium com design superior e ecossistema integrado</li>
                  <li><strong>Volvo:</strong> Posicionamento focado em segurança acima de tudo</li>
                  <li><strong>Southwest Airlines:</strong> Companhia aérea de baixo custo com excelente atendimento</li>
                  <li><strong>Whole Foods:</strong> Supermercado premium focado em produtos orgânicos e saudáveis</li>
                  <li><strong>Rolex:</strong> Relógios de luxo que simbolizam status e herança</li>
                  <li><strong>IKEA:</strong> Móveis acessíveis e estilosos com montagem pelo próprio cliente</li>
                  <li><strong>Patagonia:</strong> Roupas outdoor com forte compromisso ambiental</li>
                  <li><strong>Discord:</strong> Plataforma de comunicação voltada especificamente para gamers</li>
                </ul>
              </div>
              <div className="ca24-video-container" id="video-positioning">
                <iframe src="https://www.youtube.com/embed/X47KoHjK09s" frameBorder="0" allowFullScreen></iframe>
              </div>
            </div>
            
            <div id="benchmarking" className="ca24-content">
              <h2>Benchmarking</h2>
              <p>Benchmarking é o processo de comparar produtos, serviços e práticas de negócios da sua empresa com os melhores do mercado, dentro ou fora do seu setor, para identificar lacunas de desempenho e oportunidades de melhoria.</p>
              <div className="ca24-buttons">
                <button className="ca24-button" data-action="conceito" data-tab="benchmarking">Conceito</button>
                <button className="ca24-button" data-action="exemplos" data-tab="benchmarking">Exemplos</button>
                <button className="ca24-button" data-action="video" data-tab="benchmarking">▶ Vídeo</button>
              </div>
              <div className="ca24-info-box" id="conceito-benchmarking">
                <h3>Conceito de Benchmarking</h3>
                <p>Benchmarking é uma prática sistemática de comparar seus processos, produtos ou serviços com os de empresas líderes para identificar as melhores práticas. O objetivo não é apenas copiar, mas adaptar e melhorar essas práticas para sua própria realidade.</p>
                <p>Existem diferentes tipos de benchmarking: competitivo (com concorrentes diretos), funcional (com empresas não-concorrentes mas com excelência em funções específicas) e interno (entre departamentos ou unidades da mesma organização).</p>
              </div>
              <div className="ca24-info-box" id="exemplos-benchmarking">
                <h3>Exemplos de Benchmarking</h3>
                <ul className="ca24-list">
                  <li><strong>Toyota e seu sistema de produção:</strong> Tornou-se referência mundial em manufatura enxuta</li>
                  <li><strong>Empresas que adotam práticas da Amazon:</strong> Em logística e experiência do cliente</li>
                  <li><strong>Starbucks:</strong> Referência em experiência de consumidor e consistência global</li>
                  <li><strong>Apple Store:</strong> Modelo de atendimento ao cliente copiado por várias empresas</li>
                  <li><strong>Zappos:</strong> Cultura organizacional e serviço ao cliente excepcionais</li>
                  <li><strong>Southwest Airlines:</strong> Eficiência operacional e rotação rápida de aeronaves</li>
                  <li><strong>Disney:</strong> Excelência em treinamento de funcionários e experiência do visitante</li>
                  <li><strong>Mercado Livre:</strong> Referência em marketplace na América Latina</li>
                </ul>
              </div>
              <div className="ca24-video-container" id="video-benchmarking">
                <iframe src="https://www.youtube.com/embed/X47KoHjK09s" frameBorder="0" allowFullScreen></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
