import React, { useCallback, useEffect, useRef, useState } from 'react';
import ReactCanvasConfetti from 'react-canvas-confetti';

type Props = {
  active: boolean;
  onComplete?: () => void;
  duration?: number;
};

const canvasStyles: React.CSSProperties = {
  position: 'fixed',
  pointerEvents: 'none',
  width: '100%',
  height: '100%',
  top: 0,
  left: 0,
  zIndex: 999
};

export default function ConfettiCelebration({ active, onComplete, duration = 3000 }: Props) {
  const refAnimationInstance = useRef<any>(null);
  const [isActive, setIsActive] = useState(false);

  const getAnimationInstance = useCallback((animationInstance: any) => {
    refAnimationInstance.current = animationInstance;
  }, []);

  const fireConfetti = useCallback(() => {
    if (!refAnimationInstance.current || !isActive) return;
    
    // Center burst
    refAnimationInstance.current({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
    
    // Left side burst
    refAnimationInstance.current({
      particleCount: 50,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.6 }
    });
    
    // Right side burst
    refAnimationInstance.current({
      particleCount: 50,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.6 }
    });
  }, [isActive]);

  useEffect(() => {
    if (active && !isActive) {
      setIsActive(true);
      
      // Set a timeout to stop the confetti effect
      const timer = setTimeout(() => {
        setIsActive(false);
        if (onComplete) onComplete();
      }, duration);
      
      return () => clearTimeout(timer);
    }
  }, [active, duration, onComplete, isActive]);

  useEffect(() => {
    if (isActive) {
      // Initial burst
      fireConfetti();
      
      // Add more bursts with timeouts
      const interval = setInterval(fireConfetti, 650);
      return () => clearInterval(interval);
    }
  }, [isActive, fireConfetti]);

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 999 }}>
      <ReactCanvasConfetti
        refConfetti={getAnimationInstance}
        style={canvasStyles}
      />
    </div>
  );
}