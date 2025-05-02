import React, { createContext, useContext, ReactNode } from 'react';
import { useCelebration, CelebrationType } from '@/hooks/use-celebration';
import ConfettiCelebration from '@/components/ui/confetti-celebration';
import CelebrationMessage from '@/components/ui/celebration-message';

interface CelebrationContextType {
  triggerCelebration: (type: CelebrationType) => void;
}

const CelebrationContext = createContext<CelebrationContextType | undefined>(undefined);

export function CelebrationProvider({ children }: { children: ReactNode }) {
  const { isActive, celebrationType, trigger, reset } = useCelebration();

  const triggerCelebration = (type: CelebrationType) => {
    trigger(type);
  };

  return (
    <CelebrationContext.Provider value={{ triggerCelebration }}>
      {children}
      <ConfettiCelebration active={isActive} onComplete={reset} />
      <CelebrationMessage 
        active={isActive} 
        type={celebrationType} 
      />
    </CelebrationContext.Provider>
  );
}

export function useCelebrationContext() {
  const context = useContext(CelebrationContext);
  if (context === undefined) {
    throw new Error('useCelebrationContext must be used within a CelebrationProvider');
  }
  return context;
}
