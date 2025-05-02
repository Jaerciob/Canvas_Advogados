// Declaração de módulo para dashscope
declare module 'dashscope' {
  export const apiKey: string;
  export namespace Generation {
    export function call(params: {
      model: string;
      prompt: string;
      max_tokens?: number;
      temperature?: number;
    }): Promise<{
      output: {
        text: string;
      };
    }>;
  }
}
