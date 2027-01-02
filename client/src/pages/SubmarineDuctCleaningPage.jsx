import React from 'react';
import { Link } from 'react-router-dom';
import {
  Anchor,
  ShieldCheck,
  ArrowRight,
  PhoneCall,
  ChevronRight,
  CheckCircle2,
  Globe,
} from 'lucide-react';
import SEO from '../components/common/SEO';
import QuickServiceQuoteForm from '../components/common/QuickServiceQuoteForm';
import { useSettings } from '../context/SettingsContext';
import {
  SUBMARINE_GALLERY,
  SUBMARINE_SCOPES,
  COUNTRY_SEO_PAGES,
} from '../data/internationalCountriesData';

const SubmarineDuctCleaningPage = () => {
  const { settings } = useSettings();
  const phone = settings?.phone || '+91 88969 21318';
  const countries = Object.values(COUNTRY_SEO_PAGES);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Submarine & Naval Marine HVAC Duct Cleaning',
    provider: {
      '@type': 'Organization',
      name: 'Shukla Enterprises',
      url: 'https://www.roboticductcleaning.com',
    },
    areaServed: countries.map((c) => c.country),
    description:
      'Specialized submarine closed-loop HVAC duct cleaning, 4K robotic CCTV inspection, battery exhaust, and galley grease extraction for dry-dock refits worldwide.',
  };

  return (
    <>
      <SEO
        title="Submarine HVAC & Ventilation Duct Cleaning | Global"
        description="Specialized submarine closed-loop HVAC, battery exhaust, galley hood, and 4K robotic CCTV duct cleaning for naval & marine dry-dock refits worldwide."
        canonical="https://www.roboticductcleaning.com/submarine-duct-cleaning"
        schema={schema}
      />

      {/* Hero */}
      <section className="relative bg-navy-950 text-white py-14 sm:py-20 border-b border-navy-800 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-400">
              <Link to="/" className="hover:text-white transition">Home</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <Link to="/international-projects" className="hover:text-white transition">International Projects</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-slate-200 font-semibold">Submarine Duct Cleaning</span>
            </nav>

            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-safety-400">
              <Anchor className="w-4 h-4" />
              Submarine &amp; Marine Confined-Space HVAC Division
            </span>

            <h1 className="text-3xl sm:text-5xl font-heading font-extrabold tracking-tight">
              Submarine HVAC &amp; Ventilation Duct Cleaning Services
            </h1>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Inside a submerged vessel, every cubic meter of air is continuously recirculated. Salt-mist aerosol, thermal condensation biofilm, galley grease, and lint inside narrow pressure-hull trunking directly impact crew respiratory health and fire safety. Shukla Enterprises mobilizes certified Indian engineers and compact 4K robotic CCTV crawlers for dry-dock and alongside submarine refits across 28+ countries.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#submarine-quote"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-safety-500 hover:bg-safety-400 text-navy-950 font-bold text-sm transition"
              >
                Request Submarine Refit Quote
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={`tel:${phone.replace(/[^+\d]/g, '')}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-navy-900 border border-navy-700 hover:border-safety-400 text-white font-semibold text-sm transition"
              >
                <PhoneCall className="w-4 h-4 text-safety-400" />
                {phone}
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-navy-700 shadow-2xl">
              <img
                src="/images/submarine/sub-1.webp"
                alt="Submarine HVAC and internal ventilation duct cleaning division"
                width="640"
                height="360"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Technical Scopes */}
      <section className="py-14 bg-white text-slate-800 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-navy-950">
              Submarine &amp; Marine Duct Remediation Scopes
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2">
              Engineered for tight pressure-hull bulkheads, non-sparking safety requirements, and zero-dust HEPA H14 negative-air containment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SUBMARINE_SCOPES.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6 space-y-2"
              >
                <div className="flex items-center gap-2 font-heading font-bold text-navy-950 text-lg">
                  <ShieldCheck className="w-5 h-5 text-safety-600 shrink-0" />
                  <span>{item.title}</span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10-Image Submarine Fleet & Operations Gallery */}
      <section className="py-14 bg-slate-50 text-slate-800 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-navy-950">
              Submarine &amp; Undersea Fleet Visual Reference
            </h2>
            <p className="text-slate-600 text-sm mt-2">
              Visual showcase of submarine classes, sealed hull intakes, cold-water condensation zones, and refit environments supported by our mobile engineering teams.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {SUBMARINE_GALLERY.map((img, i) => (
              <figure
                key={img.src}
                className="rounded-xl overflow-hidden bg-white border border-slate-200 shadow-sm flex flex-col"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading={i < 2 ? 'eager' : 'lazy'}
                  width="400"
                  height="240"
                  className="w-full h-40 object-cover"
                />
                <figcaption className="p-3 text-xs font-semibold text-navy-950 leading-snug">
                  {img.title}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 28 Country SEO Directory */}
      <section className="py-14 bg-white text-slate-800 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-700">
              <Globe className="w-4 h-4" />
              28 International Country Service Pages
            </span>
            <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-navy-950 mt-1">
              Submarine &amp; HVAC Duct Cleaning by Country
            </h2>
            <p className="text-slate-600 text-sm mt-2">
              Select a country below for shipyard/port coverage, submarine &amp; marine duct cleaning capabilities, and commercial HVAC turnkey mobilization details.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {countries.map((c) => (
              <Link
                key={c.slug}
                to={`/${c.slug}`}
                className="group rounded-xl border border-slate-200 bg-slate-50 hover:border-safety-500 hover:bg-white p-3.5 transition flex items-center justify-between gap-2"
              >
                <div>
                  <p className="text-xs font-bold text-navy-950 group-hover:text-safety-700">
                    {c.country}
                  </p>
                  <p className="text-[11px] text-slate-500">{c.region}</p>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-safety-600 shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section id="submarine-quote" className="py-14 bg-navy-950 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
            <CheckCircle2 className="w-4 h-4" />
            Direct B2B Engineering Desk
          </div>
          <h2 className="text-2xl sm:text-3xl font-heading font-extrabold">
            Schedule a Submarine or Marine Duct Cleaning Assessment
          </h2>
          <QuickServiceQuoteForm serviceName="Submarine & Marine Duct Cleaning" />
        </div>
      </section>
    </>
  );
};

export default SubmarineDuctCleaningPage;
