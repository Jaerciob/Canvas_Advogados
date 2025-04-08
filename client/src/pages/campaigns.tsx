import { useLocation } from "wouter";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CampaignSection from "@/components/campaigns/CampaignSection";

export default function Campaigns() {
  const [_, navigate] = useLocation();
  
  const handleNextStep = () => {
    navigate("/implementation");
  };
  
  const handlePrevStep = () => {
    navigate("/planning");
  };
  
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <CampaignSection onNextStep={handleNextStep} onPrevStep={handlePrevStep} />
      </main>
      
      <Footer />
    </div>
  );
}