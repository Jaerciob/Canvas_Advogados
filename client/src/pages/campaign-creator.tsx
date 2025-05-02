import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'wouter';
import { useQuery } from '@tanstack/react-query';
import { queryClient } from '@/lib/queryClient';
import { useMarketingPlan } from '@/hooks/use-marketing-plan';
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { AlertDialog, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faImage, faPalette, faWandMagicSparkles, faHashtag, faShapes, faUpload } from '@fortawesome/free-solid-svg-icons';
import { SiInstagram, SiFacebook, SiLinkedin, SiYoutube, SiTiktok } from 'react-icons/si';

const DEFAULT_TEMPLATES = [
  {
    id: 1,
    category: "promocional",
    name: "Promoção Especial",
    preview_url: "/templates/instagram/promo1.jpg",
    platform: "instagram",
    dimensions: "1080x1080",
    industry: "geral",
    metrics: {
      engagement_rate: "8.2%",
      conversion_rate: "3.1%"
    }
  },
  {
    id: 2,
    category: "tutorial",
    name: "Passo a Passo",
    preview_url: "/templates/instagram/tutorial1.jpg",
    platform: "instagram",
    dimensions: "1080x1080",
    industry: "geral",
    metrics: {
      engagement_rate: "7.4%",
      conversion_rate: "2.2%"
    }
  },
  {
    id: 3,
    category: "quote",
    name: "Citação Inspiradora",
    preview_url: "/templates/instagram/quote1.jpg",
    platform: "instagram",
    dimensions: "1080x1080",
    industry: "geral",
    metrics: {
      engagement_rate: "6.8%",
      conversion_rate: "1.5%"
    }
  },
  {
    id: 4,
    category: "product",
    name: "Destaque de Produto",
    preview_url: "/templates/instagram/product1.jpg",
    platform: "instagram",
    dimensions: "1080x1080",
    industry: "geral",
    metrics: {
      engagement_rate: "5.9%",
      conversion_rate: "4.2%"
    }
  },
  {
    id: 5,
    category: "story",
    name: "Story Engajamento",
    preview_url: "/templates/instagram/story1.jpg",
    platform: "instagram",
    dimensions: "1080x1920",
    industry: "geral",
    metrics: {
      engagement_rate: "4.2%",
      conversion_rate: "1.8%"
    }
  }
];

export default function CampaignCreator() {
  const { id } = useParams<{ id: string }>();
  const planId = parseInt(id);
  const navigate = useNavigate();
  const { toast } = useToast();
  
  // Estados para controlar a interface
  const [selectedPlatform, setSelectedPlatform] = useState<string>('instagram');
  const [activeTab, setActiveTab] = useState<string>('ai-generator');
  const [imagePrompt, setImagePrompt] = useState<string>('');
  const [generatingImage, setGeneratingImage] = useState<boolean>(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [imageStyle, setImageStyle] = useState<string>('natural');
  const [colorPalette, setColorPalette] = useState<string>('vibrant');
  const [selectedTemplate, setSelectedTemplate] = useState<any>(null);
  const [templates, setTemplates] = useState<any[]>(DEFAULT_TEMPLATES);
  const [brandColors, setBrandColors] = useState<string[]>(['#3B82F6', '#10B981', '#6366F1']);
  const [showTemplateDialog, setShowTemplateDialog] = useState<boolean>(false);
  
  // Query para carregar o plano de marketing
  const { data: marketingPlan, isLoading, isError } = useQuery({
    queryKey: [`/api/marketing-plans/${planId}`],
  });
  
  // Hook customizado para interagir com as APIs de plano de marketing
  const { updateCanvas } = useMarketingPlan();
  
  async function generateImageWithAI() {
    if (!imagePrompt.trim()) {
      toast({ 
        title: "Descrição obrigatória", 
        description: "Por favor, descreva a imagem que deseja gerar.",
        variant: "destructive"
      });
      return;
    }

    setGeneratingImage(true);
    
    try {
      // Chama a API para gerar a imagem
      const response = await fetch('/api/generate-image', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt: imagePrompt,
          style: imageStyle,
          palette: colorPalette,
          dimensions: '1080x1080', // Usamos tamanho padrão para Instagram
        }),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Falha ao gerar imagem');
      }
      
      const data = await response.json();
      
      if (!data.success) {
        throw new Error(data.error || 'Falha ao gerar imagem');
      }
      
      // Define a imagem gerada
      setGeneratedImage(data.imageUrl);
      
      toast({ 
        title: "Imagem gerada", 
        description: "Sua imagem foi gerada com sucesso!"
      });
    } catch (error) {
      toast({ 
        title: "Erro ao gerar imagem", 
        description: error instanceof Error ? error.message : "Não foi possível gerar a imagem. Tente novamente mais tarde.",
        variant: "destructive"
      });
      console.error("Erro ao gerar imagem:", error);
    } finally {
      setGeneratingImage(false);
    }
  }
  
  function handleTemplateSelect(template: any) {
    setSelectedTemplate(template);
    setShowTemplateDialog(true);
  }
  
  function handlePlatformChange(platform: string) {
    setSelectedPlatform(platform);
    // Aqui filtraríamos os templates disponíveis por plataforma
    setTemplates(DEFAULT_TEMPLATES.filter(t => t.platform === platform || t.platform === 'all'));
  }
  
  function downloadGeneratedImage() {
    if (!generatedImage) return;
    
    // Em um ambiente real, poderíamos implementar o download da imagem aqui
    // Por enquanto, apenas abrimos a imagem em uma nova aba
    window.open(generatedImage, '_blank');
  }
  
  // Se estiver carregando, mostra um spinner
  if (isLoading) {
    return (
      <div className="container mx-auto py-8">
        <div className="flex flex-col items-center justify-center h-96 gap-4">
          <div className="animate-spin h-10 w-10 border-4 border-primary border-t-transparent rounded-full"></div>
          <p className="text-gray-600">Carregando...</p>
        </div>
      </div>
    );
  }
  
  // Se houver erro, mostra uma mensagem
  if (isError) {
    return (
      <div className="container mx-auto py-8">
        <div className="flex flex-col items-center justify-center h-96 gap-4">
          <div className="bg-red-100 p-4 rounded-lg border border-red-300">
            <h3 className="text-lg font-medium text-red-800">Erro ao carregar</h3>
            <p className="text-red-700">Não foi possível carregar o plano de marketing.</p>
          </div>
          <Button onClick={() => navigate('/planning')} variant="outline">
            <FontAwesomeIcon icon={faArrowLeft} className="mr-2 h-4 w-4" />
            Voltar
          </Button>
        </div>
      </div>
    );
  }
  
  return (
    <div className="container mx-auto py-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Criador de Campanhas</h1>
          <p className="text-gray-600">{marketingPlan?.name || "Plano de Marketing"}</p>
        </div>
        <Button 
          onClick={() => navigate(`/planning/${planId}`)}
          variant="outline"
        >
          <FontAwesomeIcon icon={faArrowLeft} className="mr-2 h-4 w-4" />
          Voltar ao Plano
        </Button>
      </div>
      
      {/* Seletor de plataformas */}
      <div className="mb-6">
        <div className="p-4 bg-white border rounded-lg shadow-sm">
          <h2 className="font-medium mb-3">Escolha a plataforma</h2>
          <div className="flex flex-wrap gap-2">
            <Button 
              variant={selectedPlatform === 'instagram' ? 'default' : 'outline'}
              className="flex items-center gap-2"
              onClick={() => handlePlatformChange('instagram')}
            >
              <SiInstagram className="h-5 w-5" />
              Instagram
            </Button>
            <Button 
              variant={selectedPlatform === 'facebook' ? 'default' : 'outline'}
              className="flex items-center gap-2"
              onClick={() => handlePlatformChange('facebook')}
            >
              <SiFacebook className="h-5 w-5" />
              Facebook
            </Button>
            <Button 
              variant={selectedPlatform === 'linkedin' ? 'default' : 'outline'}
              className="flex items-center gap-2"
              onClick={() => handlePlatformChange('linkedin')}
            >
              <SiLinkedin className="h-5 w-5" />
              LinkedIn
            </Button>
            <Button 
              variant={selectedPlatform === 'youtube' ? 'default' : 'outline'}
              className="flex items-center gap-2"
              onClick={() => handlePlatformChange('youtube')}
            >
              <SiYoutube className="h-5 w-5" />
              YouTube
            </Button>
            <Button 
              variant={selectedPlatform === 'tiktok' ? 'default' : 'outline'}
              className="flex items-center gap-2"
              onClick={() => handlePlatformChange('tiktok')}
            >
              <SiTiktok className="h-5 w-5" />
              TikTok
            </Button>
          </div>
          
          {/* Seletor de formato - específico para cada plataforma */}
          <div className="mt-4">
            <h3 className="text-sm font-medium mb-2">Formato</h3>
            <div className="flex flex-wrap gap-2">
              {selectedPlatform === 'instagram' && (
                <>
                  <Badge variant="outline" className="cursor-pointer hover:bg-gray-100">Feed (1080x1080)</Badge>
                  <Badge variant="outline" className="cursor-pointer hover:bg-gray-100">Story (1080x1920)</Badge>
                  <Badge variant="outline" className="cursor-pointer hover:bg-gray-100">Carrossel (1080x1080)</Badge>
                  <Badge variant="outline" className="cursor-pointer hover:bg-gray-100">Reels (1080x1920)</Badge>
                </>
              )}
              {selectedPlatform === 'facebook' && (
                <>
                  <Badge variant="outline" className="cursor-pointer hover:bg-gray-100">Post (1200x630)</Badge>
                  <Badge variant="outline" className="cursor-pointer hover:bg-gray-100">Story (1080x1920)</Badge>
                  <Badge variant="outline" className="cursor-pointer hover:bg-gray-100">Link (1200x628)</Badge>
                  <Badge variant="outline" className="cursor-pointer hover:bg-gray-100">Reels (1080x1920)</Badge>
                </>
              )}
              {selectedPlatform === 'linkedin' && (
                <>
                  <Badge variant="outline" className="cursor-pointer hover:bg-gray-100">Post (1200x627)</Badge>
                  <Badge variant="outline" className="cursor-pointer hover:bg-gray-100">Artigo (1200x644)</Badge>
                  <Badge variant="outline" className="cursor-pointer hover:bg-gray-100">Documento (1128x624)</Badge>
                </>
              )}
              {selectedPlatform === 'youtube' && (
                <>
                  <Badge variant="outline" className="cursor-pointer hover:bg-gray-100">Thumbnail (1280x720)</Badge>
                  <Badge variant="outline" className="cursor-pointer hover:bg-gray-100">Banner (2048x1152)</Badge>
                  <Badge variant="outline" className="cursor-pointer hover:bg-gray-100">Shorts (1080x1920)</Badge>
                </>
              )}
              {selectedPlatform === 'tiktok' && (
                <>
                  <Badge variant="outline" className="cursor-pointer hover:bg-gray-100">Vídeo (1080x1920)</Badge>
                  <Badge variant="outline" className="cursor-pointer hover:bg-gray-100">Anúncio (1080x1920)</Badge>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
      
      {/* Tabs para diferentes ferramentas */}
      <Tabs
        defaultValue="ai-generator"
        className="w-full"
        value={activeTab}
        onValueChange={setActiveTab}
      >
        <TabsList className="grid grid-cols-4 mb-4">
          <TabsTrigger value="ai-generator" className="flex items-center gap-2">
            <FontAwesomeIcon icon={faWandMagicSparkles} className="h-4 w-4" />
            Gerador IA
          </TabsTrigger>
          <TabsTrigger value="templates" className="flex items-center gap-2">
            <FontAwesomeIcon icon={faShapes} className="h-4 w-4" />
            Templates
          </TabsTrigger>
          <TabsTrigger value="upload" className="flex items-center gap-2">
            <FontAwesomeIcon icon={faUpload} className="h-4 w-4" />
            Upload
          </TabsTrigger>
          <TabsTrigger value="brand" className="flex items-center gap-2">
            <FontAwesomeIcon icon={faPalette} className="h-4 w-4" />
            Marca
          </TabsTrigger>
        </TabsList>
        
        {/* Conteúdo da tab Gerador de IA */}
        <TabsContent value="ai-generator" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Gerador de Imagens com IA</CardTitle>
              <CardDescription>
                Descreva a imagem que deseja criar e nossa IA irá gerá-la automaticamente.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="image-prompt">Descrição da imagem</Label>
                <Textarea
                  id="image-prompt"
                  placeholder={selectedPlatform === 'instagram' ? 
                    "Ex: Uma xícara de café artesanal com latte art em forma de folha sobre uma mesa de madeira rústica com luz natural" : 
                    "Descreva a imagem que deseja gerar..."}
                  value={imagePrompt}
                  onChange={(e) => setImagePrompt(e.target.value)}
                  className="mt-1"
                  rows={3}
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="image-style">Estilo</Label>
                  <Select
                    value={imageStyle}
                    onValueChange={setImageStyle}
                  >
                    <SelectTrigger id="image-style" className="mt-1">
                      <SelectValue placeholder="Selecione o estilo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="natural">Natural/Fotográfico</SelectItem>
                      <SelectItem value="artistic">Artístico</SelectItem>
                      <SelectItem value="cartoon">Cartoon</SelectItem>
                      <SelectItem value="minimalist">Minimalista</SelectItem>
                      <SelectItem value="3d">3D Render</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="color-palette">Paleta de cores</Label>
                  <Select
                    value={colorPalette}
                    onValueChange={setColorPalette}
                  >
                    <SelectTrigger id="color-palette" className="mt-1">
                      <SelectValue placeholder="Selecione a paleta" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="vibrant">Vibrante</SelectItem>
                      <SelectItem value="pastel">Pastel</SelectItem>
                      <SelectItem value="monochrome">Monocromático</SelectItem>
                      <SelectItem value="earthy">Tons terrosos</SelectItem>
                      <SelectItem value="dark">Escuro</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              {/* Área para exibir a imagem gerada */}
              {generatedImage ? (
                <div className="mt-4 border rounded-md p-4">
                  <h3 className="text-sm font-medium mb-2">Imagem Gerada</h3>
                  <div className="relative aspect-square max-w-md mx-auto">
                    <img 
                      src={generatedImage} 
                      alt="Imagem gerada por IA" 
                      className="rounded-md w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex justify-center gap-2 mt-4">
                    <Button variant="outline" onClick={downloadGeneratedImage}>
                      Baixar
                    </Button>
                    <Button variant="default">
                      Usar no Post
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="mt-4 border-2 border-dashed rounded-md p-6 flex flex-col items-center justify-center bg-gray-50">
                  <FontAwesomeIcon icon={faImage} className="h-12 w-12 text-gray-400 mb-3" />
                  <p className="text-gray-500 text-center">Sua imagem gerada aparecerá aqui</p>
                </div>
              )}
              
              {/* Sugestões de prompts */}
              <div className="mt-4">
                <h3 className="text-sm font-medium mb-2">Sugestões de prompts</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  <div onClick={() => setImagePrompt("Um produto minimalista em fundo neutro com iluminação suave e sombras definidas")} className="p-2 border rounded-md cursor-pointer hover:bg-gray-50 text-sm">
                    Um produto minimalista em fundo neutro com iluminação suave
                  </div>
                  <div onClick={() => setImagePrompt("Mesa de café da manhã vista de cima com croissants, café e flores")} className="p-2 border rounded-md cursor-pointer hover:bg-gray-50 text-sm">
                    Mesa de café da manhã vista de cima com croissants e café
                  </div>
                  <div onClick={() => setImagePrompt("Pessoa praticando yoga ao pôr do sol em uma praia deserta")} className="p-2 border rounded-md cursor-pointer hover:bg-gray-50 text-sm">
                    Pessoa praticando yoga ao pôr do sol em uma praia
                  </div>
                  <div onClick={() => setImagePrompt("Espaço de trabalho organizado com laptop, planta e caneca de café")} className="p-2 border rounded-md cursor-pointer hover:bg-gray-50 text-sm">
                    Espaço de trabalho organizado com laptop e planta
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="outline">Cancelar</Button>
              <Button 
                onClick={generateImageWithAI} 
                disabled={generatingImage || !imagePrompt.trim()}
              >
                {generatingImage ? (
                  <>
                    <div className="animate-spin mr-2 h-4 w-4 border-2 border-white border-t-transparent rounded-full"></div>
                    Gerando...
                  </>
                ) : (
                  <>Gerar Imagem</>
                )}
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
        
        {/* Conteúdo da tab Templates */}
        <TabsContent value="templates" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Biblioteca de Templates</CardTitle>
              <CardDescription>
                Escolha entre nossa coleção de templates profissionais para {selectedPlatform.charAt(0).toUpperCase() + selectedPlatform.slice(1)}.  
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {templates.map((template) => (
                  <div 
                    key={template.id} 
                    className="border rounded-md overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
                    onClick={() => handleTemplateSelect(template)}
                  >
                    <div className="aspect-square relative overflow-hidden bg-gray-200">
                      <img 
                        src={template.preview_url || '/placeholder-template.jpg'} 
                        alt={template.name} 
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          // Fallback para imagem de placeholder
                          (e.target as HTMLImageElement).src = '/placeholder-template.jpg';
                        }}
                      />
                    </div>
                    <div className="p-3">
                      <h3 className="font-medium">{template.name}</h3>
                      <div className="flex justify-between items-center mt-1">
                        <Badge variant="secondary" className="text-xs">{template.category}</Badge>
                        <span className="text-xs text-gray-500">{template.dimensions}</span>
                      </div>
                      {template.metrics && (
                        <div className="mt-2 text-xs text-gray-600">
                          <div className="flex justify-between">
                            <span>Engajamento:</span>
                            <span className="font-medium">{template.metrics.engagement_rate}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        {/* Conteúdo da tab Upload */}
        <TabsContent value="upload" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Upload de Imagens</CardTitle>
              <CardDescription>
                Faça upload de suas próprias imagens ou escolha de nossos bancos de imagens gratuitos.  
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div 
                className="border-2 border-dashed rounded-md p-8 flex flex-col items-center justify-center"
                onDragOver={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                }}
                onDrop={async (e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  
                  if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
                    const file = e.dataTransfer.files[0];
                    
                    // Verificar se é uma imagem
                    if (!file.type.startsWith('image/')) {
                      toast({ 
                        title: "Tipo de arquivo inválido", 
                        description: "Por favor, envie apenas arquivos de imagem.",
                        variant: "destructive"
                      });
                      return;
                    }
                    
                    // Enviar para o servidor
                    const formData = new FormData();
                    formData.append('image', file);
                    
                    try {
                      const response = await fetch('/api/upload-image', {
                        method: 'POST',
                        body: file
                      });
                      
                      if (!response.ok) {
                        throw new Error('Falha ao fazer upload da imagem');
                      }
                      
                      const data = await response.json();
                      
                      if (data.success) {
                        setGeneratedImage(data.imageUrl);
                        setActiveTab('ai-generator'); // Muda para a tab do gerador para mostrar a imagem
                        
                        toast({ 
                          title: "Upload realizado", 
                          description: "Sua imagem foi enviada com sucesso!"
                        });
                      } else {
                        throw new Error(data.error || 'Falha ao processar imagem');
                      }
                    } catch (error) {
                      toast({ 
                        title: "Erro no upload", 
                        description: error instanceof Error ? error.message : "Não foi possível enviar a imagem.",
                        variant: "destructive"
                      });
                      console.error("Erro ao fazer upload:", error);
                    }
                  }
                }}
              >
                <FontAwesomeIcon icon={faUpload} className="h-10 w-10 text-gray-400 mb-3" />
                <p className="text-gray-500 mb-2">Arraste e solte arquivos aqui ou</p>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  id="image-upload"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    
                    // Enviar para o servidor
                    try {
                      const response = await fetch('/api/upload-image', {
                        method: 'POST',
                        body: file
                      });
                      
                      if (!response.ok) {
                        throw new Error('Falha ao fazer upload da imagem');
                      }
                      
                      const data = await response.json();
                      
                      if (data.success) {
                        setGeneratedImage(data.imageUrl);
                        setActiveTab('ai-generator'); // Muda para a tab do gerador para mostrar a imagem
                        
                        toast({ 
                          title: "Upload realizado", 
                          description: "Sua imagem foi enviada com sucesso!"
                        });
                      } else {
                        throw new Error(data.error || 'Falha ao processar imagem');
                      }
                    } catch (error) {
                      toast({ 
                        title: "Erro no upload", 
                        description: error instanceof Error ? error.message : "Não foi possível enviar a imagem.",
                        variant: "destructive"
                      });
                      console.error("Erro ao fazer upload:", error);
                    }
                  }}
                />
                <Button variant="outline" onClick={() => document.getElementById('image-upload')?.click()}>Selecionar Arquivo</Button>
              </div>
              
              <div>
                <h3 className="text-sm font-medium mb-2">Ou escolha de nossos bancos de imagens</h3>
                <div className="grid grid-cols-3 gap-2">
                  <Button variant="outline" className="flex items-center justify-center gap-1">
                    Unsplash
                  </Button>
                  <Button variant="outline" className="flex items-center justify-center gap-1">
                    Pexels
                  </Button>
                  <Button variant="outline" className="flex items-center justify-center gap-1">
                    Pixabay
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        {/* Conteúdo da tab Marca */}
        <TabsContent value="brand" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Gerenciamento de Marca</CardTitle>
              <CardDescription>
                Configure suas cores, fontes e elementos de marca para uso em suas campanhas.  
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="brand-name">Nome da Marca</Label>
                <Input
                  id="brand-name"
                  placeholder="Ex: Minha Empresa"
                  className="mt-1"
                />
              </div>
              
              <div>
                <Label>Paleta de Cores</Label>
                <div className="grid grid-cols-5 gap-2 mt-1">
                  {brandColors.map((color, index) => (
                    <div 
                      key={index} 
                      className="h-12 rounded-md cursor-pointer border"
                      style={{ backgroundColor: color }}
                    ></div>
                  ))}
                  <div className="h-12 rounded-md cursor-pointer border flex items-center justify-center">
                    <FontAwesomeIcon icon={faUpload} className="h-4 w-4 text-gray-400" />
                  </div>
                </div>
              </div>
              
              <div>
                <Label>Logo</Label>
                <div className="mt-1 border-2 border-dashed rounded-md p-6 flex flex-col items-center justify-center">
                  <FontAwesomeIcon icon={faUpload} className="h-8 w-8 text-gray-400 mb-2" />
                  <p className="text-gray-500 text-sm mb-2">Upload de logo</p>
                  <Button variant="outline" size="sm">Selecionar Arquivo</Button>
                </div>
              </div>
              
              <div>
                <Label>Fontes</Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-1">
                  <Select defaultValue="arial">
                    <SelectTrigger>
                      <SelectValue placeholder="Fonte principal" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="arial">Arial</SelectItem>
                      <SelectItem value="roboto">Roboto</SelectItem>
                      <SelectItem value="montserrat">Montserrat</SelectItem>
                      <SelectItem value="opensans">Open Sans</SelectItem>
                    </SelectContent>
                  </Select>
                  
                  <Select defaultValue="georgia">
                    <SelectTrigger>
                      <SelectValue placeholder="Fonte secundária" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="georgia">Georgia</SelectItem>
                      <SelectItem value="lato">Lato</SelectItem>
                      <SelectItem value="poppins">Poppins</SelectItem>
                      <SelectItem value="playfair">Playfair Display</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-end">
              <Button>Salvar Configurações</Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
      
      {/* Dialog para template selecionado */}
      <AlertDialog open={showTemplateDialog} onOpenChange={setShowTemplateDialog}>
        <AlertDialogContent className="max-w-4xl">
          <AlertDialogHeader>
            <AlertDialogTitle>Template: {selectedTemplate?.name}</AlertDialogTitle>
            <AlertDialogDescription>
              Visualize e personalize este template para suas campanhas.
            </AlertDialogDescription>
          </AlertDialogHeader>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
            <div className="aspect-square relative overflow-hidden bg-gray-200 rounded-md">
              {selectedTemplate && (
                <img 
                  src={selectedTemplate.preview_url || '/placeholder-template.jpg'} 
                  alt={selectedTemplate.name} 
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/placeholder-template.jpg';
                  }}
                />
              )}
            </div>
            
            <div className="space-y-4">
              <div>
                <Label>Personalizar Texto</Label>
                <Textarea
                  placeholder="Seu texto personalizado aqui..."
                  className="mt-1"
                  rows={3}
                />
              </div>
              
              <div>
                <Label>Cores</Label>
                <div className="grid grid-cols-5 gap-2 mt-1">
                  {brandColors.map((color, index) => (
                    <div 
                      key={index} 
                      className="h-8 rounded-md cursor-pointer border"
                      style={{ backgroundColor: color }}
                    ></div>
                  ))}
                </div>
              </div>
              
              <div>
                <Label>Hashtags Sugeridas</Label>
                <div className="flex flex-wrap gap-1 mt-1">
                  <Badge variant="outline" className="cursor-pointer">#marketing</Badge>
                  <Badge variant="outline" className="cursor-pointer">#socialmedia</Badge>
                  <Badge variant="outline" className="cursor-pointer">#digital</Badge>
                  <Badge variant="outline" className="cursor-pointer">#business</Badge>
                  <Badge variant="outline" className="cursor-pointer">#branding</Badge>
                </div>
              </div>
            </div>
          </div>
          
          <AlertDialogFooter>
            <Button variant="outline" onClick={() => setShowTemplateDialog(false)}>Cancelar</Button>
            <Button>Usar Template</Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
