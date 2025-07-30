import { useState, useCallback } from 'react';

export type CelebrationType = 'canvas_completed' | 'campaign_created' | 'implementation_completed' | 'evaluation_submitted' | 'learning_milestone';

interface UseCelebrationReturn {
  isActive: boolean;
  celebrationType: CelebrationType | null;
  trigger: (type: CelebrationType) => void;
  reset: () => void;
}

/**
 * Custom hook to manage celebration states throughout the app
 */
export function useCelebration(): UseCelebrationReturn {
  const [isActive, setIsActive] = useState(false);
  const [celebrationType, setCelebrationType] = useState<CelebrationType | null>(null);

  const trigger = useCallback((type: CelebrationType) => {
    setCelebrationType(type);
    setIsActive(true);
  }, []);

  const reset = useCallback(() => {
    setIsActive(false);
    setCelebrationType(null);
  }, []);

  return {
    isActive,
    celebrationType,
    trigger,
    reset
  };
}
