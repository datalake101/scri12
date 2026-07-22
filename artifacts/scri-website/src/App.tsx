import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Route, Switch, Router as WouterRouter, useLocation } from 'wouter';
import { AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';

import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

// Pages
import HomePage from '@/pages/HomePage';
import HealthPage from '@/pages/HealthPage';
import EnvironmentPage from '@/pages/EnvironmentPage';
import AgriculturePage from '@/pages/AgriculturePage';
import SocietyPage from '@/pages/SocietyPage';
import ResearchPage from '@/pages/ResearchPage';
import ResearchDetailPage from '@/pages/ResearchDetailPage';
import InsightsPage from '@/pages/InsightsPage';
import InsightDetailPage from '@/pages/InsightDetailPage';
import DataPage from '@/pages/DataPage';
import AboutPage from '@/pages/AboutPage';
import TeamPage from '@/pages/TeamPage';
import PartnersPage from '@/pages/PartnersPage';
import ContactPage from '@/pages/ContactPage';
import NotFound from '@/pages/not-found';

const queryClient = new QueryClient();

// Helper to scroll to top on route change
function ScrollToTop() {
  const [pathname] = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function Router() {
  const [location] = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Switch location={location} key={location}>
        <Route path="/" component={HomePage} />
        
        {/* Domains */}
        <Route path="/health" component={HealthPage} />
        <Route path="/environment" component={EnvironmentPage} />
        <Route path="/agriculture" component={AgriculturePage} />
        <Route path="/society" component={SocietyPage} />
        
        {/* Content */}
        <Route path="/research" component={ResearchPage} />
        <Route path="/research/:id" component={ResearchDetailPage} />
        <Route path="/insights" component={InsightsPage} />
        <Route path="/insights/:slug" component={InsightDetailPage} />
        <Route path="/data" component={DataPage} />
        
        {/* Institute */}
        <Route path="/about" component={AboutPage} />
        <Route path="/team" component={TeamPage} />
        <Route path="/partners" component={PartnersPage} />
        <Route path="/contact" component={ContactPage} />
        
        <Route component={NotFound} />
      </Switch>
    </AnimatePresence>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
        <div className="flex flex-col min-h-[100dvh]">
          <ScrollToTop />
          <Header />
          <main className="flex-grow">
            <Router />
          </main>
          <Footer />
        </div>
      </WouterRouter>
    </QueryClientProvider>
  );
}

export default App;
