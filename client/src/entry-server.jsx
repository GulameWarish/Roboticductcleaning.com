import React from 'react';
import { renderToString } from 'react-dom/server';
import { Routes, Route, Outlet } from 'react-router-dom';
import { StaticRouter } from 'react-router-dom/server';

import Header from './components/common/Header';
import Footer from './components/common/Footer';
import MobileStickyBar from './components/common/MobileStickyBar';
import { ModalProvider } from './context/ModalContext';
import { SettingsProvider } from './context/SettingsContext';
import { SeoSsrContext } from './components/common/SEO';

import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';
import HVACDivisionPage from './pages/HVACDivisionPage';
import KitchenDivisionPage from './pages/KitchenDivisionPage';
import IndustriesPage from './pages/IndustriesPage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import ProcessPage from './pages/ProcessPage';
import LocationsPage from './pages/LocationsPage';
import LocationDetailPage from './pages/LocationDetailPage';
import CorporateSolutionsPage from './pages/CorporateSolutionsPage';
import BlogsPage from './pages/BlogsPage';
import BlogDetailPage from './pages/BlogDetailPage';
import SeoCityLandingPage from './pages/SeoCityLandingPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsPage from './pages/TermsPage';
import InternationalProjectsPage from './pages/InternationalProjectsPage';
import SubmarineDuctCleaningPage from './pages/SubmarineDuctCleaningPage';
import CountrySeoLandingPage from './pages/CountrySeoLandingPage';
import { SEO_CITY_PAGES, SERVICE_CITY_PAGES } from './data/seoCitiesData';
import { INDIA_STATE_PAGES } from './data/indiaStatesData';
import { COUNTRY_SEO_SLUGS } from './data/internationalCountriesData';

const SsrLayout = () => (
  <div className="flex flex-col min-h-screen">
    <Header />
    <main className="flex-1">
      <Outlet />
    </main>
    <Footer />
    <MobileStickyBar />
  </div>
);

export function render(url) {
  const seo = { title: '', description: '', canonical: '', schema: null };

  const html = renderToString(
    <SeoSsrContext.Provider value={seo}>
      <StaticRouter location={url}>
        <ModalProvider>
          <SettingsProvider>
            <Routes>
              <Route element={<SsrLayout />}>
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
                {[...Object.keys(SEO_CITY_PAGES), ...Object.keys(INDIA_STATE_PAGES), ...Object.keys(SERVICE_CITY_PAGES)].map((seoSlug) => (
                  <Route
                    key={seoSlug}
                    path={`/${seoSlug}`}
                    element={<SeoCityLandingPage slugOverride={seoSlug} />}
                  />
                ))}
                <Route path="*" element={<NotFoundPage />} />
              </Route>
            </Routes>
          </SettingsProvider>
        </ModalProvider>
      </StaticRouter>
    </SeoSsrContext.Provider>
  );

  return { html, seo };
}
