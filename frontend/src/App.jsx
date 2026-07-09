import { Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Shell } from "./components/Layout";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { AboutPage } from "./pages/AboutPage";
import { CandidatePortalPage } from "./pages/CandidatePortalPage";
import { CareersPage } from "./pages/CareersPage";
import { CaseStudiesPage } from "./pages/CaseStudiesPage";
import { ContactPage } from "./pages/ContactPage";
import { DashboardPage } from "./pages/DashboardPage";
import { HomePage } from "./pages/HomePage";
import { ImpactPage } from "./pages/ImpactPage";
import { IndustriesPage } from "./pages/IndustriesPage";
import { InsightsPage } from "./pages/InsightsPage";
import { InvestorRelationsPage } from "./pages/InvestorRelationsPage";
import { JobDetailPage } from "./pages/JobDetailPage";
import { LeadershipPage } from "./pages/LeadershipPage";
import { NewsroomPage } from "./pages/NewsroomPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { PartnersPage } from "./pages/PartnersPage";
import { PlatformsPage } from "./pages/PlatformsPage";
import { PrivacyPolicyPage } from "./pages/PrivacyPolicyPage";
import { ServicesPage } from "./pages/ServicesPage";
import { SolutionsPage } from "./pages/SolutionsPage";
import { SustainabilityPage } from "./pages/SustainabilityPage";
import { TeamPage } from "./pages/TeamPage";
import { TermsPage } from "./pages/TermsPage";

function ScrollToTop() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  return null;
}

export default function App() {
  return (
    <ErrorBoundary>
      <Shell>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/solutions" element={<SolutionsPage />} />
          <Route path="/industries" element={<IndustriesPage />} />
          <Route path="/insights" element={<InsightsPage />} />
          <Route path="/case-studies" element={<CaseStudiesPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/careers/:jobId" element={<JobDetailPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/leadership" element={<LeadershipPage />} />
          <Route path="/partners" element={<PartnersPage />} />
          <Route path="/platforms" element={<PlatformsPage />} />
          <Route path="/sustainability" element={<SustainabilityPage />} />
          <Route path="/investor-relations" element={<InvestorRelationsPage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/newsroom" element={<NewsroomPage />} />
          <Route path="/impact" element={<ImpactPage />} />
          <Route path="/candidate-portal" element={<CandidatePortalPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Shell>
    </ErrorBoundary>
  );
}
