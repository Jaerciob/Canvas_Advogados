import React, { useEffect, useState } from 'react';

type Props = {
  active: boolean;
  onComplete?: () => void;
  duration?: number;
};

// Custom CSS-based confetti implementation
export default function ConfettiCelebration({ active, onComplete, duration = 3000 }: Props) {
  const [container, setContainer] = useState<HTMLDivElement | null>(null);

  useEffect(() => {
    // Create container element if it doesn't exist yet
    if (!container) {
      const div = document.createElement('div');
      div.style.position = 'fixed';
      div.style.top = '0';
      div.style.left = '0';
      div.style.width = '100%';
      div.style.height = '100%';
      div.style.pointerEvents = 'none';
      div.style.zIndex = '9999';
      div.id = 'confetti-container';
      document.body.appendChild(div);
      setContainer(div);
    }

    // Remove container on unmount
    return () => {
      if (container && document.body.contains(container)) {
        document.body.removeChild(container);
      }
    };
  }, [container]);

  useEffect(() => {
    if (active && container) {
      const fire = () => {
        const colors = ['#0367A6', '#F2A007', '#BF5B04', '#022859', '#ffffff'];
        const count = 150;
        
        // Generate confetti particles
        for (let i = 0; i < count; i++) {
          const particle = document.createElement('div');
          const size = Math.random() * 10 + 5;
          
          // Randomly choose between circle and rectangle shapes
          const isCircle = Math.random() > 0.7;
          
          // Set particle style
          particle.style.position = 'absolute';
          particle.style.width = `${size}px`;
          particle.style.height = isCircle ? `${size}px` : `${size * 0.5}px`;
          particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
          particle.style.borderRadius = isCircle ? '50%' : '0';
          particle.style.left = `${Math.random() * 100}vw`;
          particle.style.top = '-20px'; // Start slightly above viewport
          particle.style.opacity = '1';
          particle.style.transform = 'translateY(0) rotate(0deg)';
          particle.style.transition = `all ${Math.random() * 3 + 1.5}s ease-out`;
          
          container.appendChild(particle);
          
          // Animate particle with random paths and rotations
          setTimeout(() => {
            particle.style.opacity = '0';
            particle.style.transform = `
              translateY(${Math.random() * 80 + 40}vh) 
              translateX(${(Math.random() - 0.5) * 50}vw) 
              rotate(${Math.random() * 720 - 360}deg)
            `;
          }, 10);
          
          // Remove particle after animation
          setTimeout(() => {
            if (container.contains(particle)) {
              container.removeChild(particle);
            }
          }, 4500);
        }
      };
      
      // Multiple bursts for more excitement
      fire();
      const interval = setInterval(fire, 700);
      
      // Set timeout to complete
      const timer = setTimeout(() => {
        clearInterval(interval);
        if (onComplete) onComplete();
      }, duration);
      
      return () => {
        clearInterval(interval);
        clearTimeout(timer);
      };
    }
  }, [active, container, duration, onComplete]);

  return null; // This component doesn't render anything directly
}