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
import { Slider } from "@/components/ui/slider";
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
  SlidersHorizontal,
  Link as LinkIcon,
  Video as VideoIcon,
  Instagram,
  Facebook,
  Linkedin,
  MessageSquare,
} from "lucide-react";

// SVG para o logo do X (antigo Twitter)
const X = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
    <path d="M12.6.75h2.454l-5.36 6.142L16 15.25h-4.937l-3.867-5.07-4.425 5.07H.316l5.733-6.57L0 .75h5.063l3.495 4.633L12.601.75Zm-.86 13.028h1.36L4.323 2.145H2.865l8.875 11.633Z"/>
  </svg>
);

// SVG para o logo do TikTok
const TikTok = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
    <path d="M9 0h1.98c.144.715.54 1.617 1.235 2.512C12.895 3.389 13.797 4 15 4v2c-1.753 0-3.07-.814-4-1.829V11a5 5 0 1 1-5-5v2a3 3 0 1 0 3 3V0Z"/>
  </svg>
);

export default function CampaignCreator() {
  const { id } = useParams();
  const [_, navigate] = useLocation();
  const { toast } = useToast();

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
  const [activeTab, setActiveTab] = useState("generate");
  const [campaignType, setCampaignType] = useState<"social" | "ad">('social');
  const [creativeType, setCreativeType] = useState<"image" | "video">('image');
  const [canvasSize, setCanvasSize] = useState<string>("");
  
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
      id: "twitter", 
      name: "Twitter", 
      dimensions: ["16:9", "1:1"],
      formats: [
        { id: "tweet", name: "Tweet", description: "Imagens para acompanhar tweets" },
        { id: "video", name: "Vídeo", description: "Vídeos curtos para a plataforma" },
        { id: "thread", name: "Thread", description: "Sequência de tweets conectados" },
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
      const response = await apiRequest<{url: string}>("POST", "/api/generate-image", {
        prompt,
        style,
        palette,
        dimensions
      });

      if (response.url) {
        setGeneratedImage(response.url);
        toast({
          title: "Imagem gerada com sucesso!",
          description: "A imagem foi gerada conforme solicitado.",
        });
      } else {
        throw new Error("URL da imagem não encontrada na resposta");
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
      // Usar o window.prompt para evitar conflitos de tipagem
      const campaignName = window.prompt ? window.prompt("Digite um nome para esta campanha:", defaultName) : defaultName;
      
      // Se o usuário cancelar o prompt
      if (campaignName === null) return;
      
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
      
      // Envia para a API
      const response = await apiRequest("POST", "/api/visual-campaigns", campaignData);
      
      toast({
        title: "Campanha salva",
        description: "A campanha visual foi salva com sucesso.",
      });
      
      // Oferece redirecionamento para a página de campanhas
      if (confirm("Deseja ver suas campanhas?")) {
        navigate("/my-campaigns");
      }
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

  return (
    <div className="min-h-screen flex flex-col bg-blue-50">
      {/* Cabeçalho personalizado para o criador de campanhas */}
      <header className="border-b border-blue-100 bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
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
              }}
            >
              <RotateCcw className="h-4 w-4 mr-1" />
              Recomeçar
            </Button>
            
            <Button 
              size="sm"
              className="bg-blue-600 hover:bg-blue-700"
              disabled={!generatedImage && !uploadedImage}
              onClick={saveToGallery}
            >
              <CheckCircle className="h-4 w-4 mr-1" />
              Publicar
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-8">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Painel principal à esquerda */}
          <div className="md:col-span-2">
            <Card className="shadow-sm mb-6 border border-blue-100">
              <CardHeader className="pb-3 bg-blue-50 border-b border-blue-100">
                <CardTitle className="text-lg text-blue-800">Criador de Campanhas</CardTitle>
                <CardDescription>
                  Crie imagens para suas campanhas escolhendo uma plataforma e personalizando o conteúdo visual.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-6">
                  <h3 className="text-lg font-medium text-blue-800 mb-3">Tipo de Campanha</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                    <div
                      className={`cursor-pointer rounded-md border p-4 transition-all hover:border-blue-300 hover:bg-blue-50 ${campaignType === "social" ? 'border-blue-500 bg-blue-50 shadow-sm' : 'border-gray-200'}`}
                      onClick={() => setCampaignType("social")}
                    >
                      <div className="flex items-center">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 mr-3">
                          <Share2 className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <h4 className="font-medium">Social Media</h4>
                          <p className="text-xs text-gray-500">Conteúdo orgânico para redes sociais</p>
                        </div>
                      </div>
                    </div>
                    
                    <div
                      className={`cursor-pointer rounded-md border p-4 transition-all hover:border-blue-300 hover:bg-blue-50 ${campaignType === "ad" ? 'border-blue-500 bg-blue-50 shadow-sm' : 'border-gray-200'}`}
                      onClick={() => setCampaignType("ad")}
                    >
                      <div className="flex items-center">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 mr-3">
                          <ImageIcon className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <h4 className="font-medium">Ad Creatives</h4>
                          <p className="text-xs text-gray-500">Design para anúncios pagos e promoções</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {campaignType === "ad" && (
                    <div className="mb-6">
                      <h3 className="text-lg font-medium text-blue-800 mb-3">Selecione o Tipo de Criativo</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div
                          className={`cursor-pointer rounded-md border p-4 transition-all hover:border-blue-300 hover:bg-blue-50 ${creativeType === "image" ? 'border-blue-500 bg-blue-50 shadow-sm' : 'border-gray-200'}`}
                          onClick={() => setCreativeType("image")}
                        >
                          <div className="flex items-center">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 mr-3">
                              <ImageIcon className="h-5 w-5 text-blue-600" />
                            </div>
                            <div>
                              <h4 className="font-medium">Imagem</h4>
                              <p className="text-xs text-gray-500">Posts com uma única imagem</p>
                            </div>
                          </div>
                        </div>
                        
                        <div
                          className={`cursor-pointer rounded-md border p-4 transition-all hover:border-blue-300 hover:bg-blue-50 ${creativeType === "video" ? 'border-blue-500 bg-blue-50 shadow-sm' : 'border-gray-200'}`}
                          onClick={() => setCreativeType("video")}
                        >
                          <div className="flex items-center">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 mr-3">
                              <VideoIcon className="h-5 w-5 text-blue-600" />
                            </div>
                            <div>
                              <h4 className="font-medium">Vídeo</h4>
                              <p className="text-xs text-gray-500">Vídeos curtos de até 15 segundos</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {campaignType === "ad" && (
                    <div className="mb-6">
                      <h3 className="text-lg font-medium text-blue-800 mb-3">Selecione o Tamanho do Canvas</h3>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        <div
                          className={`cursor-pointer rounded-md border p-3 text-center transition-all hover:border-blue-300 hover:bg-blue-50 ${canvasSize === "1080x1080" ? 'border-blue-500 bg-blue-50 shadow-sm' : 'border-gray-200'}`}
                          onClick={() => setCanvasSize("1080x1080")}
                        >
                          <div className="mx-auto h-12 w-12 flex items-center justify-center border-2 border-blue-300 mb-2">
                            <div className="h-8 w-8 bg-blue-200"></div>
                          </div>
                          <div className="font-medium text-sm">Quadrado</div>
                          <p className="text-xs text-gray-500">1080 x 1080</p>
                        </div>
                        
                        <div
                          className={`cursor-pointer rounded-md border p-3 text-center transition-all hover:border-blue-300 hover:bg-blue-50 ${canvasSize === "1080x1920" ? 'border-blue-500 bg-blue-50 shadow-sm' : 'border-gray-200'}`}
                          onClick={() => setCanvasSize("1080x1920")}
                        >
                          <div className="mx-auto h-12 w-8 flex items-center justify-center border-2 border-blue-300 mb-2">
                            <div className="h-8 w-4 bg-blue-200"></div>
                          </div>
                          <div className="font-medium text-sm">Portrait</div>
                          <p className="text-xs text-gray-500">1080 x 1920</p>
                        </div>
                        
                        <div
                          className={`cursor-pointer rounded-md border p-3 text-center transition-all hover:border-blue-300 hover:bg-blue-50 ${canvasSize === "1080x1350" ? 'border-blue-500 bg-blue-50 shadow-sm' : 'border-gray-200'}`}
                          onClick={() => setCanvasSize("1080x1350")}
                        >
                          <div className="mx-auto h-10 w-8 flex items-center justify-center border-2 border-blue-300 mb-2">
                            <div className="h-6 w-4 bg-blue-200"></div>
                          </div>
                          <div className="font-medium text-sm">Portrait</div>
                          <p className="text-xs text-gray-500">1080 x 1350</p>
                        </div>
                        
                        <div
                          className={`cursor-pointer rounded-md border p-3 text-center transition-all hover:border-blue-300 hover:bg-blue-50 ${canvasSize === "1280x720" ? 'border-blue-500 bg-blue-50 shadow-sm' : 'border-gray-200'}`}
                          onClick={() => setCanvasSize("1280x720")}
                        >
                          <div className="mx-auto h-8 w-12 flex items-center justify-center border-2 border-blue-300 mb-2">
                            <div className="h-4 w-8 bg-blue-200"></div>
                          </div>
                          <div className="font-medium text-sm">Landscape</div>
                          <p className="text-xs text-gray-500">1280 x 720</p>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <h3 className="text-lg font-medium text-blue-800 mb-3">Selecione a Plataforma</h3>
                  
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                    {platformOptions.map((option) => (
                      <div 
                        key={option.id}
                        className={`cursor-pointer rounded-md border p-3 text-center transition-all hover:border-blue-300 hover:bg-blue-50 ${platform === option.id ? 'border-blue-500 bg-blue-50 shadow-sm' : 'border-gray-200'}`}
                        onClick={() => handlePlatformChange(option.id)}
                      >
                        <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 mb-2">
                          {option.id === 'instagram' && <Instagram className="h-5 w-5 text-blue-600" />}
                          {option.id === 'facebook' && <Facebook className="h-5 w-5 text-blue-600" />}
                          {option.id === 'linkedin' && <Linkedin className="h-5 w-5 text-blue-600" />}
                          {option.id === 'twitter' && <div className="h-5 w-5 text-blue-600"><X /></div>}
                          {option.id === 'tiktok' && <div className="h-5 w-5 text-blue-600"><TikTok /></div>}
                        </div>
                        <div className="font-medium text-sm">{option.name}</div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="mb-6">
                  <h3 className="text-lg font-medium text-blue-800 mb-3">Formato de Conteúdo</h3>
                  
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {platformOptions
                      .find(p => p.id === platform)
                      ?.formats.map((format) => (
                        <div
                          key={format.id}
                          className={`cursor-pointer rounded-md border p-3 transition-all hover:border-blue-300 hover:bg-blue-50 ${contentFormat === format.id ? 'border-blue-500 bg-blue-50 shadow-sm' : 'border-gray-200'}`}
                          onClick={() => setContentFormat(format.id)}
                        >
                          <div className="font-medium mb-1">{format.name}</div>
                          <p className="text-xs text-gray-500">{format.description}</p>
                        </div>
                    ))}
                  </div>
                </div>

                {/* Opções de criação de conteúdo */}
                <div className="mb-6">
                  <h3 className="text-lg font-medium text-blue-800 mb-3">Selecione o Tipo de Conteúdo</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div 
                      className={`cursor-pointer rounded-md border p-4 transition-all hover:border-blue-300 hover:bg-blue-50 ${activeTab === "generate" ? 'border-blue-500 bg-blue-50 shadow-sm' : 'border-gray-200'}`}
                      onClick={() => setActiveTab("generate")}
                    >
                      <div className="flex items-center mb-2">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 mr-3">
                          <Sparkles className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <h4 className="font-medium">Gerar com IA</h4>
                          <p className="text-xs text-gray-500">Crie imagens com Inteligência Artificial</p>
                        </div>
                      </div>
                    </div>
                    
                    <div 
                      className={`cursor-pointer rounded-md border p-4 transition-all hover:border-blue-300 hover:bg-blue-50 ${activeTab === "upload" ? 'border-blue-500 bg-blue-50 shadow-sm' : 'border-gray-200'}`}
                      onClick={() => setActiveTab("upload")}
                    >
                      <div className="flex items-center mb-2">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 mr-3">
                          <Upload className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <h4 className="font-medium">Upload de Imagem</h4>
                          <p className="text-xs text-gray-500">Use suas próprias imagens</p>
                        </div>
                      </div>
                    </div>
                    
                    <div 
                      className={`cursor-pointer rounded-md border p-4 transition-all hover:border-blue-300 hover:bg-blue-50 ${activeTab === "templates" ? 'border-blue-500 bg-blue-50 shadow-sm' : 'border-gray-200'}`}
                      onClick={() => setActiveTab("templates")}
                    >
                      <div className="flex items-center mb-2">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 mr-3">
                          <Grid2X2 className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <h4 className="font-medium">Templates</h4>
                          <p className="text-xs text-gray-500">Use modelos pré-definidos</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Conteúdo baseado na aba selecionada */}
                {activeTab === "generate" && (
                  <div className="space-y-6">
                    <div className="bg-blue-50 p-4 rounded-md border border-blue-100">
                      <h3 className="text-base font-medium text-blue-800 mb-2">Descrição da Imagem</h3>
                      <Textarea
                        id="prompt"
                        placeholder="Descreva a imagem que você deseja criar..."
                        className="min-h-[120px] border-blue-200 focus:border-blue-400 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                      />
                      <p className="text-xs text-blue-600 mt-2">
                        Dica: Seja detalhado na descrição para melhores resultados. Inclua elementos como cores, ambientes, temas e detalhes específicos.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-base font-medium text-blue-800 mb-3">Configurações da Imagem</h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="border rounded-md p-3 border-gray-200">
                          <Label htmlFor="style" className="text-sm text-gray-600 mb-1 block">Estilo Visual</Label>
                          <Select value={style} onValueChange={setStyle}>
                            <SelectTrigger id="style" className="border-blue-200 focus:border-blue-400 focus:ring focus:ring-blue-200 focus:ring-opacity-50">
                              <SelectValue placeholder="Selecione um estilo" />
                            </SelectTrigger>
                            <SelectContent>
                              {styleOptions.map((option) => (
                                <SelectItem key={option.id} value={option.id}>
                                  {option.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="border rounded-md p-3 border-gray-200">
                          <Label htmlFor="palette" className="text-sm text-gray-600 mb-1 block">Paleta de Cores</Label>
                          <Select value={palette} onValueChange={setPalette}>
                            <SelectTrigger id="palette" className="border-blue-200 focus:border-blue-400 focus:ring focus:ring-blue-200 focus:ring-opacity-50">
                              <SelectValue placeholder="Selecione uma paleta" />
                            </SelectTrigger>
                            <SelectContent>
                              {paletteOptions.map((option) => (
                                <SelectItem key={option.id} value={option.id}>
                                  {option.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="border rounded-md p-3 border-gray-200">
                          <Label htmlFor="dimensions" className="text-sm text-gray-600 mb-1 block">Dimensões</Label>
                          <Select
                            value={dimensions}
                            onValueChange={setDimensions}
                          >
                            <SelectTrigger id="dimensions" className="border-blue-200 focus:border-blue-400 focus:ring focus:ring-blue-200 focus:ring-opacity-50">
                              <SelectValue placeholder="Selecione as dimensões" />
                            </SelectTrigger>
                            <SelectContent>
                              {platformOptions
                                .find((p) => p.id === platform)
                                ?.dimensions.map((dim) => (
                                  <SelectItem key={dim} value={dim}>
                                    {dim === "1:1"
                                      ? "Quadrado (1:1)"
                                      : dim === "4:5"
                                      ? "Retrato (4:5)"
                                      : dim === "16:9"
                                      ? "Paisagem (16:9)"
                                      : "Stories (9:16)"}
                                  </SelectItem>
                                ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>

                    <Button
                      onClick={generateImageWithAI}
                      className="w-full flex items-center justify-center gap-2 py-5 bg-blue-600 hover:bg-blue-700 text-lg"
                      disabled={isGenerating}
                    >
                      {isGenerating ? (
                        <>
                          <span className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></span>
                          Gerando sua imagem...
                        </>
                      ) : (
                        <>
                          <Sparkles className="h-5 w-5" />
                          Gerar Imagem com IA
                        </>
                      )}
                    </Button>
                  </div>
                )}

                {activeTab === "upload" && (
                  <div>
                    <input
                      type="file"
                      ref={fileInputRef}
                      accept="image/*"
                      className="hidden"
                      onChange={handleFileChange}
                    />

                    <div
                      ref={dropRef}
                      className="border-2 border-dashed border-blue-200 rounded-lg p-8 text-center cursor-pointer transition-colors duration-200 bg-blue-50 hover:bg-blue-100 hover:border-blue-300"
                      onClick={handleBrowseClick}
                    >
                      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 mb-4">
                        <ImageIcon className="h-8 w-8 text-blue-500" />
                      </div>
                      <h3 className="text-base font-medium text-blue-800 mb-2">
                        Arraste uma imagem ou clique para selecionar
                      </h3>
                      <p className="text-sm text-blue-600">
                        Suporta PNG, JPG e JPEG até 10MB
                      </p>
                      <Button className="mt-4 bg-blue-500 hover:bg-blue-600">
                        <Upload className="h-4 w-4 mr-2" />
                        Selecionar Arquivo
                      </Button>
                    </div>
                  </div>
                )}

                {activeTab === "templates" && (
                  <div className="text-center py-12">
                    <Grid2X2 className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-700 mb-2">
                      Biblioteca de Templates
                    </h3>
                    <p className="text-sm text-gray-500 max-w-md mx-auto">
                      Em breve: uma biblioteca completa de templates para cada plataforma, formato e tipo de conteúdo.
                    </p>
                  </div>
                )}
                
                {/* Preview da imagem */}
                <div className="mt-6 border rounded-lg p-5 bg-white border-blue-200">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-base font-medium text-blue-800">Prévia da Imagem</h3>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-medium bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                        {dimensions === "1:1" ? "Quadrado" : 
                         dimensions === "4:5" ? "Retrato" : 
                         dimensions === "16:9" ? "Paisagem" : "Stories"}
                      </span>
                      <span className="text-xs font-medium bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                        {dimensions}
                      </span>
                    </div>
                  </div>
                  
                  <div className="bg-blue-50 p-6 rounded-md border border-blue-100">
                    <div
                      className={`${dimensions === "1:1" ? "aspect-square" : dimensions === "4:5" ? "aspect-[4/5]" : dimensions === "16:9" ? "aspect-video" : "aspect-[9/16]"} bg-white rounded-md overflow-hidden flex items-center justify-center relative mx-auto max-w-md border border-blue-200 shadow-sm`}
                    >
                      {isLoading ? (
                        <div className="flex flex-col items-center justify-center">
                          <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent"></div>
                          <p className="mt-4 text-sm text-blue-600 font-medium">
                            Gerando sua imagem...
                          </p>
                        </div>
                      ) : generatedImage ? (
                        <img
                          src={generatedImage}
                          alt="Imagem gerada pela IA"
                          className="w-full h-full object-cover"
                        />
                      ) : uploadedImage ? (
                        <img
                          src={uploadedImage}
                          alt="Imagem carregada"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="text-center p-6">
                          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-blue-100 mb-4">
                            <ImageIcon className="h-10 w-10 text-blue-400" />
                          </div>
                          <h3 className="text-base font-medium text-blue-800 mb-2">
                            Nenhuma imagem criada
                          </h3>
                          <p className="text-sm text-blue-600">
                            Use uma das opções acima para gerar ou carregar uma imagem
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {(generatedImage || uploadedImage) && (
                    <div className="mt-4 flex justify-end gap-2">
                      <Button 
                        variant="outline" 
                        className="border-blue-200 text-blue-700 hover:bg-blue-50"
                        onClick={() => {
                          setGeneratedImage(null);
                          setUploadedImage(null);
                        }}
                      >
                        <RotateCcw className="h-4 w-4 mr-2" />
                        Redefinir
                      </Button>
                      <Button 
                        className="bg-blue-600 hover:bg-blue-700"
                        onClick={downloadGeneratedImage}
                      >
                        <Download className="h-4 w-4 mr-2" />
                        Baixar Imagem
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
              <CardFooter className="flex justify-between border-t pt-4">
                <Button
                  variant="outline"
                  onClick={() => {
                    setGeneratedImage(null);
                    setUploadedImage(null);
                  }}
                  disabled={!generatedImage && !uploadedImage}
                  className="flex items-center gap-2"
                >
                  <RotateCcw className="h-4 w-4" />
                  Recomeçar
                </Button>

                <div className="flex space-x-2">
                  <Button
                    variant="outline"
                    onClick={saveToGallery}
                    disabled={!generatedImage && !uploadedImage}
                    className="flex items-center gap-2"
                  >
                    <CheckCircle className="h-4 w-4" />
                    Salvar na Galeria
                  </Button>

                  <Button
                    variant="default"
                    onClick={downloadGeneratedImage}
                    disabled={!generatedImage && !uploadedImage}
                    className="flex items-center gap-2"
                  >
                    <Download className="h-4 w-4" />
                    Baixar
                  </Button>
                </div>
              </CardFooter>
            </Card>
          </div>

          {/* Painel lateral direito */}
          <div>
            {/* Painel de informações da campanha */}
            <Card className="shadow-sm mb-6 border border-blue-100">
              <CardHeader className="bg-blue-50 border-b border-blue-100">
                <CardTitle className="text-lg text-blue-800">Informações da Campanha</CardTitle>
                <CardDescription>
                  Detalhes sobre o conteúdo da campanha
                </CardDescription>
              </CardHeader>
              <CardContent className="p-4">
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-1">Tipo de Campanha</h4>
                    <p className="text-sm bg-blue-50 p-2 rounded border border-blue-100">
                      {campaignType === "social" ? "Social Media" : "Ad Creatives"}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-1">Plataforma</h4>
                    <p className="text-sm bg-blue-50 p-2 rounded border border-blue-100 capitalize">
                      {platform}
                    </p>
                  </div>

                  {contentFormat && (
                    <div>
                      <h4 className="text-sm font-medium text-gray-700 mb-1">Formato</h4>
                      <p className="text-sm bg-blue-50 p-2 rounded border border-blue-100 capitalize">
                        {contentFormat}
                      </p>
                    </div>
                  )}

                  {campaignType === "ad" && canvasSize && (
                    <div>
                      <h4 className="text-sm font-medium text-gray-700 mb-1">Tamanho do Canvas</h4>
                      <p className="text-sm bg-blue-50 p-2 rounded border border-blue-100">
                        {canvasSize}
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Painel de compartilhamento */}
            <Card className="shadow-sm border border-blue-100">
              <CardHeader className="bg-blue-50 border-b border-blue-100">
                <CardTitle className="text-lg text-blue-800">Compartilhar</CardTitle>
                <CardDescription>
                  Compartilhe sua imagem nas redes sociais
                </CardDescription>
              </CardHeader>
              <CardContent className="p-4">
                <div className="space-y-3">
                  <Button
                    variant="outline"
                    className="w-full justify-center border-blue-200 text-blue-700 hover:bg-blue-50 hover:text-blue-800"
                    disabled={!generatedImage && !uploadedImage}
                    onClick={handleShare}
                  >
                    <Share2 className="h-4 w-4 mr-2" />
                    Compartilhar nas Redes Sociais
                  </Button>

                  <Button
                    variant="outline"
                    className="w-full justify-center border-blue-200 text-blue-700 hover:bg-blue-50 hover:text-blue-800"
                    disabled={!generatedImage && !uploadedImage}
                    onClick={handleCopyLink}
                  >
                    <LinkIcon className="h-4 w-4 mr-2" />
                    Copiar Link da Imagem
                  </Button>
                  
                  <div className="pt-3 mt-3 border-t border-blue-100">
                    <h4 className="text-sm font-medium text-blue-700 mb-2">Integrar com Canais</h4>
                    <p className="text-xs text-gray-500 mb-3">Publique diretamente em suas redes sociais conectadas.</p>
                    <Button
                      className="w-full bg-blue-600 hover:bg-blue-700 flex items-center justify-center gap-2"
                      disabled={!generatedImage && !uploadedImage}
                    >
                      <ImageIcon className="h-4 w-4" />
                      Publicar Diretamente
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}