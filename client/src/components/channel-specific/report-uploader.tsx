import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUpload, faFileUpload } from "@fortawesome/free-solid-svg-icons";
import { Loader2 } from "lucide-react";

interface ReportUploaderProps {
  channel: string;
  onUpload: (file: File) => void;
  isUploading?: boolean;
  error?: string;
}

export function ReportUploader({ channel, onUpload, isUploading, error }: ReportUploaderProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedFile) {
      onUpload(selectedFile);
    }
  };

  const getChannelInstructions = () => {
    switch (channel) {
      case 'instagram':
        return (
          <>
            <p>Baixe seus dados do Instagram seguindo estes passos:</p>
            <ol className="list-decimal pl-5 space-y-1 mt-2 text-sm">
              <li>Acesse seu perfil e toque em “Três Traços” no canto superior direito</li>
              <li>Toque em “Configurações” e depois em “Central de Contas”</li>
              <li>Selecione “Seus dados e privacidade”</li>
              <li>Toque em “Solicitar download”</li>
              <li>Selecione formato JSON e escolha o período desejado</li>
            </ol>
          </>
        );
      case 'facebook':
        return (
          <>
            <p>Baixe os insights da sua página do Facebook:</p>
            <ol className="list-decimal pl-5 space-y-1 mt-2 text-sm">
              <li>Acesse sua Página e clique em “Insights” no menu lateral</li>
              <li>No topo da página, clique em “Exportar Dados”</li>
              <li>Selecione o tipo de dados, período e formato (Excel ou CSV)</li>
              <li>Clique em "Exportar Dados"</li>
            </ol>
          </>
        );
      case 'linkedin':
        return (
          <>
            <p>Baixe os analytics da sua página ou perfil do LinkedIn:</p>
            <ol className="list-decimal pl-5 space-y-1 mt-2 text-sm">
              <li>Para páginas: Acesse a aba "Analytics" da sua página</li>
              <li>Para perfis: Acesse "Perfil" e clique em "Ver todos os analytics"</li>
              <li>No canto superior direito, clique no ícone de exportação</li>
              <li>Selecione o período e baixe o arquivo CSV</li>
            </ol>
          </>
        );
      case 'youtube':
        return (
          <>
            <p>Exporte dados do YouTube Studio:</p>
            <ol className="list-decimal pl-5 space-y-1 mt-2 text-sm">
              <li>Acesse o YouTube Studio</li>
              <li>Vá para a aba "Analytics"</li>
              <li>No canto superior direito, clique no ícone de download</li>
              <li>Selecione o tipo de relatório e a data</li>
              <li>Baixe o arquivo CSV ou Excel</li>
            </ol>
          </>
        );
      case 'tiktok':
        return (
          <>
            <p>Exporte dados do TikTok Analytics (Conta Pro):</p>
            <ol className="list-decimal pl-5 space-y-1 mt-2 text-sm">
              <li>Acesse seu perfil e toque em "Três Pontos" no canto superior direito</li>
              <li>Selecione "Creator Tools" ou "Ferramentas para Criadores"</li>
              <li>Toque em "Analytics"</li>
              <li>No canto superior direito, toque no ícone de compartilhamento</li>
              <li>Selecione "Exportar como CSV" ou "Compartilhar como PDF"</li>
            </ol>
          </>
        );
      default:
        return <p>Selecione um arquivo de relatório para análise.</p>;
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Importar Relatório de {channel.charAt(0).toUpperCase() + channel.slice(1)}</CardTitle>
        <CardDescription>
          Faça upload do seu relatório de análise para gerar insights com IA
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {getChannelInstructions()}

          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid w-full max-w-sm items-center gap-1.5">
              <Label htmlFor="report-file">Arquivo do Relatório</Label>
              <div className="border rounded-md p-5 border-dashed border-gray-300 cursor-pointer hover:border-primary/50 transition-colors text-center" onClick={() => document.getElementById('report-file')?.click()}>
                <div className="flex flex-col items-center gap-2">
                  <FontAwesomeIcon icon={faFileUpload} className="h-8 w-8 text-gray-400" />
                  <div className="text-sm text-gray-600">
                    {selectedFile ? selectedFile.name : 'Clique para selecionar ou arraste o arquivo'}
                  </div>
                  <div className="text-xs text-gray-400">
                    Suporta CSV, JSON, XLSX (máx. 10MB)
                  </div>
                </div>
                <input 
                  id="report-file" 
                  type="file" 
                  accept=".csv,.json,.xlsx,.xls,.pdf" 
                  className="hidden" 
                  onChange={handleFileChange}
                />
              </div>
            </div>

            <Button 
              type="submit" 
              variant="default" 
              className="w-full" 
              disabled={!selectedFile || isUploading}
            >
              {isUploading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analisando...
                </>
              ) : (
                <>
                  <FontAwesomeIcon icon={faUpload} className="mr-2 h-4 w-4" />
                  Upload e Análise
                </>
              )}
            </Button>
          </form>
        </div>
      </CardContent>
    </Card>
  );
}
