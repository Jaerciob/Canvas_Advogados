import { useLocation } from "wouter";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import EvaluationSection from "@/components/evaluation/EvaluationSection";

export default function Evaluation() {
  const [_, navigate] = useLocation();
  
  const handleComplete = () => {
    navigate("/dashboard");
  };
  
  const handlePrevStep = () => {
    navigate("/implementation");
  };
  
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <EvaluationSection onComplete={handleComplete} onPrevStep={handlePrevStep} />
      </main>
      
      <Footer />
    </div>
  );
}