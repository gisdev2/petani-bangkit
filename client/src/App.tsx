import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import { MapView } from "@/components/map-view"; 
import { MOCK_PLANTATIONS } from "@/lib/mock-data";
import { Layout } from "@/components/layout";

function MapPage() {
  return (
    <Layout>
      <h1 className="text-2xl font-bold mb-4">Full Map View</h1>
      <MapView plantations={MOCK_PLANTATIONS} zoom={12} />
    </Layout>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/map" component={MapPage} />
      {/* Dashboard route redirects to home or is alias */}
      <Route path="/dashboard" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
