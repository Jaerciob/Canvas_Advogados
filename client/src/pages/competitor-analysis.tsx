import { useState, useEffect, useRef } from 'react';
import { Chart, registerables } from 'chart.js';
import { Settings2, ClipboardList, PieChart, Plus, XCircle, PlusCircle, Trash2, BarChart3 } from 'lucide-react';

Chart.register(...registerables);

interface Company {
  id: number;
  name: string;
  scores: { [key: string]: number };
}

interface AttributeItemProps {
  attribute: string;
  index: number;
  onUpdate: (index: number, value: string) => void;
  onRemove: (index: number) => void;
}

interface ConfigurationProps {
  attributes: string[];
  setAttributes: (attributes: string[]) => void;
  axes: { x: string; y: string };
  setAxes: (axes: { x: string; y: string }) => void;
}

interface CompanyCardProps {
  company: Company;
  onUpdate: (id: number, company: Company) => void;
  onRemove: (id: number) => void;
  isYourCompany: boolean;
  attributes: string[];
}

interface EvaluationProps {
  companies: Company[];
  setCompanies: (companies: Company[]) => void;
  attributes: string[];
}

interface RadarChartProps {
  data: Company[];
  attributes: string[];
}

interface PerceptualMapProps {
  data: Company[];
  axes: { x: string; y: string };
}

// Componente para um único atributo na lista de configuração
const AttributeItem: React.FC<AttributeItemProps> = ({ attribute, index, onUpdate, onRemove }) => (
    <div className="flex items-center gap-2">
        <input
            type="text"
            value={attribute}
            onChange={(e) => onUpdate(index, e.target.value)}
            className="attribute-input w-full p-2 border border-slate-300 rounded-lg dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200"
        />
        <button onClick={() => onRemove(index)} className="text-red-500 hover:text-red-700 p-2">
            <XCircle size={20} />
        </button>
    </div>
);

// Componente para a seção de configuração
const Configuration: React.FC<ConfigurationProps> = ({ attributes, setAttributes, axes, setAxes }) => {
    const handleAddAttribute = () => {
        setAttributes([...attributes, `Novo Atributo ${attributes.length + 1}`]);
    };

    const handleUpdateAttribute = (index: number, newValue: string) => {
        const newAttributes = [...attributes];
        newAttributes[index] = newValue;
        setAttributes(newAttributes);
    };

    const handleRemoveAttribute = (index: number) => {
        if (attributes.length <= 2) {
            alert('São necessários pelo menos 2 atributos para a análise.');
            return;
        }
        setAttributes(attributes.filter((_, i) => i !== index));
    };

    useEffect(() => {
        if (!attributes.includes(axes.x)) {
            setAxes((prev: { x: string; y: string }) => ({ ...prev, x: attributes[0] || '' }));
        }
        if (!attributes.includes(axes.y)) {
            setAxes((prev: { x: string; y: string }) => ({ ...prev, y: attributes[1] || '' }));
        }
    }, [attributes, axes.x, axes.y, setAxes]);

    return (
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700">
            <h2 className="text-2xl font-bold mb-6 flex items-center text-slate-900 dark:text-slate-100">
                <Settings2 className="mr-3 text-indigo-600" />
                1. Configure sua Análise
            </h2>
            <div className="mb-6">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Gerenciar Atributos de Análise</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 mb-3">São os critérios que você usará para avaliar e comparar as empresas.</p>
                <div id="attributes-list" className="space-y-2">
                    {attributes.map((attr, index) => (
                        <AttributeItem key={index} attribute={attr} index={index} onUpdate={handleUpdateAttribute} onRemove={handleRemoveAttribute} />
                    ))}
                </div>
                <button onClick={handleAddAttribute} className="mt-3 text-sm flex items-center text-indigo-600 font-semibold hover:text-indigo-800 transition">
                    <Plus size={16} className="mr-1" />
                    Adicionar Atributo
                </button>
            </div>
            <div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Selecione os Eixos do Mapa Perceptual</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 mb-3">O mapa posiciona as empresas com base nos dois atributos mais importantes.</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="axis-x-select" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Eixo X (Horizontal)</label>
                        <select id="axis-x-select" value={axes.x} onChange={e => setAxes({ ...axes, x: e.target.value })} className="w-full p-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition dark:bg-slate-800 dark:text-slate-200">
                            {attributes.map(attr => <option key={attr} value={attr}>{attr}</option>)}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="axis-y-select" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Eixo Y (Vertical)</label>
                        <select id="axis-y-select" value={axes.y} onChange={e => setAxes({ ...axes, y: e.target.value })} className="w-full p-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition dark:bg-slate-800 dark:text-slate-200">
                            {attributes.map(attr => <option key={attr} value={attr}>{attr}</option>)}
                        </select>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Componente para um único card de empresa/concorrente
const CompanyCard: React.FC<CompanyCardProps> = ({ company, onUpdate, onRemove, isYourCompany, attributes }) => {
    const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        onUpdate(company.id, { ...company, name: e.target.value });
    };

    const handleScoreChange = (attribute: string, score: number | '') => {
        const newScores = { ...company.scores, [attribute]: score === '' ? 0 : score };
        onUpdate(company.id, { ...company, scores: newScores });
    };
    
    return (
        <div className={`p-5 rounded-lg fade-in ${isYourCompany ? 'bg-indigo-50 dark:bg-indigo-950 border-2 border-indigo-200 dark:border-indigo-800' : 'bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700'}`}>
            <div className="flex justify-between items-center mb-4">
                 <input
                    type="text"
                    value={company.name}
                    onChange={handleNameChange}
                    className="company-name w-full text-lg font-semibold p-2 border border-slate-300 dark:border-slate-600 rounded-lg dark:bg-slate-700 dark:text-slate-200"
                    placeholder="Nome da Empresa"
                />
                {!isYourCompany && (
                    <button onClick={() => onRemove(company.id)} className="ml-4 flex-shrink-0 p-2 text-red-500 hover:text-red-700">
                        <Trash2 size={20} />
                    </button>
                )}
            </div>
            <div className="attributes-container grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mt-2">
                {attributes.map(attr => (
                    <div key={attr} className="flex flex-col">
                        <label className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">{attr}</label>
                        <input
                            type="number"
                            className="attribute-score w-full p-2 border border-slate-300 dark:border-slate-600 rounded-lg dark:bg-slate-700 dark:text-slate-200"
                            placeholder="1-5"
                            min="1"
                            max="5"
                            step="1"
                            value={company.scores[attr] || ''}
                            onChange={(e) => handleScoreChange(attr, e.target.value ? parseInt(e.target.value) : '')}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

// Componente para a seção de avaliação
const Evaluation: React.FC<EvaluationProps> = ({ companies, setCompanies, attributes }) => {
    const handleAddCompetitor = () => {
        const newId = companies.length > 0 ? Math.max(...companies.map(c => c.id)) + 1 : 1;
        const newCompetitor = {
            id: newId,
            name: `Concorrente ${companies.length}`,
            scores: {}
        };
        setCompanies([...companies, newCompetitor]);
    };

    const handleUpdateCompany = (id: number, updatedCompany: Company) => {
        setCompanies(companies.map(c => c.id === id ? updatedCompany : c));
    };

    const handleRemoveCompany = (id: number) => {
        setCompanies(companies.filter(c => c.id !== id));
    };

    return (
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700">
            <h2 className="text-2xl font-bold mb-6 flex items-center text-slate-900 dark:text-slate-100">
                <ClipboardList className="mr-3 text-indigo-600" />
                2. Avalie as Empresas
            </h2>
            <div className="space-y-6">
                {companies.map((company, index) => (
                    <CompanyCard
                        key={company.id}
                        company={company}
                        onUpdate={handleUpdateCompany}
                        onRemove={handleRemoveCompany}
                        isYourCompany={index === 0}
                        attributes={attributes}
                    />
                ))}
            </div>
            <button onClick={handleAddCompetitor} className="mt-6 w-full flex items-center justify-center p-3 text-indigo-600 font-semibold bg-indigo-100 dark:bg-indigo-900 hover:bg-indigo-200 dark:hover:bg-indigo-800 rounded-lg transition">
                <PlusCircle className="mr-2" />
                Adicionar Concorrente
            </button>
        </div>
    );
};

// Componente para o Gráfico de Radar
const RadarChart: React.FC<RadarChartProps> = ({ data, attributes }) => {
    const chartRef = useRef<HTMLCanvasElement>(null);
    const chartInstance = useRef<Chart | null>(null);

    useEffect(() => {
        if (chartInstance.current) {
            chartInstance.current.destroy();
        }
        if (chartRef.current && data) {
            const datasets = data.map((company, index) => {
                const colors = [
                    { bg: 'rgba(79, 70, 229, 0.2)', border: 'rgba(79, 70, 229, 1)' },
                    { bg: 'rgba(220, 38, 38, 0.2)', border: 'rgba(220, 38, 38, 1)' },
                    { bg: 'rgba(22, 163, 74, 0.2)', border: 'rgba(22, 163, 74, 1)' },
                    { bg: 'rgba(245, 158, 11, 0.2)', border: 'rgba(245, 158, 11, 1)' },
                    { bg: 'rgba(147, 51, 234, 0.2)', border: 'rgba(147, 51, 234, 1)' }
                ];
                const color = colors[index % colors.length];
                return {
                    label: company.name,
                    data: attributes.map(attr => company.scores[attr] || 0),
                    backgroundColor: color.bg,
                    borderColor: color.border,
                    pointBackgroundColor: color.border,
                };
            });

            chartInstance.current = new Chart(chartRef.current, {
                type: 'radar',
                data: { labels: attributes, datasets },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    elements: { line: { borderWidth: 3 } },
                    scales: { r: { angleLines: { color: '#e2e8f0' }, grid: { color: '#e2e8f0' }, pointLabels: { font: { size: 12, weight: 'bold' } }, ticks: { backdropColor: 'rgba(255, 255, 255, 0.75)', stepSize: 1 }, min: 0, max: 5 } },
                    plugins: { legend: { position: 'top' } }
                }
            });
        }
        return () => {
            if (chartInstance.current) {
                chartInstance.current.destroy();
            }
        };
    }, [data, attributes]);

    return <canvas ref={chartRef} />;
};

// Componente para o Mapa Perceptual
const PerceptualMap: React.FC<PerceptualMapProps> = ({ data, axes }) => {
    const chartRef = useRef<HTMLCanvasElement>(null);
    const chartInstance = useRef<Chart | null>(null);

    useEffect(() => {
        if (chartInstance.current) {
            chartInstance.current.destroy();
        }
        if (chartRef.current && data && axes.x && axes.y) {
             const datasets = data.map((company, index) => {
                const colors = [
                    { bg: 'rgba(79, 70, 229, 0.8)' },
                    { bg: 'rgba(220, 38, 38, 0.7)' },
                    { bg: 'rgba(22, 163, 74, 0.7)' },
                    { bg: 'rgba(245, 158, 11, 0.8)' },
                    { bg: 'rgba(147, 51, 234, 0.7)' }
                ];
                const color = colors[index % colors.length];
                return {
                    label: company.name,
                    data: [{ x: company.scores[axes.x] || 0, y: company.scores[axes.y] || 0 }],
                    backgroundColor: color.bg,
                    pointRadius: 10,
                    pointHoverRadius: 15,
                };
            });

            chartInstance.current = new Chart(chartRef.current, {
                type: 'scatter',
                data: { datasets },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                        x: { title: { display: true, text: axes.x, font: { size: 14, weight: 'bold' } }, min: 0.5, max: 5.5, grid: { color: '#e2e8f0' } },
                        y: { title: { display: true, text: axes.y, font: { size: 14, weight: 'bold' } }, min: 0.5, max: 5.5, grid: { color: '#e2e8f0' } }
                    },
                    plugins: { legend: { display: true, position: 'top', labels: { usePointStyle: true, padding: 20 } }, tooltip: { callbacks: { label: (c: any) => `${c.dataset.label}: (${c.parsed.x}, ${c.parsed.y})` } } }
                }
            });
        }
        return () => {
            if (chartInstance.current) {
                chartInstance.current.destroy();
            }
        };
    }, [data, axes]);

    return <canvas ref={chartRef} />;
};

// Componente Principal
export default function CompetitorAnalysis() {
    const [attributes, setAttributes] = useState(['Preço', 'Qualidade', 'Atendimento', 'Inovação']);
    const [companies, setCompanies] = useState<Company[]>([{ id: 0, name: 'Sua Empresa', scores: {} }]);
    const [axes, setAxes] = useState({ x: 'Preço', y: 'Qualidade' });
    const [showResults, setShowResults] = useState(false);
    const resultsRef = useRef<HTMLDivElement>(null);

    const handleGenerateAnalysis = () => {
        if (axes.x === axes.y) {
            alert('Os eixos X e Y não podem ser o mesmo atributo.');
            return;
        }
        // Validação
        for (const company of companies) {
            for (const attr of attributes) {
                const score = company.scores[attr];
                if (score === undefined || score === 0 || score < 1 || score > 5) {
                    alert(`Por favor, preencha todas as notas para "${company.name}" com valores entre 1 e 5.`);
                    return;
                }
            }
        }
        setShowResults(true);
        setTimeout(() => {
             resultsRef.current?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
    };
    
    const generateRecommendations = () => {
        if (companies.length < 1) return [];

        const yourCompany = companies[0];
        const competitors = companies.slice(1);
        const recommendations = [];

        const strengths = attributes.filter(attr => yourCompany.scores[attr] >= 4);
        const weaknesses = attributes.filter(attr => yourCompany.scores[attr] <= 2);

        if (strengths.length > 0) {
            recommendations.push(`🚀 **Pontos Fortes:** Você se destaca em **${strengths.join(', ')}**. Comunique esses diferenciais em seu marketing.`);
        }
        if (weaknesses.length > 0) {
            recommendations.push(`🛠️ **Oportunidades de Melhoria:** Sua avaliação é mais baixa em **${weaknesses.join(', ')}**. Considere focar nessas áreas para se tornar mais competitivo.`);
        }

        if (competitors.length > 0) {
            competitors.forEach(competitor => {
                const betterIn = attributes.filter(attr => yourCompany.scores[attr] < competitor.scores[attr]);
                if (betterIn.length > 0) {
                    recommendations.push(`🆚 **Análise vs. ${competitor.name}:** Este concorrente está melhor avaliado em **${betterIn.join(', ')}**. Investigue as estratégias dele nesses pontos.`);
                }
            });
        } else {
             recommendations.push(`Adicione concorrentes para receber uma análise comparativa detalhada.`);
        }
        
        if(recommendations.length === 0) {
            recommendations.push(`Sua performance é muito similar à dos seus concorrentes. Busque um diferencial competitivo!`)
        }
        return recommendations;
    };

    return (
        <div className="container mx-auto p-4 sm:p-6 lg:p-8 max-w-7xl text-slate-800 dark:text-slate-200">
            <header className="text-center mb-10">
                <h1 className="text-4xl font-bold text-slate-900 dark:text-slate-100 mb-2">Análise Competitiva Completa</h1>
                <p className="text-lg text-slate-600 dark:text-slate-400">Gere um Mapa Perceptual e um Gráfico de Radar para visualizar o cenário competitivo.</p>
            </header>

            <main className="space-y-8">
                <Configuration attributes={attributes} setAttributes={setAttributes} axes={axes} setAxes={setAxes} />
                <Evaluation companies={companies} setCompanies={setCompanies} attributes={attributes} />
                
                <div className="mt-8">
                    <button onClick={handleGenerateAnalysis} className="w-full flex items-center justify-center p-4 text-lg font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-md transition transform hover:scale-105">
                        <BarChart3 className="mr-3" />
                        Gerar Análise e Gráficos
                    </button>
                </div>

                {showResults && (
                    <div ref={resultsRef} className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 fade-in">
                        <h2 className="text-2xl font-bold mb-6 flex items-center text-slate-900 dark:text-slate-100">
                            <PieChart className="mr-3 text-indigo-600" />
                            3. Resultados da Análise
                        </h2>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                            <div>
                                <h3 className="text-lg font-semibold mb-3 text-center text-slate-900 dark:text-slate-100">Mapa Perceptual: {axes.y} vs. {axes.x}</h3>
                                <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-lg border border-slate-200 dark:border-slate-600 chart-container" style={{height: '400px'}}>
                                    <PerceptualMap data={companies} axes={axes} />
                                </div>
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold mb-3 text-center text-slate-900 dark:text-slate-100">Gráfico de Radar</h3>
                                <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-lg border border-slate-200 dark:border-slate-600 chart-container" style={{height: '400px'}}>
                                    <RadarChart data={companies} attributes={attributes} />
                                </div>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            <div>
                                <h3 className="text-lg font-semibold mb-3 text-slate-900 dark:text-slate-100">Tabela Comparativa Completa</h3>
                                <div className="overflow-x-auto max-h-96">
                                    <table className="min-w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-lg">
                                        <thead className="bg-slate-100 dark:bg-slate-700 text-left text-sm font-semibold text-slate-600 dark:text-slate-300 sticky top-0">
                                            <tr>
                                                <th className="p-3">Empresa</th>
                                                {attributes.map(attr => <th key={attr} className="p-3 text-center">{attr}</th>)}
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {companies.map((company, index) => (
                                                <tr key={company.id} className={`border-b border-slate-200 dark:border-slate-600 ${index === 0 ? 'font-bold bg-indigo-50 dark:bg-indigo-950' : ''}`}>
                                                    <td className="p-3 whitespace-nowrap">{company.name}</td>
                                                    {attributes.map(attr => <td key={attr} className="p-3 text-center">{company.scores[attr]}</td>)}
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold mb-3 text-slate-900 dark:text-slate-100">Análise e Recomendações</h3>
                                <div className="p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-600 rounded-lg space-y-3 text-slate-700 dark:text-slate-300 max-h-96 overflow-y-auto">
                                    {generateRecommendations().map((rec, i) => <p key={i} dangerouslySetInnerHTML={{ __html: rec.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />)}
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}