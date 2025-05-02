import React, { useCallback, useEffect, useRef, useState } from 'react';
import ReactCanvasConfetti from 'react-canvas-confetti';

type Props = {
  active: boolean;
  onComplete?: () => void;
  duration?: number;
};

const canvasStyles = {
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

  const getInstance = useCallback((instance: any) => {
    refAnimationInstance.current = instance;
  }, []);

  const makeShot = useCallback((particleRatio: number, opts: any) => {
    if (refAnimationInstance.current) {
      refAnimationInstance.current({
        ...opts,
        origin: { y: 0.7 },
        particleCount: Math.floor(200 * particleRatio),
      });
    }
  }, []);

  const fire = useCallback(() => {
    if (!isActive) return;
    
    // Burst pattern configuration
    makeShot(0.25, {
      spread: 26,
      startVelocity: 55,
    });

    makeShot(0.2, {
      spread: 60,
    });

    makeShot(0.35, {
      spread: 100,
      decay: 0.91,
      scalar: 0.8,
    });

    makeShot(0.1, {
      spread: 120,
      startVelocity: 25,
      decay: 0.92,
      scalar: 1.2,
    });

    makeShot(0.1, {
      spread: 120,
      startVelocity: 45,
    });
  }, [isActive, makeShot]);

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
      fire();
      
      // Add more bursts with timeouts
      const interval = setInterval(fire, 600);
      return () => clearInterval(interval);
    }
  }, [isActive, fire]);

  return (
    <ReactCanvasConfetti
      refConfetti={getInstance}
      style={canvasStyles as React.CSSProperties}
      className={isActive ? 'visible' : 'invisible'}
    />
  );
}
