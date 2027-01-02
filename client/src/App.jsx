import React, { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, Outlet, useLocation } from 'react-router-dom';
import { trackPageView } from './utils/analytics';

// Public Common Components
import Header from './components/common/Header';
import Footer from './components/common/Footer';
import MobileStickyBar from './components/common/MobileStickyBar';
import { useModal } from './context/ModalContext';

const InspectionModal = lazy(() => import('./components/common/InspectionModal'));
const CompanyProfileModal = lazy(() => import('./components/common/CompanyProfileModal'));
const RoboticCursor = lazy(() => import('./components/common/RoboticCursor'));

// High-Priority Critical Public Page (Direct Load for Instant First Contentful Paint)
import HomePage from './pages/HomePage';

// Secondary Public Pages (Lazy Loaded on Demand to Keep Main Bundle Ultra-Light)
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const ServiceDetailPage = lazy(() => import('./pages/ServiceDetailPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));
const HVACDivisionPage = lazy(() => import('./pages/HVACDivisionPage'));
const KitchenDivisionPage = lazy(() => import('./pages/KitchenDivisionPage'));
const IndustriesPage = lazy(() => import('./pages/IndustriesPage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'));
const ProcessPage = lazy(() => import('./pages/ProcessPage'));
const LocationsPage = lazy(() => import('./pages/LocationsPage'));
const LocationDetailPage = lazy(() => import('./pages/LocationDetailPage'));
const CorporateSolutionsPage = lazy(() => import('./pages/CorporateSolutionsPage'));
const BlogsPage = lazy(() => import('./pages/BlogsPage'));
const BlogDetailPage = lazy(() => import('./pages/BlogDetailPage'));
const SeoCityLandingPage = lazy(() => import('./pages/SeoCityLandingPage'));
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage'));
const TermsPage = lazy(() => import('./pages/TermsPage'));
const InternationalProjectsPage = lazy(() => import('./pages/InternationalProjectsPage'));
const SubmarineDuctCleaningPage = lazy(() => import('./pages/SubmarineDuctCleaningPage'));
const CountrySeoLandingPage = lazy(() => import('./pages/CountrySeoLandingPage'));
import { COUNTRY_SEO_SLUGS } from './data/internationalCountriesData';
import { INDIA_STATE_PAGES } from './data/indiaStatesData';

const SEO_CITY_SLUGS = [
  'duct-cleaning-delhi',
  'duct-cleaning-noida',
  'duct-cleaning-gurgaon',
  'duct-cleaning-ghaziabad',
  'duct-cleaning-lucknow',
  'duct-cleaning-patna',
  'duct-cleaning-mumbai',
  'duct-cleaning-pune',
  'duct-cleaning-hyderabad',
  'duct-cleaning-bangalore',
  'duct-cleaning-chennai',
  'duct-cleaning-kolkata',
  'duct-cleaning-ahmedabad',
  'duct-cleaning-surat',
  'duct-cleaning-jaipur',
  'duct-cleaning-indore',
  'duct-cleaning-kochi',
  'duct-cleaning-bhopal',
  'duct-cleaning-jabalpur',
  'duct-cleaning-panipat',
  'duct-cleaning-jammu-kashmir',
  'hvac-duct-cleaning-delhi',
  'commercial-duct-cleaning-noida',
  'industrial-duct-cleaning-mumbai',
  'ac-duct-cleaning-lucknow',
  'residential-duct-cleaning-delhi',
  'robotic-duct-cleaning-hyderabad',
  ...Object.keys(INDIA_STATE_PAGES),
];

// Minimal Suspense Spinner
const PageLoader = () => (
  <div className="min-h-[50vh] flex items-center justify-center">
    <div className="w-8 h-8 border-3 border-rose-600 border-t-transparent rounded-full animate-spin"></div>
  </div>
);

// Layout wrapper for Public Pages
const PublicLayout = () => {
  const { isInspectionOpen, isBrochureOpen } = useModal();
  const location = useLocation();

  useEffect(() => {
    trackPageView(location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <MobileStickyBar />
      {isInspectionOpen && (
        <Suspense fallback={null}>
          <InspectionModal />
        </Suspense>
      )}
      {isBrochureOpen && (
        <Suspense fallback={null}>
          <CompanyProfileModal />
        </Suspense>
      )}
      {typeof window !== 'undefined' && !window.matchMedia('(pointer: coarse)').matches && (
        <Suspense fallback={null}>
          <RoboticCursor />
        </Suspense>
      )}
    </div>
  );
};

const App = () => {
  return (
    <Routes>
      {/* Public Pages */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/:slug" element={<ServiceDetailPage />} />
        <Route path="/hvac-cleaning" element={<HVACDivisionPage />} />
        <Route path="/kitchen-exhaust-cleaning" element={<KitchenDivisionPage />} />
        <Route path="/industries" element={<IndustriesPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:slug" element={<ProjectDetailPage />} />
        <Route path="/process" element={<ProcessPage />} />
        <Route path="/locations" element={<LocationsPage />} />
        <Route path="/locations/:slug" element={<LocationDetailPage />} />
        <Route path="/corporate-solutions" element={<CorporateSolutionsPage />} />
        <Route path="/blog" element={<BlogsPage />} />
        <Route path="/blog/:slug" element={<BlogDetailPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/terms-and-conditions" element={<TermsPage />} />
        <Route path="/international-projects" element={<InternationalProjectsPage />} />
        <Route path="/submarine-duct-cleaning" element={<SubmarineDuctCleaningPage />} />
        {COUNTRY_SEO_SLUGS.map((countrySlug) => (
          <Route
            key={countrySlug}
            path={`/${countrySlug}`}
            element={<CountrySeoLandingPage slugOverride={countrySlug} />}
          />
        ))}

        {/* Location-Wise & Service-City SEO Landing Pages */}
        {SEO_CITY_SLUGS.map((seoSlug) => (
          <Route
            key={seoSlug}
            path={`/${seoSlug}`}
            element={<SeoCityLandingPage slugOverride={seoSlug} />}
          />
        ))}

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
};

export default App;
