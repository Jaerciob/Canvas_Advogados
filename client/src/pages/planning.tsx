import { useLocation } from "wouter";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PlanningSection from "@/components/planning/PlanningSection";

export default function Planning() {
  const [_, navigate] = useLocation();
  
  const handleNextStep = () => {
    navigate("/campaigns");
  };
  
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <PlanningSection onNextStep={handleNextStep} />
      </main>
      
      <Footer />
    </div>
  );
}