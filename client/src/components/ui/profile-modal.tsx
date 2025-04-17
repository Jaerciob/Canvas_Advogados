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
        setError('Não foi possível carregar o perfil. Por favor, tente novamente.');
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
    window.open(`https://x-gram-jaerciob.replit.app/profile/${profileType}`, '_blank');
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
            <div className="flex flex-col items-center justify-center h-full gap-4">
              <p className="text-red-500">{error}</p>
              <Button onClick={openInNewTab}>
                Abrir em Nova Aba
              </Button>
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