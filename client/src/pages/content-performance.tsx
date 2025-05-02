import { ContentPerformancePredictor } from "@/components/content-performance/performance-predictor";
import { PageHeader } from "../components/page-header";

export function ContentPerformancePage() {
  return (
    <div className="container py-8 space-y-8">
      <PageHeader
        title="Previsão de Performance de Conteúdo"
        description="Utilize inteligência artificial para prever como seu conteúdo irá performar em cada plataforma"
      />
      
      <ContentPerformancePredictor />
    </div>
  );
}
