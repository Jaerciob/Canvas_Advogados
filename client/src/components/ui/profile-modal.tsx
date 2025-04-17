import React, { useEffect, useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { CrossReplService } from '@shared/cross-repl';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  profileType: 'mercado' | 'objetivo' | 'estrategia';
  crossReplService: CrossReplService;
}

export function ProfileModal({ isOpen, onClose, profileType, crossReplService }: ProfileModalProps) {
  const [profileData, setProfileData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProfileData = async () => {
      if (!isOpen) return;
      
      setLoading(true);
      setError(null);
      
      try {
        const data = await crossReplService.openProfileView(profileType);
        setProfileData(data);
      } catch (err) {
        console.error('Erro ao carregar perfil:', err);
        let errorMessage = 'Não foi possível carregar o perfil.';
        
        // Adiciona informações mais específicas sobre o erro
        if (err instanceof Error) {
          errorMessage += ' ' + err.message;
        }
        
        // Adiciona instruções para o usuário
        errorMessage += '\n\nVocê pode tentar abrir o conteúdo diretamente no xGram usando o botão abaixo.';
        
        setError(errorMessage);
      } finally {
        setLoading(false);
      }
    };
    
    fetchProfileData();
  }, [isOpen, profileType, crossReplService]);

  const getProfileTitle = () => {
    switch (profileType) {
      case 'mercado':
        return 'Perfil de Mercado';
      case 'objetivo':
        return 'Perfil de Objetivos';
      case 'estrategia':
        return 'Perfil de Estratégia';
      default:
        return 'Perfil';
    }
  };

  // Função para abrir o perfil em uma nova aba como fallback
  const openInNewTab = () => {
    // Usar o caminho correto do xGram aqui - ajustando para corresponder às rotas reais disponíveis
    window.open(`https://x-gram-jaerciob.replit.app/content/${profileType}`, '_blank');
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>{getProfileTitle()}</DialogTitle>
          <DialogDescription>
            Visualize e aprenda com os conteúdos do xGram
          </DialogDescription>
        </DialogHeader>
        
        <div className="min-h-[300px] w-full">
          {loading ? (
            <div className="flex items-center justify-center h-full">
              <Spinner />
              <span className="ml-2">Carregando perfil...</span>
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 p-4">
              <div className="text-center mb-4">
                <h3 className="text-lg font-semibold text-red-600 mb-2">Não foi possível carregar o conteúdo</h3>
                <p className="text-sm whitespace-pre-line">{error}</p>
              </div>
              <div className="flex flex-col gap-2">
                <Button variant="default" onClick={openInNewTab}>
                  Abrir no xGram
                </Button>
                <Button variant="outline" onClick={onClose}>
                  Fechar
                </Button>
              </div>
            </div>
          ) : (
            <div className="profile-content">
              {profileData ? (
                <div>
                  <h3 className="font-bold text-lg mb-2">{profileData.title}</h3>
                  <div className="text-sm text-muted-foreground mb-4">
                    {profileData.description}
                  </div>
                  
                  {/* Conteúdo do perfil - adaptar conforme a estrutura do xGram */}
                  {profileData.content && (
                    <div className="profile-content-section"
                      dangerouslySetInnerHTML={{ __html: profileData.content }}
                    />
                  )}
                  
                  {profileData.sections && profileData.sections.map((section: any, index: number) => (
                    <div key={index} className="mt-4">
                      <h4 className="font-semibold mb-1">{section.title}</h4>
                      <p>{section.content}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p>Não foi possível carregar o conteúdo do perfil.</p>
              )}
            </div>
          )}
        </div>
        
        <DialogFooter className="flex justify-between">
          <Button variant="outline" onClick={onClose}>
            Fechar
          </Button>
          <Button 
            variant="default" 
            onClick={openInNewTab}
          >
            Abrir no xGram
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// Componente auxiliar para exibir um spinner durante o carregamento
export function Spinner() {
  return (
    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-primary"></div>
  );
}