import { useEffect, useRef } from "react";
import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider, useQuery } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import ScrollToTop from "@/components/ScrollToTop";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWidgets from "@/components/FloatingWidgets";
import Home from "@/pages/Home";
import PropertyDetail from "@/pages/PropertyDetail";
import CommunityGuide from "@/pages/CommunityGuide";
import About from "@/pages/About";
import PrimeAssetAcquisition from "@/pages/PrimeAssetAcquisition";
import PrivateConsultation from "@/pages/PrivateConsultation";
import Careers from "@/pages/Careers";
import FAQs from "@/pages/FAQs";
import Contact from "@/pages/Contact";
import AssetDisposition from "@/pages/AssetDisposition";
import PortfolioAdvisory from "@/pages/PortfolioAdvisory";
import RelocationConcierge from "@/pages/RelocationConcierge";
import MarketIntelligence from "@/pages/MarketIntelligence";
import StrategicAdvisory from "@/pages/StrategicAdvisory";
import PrestigiousEnclaves from "@/pages/PrestigiousEnclaves";
import Blog from "@/pages/Blog";
import ArticleView from "@/pages/ArticleView";
import LuxeCollection from "@/pages/LuxeCollection";
import BuyCollection from "@/pages/BuyCollection";
import DevelopersDirectory from "@/pages/DevelopersDirectory";
import CommunitiesDirectory from "@/pages/CommunitiesDirectory";
import NearCompletion from "@/pages/NearCompletion";
import NewLaunches from "@/pages/NewLaunches";
import HelalehOS from "@/pages/HelalehOS";
import Sell from "@/pages/Sell";
import AdvancedSearchPage from "@/pages/AdvancedSearchPage";
import NotFound from "@/pages/not-found";
import { ArticlesProvider } from "@/context/ArticlesContext";
import type { GlobalSettings } from "@shared/schema";

const TRACKER_IDS = [
  "helaleh-meta-pixel",
  "helaleh-fb-meta-tag",
  "helaleh-gtag-script",
  "helaleh-gtag-inline",
  "helaleh-gtm-script",
  "helaleh-gtm-noscript",
];

function removeTrackers() {
  TRACKER_IDS.forEach((id) => document.getElementById(id)?.remove());
}

function GlobalSettingsInjector() {
  const { data } = useQuery<GlobalSettings>({ queryKey: ["/api/global-settings"] });
  const injectedKey = useRef<string>("");

  useEffect(() => {
    if (!data) return;

    const clean = (val: string) => (val || "").replace(/[^a-zA-Z0-9_\-.]/g, "");

    const metaPixelId      = clean(data.metaPixelId);
    const facebookMetaTag  = (data.facebookMetaTag || "").trim();
    const googleTagId      = clean(data.googleTagId);
    const googleTagManagerId = clean(data.googleTagManagerId);
    const googleAnalyticsId  = clean(data.googleAnalyticsId);

    // Build a fingerprint of the current values.
    // If nothing changed since last injection, skip entirely.
    const key = [metaPixelId, facebookMetaTag, googleTagId, googleTagManagerId, googleAnalyticsId].join("|");
    if (key === injectedKey.current) return;
    injectedKey.current = key;

    // Remove any previously injected tracker elements.
    removeTrackers();

    // ── Google Tag Manager (loader in <head> + noscript fallback in <body>) ──
    if (googleTagManagerId) {
      const gtmScript = document.createElement("script");
      gtmScript.id = "helaleh-gtm-script";
      gtmScript.innerHTML = [
        `(function(w,d,s,l,i){`,
        `w[l]=w[l]||[];`,
        `w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});`,
        `var f=d.getElementsByTagName(s)[0],`,
        `j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';`,
        `j.async=true;`,
        `j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;`,
        `f.parentNode.insertBefore(j,f);`,
        `})(window,document,'script','dataLayer','${googleTagManagerId}');`,
      ].join("");
      document.head.appendChild(gtmScript);

      const ns = document.createElement("noscript");
      ns.id = "helaleh-gtm-noscript";
      ns.innerHTML = `<iframe src="https://www.googletagmanager.com/ns.html?id=${googleTagManagerId}" height="0" width="0" style="display:none;visibility:hidden"></iframe>`;
      document.body.insertBefore(ns, document.body.firstChild);
    }

    // ── Google Tag / GA4 (gtag.js + inline config) ──
    const primaryGtagId = googleTagId || googleAnalyticsId;
    if (primaryGtagId) {
      const gtagSrc = document.createElement("script");
      gtagSrc.id = "helaleh-gtag-script";
      gtagSrc.async = true;
      gtagSrc.src = `https://www.googletagmanager.com/gtag/js?id=${primaryGtagId}`;
      document.head.appendChild(gtagSrc);

      const configCalls = [googleTagId, googleAnalyticsId]
        .filter(Boolean)
        .map((id) => `gtag('config','${id}');`)
        .join(" ");

      const gtagInline = document.createElement("script");
      gtagInline.id = "helaleh-gtag-inline";
      gtagInline.innerHTML = [
        `window.dataLayer=window.dataLayer||[];`,
        `function gtag(){dataLayer.push(arguments);}`,
        `gtag('js',new Date());`,
        configCalls,
      ].join(" ");
      document.head.appendChild(gtagInline);
    }

    // ── Meta Pixel ──
    if (metaPixelId) {
      const pixelScript = document.createElement("script");
      pixelScript.id = "helaleh-meta-pixel";
      pixelScript.innerHTML = [
        `!function(f,b,e,v,n,t,s){`,
        `if(f.fbq)return;`,
        `n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};`,
        `if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];`,
        `t=b.createElement(e);t.async=!0;t.src=v;`,
        `s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)`,
        `}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');`,
        `fbq('init','${metaPixelId}');`,
        `fbq('track','PageView');`,
      ].join("");
      document.head.appendChild(pixelScript);
    }

    // ── Facebook Domain Verification meta tag ──
    if (facebookMetaTag) {
      document.querySelector('meta[name="facebook-domain-verification"]')?.remove();
      const meta = document.createElement("meta");
      meta.id = "helaleh-fb-meta-tag";
      meta.name = "facebook-domain-verification";
      meta.content = facebookMetaTag;
      document.head.appendChild(meta);
    }
  }, [data]);

  return null;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/properties/:slug" component={PropertyDetail} />
      <Route path="/communities/:slug" component={CommunityGuide} />
      <Route path="/about" component={About} />
      <Route path="/services/acquisition" component={PrimeAssetAcquisition} />
      <Route path="/consultation" component={PrivateConsultation} />
      <Route path="/careers" component={Careers} />
      <Route path="/faqs" component={FAQs} />
      <Route path="/contact" component={Contact} />
      <Route path="/services/disposition" component={AssetDisposition} />
      <Route path="/services/advisory" component={StrategicAdvisory} />
      <Route path="/services/relocation" component={RelocationConcierge} />
      <Route path="/market-intelligence" component={MarketIntelligence} />
      <Route path="/strategic-advisory" component={StrategicAdvisory} />
      <Route path="/prestigious-enclaves" component={PrestigiousEnclaves} />
      <Route path="/blog" component={Blog} />
      <Route path="/journal/:slug" component={ArticleView} />
      <Route path="/collection" component={LuxeCollection} />
      <Route path="/luxe" component={LuxeCollection} />
      <Route path="/buy" component={BuyCollection} />
      <Route path="/developers" component={DevelopersDirectory} />
      <Route path="/communities" component={CommunitiesDirectory} />
      <Route path="/near-completion" component={NearCompletion} />
      <Route path="/off-plan/new-launches" component={NewLaunches} />
      <Route path="/sell" component={Sell} />
      <Route path="/advanced-search" component={AdvancedSearchPage} />
      <Route path="/helaleh-os" component={HelalehOS} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const [location] = useLocation();
  const isHelalehOS = location === "/helaleh-os";

  return (
    <QueryClientProvider client={queryClient}>
      <ArticlesProvider>
        <TooltipProvider>
          <GlobalSettingsInjector />
          <ScrollToTop />
          <div className="min-h-screen bg-[#FAFAFA]">
            {!isHelalehOS && <Navbar />}
            <main><Router /></main>
            {!isHelalehOS && <Footer />}
            {!isHelalehOS && <FloatingWidgets />}
          </div>
          <Toaster />
        </TooltipProvider>
      </ArticlesProvider>
    </QueryClientProvider>
  );
}

export default App;
