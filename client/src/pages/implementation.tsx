import { useLocation } from "wouter";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ImplementationSection from "@/components/implementation/ImplementationSection";

export default function Implementation() {
  const [_, navigate] = useLocation();
  
  const handleNextStep = () => {
    navigate("/evaluation");
  };
  
  const handlePrevStep = () => {
    navigate("/campaigns");
  };
  
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <ImplementationSection onNextStep={handleNextStep} onPrevStep={handlePrevStep} />
      </main>
      
      <Footer />
    </div>
  );
}