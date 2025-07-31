import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { ChevronLeft } from "lucide-react";
import { useLocation } from "wouter";
import PersonaAprendaStory from "@/components/personas/PersonaAprendaStory";
import PersonaGenerator from "@/pages/persona-generator";

export default function PersonasPage() {
  const [, setLocation] = useLocation();
  const [currentView, setCurrentView] = useState<'aprenda' | 'aplique'>('aprenda');

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="container mx-auto py-6 px-4">
        <div className="mb-6 flex items-center gap-4">
          <Button 
            variant="ghost" 
            onClick={() => setLocation("/")}
            className="flex items-center gap-2"
          >
            <ChevronLeft className="h-4 w-4" />
            Voltar ao Canvas
          </Button>
          
          <div className="flex gap-2">
            <Button 
              variant={currentView === 'aprenda' ? 'default' : 'outline'}
              onClick={() => setCurrentView('aprenda')}
            >
              Aprenda
            </Button>
            <Button 
              variant={currentView === 'aplique' ? 'default' : 'outline'}
              onClick={() => setCurrentView('aplique')}
            >
              Aplique
            </Button>
          </div>
        </div>

        {currentView === 'aprenda' && (
          <PersonaAprendaStory onNavigateToAplique={() => setCurrentView('aplique')} />
        )}
        
        {currentView === 'aplique' && (
          <PersonaGenerator />
        )}
      </div>
    </div>
  );
}