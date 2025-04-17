import { useState, useEffect } from 'react';
import { CrossReplService } from '@shared/cross-repl';

// Hook para gerenciar a comunicação entre Repls
export function useCrossRepl() {
  const [service] = useState(() => new CrossReplService({
    targetReplUrl: 'https://x-gram-jaerciob.replit.app',
    apiKey: undefined // A API é pública e não precisa de chave para consultas básicas
  }));
  
  const [isConnected, setIsConnected] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Verificar a conexão com o xGram
  useEffect(() => {
    async function checkConnection() {
      try {
        const response = await service.getData('/api/cross-repl/ping');
        setIsConnected(response && response.success === true);
        setError(null);
      } catch (err) {
        console.error('Erro ao verificar conexão com xGram:', err);
        setIsConnected(false);
        setError('Não foi possível conectar ao aplicativo xGram');
      }
    }
    
    checkConnection();
  }, [service]);
  
  // Atualizar token de autenticação quando o usuário fizer login
  const updateToken = (token: string) => {
    service.setAuthToken(token);
  };
  
  // Função para abrir o perfil do xGram em um modal
  const [profileModalState, setProfileModalState] = useState({
    isOpen: false,
    profileType: 'mercado' as 'mercado' | 'objetivo' | 'estrategia'
  });
  
  const openProfileModal = (profileType: 'mercado' | 'objetivo' | 'estrategia') => {
    setProfileModalState({
      isOpen: true,
      profileType
    });
  };
  
  const closeProfileModal = () => {
    setProfileModalState({
      ...profileModalState,
      isOpen: false
    });
  };
  
  return {
    crossReplService: service,
    isConnected,
    error,
    updateToken,
    profileModalState,
    openProfileModal,
    closeProfileModal
  };
}