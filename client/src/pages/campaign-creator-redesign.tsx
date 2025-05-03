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
} from "lucide-react";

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
  const [brightness, setBrightness] = useState<number[]>([0]);
  const [contrast, setContrast] = useState<number[]>([0]);
  const [saturation, setSaturation] = useState<number[]>([0]);
  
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
      <Header />

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="flex items-center mb-4">
          <Button
            variant="ghost"
            size="sm"
            className="mr-4 flex items-center"
            onClick={handleGoBack}
          >
            <ArrowLeft className="mr-2 h-4 w-4" /> Voltar para Campanhas
          </Button>
        </div>
        
        <h1 className="text-2xl font-bold text-blue-800 mb-6">Criador de Campanhas Visuais</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Painel principal à esquerda */}
          <div className="md:col-span-2">
            <Card className="shadow-sm mb-6">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Criador de Campanhas Visuais</CardTitle>
                <CardDescription>
                  Crie imagens para suas campanhas escolhendo uma plataforma e personalizando o conteúdo visual.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div>
                    <Label htmlFor="platform" className="text-base font-medium">Plataforma</Label>
                    <Select
                      value={platform}
                      onValueChange={handlePlatformChange}
                    >
                      <SelectTrigger id="platform" className="mt-1">
                        <SelectValue placeholder="Selecione uma plataforma" />
                      </SelectTrigger>
                      <SelectContent>
                        {platformOptions.map((option) => (
                          <SelectItem key={option.id} value={option.id}>
                            {option.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label htmlFor="format" className="text-base font-medium">Formato de Conteúdo</Label>
                    <Select
                      value={contentFormat}
                      onValueChange={setContentFormat}
                    >
                      <SelectTrigger id="format" className="mt-1">
                        <SelectValue placeholder="Selecione um formato" />
                      </SelectTrigger>
                      <SelectContent>
                        {platformOptions
                          .find(p => p.id === platform)
                          ?.formats.map((format) => (
                            <SelectItem key={format.id} value={format.id}>
                              {format.name}
                            </SelectItem>
                          ))}
                      </SelectContent>
                    </Select>
                    {contentFormat && (
                      <p className="text-xs text-gray-500 mt-1">
                        {platformOptions
                          .find(p => p.id === platform)
                          ?.formats.find(f => f.id === contentFormat)?.description}
                      </p>
                    )}
                  </div>
                </div>

                {/* Botões de método de criação */}
                <div className="grid grid-cols-3 gap-3 mb-6">
                  <Button
                    variant={activeTab === "generate" ? "default" : "outline"}
                    className="flex flex-col items-center justify-center gap-2 py-4 h-auto"
                    onClick={() => setActiveTab("generate")}
                  >
                    <Sparkles className="h-5 w-5" />
                    <div className="text-center">
                      <span className="font-medium text-sm block">Gerar com IA</span>
                      <span className="text-xs text-gray-500 block">Crie imagens com IA</span>
                    </div>
                  </Button>
                  <Button
                    variant={activeTab === "upload" ? "default" : "outline"}
                    className="flex flex-col items-center justify-center gap-2 py-4 h-auto"
                    onClick={() => setActiveTab("upload")}
                  >
                    <Upload className="h-5 w-5" />
                    <div className="text-center">
                      <span className="font-medium text-sm block">Upload de Imagem</span>
                      <span className="text-xs text-gray-500 block">Use sua própria imagem</span>
                    </div>
                  </Button>
                  <Button
                    variant={activeTab === "templates" ? "default" : "outline"}
                    className="flex flex-col items-center justify-center gap-2 py-4 h-auto"
                    onClick={() => setActiveTab("templates")}
                  >
                    <Grid2X2 className="h-5 w-5" />
                    <div className="text-center">
                      <span className="font-medium text-sm block">Templates</span>
                      <span className="text-xs text-gray-500 block">Use modelos prontos</span>
                    </div>
                  </Button>
                </div>
                
                {/* Conteúdo baseado na aba selecionada */}
                {activeTab === "generate" && (
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="prompt">Descrição da Imagem</Label>
                      <Textarea
                        id="prompt"
                        placeholder="Descreva a imagem que você deseja criar..."
                        className="min-h-[100px]"
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor="style">Estilo</Label>
                        <Select value={style} onValueChange={setStyle}>
                          <SelectTrigger id="style">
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

                      <div>
                        <Label htmlFor="palette">Paleta de Cores</Label>
                        <Select value={palette} onValueChange={setPalette}>
                          <SelectTrigger id="palette">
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

                      <div>
                        <Label htmlFor="dimensions">Dimensões</Label>
                        <Select
                          value={dimensions}
                          onValueChange={setDimensions}
                        >
                          <SelectTrigger id="dimensions">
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

                    <Button
                      onClick={generateImageWithAI}
                      className="w-full flex items-center justify-center gap-2 py-3"
                      disabled={isGenerating}
                    >
                      {isGenerating ? (
                        <>
                          <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></span>
                          Gerando...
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
                      className="border-2 border-dashed border-gray-300 rounded-md p-8 text-center cursor-pointer transition-colors duration-200 bg-gray-50 hover:bg-gray-100"
                      onClick={handleBrowseClick}
                    >
                      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">
                        <ImageIcon className="h-6 w-6 text-gray-500" />
                      </div>
                      <h3 className="mt-4 text-sm font-medium text-gray-900">
                        Arraste uma imagem ou clique para selecionar
                      </h3>
                      <p className="mt-2 text-xs text-gray-500">
                        Suporta PNG, JPG e JPEG até 10MB
                      </p>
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
                <div className="mt-6 border rounded-md p-4 bg-white">
                  <h3 className="text-sm font-medium text-gray-700 mb-3">Prévia da Imagem</h3>
                  <div
                    className={`${dimensions === "1:1" ? "aspect-square" : dimensions === "4:5" ? "aspect-[4/5]" : dimensions === "16:9" ? "aspect-video" : "aspect-[9/16]"} bg-gray-100 rounded-md overflow-hidden flex items-center justify-center relative mx-auto max-w-md border shadow-sm`}
                  >
                    {isLoading ? (
                      <div className="flex flex-col items-center justify-center">
                        <div className="animate-spin rounded-full h-10 w-10 border-4 border-primary border-t-transparent"></div>
                        <p className="mt-4 text-sm text-gray-500">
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
                      <div className="text-center p-4">
                        <ImageIcon className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                        <p className="text-sm text-gray-500">
                          Nenhuma imagem criada. Use uma das opções acima para
                          gerar ou carregar uma imagem.
                        </p>
                      </div>
                    )}
                  </div>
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
            {/* Painel de ajustes rápidos */}
            <Card className="shadow-sm mb-6">
              <CardHeader>
                <CardTitle className="text-lg">Ajustes Rápidos</CardTitle>
                <CardDescription>
                  Personalize sua imagem com vários ajustes
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <Label htmlFor="brightness" className="text-xs">Brilho</Label>
                      <span className="text-xs text-gray-500">{brightness[0]}</span>
                    </div>
                    <Slider
                      id="brightness"
                      value={brightness}
                      min={-100}
                      max={100}
                      step={1}
                      onValueChange={setBrightness}
                      disabled={!generatedImage && !uploadedImage}
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <Label htmlFor="contrast" className="text-xs">Contraste</Label>
                      <span className="text-xs text-gray-500">{contrast[0]}</span>
                    </div>
                    <Slider
                      id="contrast"
                      value={contrast}
                      min={-100}
                      max={100}
                      step={1}
                      onValueChange={setContrast}
                      disabled={!generatedImage && !uploadedImage}
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <Label htmlFor="saturation" className="text-xs">Saturação</Label>
                      <span className="text-xs text-gray-500">{saturation[0]}</span>
                    </div>
                    <Slider
                      id="saturation"
                      value={saturation}
                      min={-100}
                      max={100}
                      step={1}
                      onValueChange={setSaturation}
                      disabled={!generatedImage && !uploadedImage}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Painel de compartilhamento */}
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">Compartilhar</CardTitle>
                <CardDescription>
                  Compartilhe sua imagem nas redes sociais
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button
                    variant="outline"
                    className="w-full justify-center"
                    disabled={!generatedImage && !uploadedImage}
                    onClick={handleShare}
                  >
                    <Share2 className="h-4 w-4 mr-2" />
                    Compartilhar
                  </Button>

                  <Button
                    variant="outline"
                    className="w-full justify-center"
                    disabled={!generatedImage && !uploadedImage}
                    onClick={handleCopyLink}
                  >
                    <LinkIcon className="h-4 w-4 mr-2" />
                    Copiar Link
                  </Button>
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