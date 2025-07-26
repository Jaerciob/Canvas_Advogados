import { useState, useEffect, useRef } from "react";
import { useParams, useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { apiRequest } from "@/lib/queryClient";
import {
  ImageIcon,
  Upload,
  Download,
  Sparkles,
  Palette,
  RotateCcw,
  CheckCircle,
  ArrowLeft,
  Share2,
  Copy,
  Grid2X2,
  Sliders,
  Link as LinkIcon,
  Video as VideoIcon,
  Instagram,
  Facebook,
  Linkedin,
  MessageSquare,
  PlusCircle,
  Trash2,
} from "lucide-react";

// SVG para o logo do X (antigo Twitter)
const X = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

// SVG para o logo oficial do TikTok
const TikTok = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 448 512">
    <path d="M448,209.91a210.06,210.06,0,0,1-122.77-39.25V349.38A162.55,162.55,0,1,1,185,188.31V278.2a74.62,74.62,0,1,0,52.23,71.18V0l88,0a121.18,121.18,0,0,0,1.86,22.17h0A122.18,122.18,0,0,0,381,102.39a121.43,121.43,0,0,0,67,20.14Z"/>
  </svg>
);

export default function CampaignCreator() {
  const { id } = useParams();
  const [_, navigate] = useLocation();
  const { toast } = useToast();

  // Estados principais
  const [platform, setPlatform] = useState("instagram");
  const [contentFormat, setContentFormat] = useState<string>("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState("");
  const [style, setStyle] = useState("fotografico");
  const [palette, setPalette] = useState("vibrante");
  const [dimensions, setDimensions] = useState("1:1");
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("form"); // form, generate, preview
  const [campaignType, setCampaignType] = useState<"social" | "ad">('social');
  const [creativeType, setCreativeType] = useState<string>('image');
  const [canvasSize, setCanvasSize] = useState<string>("");
  const [caption, setCaption] = useState<string>("");
  
  // Formulário states
  const [campaignName, setCampaignName] = useState<string>("");
  const [campaignTypeForm, setCampaignTypeForm] = useState<string>("");
  const [mainChannel, setMainChannel] = useState<string>("");
  const [targetAudience, setTargetAudience] = useState<string>("");
  const [campaignObjective, setCampaignObjective] = useState<string>("");
  const [budget, setBudget] = useState<string>("");
  const [startDate, setStartDate] = useState<string>("");
  const [endDate, setEndDate] = useState<string>("");
  const [keyMessages, setKeyMessages] = useState<string[]>([]);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const dropRef = useRef<HTMLDivElement>(null);

  const platformOptions = [
    { 
      id: "instagram", 
      name: "Instagram", 
      dimensions: ["1:1", "4:5", "9:16"],
      formats: [
        { id: "post", name: "Post", description: "Imagens estáticas, que podem ser quadradas, verticais ou horizontais" },
        { id: "stories", name: "Stories", description: "Posts temporários que desaparecem após 24 horas" },
        { id: "reels", name: "Reels", description: "Vídeos curtos e criativos, com foco em entretenimento" },
        { id: "carrossel", name: "Carrossel", description: "Posts com várias fotos ou vídeos, que podem ser deslizados horizontalmente" },
      ]
    },
    { 
      id: "facebook", 
      name: "Facebook", 
      dimensions: ["1:1", "16:9", "9:16"],
      formats: [
        { id: "post", name: "Post", description: "Imagens estáticas para o feed" },
        { id: "stories", name: "Stories", description: "Conteúdo temporário de 24 horas" },
        { id: "video", name: "Vídeo", description: "Conteúdo em vídeo para o feed" },
        { id: "anuncio", name: "Anúncio", description: "Posts pagos e campanhas publicitárias" },
      ]
    },
    { 
      id: "linkedin", 
      name: "LinkedIn", 
      dimensions: ["1:1", "16:9"],
      formats: [
        { id: "post", name: "Post", description: "Imagens profissionais para o feed" },
        { id: "documento", name: "Documento", description: "PDFs e apresentações compartilháveis" },
        { id: "artigo", name: "Artigo", description: "Conteúdo longo em formato de blog" },
        { id: "anuncio", name: "Anúncio", description: "Conteúdo patrocinado para geração de leads" },
      ]
    },
    { 
      id: "x", 
      name: "X", 
      dimensions: ["16:9", "1:1"],
      formats: [
        { id: "post", name: "Post", description: "Imagens para acompanhar seus posts" },
        { id: "video", name: "Vídeo", description: "Vídeos curtos para a plataforma" },
        { id: "thread", name: "Thread", description: "Sequência de posts conectados" },
      ]
    },
    { 
      id: "tiktok", 
      name: "TikTok", 
      dimensions: ["9:16"],
      formats: [
        { id: "video", name: "Vídeo", description: "Vídeos curtos e verticais" },
        { id: "dueto", name: "Dueto", description: "Vídeos lado a lado com outros criadores" },
        { id: "desafio", name: "Desafio", description: "Conteúdo baseado em tendências e hashtags" },
      ]
    },
  ];

  const styleOptions = [
    { id: "fotografico", name: "Fotográfico" },
    { id: "ilustrativo", name: "Ilustrativo" },
    { id: "minimalista", name: "Minimalista" },
    { id: "3d", name: "3D" },
    { id: "aquarela", name: "Aquarela" },
    { id: "cartoon", name: "Cartoon" },
  ];

  const paletteOptions = [
    { id: "vibrante", name: "Vibrante" },
    { id: "pastel", name: "Pastel" },
    { id: "monocromatico", name: "Monocromático" },
    { id: "preto_e_branco", name: "Preto e Branco" },
    { id: "terrosos", name: "Terrosos" },
    { id: "brand", name: "Cores da Marca" },
  ];

  useEffect(() => {
    // Atualiza as dimensões para o padrão da plataforma selecionada
    const selectedPlatform = platformOptions.find((p) => p.id === platform);
    if (selectedPlatform) {
      setDimensions(selectedPlatform.dimensions[0]);
    }
  }, [platform]);

  useEffect(() => {
    if (dropRef.current) {
      const dropArea = dropRef.current;

      const preventDefaults = (e: Event) => {
        e.preventDefault();
        e.stopPropagation();
      };

      const highlight = () => {
        dropArea.classList.add("border-primary", "bg-primary/5");
      };

      const unhighlight = () => {
        dropArea.classList.remove("border-primary", "bg-primary/5");
      };

      const handleDrop = (e: DragEvent) => {
        unhighlight();
        const dt = e.dataTransfer;
        if (dt?.files && dt.files.length) {
          const file = dt.files[0];
          handleFile(file);
        }
      };

      const events = [
        "dragenter",
        "dragover",
        "dragleave",
        "drop",
      ] as const;

      events.forEach((eventName) => {
        dropArea.addEventListener(eventName, preventDefaults);
      });

      dropArea.addEventListener("dragenter", highlight);
      dropArea.addEventListener("dragover", highlight);
      dropArea.addEventListener("dragleave", unhighlight);
      dropArea.addEventListener("drop", handleDrop as EventListener);

      return () => {
        events.forEach((eventName) => {
          dropArea.removeEventListener(eventName, preventDefaults);
        });

        dropArea.removeEventListener("dragenter", highlight);
        dropArea.removeEventListener("dragover", highlight);
        dropArea.removeEventListener("dragleave", unhighlight);
        dropArea.removeEventListener("drop", handleDrop as EventListener);
      };
    }
  }, []);

  async function generateImageWithAI() {
    if (!prompt.trim()) {
      toast({
        title: "Descrição necessária",
        description: "Por favor, descreva a imagem que você deseja gerar.",
        variant: "destructive",
      });
      return;
    }

    setIsGenerating(true);
    setIsLoading(true);

    try {
      const response = await apiRequest<{success: boolean, imageUrl: string, url?: string}>("POST", "/api/generate-image", {
        prompt,
        style,
        palette,
        dimensions
      });

      console.log('Resposta da API de geração de imagem:', response);
      
      // Verificar se a resposta contém a imagem (novo formato do Gemini)
      if (response.imageUrl) {
        setGeneratedImage(response.imageUrl);
        console.log('Imagem gerada com sucesso - Gemini base64:', response.imageUrl.substring(0, 50) + '...');
        
        toast({
          title: "Imagem gerada com sucesso!",
          description: "A imagem foi gerada com Gemini conforme solicitado.",
        });
      } else if (response.url) {
        // Fallback para URL remota (compatibilidade com versões anteriores)
        setGeneratedImage(response.url);
        console.log('Imagem gerada com sucesso - URL remota:', response.url);
        
        toast({
          title: "Imagem gerada com sucesso!",
          description: "A imagem foi gerada conforme solicitado.",
        });
      } else {
        throw new Error("Informações da imagem não encontradas na resposta");
      }
    } catch (error) {
      console.error("Erro ao gerar imagem:", error);
      toast({
        title: "Erro ao gerar imagem",
        description: "Ocorreu um erro ao tentar gerar a imagem.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
      setIsGenerating(false);
    }
  }

  function handleBrowseClick() {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFile(files[0]);
    }
  }

  function handleFile(file: File) {
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result) {
          setUploadedImage(e.target.result as string);
          setGeneratedImage(null); // Reset generated image when uploading
        }
      };
      reader.readAsDataURL(file);
    } else {
      toast({
        title: "Formato não suportado",
        description: "Por favor, selecione um arquivo de imagem válido.",
        variant: "destructive",
      });
    }
  }

  function handlePlatformChange(value: string) {
    setPlatform(value);
    // Resetar a imagem ao mudar a plataforma
    setGeneratedImage(null);
  }

  function downloadGeneratedImage() {
    if (generatedImage || uploadedImage) {
      const imageUrl = generatedImage || uploadedImage;
      const link = document.createElement("a");
      link.href = imageUrl as string;
      link.download = `campanha_${platform}_${new Date().getTime()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  }

  function handleGoBack() {
    navigate("/campaigns");
  }

  async function saveToGallery() {
    if (!generatedImage && !uploadedImage) return;
    
    try {
      // Verifica se os campos necessários estão preenchidos
      if (!platform) {
        toast({
          title: "Informações incompletas",
          description: "Selecione uma plataforma antes de salvar.",
          variant: "destructive"
        });
        return;
      }
      
      // Nome default com data para identificação fácil
      const defaultName = `Campanha ${platform} - ${new Date().toLocaleDateString()}`;
      
      // Definir nome automaticamente em vez de solicitar ao usuário
      const campaignName = defaultName;
      
      // Prepara os dados da campanha
      const campaignData = {
        name: campaignName.trim() || `Campanha ${platform} - ${new Date().toLocaleDateString()}`,
        platform,
        contentFormat: contentFormat || "",
        dimensions,
        style,
        palette,
        prompt,
        imageUrl: generatedImage || uploadedImage
      };
      
      // Limpa o parâmetro de timestamp da URL, se houver
      if (typeof campaignData.imageUrl === 'string' && campaignData.imageUrl.includes('?')) {
        campaignData.imageUrl = campaignData.imageUrl.split('?')[0];
      }
      
      console.log('Salvando campanha com imageUrl:', campaignData.imageUrl);
      
      // Envia para a API
      const response = await apiRequest("POST", "/api/visual-campaigns", campaignData);
      
      // Usa uma caixa de diálogo personalizada para confirmação
      toast({
        title: "Salvo com sucesso",
        description: "A campanha foi salva em sua galeria.",
      });
      
      // Redirecionamento automático após 1.5 segundos
      setTimeout(() => {
        navigate("/my-campaigns");
      }, 1500);
    } catch (error) {
      console.error('Erro ao salvar campanha:', error);
      toast({
        title: "Erro ao salvar campanha",
        description: "Ocorreu um erro ao salvar a campanha. Tente novamente.",
        variant: "destructive"
      });
    }
  }

  // Função para compartilhar a imagem (implementação básica)
  function handleShare() {
    if (!generatedImage && !uploadedImage) return;

    toast({
      title: "Compartilhamento",
      description: "Função de compartilhamento será implementada em breve.",
    });
  }

  // Função para copiar o link da imagem (implementação básica)
  function handleCopyLink() {
    if (!generatedImage && !uploadedImage) return;

    const imageUrl = generatedImage || uploadedImage;
    navigator.clipboard.writeText(imageUrl as string)
      .then(() => {
        toast({
          title: "Link copiado",
          description: "Link da imagem copiado para a área de transferência.",
        });
      })
      .catch(() => {
        toast({
          title: "Erro ao copiar",
          description: "Não foi possível copiar o link da imagem.",
          variant: "destructive"
        });
      });
  }

  // Função de geração de post com caption 
  async function generatePost() {
    setActiveTab("preview");
    // Aqui você pode implementar lógica adicional para gerar o post completo
    if (!caption) {
      // Se não houver caption, gerar uma automaticamente com base no prompt
      const defaultCaption = `${platform.charAt(0).toUpperCase() + platform.slice(1)}: ${prompt}`;
      setCaption(defaultCaption);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-blue-50">
      <header className="py-4 px-4 bg-white border-b border-blue-100 shadow-sm">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center">
            <Button
              variant="outline"
              onClick={handleGoBack}
              className="mr-4 border-blue-200 text-blue-700 hover:bg-blue-50 hover:text-blue-800"
              size="sm"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Voltar para Campanhas
            </Button>
            
            <h1 className="text-lg font-medium text-blue-800">Criador de Campanhas</h1>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button 
              size="sm" 
              variant="outline" 
              className="border-blue-200 text-blue-700 hover:bg-blue-50"
              onClick={() => {
                setGeneratedImage(null);
                setUploadedImage(null);
                setPrompt("");
                setActiveTab("generate");
              }}
            >
              <RotateCcw className="h-4 w-4 mr-1" />
              Recomeçar
            </Button>
            
            {activeTab === "preview" && (
              <Button 
                size="sm"
                className="bg-blue-600 hover:bg-blue-700"
                onClick={saveToGallery}
              >
                <CheckCircle className="h-4 w-4 mr-1" />
                Publicar
              </Button>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-8">
        {/* Tab Navigation */}
        <div className="mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActiveTab("form")}
                className={`whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === "form"
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                1. Formulário
              </button>
              <button
                onClick={() => setActiveTab("generate")}
                className={`whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === "generate"
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                2. Gerar Conteúdo
              </button>
              <button
                onClick={() => setActiveTab("preview")}
                className={`whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === "preview"
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                3. Preview
              </button>
            </nav>
          </div>
        </div>


        {activeTab === "form" && (
          <Card className="shadow-sm border border-blue-100">
            <CardHeader className="pb-4 bg-blue-50 border-b border-blue-100">
              <CardTitle className="text-xl text-blue-800">Editar Campanha</CardTitle>
              <CardDescription>Preencha os detalhes da campanha abaixo. Os campos marcados com * são obrigatórios.</CardDescription>
            </CardHeader>
            
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Nome da Campanha */}
                <div className="md:col-span-2">
                  <Label htmlFor="campaignName" className="text-sm font-medium text-gray-700">
                    Nome da Campanha *
                  </Label>
                  <Input
                    id="campaignName"
                    value={campaignName}
                    onChange={(e) => setCampaignName(e.target.value)}
                    placeholder="Ex: Lançamento Produto X"
                    className="mt-1"
                  />
                </div>

                {/* Tipo de Campanha */}
                <div>
                  <Label htmlFor="campaignTypeForm" className="text-sm font-medium text-gray-700">
                    Tipo de Campanha *
                  </Label>
                  <Select value={campaignTypeForm} onValueChange={setCampaignTypeForm}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Selecione o tipo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="awareness">Reconhecimento de marca</SelectItem>
                      <SelectItem value="acquisition">Aquisição</SelectItem>
                      <SelectItem value="conversion">Conversão</SelectItem>
                      <SelectItem value="retention">Retenção</SelectItem>
                      <SelectItem value="engagement">Engajamento</SelectItem>
                      <SelectItem value="launch">Lançamento de produto</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Canal Principal */}
                <div>
                  <Label htmlFor="mainChannel" className="text-sm font-medium text-gray-700">
                    Canal Principal *
                  </Label>
                  <Select value={mainChannel} onValueChange={setMainChannel}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Selecione o canal" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="instagram">Instagram</SelectItem>
                      <SelectItem value="facebook">Facebook</SelectItem>
                      <SelectItem value="linkedin">LinkedIn</SelectItem>
                      <SelectItem value="tiktok">TikTok</SelectItem>
                      <SelectItem value="youtube">YouTube</SelectItem>
                      <SelectItem value="email">Email Marketing</SelectItem>
                      <SelectItem value="google-ads">Google Ads</SelectItem>
                      <SelectItem value="whatsapp">WhatsApp</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Público-Alvo */}
                <div className="md:col-span-2">
                  <Label htmlFor="targetAudience" className="text-sm font-medium text-gray-700">
                    Público-Alvo *
                  </Label>
                  <Textarea
                    id="targetAudience"
                    value={targetAudience}
                    onChange={(e) => setTargetAudience(e.target.value)}
                    placeholder="Descreva o público-alvo desta campanha"
                    className="mt-1"
                    rows={3}
                  />
                </div>

                {/* Objetivo da Campanha */}
                <div className="md:col-span-2">
                  <Label htmlFor="campaignObjective" className="text-sm font-medium text-gray-700">
                    Objetivo da Campanha *
                  </Label>
                  <Textarea
                    id="campaignObjective"
                    value={campaignObjective}
                    onChange={(e) => setCampaignObjective(e.target.value)}
                    placeholder="Qual o objetivo específico desta campanha?"
                    className="mt-1"
                    rows={3}
                  />
                </div>

                {/* Orçamento */}
                <div>
                  <Label htmlFor="budget" className="text-sm font-medium text-gray-700">
                    Orçamento
                  </Label>
                  <Input
                    id="budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    placeholder="Ex: R$ 1.000,00"
                    className="mt-1"
                  />
                </div>

                {/* Período */}
                <div>
                  <Label className="text-sm font-medium text-gray-700">
                    Período
                  </Label>
                  <div className="flex gap-2 mt-1">
                    <Input
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="flex-1"
                    />
                    <Input
                      type="date"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      className="flex-1"
                    />
                  </div>
                </div>

                {/* Mensagens-chave */}
                <div className="md:col-span-2">
                  <div className="flex justify-between items-center mb-2">
                    <Label className="text-sm font-medium text-gray-700">
                      Mensagens-chave
                    </Label>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setKeyMessages([...keyMessages, ""])}
                      className="text-xs"
                    >
                      <PlusCircle className="h-3 w-3 mr-1" />
                      Adicionar
                    </Button>
                  </div>
                  {keyMessages.length === 0 ? (
                    <p className="text-sm text-gray-500 italic">Adicione mensagens-chave para sua campanha.</p>
                  ) : (
                    <div className="space-y-2">
                      {keyMessages.map((message, index) => (
                        <div key={index} className="flex gap-2">
                          <Input
                            value={message}
                            onChange={(e) => {
                              const updated = [...keyMessages];
                              updated[index] = e.target.value;
                              setKeyMessages(updated);
                            }}
                            placeholder={`Mensagem ${index + 1}`}
                            className="flex-1"
                          />
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              const updated = keyMessages.filter((_, i) => i !== index);
                              setKeyMessages(updated);
                            }}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Botões de ação */}
              <div className="flex justify-between mt-8">
                <Button variant="outline" onClick={() => navigate('/campaigns')}>
                  Cancelar
                </Button>
                <Button
                  onClick={() => setActiveTab("generate")}
                  className="bg-blue-600 hover:bg-blue-700"
                  disabled={!campaignName || !campaignTypeForm || !mainChannel || !targetAudience || !campaignObjective}
                >
                  Salvar Campanha
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {activeTab === "generate" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Painel principal à esquerda */}
            <div className="md:col-span-2">
              <Card className="shadow-sm mb-6 border border-blue-100">
                <CardHeader className="pb-3 bg-blue-50 border-b border-blue-100">
                  <CardTitle className="text-lg text-blue-800">Criador de Campanhas</CardTitle>
                  <CardDescription>
                    Crie posts e campanhas com texto e imagem personalizados com ajuda da IA escolhendo uma plataforma e formato.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6 pt-4">
                    <div className="bg-blue-50 p-4 rounded-md border border-blue-100">
                      <h3 className="text-base font-medium text-blue-800 mb-2">
                        Escreva o que gostaria de criar
                        <span className="text-red-500 ml-1">*</span>
                      </h3>
                      <Textarea
                        placeholder="Descreva seu conteúdo, ex: 'Uma publicação moderna sobre a importância da estratégia digital para pequenas empresas, com estatísticas e exemplos..."
                        className={`min-h-[100px] bg-white ${!prompt.trim() ? 'border-red-200 focus:border-red-400' : ''}`}
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                      />
                      {!prompt.trim() && (
                        <p className="text-xs text-red-600 mt-1">
                          Este campo é obrigatório para gerar conteúdo
                        </p>
                      )}
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label className="mb-2 block">Plataforma</Label>
                        <Select
                          value={platform}
                          onValueChange={handlePlatformChange}
                        >
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Selecione uma plataforma" />
                          </SelectTrigger>
                          <SelectContent>
                            {platformOptions.map((platform) => (
                              <SelectItem key={platform.id} value={platform.id}>
                                <div className="flex items-center">
                                  {platform.id === "instagram" && <Instagram className="h-4 w-4 mr-2" />}
                                  {platform.id === "facebook" && <Facebook className="h-4 w-4 mr-2" />}
                                  {platform.id === "linkedin" && <Linkedin className="h-4 w-4 mr-2" />}
                                  {platform.id === "x" && <span className="mr-2"><X /></span>}
                                  {platform.id === "tiktok" && <span className="mr-2"><TikTok /></span>}
                                  {platform.name}
                                </div>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div>
                        <Label className="mb-2 block">Formato</Label>
                        <Select
                          value={contentFormat}
                          onValueChange={setContentFormat}
                        >
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Selecione um formato" />
                          </SelectTrigger>
                          <SelectContent>
                            {platformOptions
                              .find((p) => p.id === platform)
                              ?.formats.map((format) => (
                                <SelectItem key={format.id} value={format.id}>
                                  <div className="flex flex-col">
                                    <span>{format.name}</span>
                                    <span className="text-xs text-gray-500">{format.description}</span>
                                  </div>
                                </SelectItem>
                              ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div>
                        <Label className="mb-2 block">Proporção</Label>
                        <Select
                          value={dimensions}
                          onValueChange={setDimensions}
                        >
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Proporção da imagem" />
                          </SelectTrigger>
                          <SelectContent>
                            {platformOptions
                              .find((p) => p.id === platform)
                              ?.dimensions.map((dim) => (
                                <SelectItem key={dim} value={dim}>
                                  {dim}
                                </SelectItem>
                              ))}
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div>
                        <Label className="mb-2 block">Estilo</Label>
                        <Select value={style} onValueChange={setStyle}>
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Estilo da imagem" />
                          </SelectTrigger>
                          <SelectContent>
                            {styleOptions.map((style) => (
                              <SelectItem key={style.id} value={style.id}>
                                {style.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div>
                        <Label className="mb-2 block">Paleta de Cores</Label>
                        <Select value={palette} onValueChange={setPalette}>
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Paleta de cores" />
                          </SelectTrigger>
                          <SelectContent>
                            {paletteOptions.map((palette) => (
                              <SelectItem key={palette.id} value={palette.id}>
                                {palette.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    
                    <div>
                      <Label className="mb-2 block">Legenda (Caption)</Label>
                      <Textarea
                        placeholder="Adicione uma legenda para o seu post..."
                        className="min-h-[100px]"
                        value={caption}
                        onChange={(e) => setCaption(e.target.value)}
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-6">
                    <div className="relative">
                      <Button
                        onClick={generateImageWithAI}
                        disabled={isGenerating || !prompt.trim()}
                        className="w-full bg-blue-600 hover:bg-blue-700 gap-2 disabled:opacity-50"
                        title={!prompt.trim() ? "Preencha a descrição do conteúdo para gerar imagem" : ""}
                      >
                        {isGenerating ? (
                          <>
                            <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full mr-2"></div>
                            Gerando...
                          </>
                        ) : (
                          <>
                            <ImageIcon className="h-4 w-4" />
                            Gerar Imagem
                          </>
                        )}
                      </Button>
                    </div>
                    
                    <div className="relative">
                      <Button
                        onClick={() => {
                          toast({
                            title: "Gerar Conteúdo",
                            description: "Funcionalidade em desenvolvimento"
                          });
                        }}
                        disabled={isGenerating || !prompt.trim()}
                        className="w-full bg-purple-600 hover:bg-purple-700 gap-2 disabled:opacity-50"
                        title={!prompt.trim() ? "Preencha a descrição do conteúdo para gerar texto" : ""}
                      >
                        <MessageSquare className="h-4 w-4" />
                        Gerar Conteúdo
                      </Button>
                    </div>
                    
                    <div className="relative">
                      <Button
                        onClick={() => {
                          generateImageWithAI();
                          // Adicionar lógica para gerar conteúdo também
                          toast({
                            title: "Geração completa",
                            description: "Imagem e conteúdo em desenvolvimento"
                          });
                        }}
                        disabled={isGenerating || !prompt.trim()}
                        className="w-full bg-green-600 hover:bg-green-700 gap-2 disabled:opacity-50"
                        title={!prompt.trim() ? "Preencha a descrição do conteúdo para gerar imagem e texto" : ""}
                      >
                        <Sparkles className="h-4 w-4" />
                        Gerar Imagem e Conteúdo
                      </Button>
                    </div>
                  </div>
                  
                  {!prompt.trim() && (
                    <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-md">
                      <p className="text-sm text-yellow-800">
                        ⚠️ Para habilitar os botões de geração, primeiro descreva o conteúdo que você deseja criar no campo acima.
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
            
            {/* Painel lateral direito */}
            <div>
              <Card className="shadow-sm border border-blue-100 sticky top-4">
                <CardHeader className="pb-3 bg-blue-50 border-b border-blue-100">
                  <CardTitle className="text-lg text-blue-800">Pré-visualização</CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <div className="space-y-4">
                    <div
                      ref={dropRef}
                      className="border-2 border-dashed border-gray-200 rounded-md aspect-square flex flex-col items-center justify-center p-4 bg-neutral-50 text-center transition-all hover:border-primary cursor-pointer"
                      onClick={handleBrowseClick}
                    >
                      {generatedImage || uploadedImage ? (
                        <img
                          src={generatedImage || uploadedImage || ""}
                          alt="Preview"
                          className="max-h-full object-contain rounded"
                          onError={(e) => {
                            console.error('Erro ao carregar imagem preview:', generatedImage || uploadedImage);
                            const target = e.target as HTMLImageElement;
                            target.onerror = null; // prevenir loop infinito
                            target.src = '/placeholder-image.png';
                          }}
                        />
                      ) : (
                        <>
                          <Upload className="h-8 w-8 text-gray-400 mb-2" />
                          <h3 className="font-medium text-gray-700">Arraste uma imagem ou clique para enviar</h3>
                          <p className="text-sm text-gray-500 mt-2">
                            Envie uma imagem ou gere uma nova com IA
                          </p>
                          <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleFileChange}
                            accept="image/*"
                            className="hidden"
                          />
                        </>
                      )}
                    </div>
                    
                    {(generatedImage || uploadedImage) && (
                      <div className="flex flex-wrap gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1"
                          onClick={downloadGeneratedImage}
                        >
                          <Download className="h-4 w-4 mr-1" />
                          Download
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1"
                          onClick={handleCopyLink}
                        >
                          <LinkIcon className="h-4 w-4 mr-1" />
                          Copiar Link
                        </Button>
                      </div>
                    )}
                    
                    <div className="space-y-2 text-sm">
                      <div>
                        <h4 className="text-sm font-medium text-gray-700 mb-1">Tipo de Campanha</h4>
                        <p className="text-sm bg-blue-50 p-2 rounded border border-blue-100">
                          {campaignType === "social" ? "Postagens" : "Campanhas"}
                        </p>
                      </div>
                      
                      {campaignType === "ad" && canvasSize && (
                        <div>
                          <h4 className="text-sm font-medium text-gray-700 mb-1">Tamanho do Canvas</h4>
                          <p className="text-sm bg-blue-50 p-2 rounded border border-blue-100">
                            {canvasSize}
                          </p>
                        </div>
                      )}
                      
                      {platform && (
                        <div>
                          <h4 className="text-sm font-medium text-gray-700 mb-1">Plataforma</h4>
                          <p className="text-sm bg-blue-50 p-2 rounded border border-blue-100">
                            {platformOptions.find(p => p.id === platform)?.name}
                          </p>
                        </div>
                      )}
                      
                      {contentFormat && (
                        <div>
                          <h4 className="text-sm font-medium text-gray-700 mb-1">Formato</h4>
                          <p className="text-sm bg-blue-50 p-2 rounded border border-blue-100">
                            {platformOptions
                              .find(p => p.id === platform)
                              ?.formats.find(f => f.id === contentFormat)?.name}
                          </p>
                        </div>
                      )}
                    </div>
                    
                    {(generatedImage || uploadedImage) && (
                      <div className="pt-2">
                        <Button 
                          className="w-full bg-blue-600 hover:bg-blue-700" 
                          onClick={generatePost}
                        >
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Gerar Post Completo
                        </Button>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
        
        {activeTab === "preview" && (
          <div className="max-w-2xl mx-auto">
            {(generatedImage || uploadedImage) ? (
              <Card className="shadow-lg border-0">
                <CardContent className="p-0">
                  <div className="relative">
                    <img
                      src={generatedImage || uploadedImage || ""}
                      alt="Post Preview"
                      className="w-full rounded-t-lg"
                      onError={(e) => {
                        console.error('Erro ao carregar imagem preview no post:', generatedImage || uploadedImage);
                        const target = e.target as HTMLImageElement;
                        target.onerror = null; // prevenir loop infinito
                        target.src = '/placeholder-image.png';
                      }}
                    />
                    <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm rounded-full p-1">
                      <button className="p-1" onClick={downloadGeneratedImage}>
                        <Download className="h-5 w-5 text-gray-700" />
                      </button>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center mb-4">
                      <div className="h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center text-white mr-3">
                        <span className="font-semibold">IA</span>
                      </div>
                      <div>
                        <h3 className="font-medium">MarketingAI</h3>
                        <p className="text-xs text-gray-500">Criado com IA</p>
                      </div>
                    </div>
                    
                    <div className="mb-4">
                      <h4 className="font-medium mb-2">Caption</h4>
                      <div className="whitespace-pre-line text-sm">
                        {caption || "Sem legenda disponível"}
                      </div>
                    </div>
                    
                    <div className="flex gap-2 justify-center">
                      <Button 
                        className="bg-blue-600 hover:bg-blue-700 flex-1"
                        onClick={saveToGallery}
                      >
                        Publish
                      </Button>
                      <Button variant="outline" className="flex-1">
                        Edit
                      </Button>
                      <Button variant="outline" className="flex-1" onClick={downloadGeneratedImage}>
                        Download
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card className="shadow-sm border border-blue-100">
                <CardContent className="p-8 text-center">
                  <div className="flex flex-col items-center">
                    <div className="h-16 w-16 rounded-full bg-blue-50 flex items-center justify-center mb-4">
                      <ImageIcon className="h-8 w-8 text-blue-500" />
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      Nenhuma imagem para preview
                    </h3>
                    <p className="text-sm text-gray-500 mb-6 max-w-md">
                      Para visualizar o preview do seu post, você precisa primeiro gerar uma imagem com IA ou fazer upload de uma imagem.
                    </p>
                    <div className="flex gap-3">
                      <Button 
                        onClick={() => setActiveTab("generate")}
                        className="bg-blue-600 hover:bg-blue-700"
                      >
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Voltar para Geração
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
