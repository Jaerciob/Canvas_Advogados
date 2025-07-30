import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { BadgeNotification } from '@/components/profile/BadgeNotification';
import type { Badge } from '@shared/schema';

interface BadgeNotificationContextType {
  showBadgeNotification: (badge: Badge) => void;
  enqueueBadge: (badge: Badge) => void;
}

const BadgeNotificationContext = createContext<BadgeNotificationContextType | undefined>(undefined);

interface BadgeNotificationProviderProps {
  children: ReactNode;
}

export function BadgeNotificationProvider({ children }: BadgeNotificationProviderProps) {
  const [currentBadge, setCurrentBadge] = useState<Badge | null>(null);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [badgeQueue, setBadgeQueue] = useState<Badge[]>([]);

  // Mostrar notificação quando um badge é conquistado
  const showBadgeNotification = (badge: Badge) => {
    setCurrentBadge(badge);
    setIsNotificationOpen(true);
  };

  // Adicionar um badge à fila de notificações
  const enqueueBadge = (badge: Badge) => {
    if (isNotificationOpen) {
      // Se já houver uma notificação aberta, adicione à fila
      setBadgeQueue(prev => [...prev, badge]);
    } else {
      // Se não, mostre a notificação imediatamente
      showBadgeNotification(badge);
    }
  };

  // Fechar notificação e verificar se há mais badges na fila
  const handleClose = () => {
    setIsNotificationOpen(false);
    setCurrentBadge(null);

    // Verificar se há mais badges na fila
    setTimeout(() => {
      if (badgeQueue.length > 0) {
        const nextBadge = badgeQueue[0];
        const remainingQueue = badgeQueue.slice(1);
        setBadgeQueue(remainingQueue);
        showBadgeNotification(nextBadge);
      }
    }, 300);
  };

  return (
    <BadgeNotificationContext.Provider
      value={{
        showBadgeNotification,
        enqueueBadge
      }}
    >
      {children}
      {currentBadge && (
        <BadgeNotification
          badge={currentBadge}
          isOpen={isNotificationOpen}
          onClose={handleClose}
        />
      )}
    </BadgeNotificationContext.Provider>
  );
}

export function useBadgeNotification() {
  const context = useContext(BadgeNotificationContext);
  
  if (context === undefined) {
    throw new Error('useBadgeNotification must be used within a BadgeNotificationProvider');
  }
  
  return context;
}