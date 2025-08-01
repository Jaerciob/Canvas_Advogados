import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { CelebrationProvider } from "./context/celebration-context";
import { BadgeNotificationProvider } from "./context/badge-notification-context";
import { AuthProvider } from "./context/auth-context";

import React, { Suspense } from "react";
import NotFound from "@/pages/not-found";
import Login from "@/pages/login";
import Register from "@/pages/register";
import SwotAnalysis from "@/pages/swot-analysis";
import CompetitorAnalysis from "@/pages/competitor-analysis";
import PersonaGenerator from "@/pages/persona-generator";
import PersonasPage from "@/pages/personas";
import ChannelPlanner from "@/pages/channel-planner";
import SalesFunnel from "@/pages/sales-funnel";
import ObjectivesDefiner from "@/pages/objectives-definer";
import { useEffect } from "react";

// Página principal - Canvas de Marketing
import Planning from "@/pages/planning";
import PlanningNoButtons from "@/pages/planning-no-buttons";

function Router() {
  const [location] = useLocation();
  
  useEffect(() => {
    console.log("Current location:", location);
  }, [location]);
  
  return (
    <Switch>
      {/* Página principal - Canvas de Marketing */}
      <Route path="/" component={Planning} />
      <Route path="/planning" component={Planning} />
      
      {/* Autenticação - rotas removidas (login não é mais necessário) */}
      
      {/* Ferramentas dos botões "Aplique" */}
      <Route path="/swot-analysis" component={SwotAnalysis} />
      <Route path="/competitor-analysis" component={CompetitorAnalysis} />
      <Route path="/persona-generator" component={PersonaGenerator} />
      <Route path="/personas" component={PersonasPage} />
      <Route path="/channel-planner/:id" component={ChannelPlanner} />
      <Route path="/sales-funnel" component={SalesFunnel} />
      <Route path="/objectives-definer" component={ObjectivesDefiner} />
      
      {/* Canvas de Marketing sem botões */}
      <Route path="/planning-no-buttons" component={PlanningNoButtons} />
      
      {/* Página não encontrada */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {


  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <CelebrationProvider>
          <BadgeNotificationProvider>
            <Router />
            <Toaster />

          </BadgeNotificationProvider>
        </CelebrationProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
