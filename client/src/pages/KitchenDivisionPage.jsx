import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Flame,
  CheckCircle2,
  Shield,
  ArrowRight,
  Phone,
  UtensilsCrossed,
  Hotel,
  AlertTriangle,
  Building,
} from 'lucide-react';
import API, { HAS_REMOTE_API } from '../services/api';
import { useModal } from '../context/ModalContext';
import { useSettings } from '../context/SettingsContext';
import SEO from '../components/common/SEO';
import BeforeAfterSlider from '../components/common/BeforeAfterSlider';
import { servicesData } from '../data/servicesData';

const kitchenFallbackServices = Object.values(servicesData).filter((s) => s.division === 'kitchen');

const KitchenDivisionPage = () => {
  const { openInspectionModal } = useModal();
  const { settings } = useSettings();
  const cleanPhone = (settings.primaryPhone || '+918896921318').replace(/\s+/g, '');
  const [services, setServices] = useState(kitchenFallbackServices);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!HAS_REMOTE_API) {
      setLoading(false);
      return;
    }
    const fetchKitchenServices = async () => {
      try {
        const res = await API.get('/services?division=kitchen');
        if (res.data?.success) {
          setServices(res.data.services);
        }
      } catch (err) {
        console.error('Error fetching kitchen services:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchKitchenServices();
  }, []);

  return (
    <>
      <SEO
        title="Commercial Kitchen Exhaust Cleaning India | RDC Pvt Ltd"
        description="NFPA 96-compliant commercial kitchen exhaust cleaning, hood degreasing, grease duct scraping, and rooftop blower maintenance across India."
        canonical="https://www.roboticductcleaning.com/kitchen-exhaust-cleaning"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'Commercial Kitchen Exhaust & Grease Duct Cleaning',
          provider: {
            '@type': 'Organization',
            name: 'Shukla Enterprises',
            url: 'https://www.roboticductcleaning.com',
          },
          areaServed: 'India',
        }}
      />

      {/* Hero Banner */}
      <section className="bg-navy-950 text-white py-16 sm:py-20 border-b border-navy-800 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 bg-safety-500/10 text-safety-400 border border-safety-500/30 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
              <Flame className="w-4 h-4" />
              Division B: Kitchen Fire Safety & Ventilation
            </div>
            <h1 className="text-3xl sm:text-5xl font-heading font-black tracking-tight text-white leading-tight">
              Commercial Kitchen Exhaust & Grease Duct Cleaning
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Complete bare-metal degreasing of kitchen hoods, baffle filters, horizontal grease ducts, tall vertical shafts, and rooftop exhaust blowers conforming strictly to NFPA 96 standards.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={() => openInspectionModal('Commercial Kitchen Exhaust Cleaning')}
                className="bg-safety-500 hover:bg-safety-600 text-white font-bold text-xs sm:text-sm uppercase tracking-wider px-7 py-3.5 rounded-xl shadow-xl transition"
              >
                Request Free Grease Inspection
              </button>
              <a
                href={`tel:${cleanPhone}`}
                className="bg-navy-900 hover:bg-navy-850 text-white font-bold text-xs sm:text-sm uppercase tracking-wider px-6 py-3.5 rounded-xl border border-navy-700 flex items-center gap-2"
              >
                <Phone className="w-4 h-4 text-safety-400" /> {settings.primaryPhone || '+91 88969 21318'}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Critical Hazard Alert Strip */}
      <section className="bg-amber-500 text-navy-950 py-4 px-4 font-bold text-xs sm:text-sm uppercase tracking-wider">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-3 text-center">
          <AlertTriangle className="w-5 h-5 shrink-0" />
          <span>NFPA 96 Notice: Accumulated grease exceeding 50 microns is an immediate fire hazard and grounds for insurance claim repudiation.</span>
        </div>
      </section>

      {/* Before/After Showcase */}
      <section className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <BeforeAfterSlider
              beforeImage="/images/real_projects/sri_balaji_action/before_custom.jpg"
              afterImage="/images/real_projects/sri_balaji_action/after_custom.jpg"
              title="Hotel Main Production Kitchen Hood Canopy & Grease Duct (Mumbai)"
              beforeLabel="Before"
              afterLabel="After"
            />
            <div className="space-y-4">
              <span className="text-xs font-bold text-safety-600 uppercase tracking-widest">
                Fire Safety Engineering
              </span>
              <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-navy-950">
                Bare-Metal Mechanical Scraping & 190°F Hot Jetting
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                Superficial chemical wiping leaves dangerous flammable grease hidden inside horizontal runs and vertical duct shafts. Our certified technical crews physically scrape all accessible surfaces down to bare metal, apply food-safe industrial degreasing foam, and pressure-wash the entire run with 190°F hot water.
              </p>
              <div className="space-y-2 text-xs">
                <div className="flex items-center gap-2 font-semibold text-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-safety-500" />
                  <span>Eliminates catastrophic kitchen grease fire risk entirely</span>
                </div>
                <div className="flex items-center gap-2 font-semibold text-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-safety-500" />
                  <span>Restores maximum suction CFM over cooking ranges and fryers</span>
                </div>
                <div className="flex items-center gap-2 font-semibold text-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-safety-500" />
                  <span>Affixes certified NFPA 96 fire safety stickers for insurance renewal</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-heading font-extrabold text-navy-950">
              Kitchen Exhaust Division Services Catalog
            </h2>
            <p className="text-slate-600 text-sm mt-2">
              Select any specialized kitchen ventilation service below to inspect our procedures and equipment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div
                key={service._id}
                className="bg-white rounded-2xl border border-slate-200 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between group"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.heroImage}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 bg-safety-500 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded shadow">
                    {service.category}
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-heading font-bold text-navy-950 text-base mb-2 group-hover:text-safety-600 transition">
                      <Link to={`/services/${service.slug}`}>{service.title}</Link>
                    </h3>
                    <p className="text-slate-600 text-xs leading-relaxed line-clamp-3 mb-4">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <button
                      onClick={() => openInspectionModal(service.title)}
                      className="text-xs font-bold text-safety-600 hover:text-safety-700"
                    >
                      Book Audit
                    </button>
                    <Link
                      to={`/services/${service.slug}`}
                      className="text-xs font-bold text-navy-900 group-hover:text-safety-600 flex items-center gap-1 transition"
                    >
                      Details <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default KitchenDivisionPage;
