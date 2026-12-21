import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  CheckCircle2,
  Building,
  Shield,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  Wrench,
  Camera,
  Fan,
  Flame,
  Home,
} from 'lucide-react';
import SEO from '../components/common/SEO';
import { useModal } from '../context/ModalContext';
import { getSeoCityPageData, SEO_CITY_PAGES } from '../data/seoCitiesData';
import BeforeAfterSlider from '../components/common/BeforeAfterSlider';

const SeoCityLandingPage = ({ slugOverride }) => {
  const pageData = getSeoCityPageData(slugOverride);
  const { openInspectionModal } = useModal();
  const [openFaq, setOpenFaq] = useState(0);

  if (!pageData) {
    return null;
  }

  const allCities = Object.values(SEO_CITY_PAGES);
  const otherCities = allCities.filter((c) => c.slug !== pageData.slug).slice(0, 8);

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: pageData.primaryKeyword,
        provider: {
          '@type': 'Organization',
          name: 'Robotic Duct Cleaning Private Limited (Shukla Enterprises)',
          telephone: '+91-8896921318',
          url: 'https://www.roboticductcleaning.com',
        },
        areaServed: {
          '@type': 'City',
          name: pageData.city,
        },
        description: pageData.seoDescription,
      },
      {
        '@type': 'FAQPage',
        mainEntity: (pageData.localFaqs || []).map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.a,
          },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.roboticductcleaning.com/' },
          { '@type': 'ListItem', position: 2, name: 'Locations', item: 'https://www.roboticductcleaning.com/locations' },
          { '@type': 'ListItem', position: 3, name: pageData.primaryKeyword, item: `https://www.roboticductcleaning.com/${pageData.slug}` },
        ],
      },
    ],
  };

  const rawCityTitle = pageData.seoTitle || '';
  const citySeoTitle =
    rawCityTitle.length <= 60
      ? rawCityTitle
      : `${pageData.primaryKeyword} | RDC Pvt Ltd`.length <= 60
        ? `${pageData.primaryKeyword} | RDC Pvt Ltd`
        : `${pageData.primaryKeyword} | RDC`.slice(0, 60);

  const rawCityDesc = (pageData.seoDescription || '').replace(/\s+/g, ' ').trim();
  const citySeoDesc =
    rawCityDesc.length <= 155
      ? rawCityDesc
      : `${rawCityDesc.slice(0, 152).replace(/\s+\S*$/, '')}...`;

  return (
    <>
      <SEO
        title={citySeoTitle}
        description={citySeoDesc}
        canonical={`https://www.roboticductcleaning.com/${pageData.slug}`}
        schema={schema}
      />

      {/* Hero Section */}
      <section className="bg-slate-900 text-white py-16 sm:py-20 border-b border-slate-800 relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20 pointer-events-none"
          style={{ backgroundImage: "url('/images/services_v2/hvac_clean_galvanized.webp')" }}
        ></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl space-y-4">
            <div className="inline-flex items-center gap-2 bg-rose-500/15 border border-rose-500/30 text-rose-300 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              <MapPin className="w-3.5 h-3.5 text-rose-400" />
              <span>{pageData.city} • {pageData.state} ({pageData.region})</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-heading font-black tracking-tight leading-tight">
              {pageData.primaryKeyword}
            </h1>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {pageData.localIntro}
            </p>

            {/* Secondary Keyword Tags */}
            <div className="flex flex-wrap gap-2 pt-1">
              {(pageData.secondaryKeywords || []).map((kw, i) => (
                <span
                  key={i}
                  className="bg-slate-800/90 border border-slate-700 text-slate-200 text-[11px] font-medium px-3 py-1 rounded-full"
                >
                  {kw}
                </span>
              ))}
            </div>

            <div className="pt-3 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => openInspectionModal(pageData.primaryKeyword)}
                className="bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs sm:text-sm uppercase tracking-wider px-7 py-3.5 rounded-xl shadow-lg transition cursor-pointer"
              >
                Request Free Quote in {pageData.city}
              </button>
              <a
                href="tel:+918896921318"
                className="bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs sm:text-sm uppercase tracking-wider px-6 py-3.5 rounded-xl border border-slate-700 flex items-center gap-2 transition"
              >
                <Phone className="w-4 h-4 text-rose-400" />
                <span>+91 88969 21318</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Normal / Manual vs Robotic Duct Cleaning Strategy Section */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
            <span className="text-xs font-bold text-rose-600 uppercase tracking-widest">
              Two Proven Engineering Methods
            </span>
            <h2 className="text-2xl sm:text-4xl font-heading font-black text-slate-900">
              Normal Mechanical vs. Robotic Duct Cleaning in {pageData.city}
            </h2>
            <p className="text-slate-600 text-sm">
              We inspect your ductwork first and deploy the safest, most cost-effective cleaning method for your facility in {pageData.city}.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Normal / Manual / Mechanical Duct Cleaning */}
            <div className="bg-slate-50 rounded-3xl border border-slate-200 p-7 sm:p-8 space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-slate-900 text-white flex items-center justify-center shrink-0">
                  <Wrench className="w-5 h-5 text-rose-400" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-rose-600 uppercase tracking-wider">
                    Standard &amp; Accessible Ducts
                  </span>
                  <h3 className="text-xl font-heading font-black text-slate-900">
                    Normal, Manual &amp; Mechanical Duct Cleaning
                  </h3>
                </div>
              </div>

              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Ideal for accessible commercial HVAC trunks, office supply/return plenums, and residential central AC / VRF ducts in {pageData.city}. Combines manual access-panel cleaning, pneumatic rotary brush agitation, and 5,000 CFM HEPA negative-air vacuum extraction.
              </p>

              <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Brush &amp; Vacuum Duct Cleaning:</strong> High-torque rotary brushes loosen settled dust while HEPA vacuums extract debris with zero room contamination.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>AHU, Coil &amp; Filter Wash:</strong> Manual deep cleaning of cooling coils, drain pans, blowers, and supply/return grilles.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Residential Central AC &amp; VRF Ducts:</strong> Clean, quiet, dust-free sanitization for bungalows, villas, and apartments.</span>
                </li>
              </ul>

              <Link
                to="/services/commercial-hvac-duct-cleaning"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-600 hover:text-rose-700 uppercase tracking-wider pt-2"
              >
                <span>Explore Mechanical HVAC Duct Cleaning</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Robotic Duct Cleaning */}
            <div className="bg-slate-900 text-white rounded-3xl border border-slate-800 p-7 sm:p-8 space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-rose-600 text-white flex items-center justify-center shrink-0">
                  <Camera className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-rose-400 uppercase tracking-wider">
                    Concealed, Long &amp; High-Risk Ducts
                  </span>
                  <h3 className="text-xl font-heading font-black text-white">
                    Robotic Duct Cleaning &amp; 4K CCTV Inspection
                  </h3>
                </div>
              </div>

              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                Engineered for long horizontal runs, concealed false-ceiling risers, hospital cleanrooms, and pharmaceutical plants in {pageData.city} where manual entry is impossible without cutting ceilings.
              </p>

              <ul className="space-y-2 text-xs sm:text-sm text-slate-200">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <span><strong>Remote-Controlled 4WD Crawlers:</strong> 50-meter tethered crawlers navigate tight bends and vertical/horizontal shafts effortlessly.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <span><strong>Live 4K Video Verification:</strong> Documented before-and-after CCTV video audit for NABH, WHO-GMP, and corporate facility compliance.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <span><strong>Zero False-Ceiling Damage:</strong> Enters through existing AHU plenums or diffusers with minimal disruption.</span>
                </li>
              </ul>

              <Link
                to="/services/robotic-duct-cleaning"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-400 hover:text-rose-300 uppercase tracking-wider pt-2"
              >
                <span>Explore Robotic Duct Cleaning</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Complete Scope in City: Commercial, Industrial, Residential & Kitchen */}
      <section className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-2.5">
              <Fan className="w-6 h-6 text-rose-600" />
              <h3 className="font-heading font-bold text-slate-900 text-base">Commercial &amp; Office HVAC</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Supply, return, and fresh-air duct cleaning, AHU sanitization, and air balancing for IT parks, offices, and malls in {pageData.city}.
              </p>
              <Link to="/services/commercial-hvac-duct-cleaning" className="text-xs font-bold text-rose-600 inline-flex items-center gap-1">
                Details <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-2.5">
              <Building className="w-6 h-6 text-rose-600" />
              <h3 className="font-heading font-bold text-slate-900 text-base">Industrial &amp; Pharma Ducts</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Heavy dust extraction, cleanroom decontamination, chiller condenser tube brushing, and DG chimney cleaning across {pageData.city} industrial zones.
              </p>
              <Link to="/services/industrial-duct-cleaning" className="text-xs font-bold text-rose-600 inline-flex items-center gap-1">
                Details <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-2.5">
              <Flame className="w-6 h-6 text-rose-600" />
              <h3 className="font-heading font-bold text-slate-900 text-base">Kitchen Exhaust Degreasing</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                NFPA 96 bare-metal degreasing for hotel hoods, baffle filters, vertical grease risers, and rooftop exhaust fans in {pageData.city}.
              </p>
              <Link to="/services/commercial-kitchen-exhaust-cleaning" className="text-xs font-bold text-rose-600 inline-flex items-center gap-1">
                Details <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-2.5">
              <Home className="w-6 h-6 text-rose-600" />
              <h3 className="font-heading font-bold text-slate-900 text-base">Residential Central AC / VRF</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Allergen-free, zero-dust HEPA vacuum cleaning and sanitization for central AC and concealed VRF ducted homes in {pageData.city}.
              </p>
              <Link to="/industries" className="text-xs font-bold text-rose-600 inline-flex items-center gap-1">
                Residential Care <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>

          {/* Local Climate Challenge, Industrial Zones & Industries Served */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 bg-white p-7 rounded-2xl border border-slate-200 space-y-4">
              <h2 className="text-xl font-heading font-extrabold text-slate-900">
                Key Industrial &amp; Commercial Zones in {pageData.city}
              </h2>
              <p className="text-xs text-slate-600 leading-relaxed bg-amber-50 border-l-4 border-amber-500 p-3 rounded-r-lg">
                <strong>Local Air Quality Factor:</strong> {pageData.climateChallenge}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                {(pageData.industrialZones || []).map((z, idx) => (
                  <div key={idx} className="bg-slate-50 border border-slate-200 p-3 rounded-xl flex items-center gap-2 font-medium text-slate-800">
                    <MapPin className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                    <span>{z}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 bg-white p-7 rounded-2xl border border-slate-200 space-y-4">
              <h2 className="text-xl font-heading font-extrabold text-slate-900">
                Industries Served in {pageData.city}
              </h2>
              <div className="space-y-2.5 text-xs sm:text-sm">
                {(pageData.industriesServed || []).map((ind, idx) => (
                  <div key={idx} className="bg-slate-50 border border-slate-200 p-3 rounded-xl flex items-center gap-2.5 font-semibold text-slate-800">
                    <Shield className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{ind}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Local Case Study / Field Proof */}
          {pageData.localProject && (
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <BeforeAfterSlider
                  beforeImage={pageData.localProject.beforeImage}
                  afterImage={pageData.localProject.afterImage}
                  title={`${pageData.localProject.name} — Verified Project`}
                />
              </div>
              <div className="lg:col-span-5 space-y-3">
                <span className="text-[11px] font-bold text-rose-600 uppercase tracking-wider bg-rose-50 px-3 py-1 rounded-full inline-block">
                  Verified Local Case Study
                </span>
                <h3 className="text-2xl font-heading font-black text-slate-900">
                  {pageData.localProject.name}
                </h3>
                <p className="text-xs text-slate-500 font-semibold">{pageData.localProject.location}</p>
                <p className="text-sm text-slate-600 leading-relaxed">{pageData.localProject.summary}</p>
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 hover:text-rose-600 uppercase tracking-wider pt-2"
                >
                  <span>View All Verified Projects</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Local FAQs */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-heading font-black text-slate-900 text-center mb-8">
            Frequently Asked Questions — {pageData.city}
          </h2>
          <div className="space-y-3">
            {(pageData.localFaqs || []).map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="border border-slate-200 rounded-2xl overflow-hidden bg-slate-50">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 font-heading font-bold text-slate-900 text-sm sm:text-base cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    {isOpen ? <ChevronUp className="w-4 h-4 text-rose-600 shrink-0" /> : <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />}
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200/70 pt-3 bg-white">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Internal Links to Other Cities + Final CTA */}
      <section className="py-14 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-b border-slate-800 pb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-heading font-black">
                Book Duct Cleaning Inspection in {pageData.city}
              </h2>
              <p className="text-slate-300 text-xs sm:text-sm mt-1">
                24x7 mobilization across {pageData.city} &amp; {pageData.state}. Call +91 88969 21318 or request an instant quotation.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openInspectionModal(pageData.primaryKeyword)}
              className="bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs uppercase tracking-wider px-8 py-4 rounded-xl shadow-lg transition cursor-pointer shrink-0"
            >
              Get Free Quote Now
            </button>
          </div>

          <div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
              Other Pan-India Duct Cleaning Locations:
            </div>
            <div className="flex flex-wrap gap-2">
              {otherCities.map((c) => (
                <Link
                  key={c.slug}
                  to={`/${c.slug}`}
                  className="bg-slate-800 hover:bg-rose-600 text-slate-200 hover:text-white text-xs font-medium px-3.5 py-2 rounded-lg border border-slate-700 transition"
                >
                  Duct Cleaning in {c.city}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default SeoCityLandingPage;
