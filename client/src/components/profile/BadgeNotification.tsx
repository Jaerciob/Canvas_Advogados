import React, { useState } from "react";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { BadgeDisplay } from "./BadgeDisplay";
import { Button } from "@/components/ui/button";
import confetti from "canvas-confetti";
import { useLocation } from "wouter";
import { type Badge } from "@shared/schema";

export interface BadgeNotificationProps {
  badge: Badge;
  isOpen: boolean;
  onClose: () => void;
}

export function BadgeNotification({ badge, isOpen, onClose }: BadgeNotificationProps) {
  const [, navigate] = useLocation();
  
  // Lançar confete quando o componente for montado
  React.useEffect(() => {
    if (isOpen) {
      const duration = 3 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 };

      const randomInRange = (min: number, max: number) => {
        return Math.random() * (max - min) + min;
      };

      const interval: any = setInterval(() => {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        
        // Lançar confete de cores diferentes
        confetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
          colors: ['#0367A6', '#F2A007', '#022859'],
        });
        
        confetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
          colors: ['#0367A6', '#F2A007', '#022859'],
        });
      }, 250);

      return () => clearInterval(interval);
    }
  }, [isOpen]);

  // Navegar para a página de aprendizado
  const handleGoToLearning = () => {
    onClose();
    navigate("/learning-path");
  };

  return (
    <AlertDialog open={isOpen} onOpenChange={onClose}>
      <AlertDialogContent className="max-w-md">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-center">
            🎉 Nova Conquista Desbloqueada! 🎉
          </AlertDialogTitle>
        </AlertDialogHeader>
        
        <div className="py-6 flex flex-col items-center justify-center">
          <div className="mb-4">
            <BadgeDisplay badge={badge} size="lg" />
          </div>
          <h3 className="text-xl font-bold text-center mb-2">{badge.name}</h3>
          <AlertDialogDescription className="text-center">
            {badge.description}
          </AlertDialogDescription>
          
          <div className="mt-4 bg-[#F2A007]/10 p-3 rounded-md w-full">
            <p className="text-sm text-center text-gray-700">
              <span className="font-semibold">+{badge.requiredXP} XP</span> adicionado ao seu perfil!
            </p>
          </div>
        </div>

        <AlertDialogFooter className="flex flex-col space-y-2">
          <Button 
            className="w-full"
            onClick={handleGoToLearning}
          >
            Ver Todas as Conquistas
          </Button>
          <Button 
            variant="outline" 
            onClick={onClose}
            className="w-full"
          >
            Continuar
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}