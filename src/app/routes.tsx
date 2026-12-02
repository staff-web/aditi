import { useEffect } from "react";
import { createBrowserRouter, Navigate, Outlet, useLocation } from "react-router";
import { FloatingChatbot } from "./components/FloatingChatbot";
import { Footer } from "./components/Footer";
import { PremiumNavigation } from "./components/PremiumNavigation";
import { HomePage } from "./pages/HomePage";

import { SoftwareDevelopmentPage } from "./pages/1. What We Do/1. Software Development";
import { DigitalTransformationPage } from "./pages/1. What We Do/2. Digital Transformation";
import { ResearchDevelopmentPage } from "./pages/1. What We Do/3. Research & Development";
import { EngineersOutsourcingPage } from "./pages/1. What We Do/4. Engineers Outsourcing";

import { AboutAditiPage } from "./pages/2. Who We Are/1. About ADITI";
import { AwardRecognitionPage } from "./pages/2. Who We Are/2. Award & Recognition";
import { LifeAtAditiPage } from "./pages/2. Who We Are/3. Life at ADITI";
import { EsgSdgPage } from "./pages/2. Who We Are/4. ESG & SDG";

import { CustomerPartnerPage } from "./pages/3. Customer & Partner/CustomerPartnerPage";
import { PortfolioPage } from "./pages/4. Portfolio/PortfolioPage";
import { InsightInnovationPage } from "./pages/5. Insight & Innovation/InsightInnovationPage";
import { ProductsPage } from "./pages/6. Ecosystem/1. Products";
import { PerspectivesInnovationPage } from "./pages/6. Ecosystem/2. Perspectives & Innovation";
import { CareersPage } from "./pages/6. Ecosystem/3. Careers";
import { ContactUsPage } from "./pages/7. Contact/ContactPage";

function SiteLayout() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [location.pathname, location.hash]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <PremiumNavigation />
      <Outlet />
      <Footer />
      <FloatingChatbot />
    </div>
  );
}

export const router = createBrowserRouter([
  {
    path: "/",
    Component: SiteLayout,
    children: [
      { index: true, Component: HomePage },

      // 1. What We Do (dropdown only — direct routes to each service)
      { path: "what-we-do/software-development", Component: SoftwareDevelopmentPage },
      { path: "what-we-do/digital-transformation", Component: DigitalTransformationPage },
      { path: "what-we-do/research-and-development", Component: ResearchDevelopmentPage },
      { path: "what-we-do/engineers-outsourcing", Component: EngineersOutsourcingPage },
      { path: "what-we-do", element: <Navigate to="/what-we-do/software-development" replace /> },

      // 2. Who We Are (dropdown only — direct routes to each subpage)
      { path: "who-we-are/about-aditi", Component: AboutAditiPage },
      { path: "who-we-are/award-and-recognition", Component: AwardRecognitionPage },
      { path: "who-we-are/life-at-aditi", Component: LifeAtAditiPage },
      { path: "who-we-are/esg-sdg", Component: EsgSdgPage },
      { path: "who-we-are", element: <Navigate to="/who-we-are/about-aditi" replace /> },
      { path: "esg-sdg", element: <Navigate to="/who-we-are/esg-sdg" replace /> },

      // 3-5. Top-level pages
      { path: "customer-partner", Component: CustomerPartnerPage },
      { path: "portfolio", Component: PortfolioPage },
      { path: "insight-innovation", Component: InsightInnovationPage },

      // 6. Ecosystem
      { path: "products", Component: ProductsPage },
      { path: "perspectives-innovation", Component: PerspectivesInnovationPage },
      { path: "blog", element: <Navigate to="/perspectives-innovation" replace /> },
      { path: "careers", Component: CareersPage },

      // 7. Contact
      { path: "contact", Component: ContactUsPage },

      // Fallback
      { path: "*", element: <Navigate to="/" replace /> },
    ],
  },
]);
