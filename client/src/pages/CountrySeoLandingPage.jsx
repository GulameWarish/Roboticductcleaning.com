import React from 'react';
import { Link, useParams, useLocation } from 'react-router-dom';
import {
  Anchor,
  Globe,
  ShieldCheck,
  ArrowRight,
  PhoneCall,
  ChevronRight,
  Building2,
  MapPin,
  HelpCircle,
} from 'lucide-react';
import SEO from '../components/common/SEO';
import QuickServiceQuoteForm from '../components/common/QuickServiceQuoteForm';
import { useSettings } from '../context/SettingsContext';
import {
  COUNTRY_SEO_PAGES,
  SUBMARINE_SCOPES,
} from '../data/internationalCountriesData';
import NotFoundPage from './NotFoundPage';

const CountrySeoLandingPage = ({ slugOverride }) => {
  const params = useParams();
  const location = useLocation();
  const { settings } = useSettings();
  const phone = settings?.phone || '+91 88969 21318';

  const routeSlug =
    slugOverride ||
    params.slug ||
    location.pathname.replace(/^\//, '').replace(/\/$/, '');

  const data = COUNTRY_SEO_PAGES[routeSlug];
  if (!data) return <NotFoundPage />;

  const canonical = `https://www.roboticductcleaning.com/${data.slug}`;
  const siblingCountries = Object.values(COUNTRY_SEO_PAGES)
    .filter((c) => c.slug !== data.slug)
    .slice(0, 8);

  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: data.primaryKeyword,
      provider: {
        '@type': 'Organization',
        name: 'Shukla Enterprises',
        url: 'https://www.roboticductcleaning.com',
      },
      areaServed: data.country,
      description: data.seoDescription,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: data.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.a,
        },
      })),
    },
  ];

  return (
    <>
      <SEO
        title={data.seoTitle}
        description={data.seoDescription}
        canonical={canonical}
        schema={schema}
      />

      {/* Hero */}
      <section className="bg-navy-950 text-white py-14 sm:py-20 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-slate-400">
              <Link to="/" className="hover:text-white transition">Home</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <Link to="/submarine-duct-cleaning" className="hover:text-white transition">Submarine Duct Cleaning</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-slate-200 font-semibold">{data.country}</span>
            </nav>

            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-safety-400">
              <Globe className="w-4 h-4" />
              {data.region} • Turnkey Project Mobilization
            </span>

            <h1 className="text-3xl sm:text-5xl font-heading font-extrabold tracking-tight">
              {data.primaryKeyword}
            </h1>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Shukla Enterprises mobilizes certified Indian duct-cleaning specialists, 4K robotic CCTV crawlers, and HEPA H14 negative-air containment to {data.country} for scheduled submarine refits, marine vessels, and commercial/industrial HVAC contracts.
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {data.secondaryKeywords.map((kw) => (
                <span
                  key={kw}
                  className="text-[11px] bg-navy-900 border border-navy-700 text-slate-300 px-2.5 py-1 rounded-full"
                >
                  {kw}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#country-quote"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-safety-500 hover:bg-safety-400 text-navy-950 font-bold text-sm transition"
              >
                Request {data.shortName} Turnkey Quote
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
                src={data.heroImage}
                alt={data.heroAlt}
                width="640"
                height="360"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Submarine + Commercial Focus */}
      <section className="py-14 bg-white text-slate-800 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 space-y-3">
            <div className="flex items-center gap-2 text-navy-950 font-heading font-bold text-xl">
              <Anchor className="w-5 h-5 text-safety-600 shrink-0" />
              <h2>Submarine &amp; Marine HVAC in {data.shortName}</h2>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">{data.submarineNote}</p>
            <div className="pt-2 space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Key Maritime &amp; Industrial Mobilization Hubs
              </p>
              <ul className="space-y-1">
                {data.hubs.map((hub) => (
                  <li key={hub} className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                    {hub}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 space-y-3">
            <div className="flex items-center gap-2 text-navy-950 font-heading font-bold text-xl">
              <Building2 className="w-5 h-5 text-blue-700 shrink-0" />
              <h2>Commercial &amp; Industrial HVAC in {data.shortName}</h2>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">{data.commercialNote}</p>
            <div className="rounded-xl bg-white border border-slate-200 p-4 text-xs text-slate-600 leading-relaxed">
              <strong className="text-navy-950">Transparent Mobilization Note:</strong> Shukla Enterprises is headquartered in Lucknow, India (Est. 1995) with regional hubs in New Delhi and Kochi. For {data.country}, our teams execute scheduled turnkey contracts on site-by-site mobilization with remote MEP/duct drawing pre-scoping.
            </div>
          </div>
        </div>
      </section>

      {/* Submarine Visual Gallery & Scopes */}
      <section className="py-14 bg-slate-50 text-slate-800 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-navy-950">
                Submarine Ventilation &amp; Robotic Duct Cleaning Capabilities
              </h2>
              <p className="text-slate-600 text-sm mt-1">
                Confined-space mechanical brushing, 4K CCTV inspection, and galley grease extraction.
              </p>
            </div>
            <Link
              to="/submarine-duct-cleaning"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 hover:underline shrink-0"
            >
              View Full Submarine Division
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {data.gallery.map((img) => (
              <figure
                key={img.src}
                className="rounded-xl overflow-hidden bg-white border border-slate-200 shadow-sm"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  width="480"
                  height="280"
                  className="w-full h-48 object-cover"
                />
                <figcaption className="p-3 text-xs font-semibold text-navy-950">
                  {img.title}
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SUBMARINE_SCOPES.map((s) => (
              <div key={s.title} className="bg-white rounded-xl border border-slate-200 p-5 space-y-1.5">
                <div className="flex items-center gap-2 font-bold text-navy-950 text-sm">
                  <ShieldCheck className="w-4 h-4 text-safety-600 shrink-0" />
                  {s.title}
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{s.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-14 bg-white text-slate-800 border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl font-heading font-extrabold text-navy-950 flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-safety-600" />
            Frequently Asked Questions — {data.country}
          </h2>
          <div className="space-y-4">
            {data.faqs.map((faq) => (
              <div key={faq.q} className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-1.5">
                <h3 className="font-bold text-navy-950 text-sm">{faq.q}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>

          <div className="pt-4">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
              Explore Other International Submarine &amp; HVAC Pages
            </p>
            <div className="flex flex-wrap gap-2">
              {siblingCountries.map((c) => (
                <Link
                  key={c.slug}
                  to={`/${c.slug}`}
                  className="text-xs px-3 py-1.5 rounded-lg border border-slate-200 hover:border-safety-500 text-slate-700 hover:text-navy-950 font-medium transition"
                >
                  {c.country}
                </Link>
              ))}
              <Link
                to="/submarine-duct-cleaning"
                className="text-xs px-3 py-1.5 rounded-lg bg-navy-950 text-white font-semibold hover:bg-navy-800 transition"
              >
                All 28 Countries →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Form */}
      <section id="country-quote" className="py-14 bg-navy-950 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl font-heading font-extrabold">
            Request a Submarine or HVAC Duct Cleaning Quote for {data.country}
          </h2>
          <QuickServiceQuoteForm serviceName={`Submarine & HVAC (${data.country})`} />
        </div>
      </section>
    </>
  );
};

export default CountrySeoLandingPage;
