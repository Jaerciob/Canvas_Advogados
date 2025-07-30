import OpenAI from 'openai';
import { fileTypeFromBuffer } from 'file-type';
import fs from 'fs';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';

// o modelo mais recente da OpenAI é "gpt-4o" que foi lançado em 13 de maio de 2024. não altere isso a menos que explicitamente solicitado pelo usuário
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export interface ImageGenerationOptions {
  prompt: string;
  style?: string;
  palette?: string;
  dimensions?: string;
  n?: number;
}

export interface GeneratedImage {
  url: string;
  localPath: string;
  filename: string;
}

export class QwenImageService {
  private readonly IMAGE_DIR = path.join(process.cwd(), 'public/templates/generated');
  
  constructor() {
    // Garante que o diretório de imagens existe
    if (!fs.existsSync(this.IMAGE_DIR)) {
      fs.mkdirSync(this.IMAGE_DIR, { recursive: true });
    }
  }
  
  /**
   * Gera uma imagem usando o modelo DALL-E 3 da OpenAI (substituindo Qwen)
   */
  async generateImage(options: ImageGenerationOptions): Promise<GeneratedImage> {
    const { prompt, style = 'natural', palette = 'vibrant', dimensions = '1024x1024', n = 1 } = options;
    
    // Constrói um prompt melhorado com base nos parâmetros adicionais
    const enhancedPrompt = this.buildEnhancedPrompt(prompt, style, palette, dimensions);
    
    try {
      // Chama a API da OpenAI para gerar a imagem
      const sizeValue = this.convertDimensionsToOpenAIFormat(dimensions);
      // Garante que o valor de size está dentro dos permitidos
      const allowedSizes = ["auto", "1024x1024", "1536x1024", "1024x1536", "256x256", "512x512", "1792x1024", "1024x1792"] as const;
      type AllowedSize = typeof allowedSizes[number];
      const safeSize: AllowedSize = allowedSizes.includes(sizeValue as AllowedSize) ? (sizeValue as AllowedSize) : "1024x1024";
      const response = await openai.images.generate({
        model: "dall-e-3", // Usamos DALL-E 3 como substituto para o Qwen
        prompt: enhancedPrompt,
        n,
        size: safeSize,
        quality: "standard",
        response_format: "url",
      });
      // Baixa a imagem e salva localmente
      const imageUrl = response.data && response.data[0] && response.data[0].url ? response.data[0].url as string : "";
      if (!imageUrl) throw new Error("A resposta da OpenAI não retornou uma URL de imagem válida.");
      const localImage = await this.downloadImage(imageUrl);
      return {
        url: imageUrl,
        localPath: localImage.path,
        filename: localImage.filename
      };
    } catch (error) {
      console.error('Erro ao gerar imagem com a IA:', error);
      throw new Error(`Falha ao gerar imagem: ${(error as Error).message}`);
    }
  }
  
  /**
   * Constrói um prompt melhorado com base nas opções selecionadas
   */
  private buildEnhancedPrompt(basePrompt: string, style: string, palette: string, dimensions: string): string {
    let styleDescription = '';
    let paletteDescription = '';
    
    // Mapeia os estilos para descrições detalhadas
    switch (style) {
      case 'fotografico':
        styleDescription = 'com um estilo fotográfico realista, alta resolução e detalhado';
        break;
      case 'ilustrativo':
        styleDescription = 'com um estilo de ilustração artística, textura rica e detalhes expressivos';
        break;
      case 'minimalista':
        styleDescription = 'com um estilo minimalista, limpo, com poucos elementos e muito espaço negativo';
        break;
      case '3d':
        styleDescription = 'com um estilo de render 3D, textura suave, iluminação volumétrica e sombras realistas';
        break;
      case 'aquarela':
        styleDescription = 'com um estilo de pintura em aquarela, cores suaves e texturas fluidas';
        break;
      case 'cartoon':
        styleDescription = 'com um estilo de ilustração em cartoon, cores vibrantes e linhas definidas';
        break;
      default:
        styleDescription = 'com aspecto natural e profissional';
    }
    
    // Mapeia as paletas para descrições de cores
    switch (palette) {
      case 'vibrante':
        paletteDescription = 'usando cores vibrantes e contrastantes';
        break;
      case 'pastel':
        paletteDescription = 'usando uma paleta de cores pastel suaves e delicadas';
        break;
      case 'monocromatico':
        paletteDescription = 'usando uma paleta monocromática em tons de cinza';
        break;
      case 'terrosos':
        paletteDescription = 'usando tons terrosos, marrons, verdes e ocres naturais';
        break;
      case 'preto_e_branco':
        paletteDescription = 'usando preto e branco de alto contraste';
        break;
      case 'brand':
        paletteDescription = 'usando cores corporativas próprias para a identidade visual da marca';
        break;
      default:
        paletteDescription = 'com equilíbrio de cores harmonioso';
    }
    
    // Adiciona informações de proporção baseadas nas dimensões
    let proportionInfo = '';
    if (dimensions.includes('x')) {
      const [width, height] = dimensions.split('x').map(Number);
      if (width === height) {
        proportionInfo = 'em formato quadrado';
      } else if (width > height) {
        proportionInfo = 'em formato paisagem (horizontal)';
      } else {
        proportionInfo = 'em formato retrato (vertical)';
      }
    }
    
    // Constrói o prompt final
    return `${basePrompt}, ${styleDescription}, ${paletteDescription}, ${proportionInfo}. Imagem adequada para uso em redes sociais, alta qualidade, sem texto sobreposto.`;
  }
  
  /**
   * Converte dimensões personalizadas para os formatos aceitos pela OpenAI
   */
  private convertDimensionsToOpenAIFormat(dimensions: string): string {
    const standardSizes = ['1024x1024', '1024x1792', '1792x1024'];
    
    // Verifica se é um formato de proporção como "1:1", "4:5", etc.
    if (dimensions.includes(':')) {
      const [width, height] = dimensions.split(':').map(Number);
      const ratio = width / height;
      
      if (ratio === 1) { // 1:1 (quadrado)
        return '1024x1024';
      } else if (ratio === 0.8) { // 4:5 (retrato Instagram)
        return '1024x1792';
      } else if (ratio === 1.78) { // 16:9 (paisagem)
        return '1792x1024';
      } else if (ratio === 0.5625) { // 9:16 (Stories)
        return '1024x1792';
      } else {
        // Fallback para a proporção mais próxima
        if (ratio >= 0.9 && ratio <= 1.1) {
          return '1024x1024'; // Proporção próxima ao quadrado
        } else if (ratio < 0.9) {
          return '1024x1792'; // Retrato/vertical
        } else {
          return '1792x1024'; // Paisagem/horizontal
        }
      }
    }
    
    // Verifica se as dimensões já estão em um formato padrão da OpenAI (NxN)
    if (standardSizes.includes(dimensions)) {
      return dimensions as "1024x1024" | "1024x1792" | "1792x1024";
    }
    
    // Caso seja formato NxN, mas não padrão
    const [width, height] = dimensions.split('x').map(Number);
    const ratio = width / height;
    
    if (ratio >= 0.9 && ratio <= 1.1) {
      return '1024x1024'; // Proporção quadrada
    } else if (ratio < 0.9) {
      return '1024x1792'; // Retrato/vertical
    } else {
      return '1792x1024'; // Paisagem/horizontal
    }
  }
  
  /**
   * Baixa uma imagem de uma URL e salva localmente
   */
  private async downloadImage(url: string): Promise<{ path: string; filename: string }> {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Failed to download image: ${response.status} ${response.statusText}`);
      }
      
      const buffer = await response.arrayBuffer();
      const type = await fileTypeFromBuffer(Buffer.from(buffer));
      const ext = type?.ext || 'jpg';
      
      const filename = `ai-generated-${uuidv4()}.${ext}`;
      const filePath = path.join(this.IMAGE_DIR, filename);
      
      fs.writeFileSync(filePath, Buffer.from(buffer));
      
      // Retorna o caminho relativo para acesso via web
      return {
        path: `/templates/generated/${filename}`,
        filename
      };
    } catch (error) {
      console.error('Erro ao baixar imagem:', error);
      throw new Error(`Falha ao baixar imagem: ${(error as Error).message}`);
    }
  }
}
