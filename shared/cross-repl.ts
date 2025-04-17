/**
 * Serviço para comunicação entre Repls
 * Permite que dois aplicativos Replit possam se comunicar
 * sem necessidade de nova autenticação do usuário
 */

interface CrossReplOptions {
  targetReplUrl: string;
  apiKey?: string;
}

interface CrossReplRequest {
  url: string;
  method: 'GET' | 'POST';
  headers: Record<string, string>;
  body?: any;
}

export class CrossReplService {
  private targetUrl: string;
  private apiKey?: string;
  private authToken?: string;

  constructor(options: CrossReplOptions) {
    this.targetUrl = options.targetReplUrl.replace(/\/$/, ''); // Remove trailing slash if present
    this.apiKey = options.apiKey;
  }

  /**
   * Define o token de autenticação para ser usado nas requisições
   * Deve ser chamado após o login do usuário
   */
  setAuthToken(token: string) {
    this.authToken = token;
  }

  /**
   * Obtém o token de autenticação atual
   */
  getAuthToken(): string | undefined {
    return this.authToken;
  }

  /**
   * Envia dados para o outro Repl via POST
   */
  async sendData(endpoint: string, data: any) {
    const url = `${this.targetUrl}${endpoint}`;
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    // Adiciona ApiKey ou Token de autenticação, se disponível
    if (this.apiKey) {
      headers['X-API-Key'] = this.apiKey;
    }
    if (this.authToken) {
      headers['Authorization'] = `Bearer ${this.authToken}`;
    }

    const request: CrossReplRequest = {
      url,
      method: 'POST',
      headers,
      body: JSON.stringify(data)
    };

    return this.executeRequest(request);
  }

  /**
   * Obtém dados do outro Repl via GET
   */
  async getData(endpoint: string) {
    const url = `${this.targetUrl}${endpoint}`;
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    // Adiciona ApiKey ou Token de autenticação, se disponível
    if (this.apiKey) {
      headers['X-API-Key'] = this.apiKey;
    }
    if (this.authToken) {
      headers['Authorization'] = `Bearer ${this.authToken}`;
    }

    const request: CrossReplRequest = {
      url,
      method: 'GET',
      headers
    };

    return this.executeRequest(request);
  }

  /**
   * Executa uma requisição HTTP para o outro Repl
   */
  private async executeRequest(request: CrossReplRequest) {
    try {
      const fetchOptions: RequestInit = {
        method: request.method,
        headers: request.headers,
        credentials: 'include'
      };

      if (request.body) {
        fetchOptions.body = request.body;
      }

      const response = await fetch(request.url, fetchOptions);
      
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Erro na requisição: ${response.status} - ${errorText}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Erro na comunicação com o outro Repl:', error);
      throw error;
    }
  }

  /**
   * Abre uma visualização do perfil no xGram em um modal ou iframe
   * ao invés de abrir em uma nova aba
   */
  async openProfileView(profile: string) {
    try {
      // Usar o endpoint de conteúdo principal do xGram
      // Esse endpoint deve retornar dados estruturados no formato que o modal espera
      
      // Para depuração - imprime a URL completa
      console.log('Tentando acessar URL:', `${this.targetUrl}/api/content/${profile}`);
      
      // No xGram, o endpoint deve ser algo como /api/content/[tipo_de_conteudo]
      const profileData = await this.getData(`/api/content/${profile}`);
      
      if (!profileData) {
        throw new Error('Não foi possível carregar os dados do perfil');
      }
      
      // Se chegarmos aqui, os dados foram carregados com sucesso
      return profileData;
    } catch (error) {
      console.error('Erro ao abrir visualização do perfil:', error);
      throw error;
    }
  }
}