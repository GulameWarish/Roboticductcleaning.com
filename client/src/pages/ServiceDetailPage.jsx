import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Phone,
  Mail,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Shield,
  Wrench,
  Camera,
  Activity,
  Flame,
  Fan,
  ChevronDown,
  ChevronUp,
  Maximize2,
  X,
  FileCheck,
  Eye,
  Layers,
  MapPin,
} from 'lucide-react';
import API, { HAS_REMOTE_API } from '../services/api';
import { useModal } from '../context/ModalContext';
import QuickServiceQuoteForm from '../components/common/QuickServiceQuoteForm';
import { useSettings } from '../context/SettingsContext';
import SEO, { buildBreadcrumbSchema } from '../components/common/SEO';
import { getServiceBySlug, servicesData } from '../data/servicesData';
import { PAN_INDIA_LOCATIONS } from '../data/locationsData';

const ServiceDetailPage = () => {
  const { slug } = useParams();
  const { openInspectionModal } = useModal();
  const { settings } = useSettings();
  const cleanPhone = (settings.primaryPhone || '+918896921318').replace(/\s+/g, '');

  const [service, setService] = useState(() => getServiceBySlug(slug));
  const [loading, setLoading] = useState(false);

  // Accordion state: Set of open question indices (all collapsed by default)
  const [openQuestions, setOpenQuestions] = useState({});

  // Active Lightbox image modal state
  const [activeModalImage, setActiveModalImage] = useState(null);

  // Active featured image in gallery
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);

  useEffect(() => {
    // Reset accordion and gallery index when slug changes
    setOpenQuestions({});
    setActiveGalleryIndex(0);
    setActiveModalImage(null);

    const fetchService = async () => {
      try {
        const fallback = getServiceBySlug(slug);
        let merged = { ...fallback };

        if (HAS_REMOTE_API) {
          try {
            const res = await API.get(`/services/${slug}`);
            if (res.data?.success && res.data.service) {
              merged = {
                ...fallback,
                ...res.data.service,
                gallery: fallback.gallery, // prioritize verified 5-image data
                processQuestions: fallback.processQuestions, // prioritize verified process questions
              };
            }
          } catch (apiErr) {
            // Fallback to local data cleanly
          }
        }

        setService(merged);
      } catch (err) {
        console.error('Error fetching service:', err);
        setService(getServiceBySlug(slug));
      } finally {
        setLoading(false);
      }
    };

    fetchService();
  }, [slug]);

  const toggleQuestion = (idx) => {
    setOpenQuestions((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  if (loading) {
    return (
      <div className="py-32 text-center text-slate-500 text-sm">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-rose-600 border-t-transparent mb-4"></div>
        <p className="font-semibold text-slate-700">Loading service engineering specifications...</p>
      </div>
    );
  }

  if (!service) {
    return (
      <div className="py-32 text-center space-y-4">
        <h2 className="text-2xl font-heading font-bold text-slate-900">Service Not Found</h2>
        <Link to="/services" className="text-rose-600 font-semibold underline text-sm">
          Return to services catalog
        </Link>
      </div>
    );
  }

  const isKitchen =
    service.division === 'kitchen' ||
    service.slug.includes('kitchen') ||
    service.slug.includes('grease');

  const galleryItems = service.gallery && service.gallery.length > 0 ? service.gallery : [];
  const currentFeatured = galleryItems[activeGalleryIndex] || galleryItems[0] || null;
  const questionsList = service.processQuestions && service.processQuestions.length > 0 ? service.processQuestions : [];

  const seoTitle =
    service.seoTitle ||
    (`${service.title} in India | RDC Pvt Ltd`.length <= 60
      ? `${service.title} in India | RDC Pvt Ltd`
      : `${service.title} | RDC Pvt Ltd`.length <= 60
        ? `${service.title} | RDC Pvt Ltd`
        : `${service.title} | RDC`.slice(0, 60));

  const rawShort = (service.shortDescription || '').replace(/\s+/g, ' ').trim();
  const cleanCut = rawShort.length > 118 ? rawShort.slice(0, 118).replace(/[,;\s]+\S*$/, '').replace(/[.,;]+$/, '') : rawShort.replace(/\.$/, '');
  const seoDescription =
    service.seoDescription ||
    `${cleanCut}. Pan-India: +91 88969 21318.`.slice(0, 155);

  return (
    <>
      <SEO
        title={seoTitle}
        description={seoDescription}
        canonical={`https://www.roboticductcleaning.com/services/${service.slug}`}
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: service.title,
            provider: {
              '@type': 'Organization',
              name: 'Robotic Duct Cleaning Private Limited (Shukla Enterprises)',
              telephone: '+91-8896921318',
              url: 'https://www.roboticductcleaning.com',
            },
            areaServed: PAN_INDIA_LOCATIONS.map((loc) => ({
              '@type': 'City',
              name: loc.name,
            })),
            description: service.fullDescription,
          },
          buildBreadcrumbSchema([
            { name: 'Home', url: 'https://www.roboticductcleaning.com/' },
            { name: 'Services', url: 'https://www.roboticductcleaning.com/services' },
            { name: service.title, url: `https://www.roboticductcleaning.com/services/${service.slug}` },
          ]),
        ]}
      />

      {/* ==================================================
          SECTION 1: HERO
          ================================================== */}
      <section className="relative min-h-[340px] sm:min-h-[400px] flex items-center bg-slate-900 overflow-hidden border-b border-slate-800">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-overlay pointer-events-none"
          style={{ backgroundImage: "url('/images/acme/hero-bg.png')" }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/85 to-transparent pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 relative z-10 w-full text-center">
          <div className="inline-flex items-center gap-2 bg-rose-500/10 border border-rose-500/30 text-rose-400 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
            <span>Specialized Industrial Division</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-heading font-black text-white tracking-tight">
            {service.title}
          </h1>

          <p className="text-slate-300 text-sm sm:text-base max-w-3xl mx-auto mt-4 leading-relaxed">
            {service.shortDescription}
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {(service.standards || []).map((std, i) => (
              <span
                key={i}
                className="bg-slate-800/80 text-slate-300 border border-slate-700/80 px-3 py-1 rounded-lg text-xs font-medium"
              >
                ✓ {std}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================
          SECTION 2: FEATURE SPLIT BLOCK (EXACT USER SPECIFICATION)
          ================================================== */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Photo */}
            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-xl bg-slate-100 group">
                <img
                  src={service.heroImage || '/images/services_real/hvac_duct_round_before_after.png'}
                  alt={service.title}
                  className="w-full h-80 sm:h-96 object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute bottom-3 left-3 bg-slate-900/85 backdrop-blur-sm text-white px-3 py-1 rounded-lg text-[11px] font-mono tracking-wide border border-slate-700">
                  Verified Field Documentation • Shukla Enterprises
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div className="lg:col-span-6 space-y-6">
              <div className="text-xs font-bold text-rose-600 uppercase tracking-widest">
                {service.badge || (isKitchen ? 'NFPA 96 & IKECA Compliant' : 'NADCA & ASHRAE Certified')}
              </div>

              <h2 className="text-3xl sm:text-4xl font-heading font-black text-slate-900 tracking-tight leading-tight">
                {isKitchen
                  ? 'NFPA 96 & IKECA Compliant Kitchen Exhaust Cleaning'
                  : `Precision ${service.title} & Diagnostic Inspection`}
              </h2>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {service.fullDescription || service.shortDescription}
              </p>

              <div>
                <button
                  onClick={() => openInspectionModal(service.title)}
                  className="bg-slate-900 hover:bg-rose-600 text-white font-bold text-xs uppercase tracking-wider px-8 py-4 rounded-xl transition shadow-md"
                >
                  Request a Site Assessment
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================
          SECTION 3: 5-IMAGE VISUAL EVIDENCE & DETAILED EXPLANATION GALLERY
          "har services ke usska at least 5 image ho or uska main decription ho or ye image kiya hai ye bhi batata ho"
          ================================================== */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Section Header & Main Description */}
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-600 uppercase tracking-widest bg-rose-50 border border-rose-200 px-3 py-1 rounded-full">
              <Camera className="w-3.5 h-3.5" />
              <span>5-Stage Photographic Evidence & Methodology</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-heading font-black text-slate-900 tracking-tight">
              Visual Field Proof & Technical Documentation
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Every phase of our {service.title} service is optically captured with CCTV endoscopic crawlers and borescope cameras. Below are 5 verified field photographs illustrating the step-by-step engineering reality inside the ductwork.
            </p>
          </div>

          {/* Interactive Featured Photo Showcase with Image Overview & Technical Explanation */}
          {currentFeatured && (
            <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0">
              {/* Large Image View */}
              <div className="lg:col-span-7 relative bg-slate-900 flex items-center justify-center min-h-[340px] sm:min-h-[440px] overflow-hidden group">
                <img
                  src={currentFeatured.src}
                  alt={currentFeatured.title}
                  className="w-full h-full object-cover max-h-[500px]"
                />
                <button
                  type="button"
                  onClick={() => setActiveModalImage(currentFeatured)}
                  className="absolute top-4 right-4 bg-slate-900/80 hover:bg-rose-600 text-white p-2.5 rounded-xl backdrop-blur-sm transition border border-white/20 shadow-lg"
                  title="Click to view high-resolution image"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
                <div className="absolute bottom-4 left-4 bg-slate-900/90 text-white text-xs px-3 py-1.5 rounded-lg border border-slate-700 font-mono">
                  {currentFeatured.badge}
                </div>
              </div>

              {/* Image Overview & Technical Explanation */}
              <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between space-y-6 bg-white">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-rose-600 uppercase tracking-widest bg-rose-50 px-2.5 py-1 rounded-md">
                      {currentFeatured.label}
                    </span>
                    <span className="text-xs text-slate-400 font-mono">
                      Phase {activeGalleryIndex + 1} of {galleryItems.length}
                    </span>
                  </div>

                  <h3 className="text-2xl font-heading font-black text-slate-900 leading-snug">
                    {currentFeatured.title}
                  </h3>

                  {/* Highlighted Box: Technical Image Breakdown */}
                  <div className="bg-amber-50/80 border-l-4 border-amber-500 p-4 rounded-r-xl space-y-1.5">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900 uppercase tracking-wider">
                      <Eye className="w-4 h-4 text-amber-600" />
                      <span>Image Overview & Technical Explanation</span>
                    </div>
                    <p className="text-xs sm:text-sm text-amber-950 font-medium leading-relaxed">
                      {currentFeatured.whatIsThis}
                    </p>
                  </div>

                  {/* Technical Specification Box */}
                  <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl space-y-1">
                    <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                      Engineering Specification & Verification
                    </span>
                    <p className="text-xs text-slate-700 leading-relaxed font-mono">
                      {currentFeatured.technicalDetail}
                    </p>
                  </div>
                </div>

                {/* Thumbnail Bar to Switch Among All 5 Images */}
                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                    Select Phase to Inspect:
                  </span>
                  <div className="grid grid-cols-5 gap-2">
                    {galleryItems.map((item, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActiveGalleryIndex(idx)}
                        className={`relative rounded-xl overflow-hidden border-2 transition-all aspect-square ${
                          activeGalleryIndex === idx
                            ? 'border-rose-600 ring-2 ring-rose-500/30 scale-105 shadow-md'
                            : 'border-slate-200 opacity-70 hover:opacity-100 hover:border-slate-400'
                        }`}
                      >
                        <img
                          src={item.src}
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute bottom-0 inset-x-0 bg-slate-900/90 text-white text-[9px] text-center font-bold py-0.5">
                          #{idx + 1}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 5-Card Responsive Grid Showing All 5 Images Simultaneously with Captions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 pt-4">
            {galleryItems.map((item, idx) => (
              <div
                key={idx}
                onClick={() => setActiveGalleryIndex(idx)}
                className={`bg-white rounded-2xl border transition-all duration-300 p-3.5 space-y-3 cursor-pointer group ${
                  activeGalleryIndex === idx
                    ? 'border-rose-500 shadow-lg ring-1 ring-rose-500'
                    : 'border-slate-200 hover:border-slate-300 hover:shadow-md'
                }`}
              >
                <div className="relative rounded-xl overflow-hidden aspect-[4/3] bg-slate-900">
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-2 left-2 bg-slate-900/85 text-white text-[10px] font-bold px-2 py-0.5 rounded">
                    Phase {idx + 1}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <h4 className="text-xs font-heading font-bold text-slate-900 line-clamp-1 group-hover:text-rose-600 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-[11px] text-slate-600 line-clamp-3 leading-relaxed">
                    {item.whatIsThis}
                  </p>
                </div>

                <div className="pt-1 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400">
                  <span className="font-semibold text-rose-600">View Details</span>
                  <span>→</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================
          SECTION 4: TECHNICAL PROBLEMS SOLVED & INDUSTRIAL EQUIPMENT
          ================================================== */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left: Problems Addressed */}
            <div className="bg-slate-50 rounded-3xl p-8 sm:p-10 border border-slate-200 space-y-6">
              <div className="flex items-center gap-2 text-rose-600 font-bold text-xs uppercase tracking-wider">
                <AlertCircle className="w-4 h-4" />
                <span>Operational Vulnerabilities Addressed</span>
              </div>

              <h3 className="text-2xl font-heading font-black text-slate-900">
                Critical Hazards Eliminated by This Service
              </h3>

              <div className="space-y-3.5">
                {(service.problemsAddressed || []).map((prob, i) => (
                  <div key={i} className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-700">
                    <span className="w-5 h-5 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center shrink-0 font-bold text-xs mt-0.5">
                      ✕
                    </span>
                    <span className="leading-relaxed">{prob}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Equipment Used */}
            <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-10 border border-slate-800 space-y-6">
              <div className="flex items-center gap-2 text-cyan-400 font-bold text-xs uppercase tracking-wider">
                <Wrench className="w-4 h-4" />
                <span>Specialized Fleet & Instrumentation</span>
              </div>

              <h3 className="text-2xl font-heading font-black text-white">
                Industrial Equipment Mobilized on Site
              </h3>

              <div className="space-y-3.5">
                {(service.equipmentUsed || []).map((eq, i) => (
                  <div key={i} className="flex items-start gap-3 bg-slate-800/90 p-4 rounded-xl border border-slate-700 text-xs sm:text-sm text-slate-200">
                    <span className="w-5 h-5 rounded-full bg-cyan-950 text-cyan-400 flex items-center justify-center shrink-0 font-bold text-xs mt-0.5 border border-cyan-800">
                      ✓
                    </span>
                    <span className="leading-relaxed">{eq}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================
          SECTION 5: OUR COMPREHENSIVE PROCESS (SERVICE-SPECIFIC ACCORDION)
          "mere services ke hisab se question add karo or user ko sirf qustion dikhe
          jab tak wo down arrow pe click na kare tab tak jab down arrow pe click kare usko uss qustion ka anwer dikhe"
          ================================================== */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-600 uppercase tracking-widest bg-rose-50 border border-rose-200 px-3 py-1 rounded-full">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Standard Operating Procedures & Inquiries</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-heading font-black text-slate-900 tracking-tight">
              Our Comprehensive Process
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
              Click the down arrow on any process question below to inspect our detailed mechanical methodology, equipment parameters, safety controls, and certification protocols for {service.title}.
            </p>
          </div>

          {/* Interactive Process Accordion List */}
          <div className="space-y-4">
            {questionsList.map((qItem, idx) => {
              const isOpen = !!openQuestions[idx];
              return (
                <div
                  key={idx}
                  className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden shadow-sm ${
                    isOpen ? 'border-rose-500 shadow-md ring-1 ring-rose-500/20' : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {/* Question Header Bar: ONLY Question + Down Arrow visible by default */}
                  <button
                    type="button"
                    onClick={() => toggleQuestion(idx)}
                    className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 transition-colors cursor-pointer select-none group"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-center gap-3.5">
                      <span className={`w-8 h-8 rounded-xl font-heading font-bold text-xs flex items-center justify-center shrink-0 transition-colors ${
                        isOpen ? 'bg-rose-600 text-white' : 'bg-slate-100 text-slate-700 group-hover:bg-slate-200'
                      }`}>
                        0{idx + 1}
                      </span>
                      <h3 className="font-heading font-bold text-slate-900 text-sm sm:text-base group-hover:text-rose-600 transition-colors">
                        {qItem.question}
                      </h3>
                    </div>

                    {/* Down Arrow / Up Arrow Toggle */}
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isOpen ? 'bg-rose-50 text-rose-600 rotate-180' : 'bg-slate-100 text-slate-500 group-hover:bg-slate-200'
                    }`}>
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {/* Expandable Answer: Revealed ONLY when user clicks the down arrow */}
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-6 pt-1 border-t border-slate-100 space-y-4 animate-fadeIn">
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                        {qItem.answer}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                        {qItem.equipment && (
                          <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex items-center gap-2.5 text-xs text-slate-700">
                            <Wrench className="w-4 h-4 text-cyan-600 shrink-0" />
                            <div>
                              <span className="block text-[10px] font-bold text-slate-400 uppercase">Tools Deployed</span>
                              <span className="font-medium">{qItem.equipment}</span>
                            </div>
                          </div>
                        )}

                        {qItem.standard && (
                          <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex items-center gap-2.5 text-xs text-slate-700">
                            <Shield className="w-4 h-4 text-emerald-600 shrink-0" />
                            <div>
                              <span className="block text-[10px] font-bold text-slate-400 uppercase">Regulatory Standard</span>
                              <span className="font-medium">{qItem.standard}</span>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================================================
          SECTION 6: WHY CHOOSE SHUKLA ENTERPRISES? (3 PILLARS)
          ================================================== */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <h2 className="text-3xl font-heading font-black text-slate-900 tracking-tight">
              {isKitchen
                ? 'The Safety Standard - Why NFPA 96 Matters?'
                : `Why Choose Robotic & Professional ${service.title}?`}
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              {isKitchen
                ? 'A significant number of commercial kitchen fires are caused by grease accumulation. At Shukla Enterprises, we strictly follow NFPA 96 (Standard for Ventilation Control and Fire Protection of Commercial Cooking Operations).'
                : 'Standard manual cleaning methods often struggle with vertical risers, narrow branches, or contaminated environments where human entry is impossible or unsafe.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 text-center space-y-3 hover:border-rose-400 transition-colors">
              <div className="w-14 h-14 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-heading font-bold text-slate-900">Thoroughness</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Cleaning inaccessible areas that non-certified cleaners often skip, ensuring 100% internal surface coverage.
              </p>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 text-center space-y-3 hover:border-rose-400 transition-colors">
              <div className="w-14 h-14 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
                <Wrench className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-heading font-bold text-slate-900">Methodology</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Using specialized food-safe degreasers, mechanical rotary shafts, and negative air HEPA extractors to achieve the "Bare Metal" standard.
              </p>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 text-center space-y-3 hover:border-rose-400 transition-colors">
              <div className="w-14 h-14 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
                <Camera className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-heading font-bold text-slate-900">Verification</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Grease depth-gauge testing and 1080p robotic borescope video logging to ensure internal residue is within safe compliance limits.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================
          SECTION 7: KITCHEN INSPECTION FREQUENCY TABLE (IF KITCHEN)
          ================================================== */}
      {isKitchen && (
        <section className="py-20 bg-slate-50 border-b border-slate-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10 space-y-2">
              <span className="text-xs font-bold text-rose-600 uppercase tracking-widest">
                Statutory Fire Safety Table
              </span>
              <h2 className="text-2xl sm:text-3xl font-heading font-black text-slate-900 tracking-tight">
                IKECA / NFPA 96 Kitchen Exhaust Inspection Frequency Table
              </h2>
            </div>

            <div className="rounded-2xl overflow-hidden border border-slate-300 shadow-sm bg-white">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-slate-100 border-b border-slate-300 text-slate-800 font-bold uppercase tracking-wider">
                  <tr>
                    <th className="p-4 sm:p-5">Cooking Volume / Type</th>
                    <th className="p-4 sm:p-5">Inspection Frequency</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-slate-700">
                  <tr>
                    <td className="p-4 sm:p-5 font-semibold">Solid fuel cooking (wood / charcoal)</td>
                    <td className="p-4 sm:p-5 text-rose-600 font-bold">Monthly</td>
                  </tr>
                  <tr>
                    <td className="p-4 sm:p-5 font-semibold">High-volume (24-hour, charbroiling, wok)</td>
                    <td className="p-4 sm:p-5 font-bold">Quarterly (Every 3 months)</td>
                  </tr>
                  <tr>
                    <td className="p-4 sm:p-5 font-semibold">Moderate-volume (Typical restaurant)</td>
                    <td className="p-4 sm:p-5 font-bold">Semi-annually (Every 6 months)</td>
                  </tr>
                  <tr>
                    <td className="p-4 sm:p-5 font-semibold">Low-volume (Churches, day camps, seasonal)</td>
                    <td className="p-4 sm:p-5 font-bold">Annually (Once a year)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* ==================================================
          SECTION 7.5: PAN-INDIA REGIONAL HUBS (LOCATION SEO)
          ================================================== */}
      <section className="py-16 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10 space-y-2">
            <div className="inline-flex items-center gap-1.5 bg-rose-50 border border-rose-200 text-rose-700 text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              <MapPin className="w-3.5 h-3.5 text-rose-600" />
              Pan-India Engineering Mobilization
            </div>
            <h2 className="text-2xl sm:text-3xl font-heading font-black text-slate-900">
              {service.title} Across Major Indian Hubs
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm">
              Shukla Enterprises deploys specialized robotic crawlers and high-velocity vacuum extractors across 12+ strategic metropolitan and industrial hubs:
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {PAN_INDIA_LOCATIONS.map((loc) => (
              <Link
                key={loc.slug}
                to={`/locations/${loc.slug}`}
                className="bg-white p-4 rounded-2xl border border-slate-200 hover:border-rose-400 hover:shadow-md transition group flex flex-col justify-between space-y-2"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold text-rose-600 uppercase">
                      {loc.region}
                    </span>
                    <span className="text-[10px] text-slate-400">
                      {loc.completedProjectsCount}+ Projects
                    </span>
                  </div>
                  <h3 className="font-heading font-bold text-slate-900 text-xs sm:text-sm group-hover:text-rose-600 transition mt-1 line-clamp-1">
                    {service.title} in {loc.name}
                  </h3>
                </div>
                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-medium">
                  <span>{loc.state.split('/')[0].trim()}</span>
                  <span className="text-rose-600 group-hover:translate-x-1 transition-transform font-bold">→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================
          SECTION 8: FINAL CTA
          ================================================== */}
      <section className="py-20 bg-slate-900 text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-3xl sm:text-4xl font-heading font-black text-white">
            {isKitchen ? "Don't Wait for a Fire Inspection." : "Don't Guess Your Air Quality - See It for Yourself."}
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            {isKitchen
              ? "Secure your kitchen's fire safety with Shukla Enterprises certified maintenance programs."
              : "Book a robotic inspection today for a clear, visual perspective on your facility's duct health."}
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <a
              href={`tel:${cleanPhone}`}
              className="bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl border border-slate-700 transition flex items-center gap-2"
            >
              <Phone className="w-4 h-4 text-rose-500" />
              Call Our Team
            </a>

            <button
              onClick={() => openInspectionModal(service.title)}
              className="bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs uppercase tracking-wider px-7 py-3.5 rounded-xl transition shadow-lg"
            >
              Request a Site Assessment
            </button>

            <a
              href={`mailto:${settings.email || 'sales@shuklaenterprises.in'}`}
              className="bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl border border-slate-700 transition flex items-center gap-2"
            >
              <Mail className="w-4 h-4 text-rose-500" />
              Email Us
            </a>
          </div>

          <div className="pt-4">
            <QuickServiceQuoteForm serviceName={service.title} />
          </div>

          <div className="pt-6 border-t border-slate-800/80 max-w-4xl mx-auto">
            <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-3">
              Related Services &amp; Pan-India City Hubs
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
              <Link to="/services/robotic-duct-cleaning" className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-rose-600 text-slate-200 transition">Robotic Duct Cleaning</Link>
              <Link to="/services/cctv-duct-inspection" className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-rose-600 text-slate-200 transition">CCTV Duct Inspection</Link>
              <Link to="/services/duct-cleaning-amc" className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-rose-600 text-slate-200 transition">Duct Cleaning AMC</Link>
              <Link to="/services/ahu-cleaning" className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-rose-600 text-slate-200 transition">AHU Cleaning</Link>
              <Link to="/services/dg-stack-cleaning" className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-rose-600 text-slate-200 transition">DG Stack Cleaning</Link>
              <Link to="/duct-cleaning-delhi" className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-rose-600 text-slate-200 transition">Delhi NCR</Link>
              <Link to="/duct-cleaning-mumbai" className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-rose-600 text-slate-200 transition">Mumbai</Link>
              <Link to="/duct-cleaning-bangalore" className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-rose-600 text-slate-200 transition">Bengaluru</Link>
              <Link to="/duct-cleaning-kochi" className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-rose-600 text-slate-200 transition">Kochi / Kerala</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================
          LIGHTBOX MODAL FOR FULL RESOLUTION IMAGE INSPECTION
          ================================================== */}
      {activeModalImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={() => setActiveModalImage(null)}
        >
          <div
            className="bg-slate-900 border border-slate-800 rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveModalImage(null)}
              className="absolute top-4 right-4 z-10 bg-slate-800/80 hover:bg-rose-600 text-white p-2 rounded-full transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="max-h-[65vh] bg-black flex items-center justify-center">
              <img
                src={activeModalImage.src}
                alt={activeModalImage.title}
                className="max-h-[65vh] w-auto object-contain"
              />
            </div>

            <div className="p-6 bg-slate-900 text-white space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-rose-400 uppercase tracking-widest">
                  {activeModalImage.label}
                </span>
                <span className="text-xs text-slate-400 font-mono">
                  {activeModalImage.badge}
                </span>
              </div>
              <h3 className="text-xl font-heading font-bold text-white">
                {activeModalImage.title}
              </h3>
              <div className="bg-slate-800 p-3.5 rounded-xl border border-slate-700">
                <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider block mb-1">
                  Image Overview & Technical Explanation
                </span>
                <p className="text-xs text-slate-200 leading-relaxed">
                  {activeModalImage.whatIsThis}
                </p>
              </div>
              <p className="text-xs text-slate-400 font-mono">
                {activeModalImage.technicalDetail}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ServiceDetailPage;
