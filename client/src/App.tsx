import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { useHashLocation } from "wouter/use-hash-location";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useEffect } from "react";
import { initGA } from "./lib/analytics";
import { useAnalytics } from "./hooks/use-analytics";
import { SmoothScroll, Cursor, scrollToId } from "@/v2/motion";
import { notePageView } from "@/lib/nav-history";

import Home from "@/pages/home";
import WorkDetail from "@/pages/work-detail";
import CaseStudies from "@/pages/case-studies";
import Privacy from "@/pages/privacy";
import NotFound from "@/pages/not-found";

// Preview builds (VITE_PREVIEW=1) route on the URL hash so the site runs inside a sandboxed frame
// and the browser's back button still moves between pages instead of leaving the site.
const previewHook = import.meta.env.VITE_PREVIEW === "1" ? useHashLocation : null;

/** Turns "/#section" links into smooth in-app scrolls instead of full page reloads. */
function useSectionLinks() {
  const [location, navigate] = useLocation();
  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = (e.target as HTMLElement).closest("a");
      const href = a?.getAttribute("href");
      if (!href || a?.target === "_blank") return;
      const m = href.match(/^(?:#\/|\/)?#([\w-]+)$/);
      if (!m) return;
      e.preventDefault();
      const scroll = () => scrollToId(m[1]);
      if (location !== "/") {
        navigate("/");
        setTimeout(scroll, 350);
      } else scroll();
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [location, navigate]);
}

function Router() {
  // Track page views when routes change
  useAnalytics();
  useSectionLinks();
  const [location] = useLocation();
  useEffect(() => notePageView(), [location]);
  
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/services" component={Home} />
      <Route path="/work" component={CaseStudies} />
      <Route path="/work/:slug" component={WorkDetail} />
      <Route path="/about" component={Home} />
      <Route path="/contact" component={Home} />
      <Route path="/legal/privacy" component={Privacy} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  // Initialize Google Analytics when app loads
  useEffect(() => {
    // Verify required environment variable is present
    if (!import.meta.env.VITE_GA_MEASUREMENT_ID) {
      console.warn('Missing required Google Analytics key: VITE_GA_MEASUREMENT_ID');
    } else {
      initGA();
    }
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <SmoothScroll>
        <Cursor />
        <WouterRouter {...(previewHook ? { hook: previewHook } : {})}>
          <Router />
        </WouterRouter>
        </SmoothScroll>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
