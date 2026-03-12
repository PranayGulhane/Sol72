import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import Home from "@/pages/Home";
import Services from "@/pages/Services";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import BlogListing from "@/pages/BlogListing";
import BlogDetail from "@/pages/BlogDetail";

import Dashboard from "@/pages/admin/Dashboard";
import Contacts from "@/pages/admin/Contacts";
import Quotes from "@/pages/admin/Quotes";
import Leads from "@/pages/admin/Leads";
import BlogAdmin from "@/pages/admin/BlogAdmin";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      {/* Public Pages */}
      <Route path="/" component={Home} />
      <Route path="/services" component={Services} />
      <Route path="/about" component={About} />
      <Route path="/contact" component={Contact} />
      <Route path="/blog" component={BlogListing} />
      <Route path="/blog/:id" component={BlogDetail} />
      
      {/* Admin Pages */}
      <Route path="/admin" component={Dashboard} />
      <Route path="/admin/contacts" component={Contacts} />
      <Route path="/admin/quotes" component={Quotes} />
      <Route path="/admin/leads" component={Leads} />
      <Route path="/admin/blog" component={BlogAdmin} />
      
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
