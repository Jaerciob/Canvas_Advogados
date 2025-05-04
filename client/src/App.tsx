import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { CelebrationProvider } from "./context/celebration-context";
import { BadgeNotificationProvider } from "./context/badge-notification-context";
import { AuthProvider } from "./context/auth-context";
import CookieConsent from "@/components/ui/cookie-consent";
import React, { Suspense } from "react";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Dashboard from "@/pages/dashboard";
import NewCanvas from "@/pages/new-canvas";
import NewCampaign from "@/pages/new-campaign";
import SwotAnalysis from "@/pages/swot-analysis";
import CompetitorAnalysis from "@/pages/competitor-analysis";
import PersonaGenerator from "@/pages/persona-generator";
import SwotLearningPage from "@/pages/swot-learning";
import ChannelPlanner from "@/pages/channel-planner";
import CampaignCreator from "@/pages/campaign-creator";
import CampaignCreatorRedesign from "@/pages/campaign-creator-redesign";
import CampaignCreatorNew from "@/pages/campaign-creator-new";
import Login from "@/pages/login";
import Register from "@/pages/register";
import About from "@/pages/about";
import IAM from "@/pages/iam";
import Methodology from "@/pages/methodology";
import Pricing from "@/pages/pricing";
import Tools from "@/pages/tools";
import StoryMode from "@/pages/story-mode";
import UserProfile from "@/pages/user-profile";
import LearningModule from "@/pages/learning-module";
import LearningPath from "@/pages/learning-path";
import { ContentPerformancePage } from "@/pages/content-performance";
import MyCampaigns from "@/pages/my-campaigns";
import { useEffect } from "react";
import { apiRequest } from "./lib/queryClient";

// Páginas das etapas do processo
import Planning from "@/pages/planning";
import Campaigns from "@/pages/campaigns";
import Implementation from "@/pages/implementation";
import Evaluation from "@/pages/evaluation";

function Router() {
  const [location] = useLocation();
  
  useEffect(() => {
    console.log("Current location:", location);
  }, [location]);
  
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/iam" component={IAM} />
      <Route path="/methodology" component={Methodology} />
      <Route path="/pricing" component={Pricing} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/new-canvas" component={NewCanvas} />
      <Route path="/new-campaign" component={NewCampaign} />
      <Route path="/swot-analysis" component={SwotAnalysis} />
      <Route path="/competitor-analysis" component={CompetitorAnalysis} />
      <Route path="/persona-generator" component={PersonaGenerator} />
      <Route path="/swot-learning" component={SwotLearningPage} />
      <Route path="/tools" component={Tools} />
      <Route path="/story/:id" component={StoryMode} />
      <Route path="/channel-planner/:id" component={ChannelPlanner} />
      <Route path="/campaign-creator" component={CampaignCreatorNew} />
      <Route path="/campaign-creator/:id" component={CampaignCreatorNew} />
      <Route path="/login" component={Login} />
      <Route path="/register" component={Register} />
      {/* Rotas do sistema de gamificação e aprendizado */}
      <Route path="/user-profile" component={UserProfile} />
      <Route path="/learning/:moduleId" component={LearningModule} />
      <Route path="/learning-path" component={LearningPath} />
      {/* Rotas das etapas do processo */}
      <Route path="/planning" component={Planning} />
      <Route path="/campaigns" component={Campaigns} />
      <Route path="/implementation" component={Implementation} />
      <Route path="/evaluation" component={Evaluation} />
      <Route path="/content-performance" component={ContentPerformancePage} />
      <Route path="/my-campaigns" component={MyCampaigns} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const handleAcceptAllCookies = () => {
    console.log('Aceitou todos os cookies');
    // Aqui poderia ativar scripts de analytics, etc
  };

  const handleRejectNonEssentialCookies = () => {
    console.log('Rejeitou cookies não essenciais');
    // Aqui poderia desativar scripts não essenciais
  };

  const handleManageCookies = () => {
    console.log('Gerenciar cookies');
    // Aqui poderia abrir modal com configurações detalhadas
  };

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <CelebrationProvider>
          <BadgeNotificationProvider>
            <Router />
            <Toaster />
            <CookieConsent 
              onAcceptAll={handleAcceptAllCookies}
              onRejectNonEssential={handleRejectNonEssentialCookies}
              onManageCookies={handleManageCookies}
            />
          </BadgeNotificationProvider>
        </CelebrationProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
