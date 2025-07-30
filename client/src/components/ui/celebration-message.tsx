import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CelebrationType } from '@/hooks/use-celebration';

interface Props {
  active: boolean;
  type: CelebrationType | null;
  onComplete?: () => void;
}

interface CelebrationContent {
  title: string;
  message: string;
  icon: string;
}

export default function CelebrationMessage({ active, type, onComplete }: Props) {
  const [isVisible, setIsVisible] = useState(false);

  // Map celebration types to content
  const getCelebrationContent = (type: CelebrationType | null): CelebrationContent => {
    switch (type) {
      case 'canvas_completed':
        return {
          title: 'Canvas Concluído!',
          message: 'Parabéns! Você completou seu Canvas de Marketing Exponencial.',
          icon: '🎯'
        };
      case 'campaign_created':
        return {
          title: 'Campanha Criada!',
          message: 'Suas campanhas foram geradas com sucesso!',
          icon: '🚀'
        };
      case 'implementation_completed':
        return {
          title: 'Implementação Planejada!',
          message: 'Seu plano de implementação está pronto para execução!',
          icon: '⚙️'
        };
      case 'evaluation_submitted':
        return {
          title: 'Avaliação Concluída!',
          message: 'Sua avaliação de marketing foi registrada com sucesso!',
          icon: '📊'
        };
      case 'learning_milestone':
        return {
          title: 'Nova Conquista!',
          message: 'Você alcançou um novo marco de aprendizado!',
          icon: '🏆'
        };
      default:
        return {
          title: 'Parabéns!',
          message: 'Uma nova etapa foi concluída com sucesso!',
          icon: '🎉'
        };
    }
  };

  useEffect(() => {
    if (active) {
      setIsVisible(true);
      const timer = setTimeout(() => {
        setIsVisible(false);
        if (onComplete) {
          setTimeout(onComplete, 300); // Give time for exit animation
        }
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [active, onComplete]);

  const content = getCelebrationContent(type);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -50, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="fixed top-20 left-1/2 transform -translate-x-1/2 z-[1000] max-w-md w-full"
        >
          <div className="bg-white rounded-lg shadow-xl p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <span className="text-4xl">{content.icon}</span>
                <div>
                  <h3 className="font-bold text-lg text-primary">{content.title}</h3>
                  <p className="text-gray-600">{content.message}</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
