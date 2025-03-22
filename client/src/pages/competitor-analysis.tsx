import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

// Estilo para a página de análise competitiva
const styles = `
/* Reset global para o módulo */
.competitor-analysis-2024 {
    all: initial;
    font-family: 'Inter', sans-serif;
}

.competitor-analysis-2024 * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

/* Container principal */
.competitor-analysis-2024 .ca24-container {
    width: 100%;
    max-width: 800px;
    margin: 0 auto;
    padding: 1rem;
}

/* Estilos para tamanhos de tela menores */
@media (max-width: 768px) {
    .competitor-analysis-2024 .ca24-container {
        padding: 0.5rem;
    }
}

.cf24-container {
    background-color: var(--gray-light);
    padding: clamp(10px, 3vw, 20px);
    border: 2px solid var(--border-color);
    border-radius: 10px;
    width: 100%;
    margin: auto;
    position: relative;
}

.cf24-title {
    font-size: clamp(18px, 4vw, 28px);
    font-weight: bold;
    margin-bottom: clamp(15px, 3vw, 20px);
    color: #F2A007;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    text-align: center;
    padding: 0 30px;
}

.cf24-circle-number {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 30px;
    min-height: 30px;
    background-color: #F2A007;
    color: white;
    border-radius: 50%;
    font-weight: bold;
    font-size: 18px;
    flex-shrink: 0;
}

.cf24-description {
    text-align: center;
    margin-bottom: 20px;
    color: var(--text-color);
    font-size: clamp(0.9rem, 2.5vw, 1rem);
}

.cf24-toggle-icon {
    position: absolute;
    top: 20px;
    right: 20px;
    width: 24px;
    height: 24px;
    color: var(--primary-color);
    transition: transform 0.3s ease;
    cursor: pointer;
}

.cf24-content {
    display: block;
    max-height: 2000px;
    transition: max-height 0.5s ease;
    overflow: hidden;
}

.cf24-content.hidden {
    max-height: 0;
}

.cf24-form {
    background-color: #ffffff;
    padding: clamp(10px, 4vw, 20px);
    border-radius: 5px;
    border: 1px solid var(--border-color);
}

/* Form group */
.cf24-form-group {
    margin-bottom: 20px;
}

.cf24-label {
    display: block;
    margin-bottom: 8px;
    font-weight: 600;
    color: var(--text-color);
    font-size: clamp(0.9rem, 2.5vw, 1rem);
}

.cf24-label-optional {
    font-weight: normal;
    font-style: italic;
    color: #777;
    margin-left: 5px;
    font-size: clamp(0.8rem, 2vw, 0.9rem);
}

.cf24-select, .cf24-input, .cf24-textarea {
    width: 100%;
    padding: clamp(8px, 2vw, 12px);
    border: 1px solid var(--border-color);
    border-radius: 5px;
    font-size: clamp(14px, 2.5vw, 16px);
    background: #ffffff;
    color: var(--text-color);
    transition: border-color 0.3s, box-shadow 0.3s;
}

.cf24-select:focus, .cf24-input:focus, .cf24-textarea:focus {
    outline: none;
    border-color: var(--secondary-color);
    box-shadow: 0 0 0 3px rgba(3, 103, 166, 0.2);
}

.cf24-textarea {
    min-height: 100px;
    resize: vertical;
}

/* Checkbox group */
.cf24-checkbox-group {
    margin-top: 10px;
}

.cf24-checkbox-item {
    display: flex;
    align-items: center;
    margin-bottom: 10px;
}

.cf24-checkbox-item input[type="checkbox"] {
    width: clamp(16px, 4vw, 20px);
    height: clamp(16px, 4vw, 20px);
    margin-right: 10px;
    cursor: pointer;
}

.cf24-checkbox-item label {
    margin-bottom: 0;
    cursor: pointer;
    font-size: clamp(0.9rem, 2.5vw, 1rem);
}

.cf24-checkbox-count {
    margin-left: 10px;
    color: #888;
    font-size: clamp(0.8rem, 2vw, 0.9rem);
}

/* Rating table responsivo */
.cf24-rating-table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 15px;
    border-radius: 5px;
    overflow: hidden;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.cf24-rating-table th, .cf24-rating-table td {
    padding: clamp(8px, 2vw, 12px);
    text-align: left;
    border: 1px solid #eaeaea;
    font-size: clamp(0.8rem, 2.5vw, 1rem);
}

.cf24-rating-table th {
    background-color: var(--gray-light);
    font-weight: 600;
    color: var(--primary-color);
}

.cf24-rating-table tr:hover {
    background-color: rgba(3, 103, 166, 0.05);
}

/* Novo sistema de avaliação simples */
.cf24-rating-simple {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: 5px;
}

.cf24-rating-simple span {
    font-weight: bold;
    margin: 0 2px;
}

.cf24-rating-simple input[type="radio"] {
    margin: 0;
    cursor: pointer;
}

/* Tooltip */
.cf24-tooltip {
    position: relative;
    display: inline-block;
    margin-left: 8px;
    cursor: help;
}

.cf24-tooltip-icon {
    background-color: var(--gray-mid);
    color: #666;
    width: clamp(18px, 4vw, 20px);
    height: clamp(18px, 4vw, 20px);
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: clamp(12px, 3vw, 14px);
    font-weight: bold;
}

.cf24-tooltip-text {
    visibility: hidden;
    width: clamp(150px, 80vw, 200px);
    background-color: #555;
    color: #fff;
    text-align: center;
    border-radius: 5px;
    padding: 8px;
    position: absolute;
    z-index: 1;
    bottom: 125%;
    left: 50%;
    transform: translateX(-50%);
    opacity: 0;
    transition: opacity 0.3s;
    font-weight: normal;
    font-size: clamp(0.8rem, 2vw, 0.9rem);
}

.cf24-tooltip:hover .cf24-tooltip-text {
    visibility: visible;
    opacity: 1;
}

/* Validation */
.cf24-validation-message {
    color: var(--error-color);
    font-size: clamp(0.75rem, 2vw, 0.85rem);
    margin-top: 5px;
    display: none;
}

/* Button */
.cf24-button {
    padding: clamp(10px, 2vw, 15px) clamp(20px, 3vw, 30px);
    border: none;
    border-radius: 5px;
    background-color: var(--accent-color);
    color: white;
    font-weight: 600;
    cursor: pointer;
    transition: background-color 0.3s, transform 0.2s;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    font-size: clamp(0.9rem, 2.5vw, 1rem);
}

.cf24-button:hover {
    background-color: #d78f00;
    transform: translateY(-2px);
}

.cf24-button:active {
    transform: translateY(0);
}

.cf24-button-icon {
    width: clamp(18px, 4vw, 20px);
    height: clamp(18px, 4vw, 20px);
}

.cf24-button-full {
    width: 100%;
}

/* Action bar */
.cf24-action-bar {
    display: flex;
    justify-content: space-between;
    margin-top: 20px;
    gap: 15px;
}

.cf24-button-secondary {
    background-color: #f5f5f5;
    color: var(--primary-color);
    border: 1px solid var(--border-color);
}

.cf24-button-secondary:hover {
    background-color: #ebebeb;
}

.button-row {
    display: flex;
    justify-content: center;
    margin-top: 20px;
    margin-bottom: 30px;
}

.main-header {
    text-align: center;
    margin-bottom: 30px;
}

.main-title {
    font-size: 28px;
    font-weight: bold;
    color: #022859;
    margin-bottom: 10px;
}

.main-subtitle {
    font-size: 16px;
    color: #666;
}

:root {
    --primary-color: #022859;
    --secondary-color: #0367A6;
    --accent-color: #F2A007;
    --border-color: #ddd;
    --text-color: #333;
    --error-color: #f44336;
    --success-color: #4CAF50;
    --gray-light: #f8f9fa;
    --gray-mid: #e0e0e0;
}
`;

export default function CompetitorAnalysis() {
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
      <div className="container mx-auto px-4 pt-8">
        <div className="mb-4 flex items-center">
          <Link to="/">
            <Button variant="outline" size="sm">
              Voltar ao Canvas
            </Button>
          </Link>
          <h1 className="text-2xl font-bold text-primary ml-4">Análise Competitiva</h1>
        </div>

        <div className="competitor-analysis-2024">
          <div className="ca24-container">
            <div className="main-header">
              <h1 className="main-title">Análise Competitiva de Mercado</h1>
              <p className="main-subtitle">Identifique e compare seus concorrentes de forma eficaz</p>
            </div>

            <div className="cf24-container">
              <div className="cf24-title">
                <span className="cf24-circle-number">1</span>
                <span>Identificação do Negócio</span>
              </div>
              <div className="cf24-content">
                <div className="cf24-form">
                  <div className="cf24-form-group">
                    <label className="cf24-label" htmlFor="cf24-business-name">
                      Nome do seu negócio/marca
                    </label>
                    <input 
                      type="text" 
                      id="cf24-business-name" 
                      className="cf24-input" 
                      placeholder="Ex: Minha Empresa Ltda."
                    />
                  </div>
                  
                  <div className="cf24-form-group">
                    <label className="cf24-label" htmlFor="cf24-business-industry">
                      Setor de atuação
                      <div className="cf24-tooltip">
                        <span className="cf24-tooltip-icon">?</span>
                        <span className="cf24-tooltip-text">Escolha o setor mais específico possível para sua área de atuação</span>
                      </div>
                    </label>
                    <select id="cf24-business-industry" className="cf24-select">
                      <option value="">Selecione o setor</option>
                      <option value="ecommerce">E-commerce</option>
                      <option value="saas">Software como Serviço (SaaS)</option>
                      <option value="consultoria">Consultoria</option>
                      <option value="educacao">Educação</option>
                      <option value="saude">Saúde</option>
                      <option value="varejo">Varejo Físico</option>
                      <option value="alimentacao">Alimentação</option>
                      <option value="turismo">Turismo</option>
                      <option value="financas">Finanças</option>
                      <option value="construcao">Construção Civil</option>
                      <option value="marketing">Marketing e Publicidade</option>
                      <option value="tecnologia">Tecnologia</option>
                      <option value="outro">Outro</option>
                    </select>
                  </div>
                  
                  <div className="cf24-form-group">
                    <label className="cf24-label" htmlFor="cf24-value-proposition">
                      Sua proposta de valor atual
                    </label>
                    <textarea 
                      id="cf24-value-proposition" 
                      className="cf24-textarea" 
                      placeholder="Descreva o que diferencia seu negócio e o valor que você entrega aos clientes..."
                    ></textarea>
                  </div>

                  <div className="cf24-form-group">
                    <label className="cf24-label" htmlFor="cf24-target-audience">
                      Público-alvo principal
                    </label>
                    <textarea 
                      id="cf24-target-audience" 
                      className="cf24-textarea" 
                      placeholder="Descreva o perfil demográfico, comportamental e psicográfico do seu público ideal..."
                    ></textarea>
                  </div>
                </div>
              </div>
            </div>

            <div className="cf24-container" style={{ marginTop: '30px' }}>
              <div className="cf24-title">
                <span className="cf24-circle-number">2</span>
                <span>Identificação de Concorrentes</span>
              </div>
              <div className="cf24-content">
                <div className="cf24-form">
                  <div className="cf24-form-group">
                    <label className="cf24-label">
                      Concorrente #1 (Principal)
                    </label>
                    <input 
                      type="text" 
                      className="cf24-input" 
                      placeholder="Nome do concorrente principal"
                    />
                    <textarea 
                      className="cf24-textarea mt-3" 
                      placeholder="Descreva brevemente este concorrente (tamanho, localização, tempo de mercado)..."
                    ></textarea>
                  </div>
                  
                  <div className="cf24-form-group">
                    <label className="cf24-label">
                      Concorrente #2
                    </label>
                    <input 
                      type="text" 
                      className="cf24-input" 
                      placeholder="Nome do segundo concorrente"
                    />
                    <textarea 
                      className="cf24-textarea mt-3" 
                      placeholder="Descreva brevemente este concorrente..."
                    ></textarea>
                  </div>
                  
                  <div className="cf24-form-group">
                    <label className="cf24-label">
                      Concorrente #3
                    </label>
                    <input 
                      type="text" 
                      className="cf24-input" 
                      placeholder="Nome do terceiro concorrente"
                    />
                    <textarea 
                      className="cf24-textarea mt-3" 
                      placeholder="Descreva brevemente este concorrente..."
                    ></textarea>
                  </div>

                  <div className="cf24-form-group">
                    <button className="cf24-button cf24-button-secondary">
                      <svg className="cf24-button-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="12" y1="5" x2="12" y2="19"></line>
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                      </svg>
                      Adicionar outro concorrente
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="cf24-container" style={{ marginTop: '30px' }}>
              <div className="cf24-title">
                <span className="cf24-circle-number">3</span>
                <span>Análise Comparativa</span>
              </div>
              <div className="cf24-content">
                <div className="cf24-form">
                  <div className="cf24-form-group">
                    <label className="cf24-label">
                      Parâmetros de comparação
                      <div className="cf24-tooltip">
                        <span className="cf24-tooltip-icon">?</span>
                        <span className="cf24-tooltip-text">Selecione os parâmetros mais relevantes para o seu setor</span>
                      </div>
                    </label>

                    <div className="cf24-checkbox-group">
                      <div className="cf24-checkbox-item">
                        <input type="checkbox" id="param-price" checked />
                        <label htmlFor="param-price">Preço</label>
                      </div>
                      <div className="cf24-checkbox-item">
                        <input type="checkbox" id="param-quality" checked />
                        <label htmlFor="param-quality">Qualidade</label>
                      </div>
                      <div className="cf24-checkbox-item">
                        <input type="checkbox" id="param-features" checked />
                        <label htmlFor="param-features">Recursos/Características</label>
                      </div>
                      <div className="cf24-checkbox-item">
                        <input type="checkbox" id="param-mkt" checked />
                        <label htmlFor="param-mkt">Marketing e Presença Digital</label>
                      </div>
                      <div className="cf24-checkbox-item">
                        <input type="checkbox" id="param-reputation" checked />
                        <label htmlFor="param-reputation">Reputação/Avaliações</label>
                      </div>
                      <div className="cf24-checkbox-item">
                        <input type="checkbox" id="param-cs" checked />
                        <label htmlFor="param-cs">Atendimento ao Cliente</label>
                      </div>
                      <div className="cf24-checkbox-item">
                        <input type="checkbox" id="param-ux" />
                        <label htmlFor="param-ux">Experiência do Usuário</label>
                      </div>
                      <div className="cf24-checkbox-item">
                        <input type="checkbox" id="param-innovation" />
                        <label htmlFor="param-innovation">Inovação</label>
                      </div>
                    </div>
                  </div>

                  <div className="cf24-form-group">
                    <label className="cf24-label">Comparativo por parâmetro</label>
                    <div className="cf24-table-responsive">
                      <table className="cf24-rating-table">
                        <thead>
                          <tr>
                            <th>Parâmetro</th>
                            <th>Seu Negócio</th>
                            <th>Concorrente #1</th>
                            <th>Concorrente #2</th>
                            <th>Concorrente #3</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>Preço</td>
                            <td>
                              <select className="cf24-select">
                                <option value="1">1 - Muito inferior</option>
                                <option value="2">2 - Inferior</option>
                                <option value="3" selected>3 - Na média</option>
                                <option value="4">4 - Superior</option>
                                <option value="5">5 - Muito superior</option>
                              </select>
                            </td>
                            <td>
                              <select className="cf24-select">
                                <option value="1">1 - Muito inferior</option>
                                <option value="2">2 - Inferior</option>
                                <option value="3">3 - Na média</option>
                                <option value="4" selected>4 - Superior</option>
                                <option value="5">5 - Muito superior</option>
                              </select>
                            </td>
                            <td>
                              <select className="cf24-select">
                                <option value="1">1 - Muito inferior</option>
                                <option value="2">2 - Inferior</option>
                                <option value="3">3 - Na média</option>
                                <option value="4">4 - Superior</option>
                                <option value="5">5 - Muito superior</option>
                              </select>
                            </td>
                            <td>
                              <select className="cf24-select">
                                <option value="1">1 - Muito inferior</option>
                                <option value="2">2 - Inferior</option>
                                <option value="3">3 - Na média</option>
                                <option value="4">4 - Superior</option>
                                <option value="5">5 - Muito superior</option>
                              </select>
                            </td>
                          </tr>
                          <tr>
                            <td>Qualidade</td>
                            <td>
                              <select className="cf24-select">
                                <option value="1">1 - Muito inferior</option>
                                <option value="2">2 - Inferior</option>
                                <option value="3">3 - Na média</option>
                                <option value="4" selected>4 - Superior</option>
                                <option value="5">5 - Muito superior</option>
                              </select>
                            </td>
                            <td>
                              <select className="cf24-select">
                                <option value="1">1 - Muito inferior</option>
                                <option value="2">2 - Inferior</option>
                                <option value="3" selected>3 - Na média</option>
                                <option value="4">4 - Superior</option>
                                <option value="5">5 - Muito superior</option>
                              </select>
                            </td>
                            <td>
                              <select className="cf24-select">
                                <option value="1">1 - Muito inferior</option>
                                <option value="2">2 - Inferior</option>
                                <option value="3">3 - Na média</option>
                                <option value="4">4 - Superior</option>
                                <option value="5">5 - Muito superior</option>
                              </select>
                            </td>
                            <td>
                              <select className="cf24-select">
                                <option value="1">1 - Muito inferior</option>
                                <option value="2">2 - Inferior</option>
                                <option value="3">3 - Na média</option>
                                <option value="4">4 - Superior</option>
                                <option value="5">5 - Muito superior</option>
                              </select>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="button-row">
              <button className="cf24-button cf24-button-full">
                Gerar Análise Competitiva Completa
                <svg className="cf24-button-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6"></polyline>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}