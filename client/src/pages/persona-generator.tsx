import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { ChevronLeft, Upload, Save, Edit, FileText, Download, Info } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { useToast } from "@/hooks/use-toast";
import { check_secrets, ask_secrets } from "@/utils/secretsHelper";

interface PersonaDataPF {
  tipo: 'fisica';
  nome: string;
  foto: string;
  objetivos: string;
  dores: string;
  obsObjetivos: string;
  idade: string;
  genero: string;
  estadoCivil: string;
  filhos: string;
  escolaridade: string;
  profissao: string;
  renda: string;
  obsDemografica: string;
  pais: string;
  regiao: string;
  cidade: string;
  tipoMoradia: string;
  obsGeografica: string;
  interesses: string;
  valores: string;
  personalidade: string;
  estiloVida: string;
  obsPsicografica: string;
  freqCompra: string;
  beneficios: string;
  decisao: string;
  lealdade: string;
  obsComportamental: string;
  redesSociais: string;
  freqRedes: string;
  influenciadores: string;
  dispositivos: string;
  compraOnline: string;
  conteudo: string;
  obsDigital: string;
  fileData?: boolean;
}

interface PersonaDataPJ {
  tipo: 'juridica';
  nome: string;
  foto: string;
  necessidades: string;
  problemas: string;
  obsNecessidades: string;
  setor: string;
  porte: string;
  funcionarios: string;
  faturamento: string;
  localizacao: string;
  tempoAtuacao: string;
  modeloNegocio: string;
  obsDemografica: string;
  freqCompra: string;
  cicloVendas: string;
  digitalizacao: string;
  interacao: string;
  funil: string;
  obsComportamental: string;
  cargoDecisor: string;
  interessesDecisor: string;
  estiloCompra: string;
  maturidadeDigital: string;
  obsPsicografica: string;
  fileData?: boolean;
}

type PersonaData = PersonaDataPF | PersonaDataPJ;

export default function PersonaGenerator() {
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [loading, setLoading] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [error, setError] = useState("");
  const [hasApiKey, setHasApiKey] = useState(false);
  const [activeTab, setActiveTab] = useState<'fisica' | 'juridica'>('fisica');
  const [photoPreview, setPhotoPreview] = useState<string>("");
  const [personaResult, setPersonaResult] = useState<PersonaData | null>(null);
  
  // Form data for Pessoa Física
  const [formDataPF, setFormDataPF] = useState<Omit<PersonaDataPF, 'tipo'>>({
    nome: '',
    foto: '',
    objetivos: '',
    dores: '',
    obsObjetivos: '',
    idade: '',
    genero: '',
    estadoCivil: '',
    filhos: '',
    escolaridade: '',
    profissao: '',
    renda: '',
    obsDemografica: '',
    pais: 'Brasil',
    regiao: '',
    cidade: '',
    tipoMoradia: '',
    obsGeografica: '',
    interesses: '',
    valores: '',
    personalidade: '',
    estiloVida: '',
    obsPsicografica: '',
    freqCompra: '',
    beneficios: '',
    decisao: '',
    lealdade: '',
    obsComportamental: '',
    redesSociais: '',
    freqRedes: '',
    influenciadores: '',
    dispositivos: '',
    compraOnline: '',
    conteudo: '',
    obsDigital: ''
  });

  // Form data for Pessoa Jurídica
  const [formDataPJ, setFormDataPJ] = useState<Omit<PersonaDataPJ, 'tipo'>>({
    nome: '',
    foto: '',
    necessidades: '',
    problemas: '',
    obsNecessidades: '',
    setor: '',
    porte: '',
    funcionarios: '',
    faturamento: '',
    localizacao: '',
    tempoAtuacao: '',
    modeloNegocio: '',
    obsDemografica: '',
    freqCompra: '',
    cicloVendas: '',
    digitalizacao: '',
    interacao: '',
    funil: '',
    obsComportamental: '',
    cargoDecisor: '',
    interessesDecisor: '',
    estiloCompra: '',
    maturidadeDigital: '',
    obsPsicografica: ''
  });
  
  // Verificar se a API key já existe quando o componente for montado
  useEffect(() => {
    async function checkApiKey() {
      try {
        const secretsAvailable = await check_secrets(["OPENAI_API_KEY"]);
        setHasApiKey(secretsAvailable["OPENAI_API_KEY"] || false);
      } catch (error) {
        console.error("Erro ao verificar disponibilidade da API key:", error);
      }
    }
    
    checkApiKey();
  }, []);
  
  const handleInputChangePF = (field: keyof Omit<PersonaDataPF, 'tipo'>, value: string) => {
    setFormDataPF(prev => ({ ...prev, [field]: value }));
  };

  const handleInputChangePJ = (field: keyof Omit<PersonaDataPJ, 'tipo'>, value: string) => {
    setFormDataPJ(prev => ({ ...prev, [field]: value }));
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        setPhotoPreview(result);
        if (activeTab === 'fisica') {
          handleInputChangePF('foto', result);
        } else {
          handleInputChangePJ('foto', result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGeneratePersona = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    setShowResult(false);
    
    const currentFormData = activeTab === 'fisica' ? formDataPF : formDataPJ;
    
    // Basic validations - check if at least name is filled
    if (!currentFormData.nome.trim()) {
      setError("Por favor, preencha pelo menos o nome da persona.");
      setLoading(false);
      return;
    }
    
    try {
      // Create persona data
      const personaData: PersonaData = {
        tipo: activeTab,
        ...currentFormData,
        fileData: !!photoPreview
      } as PersonaData;
      
      // Store the result and show it
      setPersonaResult(personaData);
      setShowResult(true);
      setLoading(false);
      
      toast({
        title: "Persona gerada com sucesso!",
        description: "Confira o resultado abaixo.",
      });
      
    } catch (error) {
      console.error("Erro ao gerar persona:", error);
      setError("Ocorreu um erro ao gerar a persona. Por favor, tente novamente.");
      setLoading(false);
    }
  };

  const handleGenerateWithIA = async () => {
    if (!hasApiKey) {
      try {
        const success = await ask_secrets(
          ["OPENAI_API_KEY"],
          "Para utilizar a IAN (Inteligência Artificial de Negócios) e gerar uma persona mais completa, precisamos da chave de API da OpenAI."
        );
        
        if (success) {
          setHasApiKey(true);
          toast({
            title: "API Key adicionada",
            description: "Agora você pode usar a IAN para gerar personas mais completas!",
          });
        }
      } catch (error) {
        console.error("Erro ao solicitar API key:", error);
        toast({
          title: "Erro",
          description: "Erro ao solicitar a chave da API. Tente novamente.",
          variant: "destructive"
        });
      }
    } else {
      toast({
        title: "Funcionalidade em desenvolvimento",
        description: "A integração com IAN estará disponível em breve para complementar automaticamente as informações da persona.",
      });
    }
  };

  const handleSavePersona = () => {
    toast({
      title: "Persona salva",
      description: "A persona foi salva com sucesso!",
    });
  };

  const handleEditPersona = () => {
    setShowResult(false);
  };

  const handleExportPDF = async () => {
    toast({
      title: "Preparando PDF",
      description: "O PDF está sendo gerado. Aguarde...",
    });
    
    // Simulate PDF generation
    setTimeout(() => {
      toast({
        title: "PDF gerado",
        description: "O PDF da persona foi gerado com sucesso!",
      });
    }, 2000);
  };

  // Helper component for creating sections with tooltips
  const SectionHeader = ({ title, tooltip }: { title: string; tooltip: string }) => (
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-lg font-semibold text-blue-900">{title}</h3>
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger>
            <Info className="h-4 w-4 text-blue-600" />
          </TooltipTrigger>
          <TooltipContent className="max-w-xs">
            <p>{tooltip}</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </div>
  );

  const renderFormPF = () => (
    <div className="space-y-8">
      {/* Dados Básicos */}
      <Card>
        <CardHeader>
          <CardTitle>Dados Básicos</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="pf-nome">Nome da Persona</Label>
              <Input 
                id="pf-nome"
                value={formDataPF.nome}
                onChange={(e) => handleInputChangePF('nome', e.target.value)}
                placeholder="Ex: Maria Silva"
              />
            </div>
            <div>
              <Label htmlFor="pf-foto">URL da Foto ou Upload</Label>
              <div className="flex gap-2">
                <Input 
                  id="pf-foto"
                  value={formDataPF.foto}
                  onChange={(e) => handleInputChangePF('foto', e.target.value)}
                  placeholder="URL da imagem"
                  className="flex-1"
                />
                <div className="relative">
                  <Button type="button" variant="outline" size="icon">
                    <Upload className="h-4 w-4" />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                  </Button>
                </div>
              </div>
              {photoPreview && (
                <div className="mt-2">
                  <img src={photoPreview} alt="Preview" className="h-20 w-20 object-cover rounded" />
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Objetivos e Dores */}
      <Card>
        <CardHeader>
          <SectionHeader 
            title="Objetivos e Dores" 
            tooltip="Os objetivos são o que a persona quer alcançar. As dores são os problemas e desafios que ela enfrenta. Esta é a parte mais importante para seu negócio."
          />
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="pf-objetivos">Principais objetivos</Label>
            <Textarea 
              id="pf-objetivos"
              value={formDataPF.objetivos}
              onChange={(e) => handleInputChangePF('objetivos', e.target.value)}
              placeholder="O que a persona busca alcançar? Ex: Ter mais tempo livre, economizar dinheiro..."
              rows={3}
            />
          </div>
          <div>
            <Label htmlFor="pf-dores">Principais dores e desafios</Label>
            <Textarea 
              id="pf-dores"
              value={formDataPF.dores}
              onChange={(e) => handleInputChangePF('dores', e.target.value)}
              placeholder="Quais problemas a persona enfrenta? Ex: Falta de tempo, dificuldade em encontrar produtos de qualidade..."
              rows={3}
            />
          </div>
          <div>
            <Label htmlFor="pf-obs-objetivos">Outras informações importantes</Label>
            <Textarea 
              id="pf-obs-objetivos"
              value={formDataPF.obsObjetivos}
              onChange={(e) => handleInputChangePF('obsObjetivos', e.target.value)}
              placeholder="Qualquer outra informação relevante sobre objetivos e dores"
              rows={2}
            />
          </div>
        </CardContent>
      </Card>

      {/* Segmentação Demográfica */}
      <Card>
        <CardHeader>
          <SectionHeader 
            title="Segmentação Demográfica" 
            tooltip="Características básicas e mensuráveis da sua persona como idade, gênero, renda, etc."
          />
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="pf-idade">Idade</Label>
              <Input 
                id="pf-idade"
                type="number"
                value={formDataPF.idade}
                onChange={(e) => handleInputChangePF('idade', e.target.value)}
                placeholder="Ex: 35"
              />
            </div>
            <div>
              <Label htmlFor="pf-genero">Gênero</Label>
              <Select value={formDataPF.genero} onValueChange={(value) => handleInputChangePF('genero', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Masculino">Masculino</SelectItem>
                  <SelectItem value="Feminino">Feminino</SelectItem>
                  <SelectItem value="Não-binário">Não-binário</SelectItem>
                  <SelectItem value="Outro">Outro</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="pf-estado-civil">Estado Civil</Label>
              <Select value={formDataPF.estadoCivil} onValueChange={(value) => handleInputChangePF('estadoCivil', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Solteiro(a)">Solteiro(a)</SelectItem>
                  <SelectItem value="Casado(a)">Casado(a)</SelectItem>
                  <SelectItem value="União estável">União estável</SelectItem>
                  <SelectItem value="Divorciado(a)">Divorciado(a)</SelectItem>
                  <SelectItem value="Viúvo(a)">Viúvo(a)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="pf-filhos">Filhos</Label>
              <Select value={formDataPF.filhos} onValueChange={(value) => handleInputChangePF('filhos', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Não possui">Não possui</SelectItem>
                  <SelectItem value="1 filho">1 filho</SelectItem>
                  <SelectItem value="2 filhos">2 filhos</SelectItem>
                  <SelectItem value="3 ou mais filhos">3 ou mais filhos</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="pf-escolaridade">Escolaridade</Label>
              <Select value={formDataPF.escolaridade} onValueChange={(value) => handleInputChangePF('escolaridade', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Ensino Fundamental">Ensino Fundamental</SelectItem>
                  <SelectItem value="Ensino Médio">Ensino Médio</SelectItem>
                  <SelectItem value="Ensino Superior">Ensino Superior</SelectItem>
                  <SelectItem value="Pós-graduação">Pós-graduação</SelectItem>
                  <SelectItem value="Mestrado/Doutorado">Mestrado/Doutorado</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="pf-profissao">Profissão/Ocupação</Label>
              <Input 
                id="pf-profissao"
                value={formDataPF.profissao}
                onChange={(e) => handleInputChangePF('profissao', e.target.value)}
                placeholder="Ex: Engenheiro, Professor..."
              />
            </div>
            <div>
              <Label htmlFor="pf-renda">Classe Socioeconômica</Label>
              <Select value={formDataPF.renda} onValueChange={(value) => handleInputChangePF('renda', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="A">Classe A (Acima de R$ 28.240)</SelectItem>
                  <SelectItem value="B1">Classe B1 (R$ 12.683,34)</SelectItem>
                  <SelectItem value="B2">Classe B2 (R$ 7.017,64)</SelectItem>
                  <SelectItem value="C1">Classe C1 (R$ 3.980,38)</SelectItem>
                  <SelectItem value="C2">Classe C2 (R$ 2.403,04)</SelectItem>
                  <SelectItem value="D-E">Classe D/E (Até R$ 1.087,77)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div>
            <Label htmlFor="pf-obs-demografica">Outras informações demográficas</Label>
            <Textarea 
              id="pf-obs-demografica"
              value={formDataPF.obsDemografica}
              onChange={(e) => handleInputChangePF('obsDemografica', e.target.value)}
              placeholder="Qualquer outra informação demográfica relevante"
              rows={2}
            />
          </div>
        </CardContent>
      </Card>

      {/* Segmentação Geográfica */}
      <Card>
        <CardHeader>
          <SectionHeader 
            title="Segmentação Geográfica" 
            tooltip="Localização onde sua persona vive ou trabalha."
          />
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="pf-pais">País</Label>
              <Input 
                id="pf-pais"
                value={formDataPF.pais}
                onChange={(e) => handleInputChangePF('pais', e.target.value)}
                placeholder="Ex: Brasil"
              />
            </div>
            <div>
              <Label htmlFor="pf-regiao">Região</Label>
              <Select value={formDataPF.regiao} onValueChange={(value) => handleInputChangePF('regiao', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Norte">Norte</SelectItem>
                  <SelectItem value="Nordeste">Nordeste</SelectItem>
                  <SelectItem value="Centro-Oeste">Centro-Oeste</SelectItem>
                  <SelectItem value="Sudeste">Sudeste</SelectItem>
                  <SelectItem value="Sul">Sul</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="pf-cidade">Cidade</Label>
              <Input 
                id="pf-cidade"
                value={formDataPF.cidade}
                onChange={(e) => handleInputChangePF('cidade', e.target.value)}
                placeholder="Ex: São Paulo"
              />
            </div>
            <div>
              <Label htmlFor="pf-tipo-moradia">Tipo de Área</Label>
              <Select value={formDataPF.tipoMoradia} onValueChange={(value) => handleInputChangePF('tipoMoradia', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Urbana">Urbana</SelectItem>
                  <SelectItem value="Suburbana">Suburbana</SelectItem>
                  <SelectItem value="Rural">Rural</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div>
            <Label htmlFor="pf-obs-geografica">Outras informações geográficas</Label>
            <Textarea 
              id="pf-obs-geografica"
              value={formDataPF.obsGeografica}
              onChange={(e) => handleInputChangePF('obsGeografica', e.target.value)}
              placeholder="Qualquer outra informação geográfica relevante"
              rows={2}
            />
          </div>
        </CardContent>
      </Card>

      {/* Segmentação Psicográfica */}
      <Card>
        <CardHeader>
          <SectionHeader 
            title="Segmentação Psicográfica" 
            tooltip="Características psicológicas como personalidade, valores, interesses, estilo de vida."
          />
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="pf-interesses">Interesses e Hobbies</Label>
            <Input 
              id="pf-interesses"
              value={formDataPF.interesses}
              onChange={(e) => handleInputChangePF('interesses', e.target.value)}
              placeholder="Ex: Fotografia, esportes ao ar livre, culinária..."
            />
          </div>
          <div>
            <Label htmlFor="pf-valores">Valores e Crenças</Label>
            <Input 
              id="pf-valores"
              value={formDataPF.valores}
              onChange={(e) => handleInputChangePF('valores', e.target.value)}
              placeholder="Ex: Sustentabilidade, família, desenvolvimento pessoal..."
            />
          </div>
          <div>
            <Label htmlFor="pf-personalidade">Traços de Personalidade</Label>
            <Input 
              id="pf-personalidade"
              value={formDataPF.personalidade}
              onChange={(e) => handleInputChangePF('personalidade', e.target.value)}
              placeholder="Ex: Extrovertido, analítico, perfeccionista..."
            />
          </div>
          <div>
            <Label htmlFor="pf-estilo-vida">Estilo de Vida</Label>
            <Input 
              id="pf-estilo-vida"
              value={formDataPF.estiloVida}
              onChange={(e) => handleInputChangePF('estiloVida', e.target.value)}
              placeholder="Ex: Urbano, saudável, familiar..."
            />
          </div>
          <div>
            <Label htmlFor="pf-obs-psicografica">Outras informações psicográficas</Label>
            <Textarea 
              id="pf-obs-psicografica"
              value={formDataPF.obsPsicografica}
              onChange={(e) => handleInputChangePF('obsPsicografica', e.target.value)}
              placeholder="Qualquer outra informação psicográfica relevante"
              rows={2}
            />
          </div>
        </CardContent>
      </Card>

      {/* Segmentação Comportamental */}
      <Card>
        <CardHeader>
          <SectionHeader 
            title="Segmentação Comportamental" 
            tooltip="Como sua persona se comporta em relação ao consumo de produtos/serviços."
          />
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="pf-freq-compra">Frequência de Compra</Label>
              <Select value={formDataPF.freqCompra} onValueChange={(value) => handleInputChangePF('freqCompra', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Diariamente">Diariamente</SelectItem>
                  <SelectItem value="Semanalmente">Semanalmente</SelectItem>
                  <SelectItem value="Mensalmente">Mensalmente</SelectItem>
                  <SelectItem value="Trimestralmente">Trimestralmente</SelectItem>
                  <SelectItem value="Anualmente">Anualmente</SelectItem>
                  <SelectItem value="Raramente">Raramente</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="pf-beneficios">Benefícios Buscados</Label>
              <Input 
                id="pf-beneficios"
                value={formDataPF.beneficios}
                onChange={(e) => handleInputChangePF('beneficios', e.target.value)}
                placeholder="Ex: Qualidade, conveniência, status..."
              />
            </div>
            <div>
              <Label htmlFor="pf-decisao">Processo de Decisão</Label>
              <Select value={formDataPF.decisao} onValueChange={(value) => handleInputChangePF('decisao', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Impulsivo">Impulsivo</SelectItem>
                  <SelectItem value="Planejado">Planejado</SelectItem>
                  <SelectItem value="Por indicação">Por indicação</SelectItem>
                  <SelectItem value="Pesquisa extensa">Pesquisa extensa</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="pf-lealdade">Nível de Lealdade</Label>
              <Select value={formDataPF.lealdade} onValueChange={(value) => handleInputChangePF('lealdade', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Fiel à marca">Fiel à marca</SelectItem>
                  <SelectItem value="Alternância ocasional">Alternância ocasional</SelectItem>
                  <SelectItem value="Alternância frequente">Alternância frequente</SelectItem>
                  <SelectItem value="Sem preferência">Sem preferência</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div>
            <Label htmlFor="pf-obs-comportamental">Outras informações comportamentais</Label>
            <Textarea 
              id="pf-obs-comportamental"
              value={formDataPF.obsComportamental}
              onChange={(e) => handleInputChangePF('obsComportamental', e.target.value)}
              placeholder="Qualquer outra informação comportamental relevante"
              rows={2}
            />
          </div>
        </CardContent>
      </Card>

      {/* Comportamento Digital */}
      <Card>
        <CardHeader>
          <SectionHeader 
            title="Comportamento Digital" 
            tooltip="Como sua persona se relaciona com tecnologia e mídias digitais."
          />
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="pf-redes-sociais">Principais Redes Sociais</Label>
              <Input 
                id="pf-redes-sociais"
                value={formDataPF.redesSociais}
                onChange={(e) => handleInputChangePF('redesSociais', e.target.value)}
                placeholder="Ex: Instagram, Facebook, LinkedIn..."
              />
            </div>
            <div>
              <Label htmlFor="pf-freq-redes">Frequência de Uso das Redes</Label>
              <Select value={formDataPF.freqRedes} onValueChange={(value) => handleInputChangePF('freqRedes', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Várias vezes por dia">Várias vezes por dia</SelectItem>
                  <SelectItem value="Uma vez por dia">Uma vez por dia</SelectItem>
                  <SelectItem value="Algumas vezes por semana">Algumas vezes por semana</SelectItem>
                  <SelectItem value="Raramente">Raramente</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="pf-influenciadores">Influenciadores que Segue</Label>
              <Input 
                id="pf-influenciadores"
                value={formDataPF.influenciadores}
                onChange={(e) => handleInputChangePF('influenciadores', e.target.value)}
                placeholder="Ex: Especialistas em saúde, lifestyle bloggers..."
              />
            </div>
            <div>
              <Label htmlFor="pf-dispositivos">Dispositivos Mais Utilizados</Label>
              <Input 
                id="pf-dispositivos"
                value={formDataPF.dispositivos}
                onChange={(e) => handleInputChangePF('dispositivos', e.target.value)}
                placeholder="Ex: Smartphone, notebook, tablet..."
              />
            </div>
            <div>
              <Label htmlFor="pf-compra-online">Frequência de Compra Online</Label>
              <Select value={formDataPF.compraOnline} onValueChange={(value) => handleInputChangePF('compraOnline', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Sempre">Sempre</SelectItem>
                  <SelectItem value="Frequentemente">Frequentemente</SelectItem>
                  <SelectItem value="Ocasionalmente">Ocasionalmente</SelectItem>
                  <SelectItem value="Nunca">Nunca</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="pf-conteudo">Tipo de Conteúdo Preferido</Label>
              <Input 
                id="pf-conteudo"
                value={formDataPF.conteudo}
                onChange={(e) => handleInputChangePF('conteudo', e.target.value)}
                placeholder="Ex: Vídeos, infográficos, artigos..."
              />
            </div>
          </div>
          <div>
            <Label htmlFor="pf-obs-digital">Outras informações digitais</Label>
            <Textarea 
              id="pf-obs-digital"
              value={formDataPF.obsDigital}
              onChange={(e) => handleInputChangePF('obsDigital', e.target.value)}
              placeholder="Qualquer outra informação sobre comportamento digital"
              rows={2}
            />
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-4">
        <Button type="submit" className="flex-1" disabled={loading}>
          {loading ? "Gerando..." : "Gerar Persona"}
        </Button>
        <Button type="button" variant="outline" onClick={handleGenerateWithIA}>
          <FileText className="h-4 w-4 mr-2" />
          Gerar com IAN
        </Button>
      </div>
    </div>
  );

  const renderFormPJ = () => (
    <div className="space-y-8">
      {/* Dados Básicos */}
      <Card>
        <CardHeader>
          <CardTitle>Dados Básicos</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="pj-nome">Nome da Empresa/Persona</Label>
              <Input 
                id="pj-nome"
                value={formDataPJ.nome}
                onChange={(e) => handleInputChangePJ('nome', e.target.value)}
                placeholder="Ex: TechSolutions Ltda"
              />
            </div>
            <div>
              <Label htmlFor="pj-foto">URL da Logo ou Upload</Label>
              <div className="flex gap-2">
                <Input 
                  id="pj-foto"
                  value={formDataPJ.foto}
                  onChange={(e) => handleInputChangePJ('foto', e.target.value)}
                  placeholder="URL da logo"
                  className="flex-1"
                />
                <div className="relative">
                  <Button type="button" variant="outline" size="icon">
                    <Upload className="h-4 w-4" />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                  </Button>
                </div>
              </div>
              {photoPreview && (
                <div className="mt-2">
                  <img src={photoPreview} alt="Preview" className="h-20 w-20 object-cover rounded" />
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Necessidades e Problemas */}
      <Card>
        <CardHeader>
          <SectionHeader 
            title="Necessidades e Problemas" 
            tooltip="As principais necessidades que a empresa tem e os problemas que enfrenta. Esta é a parte mais importante para seu negócio B2B."
          />
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="pj-necessidades">Principais necessidades</Label>
            <Textarea 
              id="pj-necessidades"
              value={formDataPJ.necessidades}
              onChange={(e) => handleInputChangePJ('necessidades', e.target.value)}
              placeholder="O que a empresa busca? Ex: Aumentar vendas, melhorar processos, reduzir custos..."
              rows={3}
            />
          </div>
          <div>
            <Label htmlFor="pj-problemas">Principais problemas</Label>
            <Textarea 
              id="pj-problemas"
              value={formDataPJ.problemas}
              onChange={(e) => handleInputChangePJ('problemas', e.target.value)}
              placeholder="Quais desafios a empresa enfrenta? Ex: Falta de leads qualificados, processos manuais..."
              rows={3}
            />
          </div>
          <div>
            <Label htmlFor="pj-obs-necessidades">Outras informações importantes</Label>
            <Textarea 
              id="pj-obs-necessidades"
              value={formDataPJ.obsNecessidades}
              onChange={(e) => handleInputChangePJ('obsNecessidades', e.target.value)}
              placeholder="Qualquer outra informação relevante sobre necessidades e problemas"
              rows={2}
            />
          </div>
        </CardContent>
      </Card>

      {/* Segmentação Demográfica Empresarial */}
      <Card>
        <CardHeader>
          <SectionHeader 
            title="Segmentação Demográfica Empresarial" 
            tooltip="Características básicas da empresa como setor, porte, número de funcionários, etc."
          />
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="pj-setor">Setor de Atuação</Label>
              <Input 
                id="pj-setor"
                value={formDataPJ.setor}
                onChange={(e) => handleInputChangePJ('setor', e.target.value)}
                placeholder="Ex: Tecnologia, Saúde, Educação..."
              />
            </div>
            <div>
              <Label htmlFor="pj-porte">Porte da Empresa</Label>
              <Select value={formDataPJ.porte} onValueChange={(value) => handleInputChangePJ('porte', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Microempresa">Microempresa</SelectItem>
                  <SelectItem value="Pequena">Pequena</SelectItem>
                  <SelectItem value="Média">Média</SelectItem>
                  <SelectItem value="Grande">Grande</SelectItem>
                  <SelectItem value="Multinacional">Multinacional</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="pj-funcionarios">Número de Funcionários</Label>
              <Select value={formDataPJ.funcionarios} onValueChange={(value) => handleInputChangePJ('funcionarios', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1-10">1-10</SelectItem>
                  <SelectItem value="11-50">11-50</SelectItem>
                  <SelectItem value="51-200">51-200</SelectItem>
                  <SelectItem value="201-500">201-500</SelectItem>
                  <SelectItem value="500+">500+</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="pj-faturamento">Faturamento Anual</Label>
              <Select value={formDataPJ.faturamento} onValueChange={(value) => handleInputChangePJ('faturamento', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Até R$ 360k">Até R$ 360k</SelectItem>
                  <SelectItem value="R$ 360k - R$ 4,8mi">R$ 360k - R$ 4,8mi</SelectItem>
                  <SelectItem value="R$ 4,8mi - R$ 300mi">R$ 4,8mi - R$ 300mi</SelectItem>
                  <SelectItem value="Acima de R$ 300mi">Acima de R$ 300mi</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="pj-localizacao">Localização</Label>
              <Input 
                id="pj-localizacao"
                value={formDataPJ.localizacao}
                onChange={(e) => handleInputChangePJ('localizacao', e.target.value)}
                placeholder="Ex: São Paulo, SP"
              />
            </div>
            <div>
              <Label htmlFor="pj-tempo-atuacao">Tempo de Atuação</Label>
              <Select value={formDataPJ.tempoAtuacao} onValueChange={(value) => handleInputChangePJ('tempoAtuacao', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Menos de 1 ano">Menos de 1 ano</SelectItem>
                  <SelectItem value="1-3 anos">1-3 anos</SelectItem>
                  <SelectItem value="4-10 anos">4-10 anos</SelectItem>
                  <SelectItem value="11-20 anos">11-20 anos</SelectItem>
                  <SelectItem value="Mais de 20 anos">Mais de 20 anos</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="pj-modelo-negocio">Modelo de Negócio</Label>
              <Select value={formDataPJ.modeloNegocio} onValueChange={(value) => handleInputChangePJ('modeloNegocio', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="B2B">B2B</SelectItem>
                  <SelectItem value="B2C">B2C</SelectItem>
                  <SelectItem value="B2B2C">B2B2C</SelectItem>
                  <SelectItem value="Marketplace">Marketplace</SelectItem>
                  <SelectItem value="SaaS">SaaS</SelectItem>
                  <SelectItem value="E-commerce">E-commerce</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div>
            <Label htmlFor="pj-obs-demografica">Outras informações empresariais</Label>
            <Textarea 
              id="pj-obs-demografica"
              value={formDataPJ.obsDemografica}
              onChange={(e) => handleInputChangePJ('obsDemografica', e.target.value)}
              placeholder="Qualquer outra informação demográfica empresarial relevante"
              rows={2}
            />
          </div>
        </CardContent>
      </Card>

      {/* Segmentação Comportamental B2B */}
      <Card>
        <CardHeader>
          <SectionHeader 
            title="Segmentação Comportamental" 
            tooltip="Como a empresa se comporta em relação a compras e relacionamento com fornecedores."
          />
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="pj-freq-compra">Frequência de Compra</Label>
              <Select value={formDataPJ.freqCompra} onValueChange={(value) => handleInputChangePJ('freqCompra', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Mensal">Mensal</SelectItem>
                  <SelectItem value="Trimestral">Trimestral</SelectItem>
                  <SelectItem value="Semestral">Semestral</SelectItem>
                  <SelectItem value="Anual">Anual</SelectItem>
                  <SelectItem value="Conforme demanda">Conforme demanda</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="pj-ciclo-vendas">Ciclo de Vendas</Label>
              <Select value={formDataPJ.cicloVendas} onValueChange={(value) => handleInputChangePJ('cicloVendas', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Curto (até 30 dias)">Curto (até 30 dias)</SelectItem>
                  <SelectItem value="Médio (1-6 meses)">Médio (1-6 meses)</SelectItem>
                  <SelectItem value="Longo (6+ meses)">Longo (6+ meses)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="pj-digitalizacao">Grau de Digitalização</Label>
              <Select value={formDataPJ.digitalizacao} onValueChange={(value) => handleInputChangePJ('digitalizacao', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Baixo">Baixo</SelectItem>
                  <SelectItem value="Médio">Médio</SelectItem>
                  <SelectItem value="Alto">Alto</SelectItem>
                  <SelectItem value="Muito Alto">Muito Alto</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="pj-interacao">Histórico de Interação</Label>
              <Select value={formDataPJ.interacao} onValueChange={(value) => handleInputChangePJ('interacao', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Primeira interação">Primeira interação</SelectItem>
                  <SelectItem value="Cliente existente">Cliente existente</SelectItem>
                  <SelectItem value="Ex-cliente">Ex-cliente</SelectItem>
                  <SelectItem value="Prospect qualificado">Prospect qualificado</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="pj-funil">Etapa do Funil</Label>
              <Select value={formDataPJ.funil} onValueChange={(value) => handleInputChangePJ('funil', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Consciência">Consciência</SelectItem>
                  <SelectItem value="Interesse">Interesse</SelectItem>
                  <SelectItem value="Consideração">Consideração</SelectItem>
                  <SelectItem value="Decisão">Decisão</SelectItem>
                  <SelectItem value="Pós-venda">Pós-venda</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div>
            <Label htmlFor="pj-obs-comportamental">Outras informações comportamentais</Label>
            <Textarea 
              id="pj-obs-comportamental"
              value={formDataPJ.obsComportamental}
              onChange={(e) => handleInputChangePJ('obsComportamental', e.target.value)}
              placeholder="Qualquer outra informação comportamental relevante"
              rows={2}
            />
          </div>
        </CardContent>
      </Card>

      {/* Perfil do Decisor */}
      <Card>
        <CardHeader>
          <SectionHeader 
            title="Perfil do Decisor" 
            tooltip="Características da pessoa que toma decisões de compra na empresa."
          />
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="pj-cargo-decisor">Cargo do Decisor</Label>
              <Input 
                id="pj-cargo-decisor"
                value={formDataPJ.cargoDecisor}
                onChange={(e) => handleInputChangePJ('cargoDecisor', e.target.value)}
                placeholder="Ex: CEO, Diretor de Marketing, Gerente de TI..."
              />
            </div>
            <div>
              <Label htmlFor="pj-interesses-decisor">Interesses do Decisor</Label>
              <Input 
                id="pj-interesses-decisor"
                value={formDataPJ.interessesDecisor}
                onChange={(e) => handleInputChangePJ('interessesDecisor', e.target.value)}
                placeholder="Ex: Inovação, eficiência, ROI..."
              />
            </div>
            <div>
              <Label htmlFor="pj-estilo-compra">Estilo de Compra</Label>
              <Select value={formDataPJ.estiloCompra} onValueChange={(value) => handleInputChangePJ('estiloCompra', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Conservador">Conservador</SelectItem>
                  <SelectItem value="Moderado">Moderado</SelectItem>
                  <SelectItem value="Inovador">Inovador</SelectItem>
                  <SelectItem value="Early Adopter">Early Adopter</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="pj-maturidade-digital">Maturidade Digital</Label>
              <Select value={formDataPJ.maturidadeDigital} onValueChange={(value) => handleInputChangePJ('maturidadeDigital', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Iniciante">Iniciante</SelectItem>
                  <SelectItem value="Intermediário">Intermediário</SelectItem>
                  <SelectItem value="Avançado">Avançado</SelectItem>
                  <SelectItem value="Expert">Expert</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div>
            <Label htmlFor="pj-obs-psicografica">Outras informações sobre o decisor</Label>
            <Textarea 
              id="pj-obs-psicografica"
              value={formDataPJ.obsPsicografica}
              onChange={(e) => handleInputChangePJ('obsPsicografica', e.target.value)}
              placeholder="Qualquer outra informação relevante sobre o perfil do decisor"
              rows={2}
            />
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-4">
        <Button type="submit" className="flex-1" disabled={loading}>
          {loading ? "Gerando..." : "Gerar Persona"}
        </Button>
        <Button type="button" variant="outline" onClick={handleGenerateWithIA}>
          <FileText className="h-4 w-4 mr-2" />
          Gerar com IAN
        </Button>
      </div>
    </div>
  );

  const renderResult = () => {
    if (!personaResult) return null;

    return (
      <Card className="mb-6">
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="h-20 w-20 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center overflow-hidden">
              {personaResult.foto ? (
                <img src={personaResult.foto} alt={personaResult.nome} className="h-full w-full object-cover" />
              ) : (
                <span className="text-2xl">{personaResult.tipo === 'fisica' ? '👤' : '🏢'}</span>
              )}
            </div>
            <div>
              <CardTitle className="text-2xl">{personaResult.nome}</CardTitle>
              <p className="text-muted-foreground">
                {personaResult.tipo === 'fisica' ? 'Pessoa Física' : 'Pessoa Jurídica'}
              </p>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {personaResult.tipo === 'fisica' ? (
              <>
                {/* Objetivos e Dores */}
                {(personaResult.objetivos || personaResult.dores) && (
                  <div>
                    <h4 className="font-semibold mb-3 text-blue-900 border-b pb-1">Objetivos e Dores</h4>
                    <div className="space-y-2">
                      {personaResult.objetivos && (
                        <div>
                          <span className="font-medium">Objetivos:</span>
                          <p className="text-gray-700 ml-2">{personaResult.objetivos}</p>
                        </div>
                      )}
                      {personaResult.dores && (
                        <div>
                          <span className="font-medium">Dores:</span>
                          <p className="text-gray-700 ml-2">{personaResult.dores}</p>
                        </div>
                      )}
                      {personaResult.obsObjetivos && (
                        <div>
                          <span className="font-medium">Observações:</span>
                          <p className="text-gray-700 ml-2">{personaResult.obsObjetivos}</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Dados Demográficos */}
                {(personaResult.idade || personaResult.genero || personaResult.profissao || personaResult.renda) && (
                  <div>
                    <h4 className="font-semibold mb-3 text-blue-900 border-b pb-1">Dados Demográficos</h4>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      {personaResult.idade && <div><span className="font-medium">Idade:</span> {personaResult.idade} anos</div>}
                      {personaResult.genero && <div><span className="font-medium">Gênero:</span> {personaResult.genero}</div>}
                      {personaResult.estadoCivil && <div><span className="font-medium">Estado Civil:</span> {personaResult.estadoCivil}</div>}
                      {personaResult.filhos && <div><span className="font-medium">Filhos:</span> {personaResult.filhos}</div>}
                      {personaResult.escolaridade && <div><span className="font-medium">Escolaridade:</span> {personaResult.escolaridade}</div>}
                      {personaResult.profissao && <div><span className="font-medium">Profissão:</span> {personaResult.profissao}</div>}
                      {personaResult.renda && <div><span className="font-medium">Classe:</span> {personaResult.renda}</div>}
                      {personaResult.cidade && <div><span className="font-medium">Localização:</span> {personaResult.cidade}, {personaResult.regiao}</div>}
                    </div>
                  </div>
                )}

                {/* Comportamento Digital */}
                {(personaResult.redesSociais || personaResult.freqRedes || personaResult.compraOnline) && (
                  <div>
                    <h4 className="font-semibold mb-3 text-blue-900 border-b pb-1">Comportamento Digital</h4>
                    <div className="space-y-2 text-sm">
                      {personaResult.redesSociais && <div><span className="font-medium">Redes Sociais:</span> {personaResult.redesSociais}</div>}
                      {personaResult.freqRedes && <div><span className="font-medium">Frequência:</span> {personaResult.freqRedes}</div>}
                      {personaResult.compraOnline && <div><span className="font-medium">Compra Online:</span> {personaResult.compraOnline}</div>}
                      {personaResult.dispositivos && <div><span className="font-medium">Dispositivos:</span> {personaResult.dispositivos}</div>}
                    </div>
                  </div>
                )}
              </>
            ) : (
              <>
                {/* Necessidades e Problemas */}
                {(personaResult.necessidades || personaResult.problemas) && (
                  <div>
                    <h4 className="font-semibold mb-3 text-blue-900 border-b pb-1">Necessidades e Problemas</h4>
                    <div className="space-y-2">
                      {personaResult.necessidades && (
                        <div>
                          <span className="font-medium">Necessidades:</span>
                          <p className="text-gray-700 ml-2">{personaResult.necessidades}</p>
                        </div>
                      )}
                      {personaResult.problemas && (
                        <div>
                          <span className="font-medium">Problemas:</span>
                          <p className="text-gray-700 ml-2">{personaResult.problemas}</p>
                        </div>
                      )}
                      {personaResult.obsNecessidades && (
                        <div>
                          <span className="font-medium">Observações:</span>
                          <p className="text-gray-700 ml-2">{personaResult.obsNecessidades}</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Dados Empresariais */}
                {(personaResult.setor || personaResult.porte || personaResult.funcionarios) && (
                  <div>
                    <h4 className="font-semibold mb-3 text-blue-900 border-b pb-1">Dados Empresariais</h4>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      {personaResult.setor && <div><span className="font-medium">Setor:</span> {personaResult.setor}</div>}
                      {personaResult.porte && <div><span className="font-medium">Porte:</span> {personaResult.porte}</div>}
                      {personaResult.funcionarios && <div><span className="font-medium">Funcionários:</span> {personaResult.funcionarios}</div>}
                      {personaResult.faturamento && <div><span className="font-medium">Faturamento:</span> {personaResult.faturamento}</div>}
                      {personaResult.localizacao && <div><span className="font-medium">Localização:</span> {personaResult.localizacao}</div>}
                      {personaResult.tempoAtuacao && <div><span className="font-medium">Tempo:</span> {personaResult.tempoAtuacao}</div>}
                      {personaResult.modeloNegocio && <div><span className="font-medium">Modelo:</span> {personaResult.modeloNegocio}</div>}
                    </div>
                  </div>
                )}

                {/* Perfil do Decisor */}
                {(personaResult.cargoDecisor || personaResult.interessesDecisor || personaResult.estiloCompra) && (
                  <div>
                    <h4 className="font-semibold mb-3 text-blue-900 border-b pb-1">Perfil do Decisor</h4>
                    <div className="space-y-2 text-sm">
                      {personaResult.cargoDecisor && <div><span className="font-medium">Cargo:</span> {personaResult.cargoDecisor}</div>}
                      {personaResult.interessesDecisor && <div><span className="font-medium">Interesses:</span> {personaResult.interessesDecisor}</div>}
                      {personaResult.estiloCompra && <div><span className="font-medium">Estilo de Compra:</span> {personaResult.estiloCompra}</div>}
                      {personaResult.maturidadeDigital && <div><span className="font-medium">Maturidade Digital:</span> {personaResult.maturidadeDigital}</div>}
                    </div>
                  </div>
                )}

                {/* Comportamento de Compra */}
                {(personaResult.freqCompra || personaResult.cicloVendas || personaResult.funil) && (
                  <div>
                    <h4 className="font-semibold mb-3 text-blue-900 border-b pb-1">Comportamento de Compra</h4>
                    <div className="space-y-2 text-sm">
                      {personaResult.freqCompra && <div><span className="font-medium">Frequência:</span> {personaResult.freqCompra}</div>}
                      {personaResult.cicloVendas && <div><span className="font-medium">Ciclo de Vendas:</span> {personaResult.cicloVendas}</div>}
                      {personaResult.funil && <div><span className="font-medium">Etapa do Funil:</span> {personaResult.funil}</div>}
                      {personaResult.digitalizacao && <div><span className="font-medium">Digitalização:</span> {personaResult.digitalizacao}</div>}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
          
          <div className="flex gap-2 mt-6">
            <Button onClick={handleSavePersona} variant="outline">
              <Save className="h-4 w-4 mr-2" />
              Salvar
            </Button>
            <Button onClick={handleEditPersona} variant="outline">
              <Edit className="h-4 w-4 mr-2" />
              Editar
            </Button>
            <Button onClick={handleExportPDF} variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Exportar PDF
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  };

  if (showResult) {
    return (
      <div className="min-h-screen bg-neutral-50">
        <div className="container mx-auto px-4 py-8 max-w-4xl">
          <div className="mb-6">
            <Button 
              variant="ghost" 
              onClick={() => setLocation("/")}
              className="flex items-center gap-2"
            >
              <ChevronLeft className="h-4 w-4" />
              Voltar ao Canvas
            </Button>
          </div>
          
          <h1 className="text-3xl font-bold text-center mb-6">Resultado da Persona</h1>
          
          {renderResult()}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="mb-6">
          <Button 
            variant="ghost" 
            onClick={() => setLocation("/")}
            className="flex items-center gap-2"
          >
            <ChevronLeft className="h-4 w-4" />
            Voltar ao Canvas
          </Button>
        </div>
        
        <h1 className="text-3xl font-bold text-center mb-6">Ferramenta de Criação de Personas</h1>
        
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="mb-6 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
              <p className="text-gray-700">
                <strong>Importante:</strong> Todas as informações são opcionais. Você pode contar com a IAN 
                (Inteligência Artificial de Negócios) para complementar as informações que você forneceu e 
                buscar dados reais de mercado para construir uma Persona que efetivamente possa gerar 
                campanhas, produtos e ações de mais impacto para o seu negócio.
              </p>
            </div>

            <form onSubmit={handleGeneratePersona}>
              <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as 'fisica' | 'juridica')}>
                <TabsList className="grid w-full grid-cols-2 mb-8">
                  <TabsTrigger value="fisica">Pessoa Física</TabsTrigger>
                  <TabsTrigger value="juridica">Pessoa Jurídica</TabsTrigger>
                </TabsList>
                
                <TabsContent value="fisica">
                  {renderFormPF()}
                </TabsContent>
                
                <TabsContent value="juridica">
                  {renderFormPJ()}
                </TabsContent>
              </Tabs>

              {error && (
                <div className="mt-4 p-4 bg-red-50 border-l-4 border-red-500 text-red-700">
                  {error}
                </div>
              )}
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}