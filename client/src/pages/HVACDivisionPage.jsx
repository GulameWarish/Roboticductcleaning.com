import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Fan,
  CheckCircle2,
  Shield,
  ArrowRight,
  Hospital,
  Factory,
  Building,
  Phone,
  FileCheck,
} from 'lucide-react';
import API, { HAS_REMOTE_API } from '../services/api';
import { useModal } from '../context/ModalContext';
import { useSettings } from '../context/SettingsContext';
import SEO from '../components/common/SEO';
import BeforeAfterSlider from '../components/common/BeforeAfterSlider';
import { servicesData } from '../data/servicesData';

const hvacFallbackServices = Object.values(servicesData).filter((s) => s.division === 'hvac');

const HVACDivisionPage = () => {
  const { openInspectionModal } = useModal();
  const { settings } = useSettings();
  const cleanPhone = (settings.primaryPhone || '+918896921318').replace(/\s+/g, '');
  const [services, setServices] = useState(hvacFallbackServices);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!HAS_REMOTE_API) {
      setLoading(false);
      return;
    }
    const fetchHVACServices = async () => {
      try {
        const res = await API.get('/services?division=hvac');
        if (res.data?.success) {
          setServices(res.data.services);
        }
      } catch (err) {
        console.error('Error fetching HVAC services:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchHVACServices();
  }, []);

  return (
    <>
      <SEO
        title="Commercial HVAC & AHU Duct Cleaning India | RDC"
        description="Commercial HVAC cleaning, AHU/FCU sanitization & robotic duct inspection across India. NADCA-aligned HEPA extraction & video proof: +91 88969 21318."
        canonical="https://www.roboticductcleaning.com/hvac-cleaning"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'Commercial HVAC & Robotic Duct Cleaning Solutions',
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
            <div className="inline-flex items-center gap-2 bg-blue-500/10 text-blue-400 border border-blue-500/30 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
              <Fan className="w-4 h-4" />
              Division A: Industrial Air Systems
            </div>
            <h1 className="text-3xl sm:text-5xl font-heading font-black tracking-tight text-white leading-tight">
              HVAC & Robotic Duct Cleaning Solutions
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Medical-grade decontamination and robotic mechanical brushing for commercial HVAC ductwork, cleanrooms, operation theaters, and industrial air handling systems.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={() => openInspectionModal('Robotic HVAC Duct Cleaning')}
                className="bg-safety-500 hover:bg-safety-600 text-white font-bold text-xs sm:text-sm uppercase tracking-wider px-7 py-3.5 rounded-xl shadow-xl transition"
              >
                Request Robotic HVAC Audit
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

      {/* Before/After Showcase */}
      <section className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <BeforeAfterSlider
              beforeImage="/images/real_projects/kiran_medical_college/photo_5.jpeg"
              afterImage="/images/real_projects/kiran_medical_college/photo_9.jpeg"
              title="Commercial Office Central HVAC Supply Duct (Gurugram)"
              beforeLabel="Before"
              afterLabel="After"
            />
            <div className="space-y-4">
              <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">
                Proven Technology
              </span>
              <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-navy-950">
                Tracked Robotic Crawlers with 360° PTZ Video
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                Conventional hand-brushing cannot reach beyond 2 to 3 meters from an access point. Our tracked robotic inspection and scrubbing rovers navigate up to 50 meters into horizontal and vertical duct runs, scouring internal sheet metal and acoustic lining without damaging insulation.
              </p>
              <div className="space-y-2 text-xs">
                <div className="flex items-center gap-2 font-semibold text-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  <span>5000 CFM Negative Air HEPA extraction prevents indoor dust dispersion</span>
                </div>
                <div className="flex items-center gap-2 font-semibold text-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  <span>Biocidal atomization neutralizes Aspergillus, Legionella and mold</span>
                </div>
                <div className="flex items-center gap-2 font-semibold text-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  <span>Certified compliance with NADCA ACR 2021 & ASHRAE 62.1 standards</span>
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
              HVAC Division Services Catalog
            </h2>
            <p className="text-slate-600 text-sm mt-2">
              Select any specialized service below to review technical methodologies, equipment, and case studies.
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
                  <div className="absolute top-3 left-3 bg-blue-600 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded shadow">
                    {service.category}
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-heading font-bold text-navy-950 text-base mb-2 group-hover:text-blue-600 transition">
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
                      className="text-xs font-bold text-navy-900 group-hover:text-blue-600 flex items-center gap-1 transition"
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

export default HVACDivisionPage;
