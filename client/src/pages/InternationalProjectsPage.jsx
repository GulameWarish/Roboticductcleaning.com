import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, ShieldCheck, ArrowRight, PhoneCall, Building2, CheckCircle2, ChevronRight } from 'lucide-react';
import SEO from '../components/common/SEO';
import { useSettings } from '../context/SettingsContext';

const INTERNATIONAL_REGIONS = [
  {
    region: 'Middle East & GCC (Turnkey Project Mobilization)',
    markets: 'United Arab Emirates (Dubai, Abu Dhabi, Sharjah), Saudi Arabia',
    scope: 'Commercial HVAC duct cleaning, luxury hotel kitchen exhaust degreasing, hospital AHU decontamination, and chiller tube cleaning for large turnkey contracts.',
  },
  {
    region: 'Southeast Asia & Asia-Pacific',
    markets: 'Singapore, Thailand, Philippines, Vietnam, Indonesia',
    scope: '4K robotic CCTV duct inspection, cleanroom HVAC remediation, and industrial exhaust stack cleaning on scheduled project mobilization.',
  },
  {
    region: 'South Asia & Neighboring Markets',
    markets: 'Bangladesh',
    scope: 'Textile & industrial duct cleaning, commercial kitchen exhaust cleaning, and HVAC maintenance contracts.',
  },
  {
    region: 'Global B2B Engineering & Consultation',
    markets: 'United Kingdom, United States, Canada, Australia, Europe, Africa & Latin America',
    scope: 'Technical consultation, robotic HVAC inspection protocols, and enterprise multi-site turnkey project scoping subject to commercial feasibility and visa/mobilization clearance.',
  },
];

const InternationalProjectsPage = () => {
  const { settings } = useSettings();
  const phone = settings?.phone || '+91 88969 21318';

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'International Turnkey Robotic & Commercial HVAC Duct Cleaning',
    provider: {
      '@type': 'Organization',
      name: 'Shukla Enterprises',
      url: 'https://www.roboticductcleaning.com',
    },
    areaServed: ['India', 'United Arab Emirates', 'Saudi Arabia', 'Singapore'],
    description:
      'Turnkey international B2B robotic HVAC duct cleaning, CCTV duct inspection, and commercial kitchen exhaust degreasing mobilized from India for large commercial & industrial contracts.',
  };

  return (
    <>
      <SEO
        title="International HVAC Duct Cleaning Projects | Shukla"
        description="Turnkey B2B robotic HVAC duct cleaning, CCTV inspection, and industrial exhaust contracts for UAE, Saudi Arabia, Singapore, and global enterprise facilities."
        canonical="https://www.roboticductcleaning.com/international-projects"
        schema={schema}
      />

      <section className="bg-navy-950 text-white py-14 sm:py-20 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-400">
            <Link to="/" className="hover:text-white transition">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-slate-200 font-semibold">International Projects</span>
          </nav>
          <div className="max-w-3xl mt-4 space-y-4">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-safety-400">
              <Globe className="w-4 h-4" />
              Global Turnkey B2B Contracting
            </span>
            <h1 className="text-3xl sm:text-5xl font-heading font-extrabold tracking-tight">
              International Robotic & Commercial HVAC Duct Cleaning Projects
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Headquartered in Lucknow, India (Est. 1995) with regional hubs in New Delhi and Kochi, Shukla Enterprises executes large-scale domestic and select international turnkey B2B contracts. We do not operate permanent overseas walk-in branches — instead, we mobilize certified Indian engineering crews and 4K robotic crawler fleets on project-by-project contracts.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-safety-500 hover:bg-safety-400 text-navy-950 font-bold text-sm transition"
              >
                Request International Project Quote
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={`tel:${phone.replace(/[^+\d]/g, '')}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-navy-900 border border-navy-700 hover:border-safety-400 text-white font-semibold text-sm transition"
              >
                <PhoneCall className="w-4 h-4 text-safety-400" />
                {phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-white text-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-navy-950">
              How Overseas Turnkey Mobilization Works
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
              For hospitals, 5-star hospitality groups, industrial plants, and facility management partners in the GCC, Southeast Asia, and global markets, our engineering desk scopes ductwork drawings remotely before dispatching robotic crawlers, HEPA negative-air units, and trained technicians.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {INTERNATIONAL_REGIONS.map((item) => (
              <div
                key={item.region}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6 space-y-3"
              >
                <div className="flex items-center gap-2 text-navy-950 font-heading font-bold text-lg">
                  <Building2 className="w-5 h-5 text-safety-600 shrink-0" />
                  {item.region}
                </div>
                <p className="text-xs font-semibold text-blue-700 uppercase tracking-wide">
                  Target Markets: {item.markets}
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">{item.scope}</p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-navy-950 text-white p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
                <ShieldCheck className="w-4 h-4" />
                Transparent &amp; Verified B2B Execution
              </div>
              <h3 className="text-xl sm:text-2xl font-heading font-bold">
                Planning an Overseas or Multi-Country Facility Audit?
              </h3>
              <ul className="text-xs sm:text-sm text-slate-300 space-y-1 pt-1">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  Remote BOQ &amp; MEP duct drawing review before mobilization
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  Pre &amp; post 4K CCTV robotic video logs and IAQ documentation
                </li>
              </ul>
            </div>
            <Link
              to="/corporate-solutions"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-safety-500 hover:bg-safety-400 text-navy-950 font-bold text-sm shrink-0 transition"
            >
              Enterprise AMC &amp; Tenders
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default InternationalProjectsPage;
