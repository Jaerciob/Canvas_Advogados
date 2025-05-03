// Declaração de módulo para dashscope
declare module 'dashscope' {
  export const payload: (url: string, data: any, apiKey?: string) => Promise<any>;
  export const chat: (data: {
    messages: Array<{role: string, content: string}>,
    history?: Array<any>
  }) => Promise<{
    output: {
      text: string;
    };
  }>;
  export const GENERATION_URL: string;
}
