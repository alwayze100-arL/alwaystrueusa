import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import Home from "@/pages/home";
import About from "@/pages/about";
import Services from "@/pages/services";
import Contribute from "@/pages/contribute";
import Community from "@/pages/community";
import Donors from "@/pages/donors";
import Contact from "@/pages/contact";
import News from "@/pages/news";

import AdminLogin from "@/pages/admin/login";
import AdminDashboard from "@/pages/admin/dashboard";
import AdminDonations from "@/pages/admin/donations";
import AdminDonors from "@/pages/admin/donors";
import AdminBlog from "@/pages/admin/blog";
import AdminNews from "@/pages/admin/news";
import AdminMessages from "@/pages/admin/messages";
import AdminCalendar from "@/pages/admin/calendar";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/services" component={Services} />
      <Route path="/contribute" component={Contribute} />
      <Route path="/community" component={Community} />
      <Route path="/donors" component={Donors} />
      <Route path="/contact" component={Contact} />
      <Route path="/news" component={News} />
      
      {/* Admin Routes */}
      <Route path="/admin/login" component={AdminLogin} />
      <Route path="/admin" component={AdminDashboard} />
      <Route path="/admin/donations" component={AdminDonations} />
      <Route path="/admin/donors" component={AdminDonors} />
      <Route path="/admin/blog" component={AdminBlog} />
      <Route path="/admin/news" component={AdminNews} />
      <Route path="/admin/messages" component={AdminMessages} />
      <Route path="/admin/calendar" component={AdminCalendar} />
      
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
