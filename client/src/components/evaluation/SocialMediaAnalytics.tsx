import React, { useState } from 'react';
import { PieChart, Pie, BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Upload, Calendar, BarChart2, FileText, Settings, Home, Plus } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const campaignsData = [
  { name: 'Campanha de Verão', engagementRate: 4.5, clicks: 1240, impressions: 28500, reach: 18900, likes: 950, comments: 125, saves: 78 },
  { name: 'Lançamento Produto', engagementRate: 6.8, clicks: 2310, impressions: 42000, reach: 25600, likes: 1850, comments: 320, saves: 145 },
  { name: 'Promoção Relâmpago', engagementRate: 5.2, clicks: 1680, impressions: 32000, reach: 21500, likes: 1230, comments: 186, saves: 92 }
];

const timeData = [
  { hour: '9:00', engagementRate: 2.1 },
  { hour: '12:00', engagementRate: 3.8 },
  { hour: '15:00', engagementRate: 5.2 },
  { hour: '18:00', engagementRate: 7.3 },
  { hour: '21:00', engagementRate: 4.7 }
];

const contentTypeData = [
  { name: 'Carrossel', value: 45 },
  { name: 'Reels', value: 30 },
  { name: 'Post Único', value: 15 },
  { name: 'Stories', value: 10 }
];

const SocialMediaAnalytics: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  
  return (
    <div className="bg-white rounded-lg p-6 shadow-sm">
      <Tabs defaultValue="dashboard" className="w-full">
        <TabsList className="grid grid-cols-4 mb-6">
          <TabsTrigger value="dashboard" className="flex items-center gap-2">
            <Home size={16} />
            Dashboard
          </TabsTrigger>
          <TabsTrigger value="campaigns" className="flex items-center gap-2">
            <BarChart2 size={16} />
            Campanhas
          </TabsTrigger>
          <TabsTrigger value="upload" className="flex items-center gap-2">
            <Upload size={16} />
            Importar Dados
          </TabsTrigger>
          <TabsTrigger value="reports" className="flex items-center gap-2">
            <FileText size={16} />
            Relatórios
          </TabsTrigger>
        </TabsList>
        
        {/* Dashboard Content */}
        <TabsContent value="dashboard" className="space-y-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-800">Dashboard de Campanhas</h2>
            <Button className="bg-primary text-white px-4 py-2 rounded-lg flex items-center gap-2">
              <Plus size={16} />
              Nova Campanha
            </Button>
          </div>
          
          {/* Overview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card>
              <CardContent className="pt-6">
                <h3 className="text-sm font-medium text-gray-500 mb-2">Média de Engajamento</h3>
                <p className="text-3xl font-bold text-gray-800">5.5%</p>
                <p className="text-sm text-green-600 mt-2">↑ 0.8% vs anterior</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <h3 className="text-sm font-medium text-gray-500 mb-2">Alcance Total</h3>
                <p className="text-3xl font-bold text-gray-800">66K</p>
                <p className="text-sm text-green-600 mt-2">↑ 12% vs anterior</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <h3 className="text-sm font-medium text-gray-500 mb-2">Impressões</h3>
                <p className="text-3xl font-bold text-gray-800">102.5K</p>
                <p className="text-sm text-green-600 mt-2">↑ 8% vs anterior</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <h3 className="text-sm font-medium text-gray-500 mb-2">Taxa de Cliques</h3>
                <p className="text-3xl font-bold text-gray-800">3.2%</p>
                <p className="text-sm text-red-600 mt-2">↓ 0.5% vs anterior</p>
              </CardContent>
            </Card>
          </div>
          
          {/* Charts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <Card>
              <CardHeader>
                <CardTitle className="text-base font-medium text-gray-800">Engajamento por Horário</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={timeData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="hour" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="engagementRate" name="Taxa de Engajamento (%)" stroke="#4f46e5" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-base font-medium text-gray-800">Desempenho por Tipo de Conteúdo</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={contentTypeData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                      nameKey="name"
                    />
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
          
          {/* Campaign Comparison */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-medium text-gray-800">Comparativo entre Campanhas</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <BarChart data={campaignsData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="engagementRate" name="Taxa de Engajamento (%)" fill="#4f46e5" />
                  <Bar dataKey="likes" name="Curtidas" fill="#818cf8" />
                  <Bar dataKey="comments" name="Comentários" fill="#a5b4fc" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
        
        {/* Upload Data Content */}
        <TabsContent value="upload" className="space-y-6">
          <h2 className="text-xl font-bold text-gray-800 mb-6">Importar Dados</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-medium text-gray-800">Upload de Screenshots</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <Upload size={40} className="mx-auto mb-4 text-gray-400" />
                  <p className="text-gray-600 mb-4">Arraste screenshots do Instagram Insights ou clique para selecionar</p>
                  <Button variant="outline">Selecionar Arquivos</Button>
                  <p className="text-sm text-gray-500 mt-4">Suporta JPG, PNG - máximo 5MB por arquivo</p>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-medium text-gray-800">Importar Planilha</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <FileText size={40} className="mx-auto mb-4 text-gray-400" />
                  <p className="text-gray-600 mb-4">Arraste um arquivo de planilha ou clique para selecionar</p>
                  <Button variant="outline">Selecionar Arquivo</Button>
                  <p className="text-sm text-gray-500 mt-4">Suporta CSV, XLS, XLSX - máximo 10MB</p>
                </div>
              </CardContent>
            </Card>
          </div>
          
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-medium text-gray-800">Inserir Dados Manualmente</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label className="block text-sm font-medium text-gray-700 mb-1">Nome da Campanha</Label>
                  <Input placeholder="Ex: Campanha de Verão" />
                </div>
                <div>
                  <Label className="block text-sm font-medium text-gray-700 mb-1">Data de Início</Label>
                  <Input type="date" />
                </div>
                <div>
                  <Label className="block text-sm font-medium text-gray-700 mb-1">Data de Término</Label>
                  <Input type="date" />
                </div>
                <div>
                  <Label className="block text-sm font-medium text-gray-700 mb-1">Impressões</Label>
                  <Input type="number" placeholder="Ex: 25000" />
                </div>
                <div>
                  <Label className="block text-sm font-medium text-gray-700 mb-1">Alcance</Label>
                  <Input type="number" placeholder="Ex: 18500" />
                </div>
                <div>
                  <Label className="block text-sm font-medium text-gray-700 mb-1">Curtidas</Label>
                  <Input type="number" placeholder="Ex: 1250" />
                </div>
                <div>
                  <Label className="block text-sm font-medium text-gray-700 mb-1">Comentários</Label>
                  <Input type="number" placeholder="Ex: 85" />
                </div>
                <div>
                  <Label className="block text-sm font-medium text-gray-700 mb-1">Salvamentos</Label>
                  <Input type="number" placeholder="Ex: 45" />
                </div>
                <div>
                  <Label className="block text-sm font-medium text-gray-700 mb-1">Compartilhamentos</Label>
                  <Input type="number" placeholder="Ex: 30" />
                </div>
              </div>
              <div className="mt-6 flex justify-end">
                <Button>Adicionar Dados</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        {/* Campaigns Tab */}
        <TabsContent value="campaigns" className="space-y-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-800">Minhas Campanhas</h2>
            <Button className="bg-primary text-white px-4 py-2 rounded-lg flex items-center gap-2">
              <Plus size={16} />
              Nova Campanha
            </Button>
          </div>
          
          {campaignsData.map((campaign, index) => (
            <Card key={index} className="mb-4">
              <CardHeader className="pb-2">
                <div className="flex justify-between items-center">
                  <CardTitle className="text-lg font-medium">{campaign.name}</CardTitle>
                  <Button variant="outline" size="sm">Ver Detalhes</Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                  <div className="text-center">
                    <h4 className="text-sm text-gray-500">Alcance</h4>
                    <p className="text-lg font-bold">{campaign.reach.toLocaleString()}</p>
                  </div>
                  <div className="text-center">
                    <h4 className="text-sm text-gray-500">Impressões</h4>
                    <p className="text-lg font-bold">{campaign.impressions.toLocaleString()}</p>
                  </div>
                  <div className="text-center">
                    <h4 className="text-sm text-gray-500">Engajamento</h4>
                    <p className="text-lg font-bold">{campaign.engagementRate}%</p>
                  </div>
                  <div className="text-center">
                    <h4 className="text-sm text-gray-500">Curtidas</h4>
                    <p className="text-lg font-bold">{campaign.likes.toLocaleString()}</p>
                  </div>
                  <div className="text-center">
                    <h4 className="text-sm text-gray-500">Comentários</h4>
                    <p className="text-lg font-bold">{campaign.comments.toLocaleString()}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
        
        {/* Reports Tab */}
        <TabsContent value="reports" className="space-y-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-800">Relatórios e Análises</h2>
            <div className="flex gap-2">
              <Button variant="outline" className="flex items-center gap-2">
                <FileText size={16} />
                Exportar Relatório
              </Button>
              <Button className="flex items-center gap-2">
                <Plus size={16} />
                Novo Relatório
              </Button>
            </div>
          </div>
          
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Relatório de Desempenho por Plataforma</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h3 className="text-base font-medium mb-2">Instagram</h3>
                  <div className="grid grid-cols-4 gap-4">
                    <div>
                      <p className="text-sm text-gray-500">Seguidores</p>
                      <p className="text-lg font-bold">12,450 <span className="text-green-600 text-sm">↑ 2.3%</span></p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Engajamento</p>
                      <p className="text-lg font-bold">5.2% <span className="text-green-600 text-sm">↑ 0.7%</span></p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Alcance</p>
                      <p className="text-lg font-bold">45,800 <span className="text-green-600 text-sm">↑ 12%</span></p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Impressões</p>
                      <p className="text-lg font-bold">78,500 <span className="text-green-600 text-sm">↑ 8%</span></p>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-base font-medium mb-2">Facebook</h3>
                  <div className="grid grid-cols-4 gap-4">
                    <div>
                      <p className="text-sm text-gray-500">Fãs da Página</p>
                      <p className="text-lg font-bold">8,320 <span className="text-green-600 text-sm">↑ 1.2%</span></p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Engajamento</p>
                      <p className="text-lg font-bold">3.8% <span className="text-red-600 text-sm">↓ 0.5%</span></p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Alcance</p>
                      <p className="text-lg font-bold">28,400 <span className="text-green-600 text-sm">↑ 5%</span></p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Impressões</p>
                      <p className="text-lg font-bold">42,700 <span className="text-green-600 text-sm">↑ 3%</span></p>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-base font-medium mb-2">LinkedIn</h3>
                  <div className="grid grid-cols-4 gap-4">
                    <div>
                      <p className="text-sm text-gray-500">Seguidores</p>
                      <p className="text-lg font-bold">5,680 <span className="text-green-600 text-sm">↑ 4.8%</span></p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Engajamento</p>
                      <p className="text-lg font-bold">2.1% <span className="text-green-600 text-sm">↑ 0.3%</span></p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Impressões</p>
                      <p className="text-lg font-bold">18,200 <span className="text-green-600 text-sm">↑ 9%</span></p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Cliques</p>
                      <p className="text-lg font-bold">750 <span className="text-green-600 text-sm">↑ 15%</span></p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Análise de ROI das Campanhas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Campanha</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Investimento</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Conversões</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Valor Gerado</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ROI</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap">Campanha de Verão</td>
                      <td className="px-6 py-4 whitespace-nowrap">R$ 2.500,00</td>
                      <td className="px-6 py-4 whitespace-nowrap">85</td>
                      <td className="px-6 py-4 whitespace-nowrap">R$ 8.750,00</td>
                      <td className="px-6 py-4 whitespace-nowrap text-green-600 font-medium">250%</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap">Lançamento Produto</td>
                      <td className="px-6 py-4 whitespace-nowrap">R$ 5.000,00</td>
                      <td className="px-6 py-4 whitespace-nowrap">142</td>
                      <td className="px-6 py-4 whitespace-nowrap">R$ 18.460,00</td>
                      <td className="px-6 py-4 whitespace-nowrap text-green-600 font-medium">269%</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap">Promoção Relâmpago</td>
                      <td className="px-6 py-4 whitespace-nowrap">R$ 1.200,00</td>
                      <td className="px-6 py-4 whitespace-nowrap">38</td>
                      <td className="px-6 py-4 whitespace-nowrap">R$ 3.420,00</td>
                      <td className="px-6 py-4 whitespace-nowrap text-green-600 font-medium">185%</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default SocialMediaAnalytics;