import React from 'react';
import { Button } from "@/components/ui/button";
import { ChevronLeft } from "lucide-react";
import { useLocation } from "wouter";
import PersonaAprendaStory from "@/components/personas/PersonaAprendaStory";

export default function PersonasPage() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="container mx-auto py-6 px-4">
        <div className="mb-6">
          <Button 
            variant="ghost" 
            onClick={() => setLocation("/")}
            className="flex items-center gap-2"
          >
            <ChevronLeft className="h-4 w-4" />
            Voltar ao Canvas
          </Button>
        </div>

        <PersonaAprendaStory onNavigateToAplique={() => setLocation("/persona-generator")} />
      </div>
    </div>
  );
}