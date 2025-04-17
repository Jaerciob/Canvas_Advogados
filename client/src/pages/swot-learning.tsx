import SwotLearning from "@/components/learning/SwotLearning";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

export default function SwotLearningPage() {
  const [, setLocation] = useLocation();
  
  return (
    <div className="container mx-auto px-4 py-8">
      <Button 
        variant="outline" 
        className="mb-4"
        onClick={() => window.location.href = "https://x-gram-jaerciob.replit.app/"}
      >
        Voltar
      </Button>
      
      <h1 className="text-2xl font-bold mb-6 text-center">Aprenda sobre Matriz SWOT</h1>
      
      <div className="bg-card p-6 rounded-lg shadow-sm">
        <SwotLearning />
      </div>
    </div>
  );
}