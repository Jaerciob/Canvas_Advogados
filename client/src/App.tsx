import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Dashboard from "@/pages/dashboard";
import NewCanvas from "@/pages/new-canvas";
import NewCampaign from "@/pages/new-campaign";
import SwotAnalysis from "@/pages/swot-analysis";
import CompetitorAnalysis from "@/pages/competitor-analysis";
import PersonaGenerator from "@/pages/persona-generator";
import SwotLearningPage from "@/pages/swot-learning";
import Login from "@/pages/login";
import Register from "@/pages/register";
import About from "@/pages/about";
import IAM from "@/pages/iam";
import Methodology from "@/pages/methodology";
import Pricing from "@/pages/pricing";
import Tools from "@/pages/tools";
import StoryMode from "@/pages/story-mode";
import { useEffect, useState } from "react";
import { apiRequest } from "./lib/queryClient";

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
      <Route path="/login" component={Login} />
      <Route path="/register" component={Register} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router />
      <Toaster />
    </QueryClientProvider>
  );
}

export default App;
