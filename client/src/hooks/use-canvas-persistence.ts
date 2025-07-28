import { useState, useEffect } from 'react';
import { Canvas } from '@shared/schema';
import { useAuth } from './use-auth';
import { apiRequest } from '@/lib/queryClient';

const CANVAS_STORAGE_KEY = 'temp_canvas_data';

export function useCanvasPersistence() {
  const { isAuthenticated, user } = useAuth();

  // Salvar dados do canvas no localStorage antes do login
  const saveTemporaryCanvas = (canvasData: Canvas) => {
    try {
      localStorage.setItem(CANVAS_STORAGE_KEY, JSON.stringify(canvasData));
      console.log('[Canvas Persistence] Dados salvos temporariamente:', canvasData);
    } catch (error) {
      console.error('[Canvas Persistence] Erro ao salvar dados temporários:', error);
    }
  };

  // Recuperar dados temporários do localStorage
  const getTemporaryCanvas = (): Canvas | null => {
    try {
      const stored = localStorage.getItem(CANVAS_STORAGE_KEY);
      if (stored) {
        const canvasData = JSON.parse(stored);
        console.log('[Canvas Persistence] Dados temporários recuperados:', canvasData);
        return canvasData;
      }
    } catch (error) {
      console.error('[Canvas Persistence] Erro ao recuperar dados temporários:', error);
    }
    return null;
  };

  // Limpar dados temporários após salvar no servidor
  const clearTemporaryCanvas = () => {
    try {
      localStorage.removeItem(CANVAS_STORAGE_KEY);
      console.log('[Canvas Persistence] Dados temporários limpos');
    } catch (error) {
      console.error('[Canvas Persistence] Erro ao limpar dados temporários:', error);
    }
  };

  // Verificar se existem dados temporários
  const hasTemporaryData = (): boolean => {
    return localStorage.getItem(CANVAS_STORAGE_KEY) !== null;
  };

  // Migrar dados temporários para o plano do usuário após login
  const migrateTemporaryData = async (planId?: number): Promise<boolean> => {
    if (!isAuthenticated || !user) {
      console.log('[Canvas Persistence] Usuário não autenticado, não é possível migrar dados');
      return false;
    }

    const temporaryData = getTemporaryCanvas();
    if (!temporaryData) {
      console.log('[Canvas Persistence] Nenhum dado temporário para migrar');
      return false;
    }

    try {
      let targetPlanId = planId;

      // Se não há um plano especificado, criar um novo
      if (!targetPlanId) {
        console.log('[Canvas Persistence] Criando novo plano para migrar dados temporários');
        const response = await fetch('/api/marketing-plans', {
          method: 'POST',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            name: 'Meu Plano de Marketing',
            canvas: temporaryData,
            currentStep: 1
          })
        });
        
        if (!response.ok) {
          throw new Error('Erro ao criar novo plano');
        }
        
        const newPlan = await response.json();
        targetPlanId = newPlan.id;
      } else {
        // Atualizar plano existente com os dados temporários
        console.log(`[Canvas Persistence] Atualizando plano ${targetPlanId} com dados temporários`);
        const response = await fetch(`/api/marketing-plans/${targetPlanId}/canvas`, {
          method: 'PUT',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(temporaryData)
        });
        
        if (!response.ok) {
          throw new Error('Erro ao atualizar plano existente');
        }
      }

      // Limpar dados temporários após migração bem-sucedida
      clearTemporaryCanvas();
      
      console.log('[Canvas Persistence] Migração de dados temporários concluída com sucesso');
      return true;
    } catch (error) {
      console.error('[Canvas Persistence] Erro ao migrar dados temporários:', error);
      return false;
    }
  };

  return {
    saveTemporaryCanvas,
    getTemporaryCanvas,
    clearTemporaryCanvas,
    hasTemporaryData,
    migrateTemporaryData,
    isAuthenticated,
    user
  };
}