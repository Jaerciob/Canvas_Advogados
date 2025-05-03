import React, { useState, useEffect } from 'react';
import { Button } from "./button";

interface CookieConsentProps {
  onAcceptAll: () => void;
  onRejectNonEssential: () => void;
  onManageCookies: () => void;
}

export default function CookieConsent({
  onAcceptAll,
  onRejectNonEssential,
  onManageCookies
}: CookieConsentProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Verificar se o usuário já fez uma escolha de cookies
    const cookieChoice = localStorage.getItem('cookie-consent-choice');
    if (!cookieChoice) {
      // Se não há escolha prévia, mostrar o banner após um pequeno delay
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptAll = () => {
    localStorage.setItem('cookie-consent-choice', 'accept-all');
    setIsVisible(false);
    onAcceptAll();
  };

  const handleRejectNonEssential = () => {
    localStorage.setItem('cookie-consent-choice', 'reject-non-essential');
    setIsVisible(false);
    onRejectNonEssential();
  };

  const handleManageCookies = () => {
    onManageCookies();
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-50 bg-white p-4 border-t shadow-lg flex flex-col sm:flex-row items-center justify-between">
      <div className="mb-4 sm:mb-0 text-sm text-gray-700 pr-4">
        Utilizamos cookies para melhorar a experiência de navegação e identificar suas preferências. Você pode
        aceitar todos os cookies, rejeitar os não essenciais ou gerenciar os que serão usados. Leia mais em nossa{' '}
        <a href="/privacy-policy" className="text-blue-600 underline hover:text-blue-800">
          Política de Privacidade e cookies
        </a>
        .
      </div>

      <div className="flex flex-wrap gap-3">
        <Button 
          variant="outline" 
          className="text-sm"
          onClick={handleManageCookies}
        >
          Gerenciar cookies
        </Button>
        <Button 
          variant="outline" 
          className="text-sm"
          onClick={handleRejectNonEssential}
        >
          Rejeitar não essenciais
        </Button>
        <Button 
          className="text-sm bg-orange-500 hover:bg-orange-600 text-white" 
          onClick={handleAcceptAll}
        >
          Aceitar todos
        </Button>
      </div>
    </div>
  );
}
