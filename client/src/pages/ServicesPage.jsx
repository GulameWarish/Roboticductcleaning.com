import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Fan,
  Flame,
  Search,
  CheckCircle2,
  ArrowRight,
  Shield,
  Filter,
} from 'lucide-react';
import API, { HAS_REMOTE_API } from '../services/api';
import { useModal } from '../context/ModalContext';
import SEO from '../components/common/SEO';
import { servicesData } from '../data/servicesData';

const ServicesPage = () => {
  const { openInspectionModal } = useModal();
  const defaultFallbackServices = Object.values(servicesData).map((s, idx) => ({
    _id: `srv_${idx + 1}`,
    title: s.title,
    slug: s.slug,
    division: s.division,
    category: s.category,
    shortDescription: s.shortDescription,
    heroImage: s.heroImage,
  }));

  const [services, setServices] = useState(defaultFallbackServices);
  const [filteredServices, setFilteredServices] = useState(defaultFallbackServices);
  const [activeDivision, setActiveDivision] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);

  const serviceImageMap = {
    'commercial-hvac-duct-cleaning': '/images/services_v2/hvac_clean_galvanized.webp',
    'robotic-duct-cleaning': '/images/services_v2/robotic_cctv_collage.webp',
    'commercial-kitchen-exhaust-cleaning': '/images/services_v2/kitchen_hood_clean_1.webp',
    'pipeline-cleaning-services': '/images/services_v2/pipeline_cctv_scale_collage.webp',
    'chiller-water-cleaning-services': '/images/services_v2/chiller_condenser_tubes.webp',
    'industrial-duct-cleaning': '/images/services_v2/hvac_ahu_hall_clean.webp',
    'industrial-sludge-cleaning': '/images/services_v2/sludge_separator_plant.webp',
    'industrial-chimney-cleaning': '/images/services_v2/chimney_factory_stack_1.webp',
    'air-balancing-iaq-testing': '/images/services_v2/iaq_co2_meter.webp',
    'hotel-kitchen-exhaust-cleaning': '/images/services_v2/kitchen_hotel_hood_clean.webp',
    'hospital-duct-cleaning': '/images/services_v2/hospital_sterile_wipe.webp',
    'ozone-uvc-sanitization': '/images/services_v2/pharma_cleanroom_audit.webp',
    'odor-removal-disinfection': '/images/services_v2/sanitization_sprayer.webp',
    'grease-duct-cleaning': '/images/services_v2/kitchen_greasy_plenum.webp',
    'kitchen-hood-cleaning': '/images/services_v2/kitchen_double_hood_clean.webp',
    'ahu-cleaning': '/images/services_v2/hvac_rooftop_ahu_blowers.webp',
    'factory-ventilation-cleaning': '/images/services_v2/industrial_dust_collector.webp',
    'commercial-exhaust-fan-cleaning': '/images/services_v2/kitchen_dirty_blower_wheel.webp',
    'boiler-duct-cleaning': '/images/services_v2/chimney_factory_stack_2.webp',
    'pharmaceutical-cleanroom-cleaning': '/images/services_v2/cleanroom_engineers.webp',
    'kitchen-exhaust-duct-cleaning': '/images/services_v2/kitchen_hood_clean_2.webp',
    'dg-stack-cleaning': '/images/services_v2/chimney_factory_stack_1.webp',
    'cctv-duct-inspection': '/images/services_v2/robotic_cctv_collage.webp',
    'duct-cleaning-amc': '/images/services_v2/hvac_ahu_hall_clean.webp',
    'submarine-duct-cleaning-services': '/images/submarine/before-after-submarine.webp',
  };

  useEffect(() => {
    if (!HAS_REMOTE_API) return;
    const fetchServices = async () => {
      try {
        const res = await API.get('/services');
        if (res.data?.success && Array.isArray(res.data.services) && res.data.services.length > 0) {
          // Merge custom fallback services if missing
          const existingSlugs = new Set(res.data.services.map((s) => s.slug));
          const merged = [...res.data.services];
          for (const defSrv of defaultFallbackServices) {
            if (!existingSlugs.has(defSrv.slug)) merged.push(defSrv);
          }
          setServices(merged);
          setFilteredServices(merged);
        } else {
          setServices(defaultFallbackServices);
          setFilteredServices(defaultFallbackServices);
        }
      } catch (err) {
        setServices(defaultFallbackServices);
        setFilteredServices(defaultFallbackServices);
      } finally {
        setLoading(false);
      }
    };
    fetchServices();
  }, []);

  useEffect(() => {
    let result = services;

    if (activeDivision !== 'all') {
      result = result.filter((s) => s.division === activeDivision);
    }

    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.shortDescription.toLowerCase().includes(q) ||
          s.category.toLowerCase().includes(q)
      );
    }

    setFilteredServices(result);
  }, [activeDivision, searchQuery, services]);

  return (
    <>
      <SEO
        title="Duct Cleaning Services India | Affordable & Certified"
        description="Affordable air duct cleaning, robotic HVAC cleaning, AHU/FCU sanitization & kitchen exhaust degreasing across India. Free site survey: +91 88969 21318."
        canonical="https://www.roboticductcleaning.com/services"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'Commercial, Industrial & Robotic Duct Cleaning Services India',
          provider: {
            '@type': 'Organization',
            name: 'Shukla Enterprises',
            url: 'https://www.roboticductcleaning.com',
          },
          areaServed: 'India',
        }}
      />

      {/* Header Banner */}
      <section className="bg-slate-900 text-white py-20 border-b border-slate-800 relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25 pointer-events-none"
          style={{ backgroundImage: "url('/images/acme/hero-bg.png')" }}
        ></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold text-rose-500 uppercase tracking-widest">
              Engineering Services Catalog
            </span>
            <h1 className="text-3xl sm:text-5xl font-heading font-black text-white tracking-tight">
              Comprehensive Duct Cleaning & Remediation Services
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Specialist mechanical remediation for commercial HVAC air distribution systems,
              cleanrooms, and commercial kitchen grease exhaust systems across India.
            </p>
          </div>
        </div>
      </section>

      {/* Filter and Search Controls Bar */}
      <section className="bg-white border-b border-slate-200 py-6 sticky top-16 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Division Switcher */}
            <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-2 w-full md:w-auto flex-nowrap md:flex-wrap">
              <button
                onClick={() => setActiveDivision('all')}
                className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition whitespace-nowrap shrink-0 cursor-pointer ${
                  activeDivision === 'all'
                    ? 'bg-slate-900 text-white shadow-md'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                All Services ({services.length})
              </button>
              <button
                onClick={() => setActiveDivision('hvac')}
                className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                  activeDivision === 'hvac'
                    ? 'bg-slate-900 text-white shadow-md'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Fan className="w-3.5 h-3.5 text-blue-500" />
                HVAC & Robotic ({services.filter((s) => s.division === 'hvac').length})
              </button>
              <button
                onClick={() => setActiveDivision('kitchen')}
                className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                  activeDivision === 'kitchen'
                    ? 'bg-slate-900 text-white shadow-md'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Flame className="w-3.5 h-3.5 text-rose-500" />
                Kitchen Exhaust ({services.filter((s) => s.division === 'kitchen').length})
              </button>
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search services or codes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-9 pr-4 py-2 text-xs focus:border-slate-800 focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid (Acme Duct Photo Cards) */}
      <section className="py-20 bg-slate-50 text-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="py-20 text-center text-slate-500 text-sm">
              Loading service engineering specifications...
            </div>
          ) : filteredServices.length === 0 ? (
            <div className="py-20 text-center space-y-3">
              <h3 className="text-xl font-heading font-bold text-slate-800">
                No matching services found
              </h3>
              <p className="text-slate-500 text-xs">
                Try clearing your search query or switching categories.
              </p>
              <button
                onClick={() => {
                  setActiveDivision('all');
                  setSearchQuery('');
                }}
                className="text-rose-600 font-bold text-xs uppercase underline"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredServices.map((service) => {
                const cardImg = serviceImageMap[service.slug] || service.heroImage;
                return (
                  <div
                    key={service._id}
                    className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
                  >
                    <div className="h-60 sm:h-64 w-full overflow-hidden bg-slate-100">
                      <img
                        src={cardImg || '/images/services_real/robotic_duct_cleaning_crawler.jpg'}
                        alt={service.title}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = '/images/services_real/robotic_duct_cleaning_crawler.jpg';
                        }}
                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-[10px] font-bold text-rose-600 uppercase tracking-widest">
                            {service.category || service.division}
                          </span>
                        </div>
                        <h3 className="text-lg font-heading font-bold text-slate-900 group-hover:text-rose-600 transition">
                          <Link to={`/services/${service.slug}`}>{service.title}</Link>
                        </h3>
                        <p className="text-xs text-slate-600 line-clamp-2 mt-2 leading-relaxed">
                          {service.shortDescription}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                        <Link
                          to={`/services/${service.slug}`}
                          className="font-bold text-slate-700 hover:text-rose-600 transition flex items-center gap-1 group-hover:underline"
                        >
                          Explore <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                        <button
                          onClick={() => openInspectionModal(service.title)}
                          className="bg-slate-900 hover:bg-rose-600 text-white font-bold text-[11px] px-3.5 py-1.5 rounded-lg transition"
                        >
                          Inspect
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default ServicesPage;
