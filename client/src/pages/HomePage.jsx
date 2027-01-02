import React, { useState, useEffect, lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import {
  Phone,
  Mail,
  MessageSquare,
  ArrowRight,
  Download,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Shield,
  Fan,
  Flame,
  Factory,
  Activity,
  Building2,
  CheckSquare,
  FileCheck,
  ChevronRight,
  PlusCircle,
  Plus,
  ShieldCheck,
  Award,
  MapPin,
} from 'lucide-react';
import { useModal } from '../context/ModalContext';
import { useSettings } from '../context/SettingsContext';
import API from '../services/api';
import { submitLeadEverywhere } from '../services/supabaseLeadService';
import BeforeAfterSlider from '../components/common/BeforeAfterSlider';
import SEO from '../components/common/SEO';
import InteractiveIndiaMap from '../components/common/InteractiveIndiaMap';
import RoboticViewfinderView from '../components/common/RoboticViewfinderView';
import EmergencyResponseBanner from '../components/enterprise/EmergencyResponseBanner';
import RoboticCrawlerSimulator from '../components/enterprise/RoboticCrawlerSimulator';
import VideoProofSection from '../components/enterprise/VideoProofSection';
import { REAL_PROJECTS } from '../data/projectsData';
import { printProjectReport } from '../utils/generateProjectReport';

const RoboticCrawler3DViewer = lazy(() => import('../components/common/RoboticCrawler3DViewer'));
const AddProjectModal = lazy(() => import('../components/common/AddProjectModal'));

const HomePage = () => {
  const { openInspectionModal } = useModal();
  const { settings } = useSettings();

  const [assessmentForm, setAssessmentForm] = useState({
    fullName: '',
    organization: '',
    phone: '',
    email: '',
    description: '',
  });
  const [assessmentLoading, setAssessmentLoading] = useState(false);
  const [assessmentSuccess, setAssessmentSuccess] = useState(null);
  const [assessmentError, setAssessmentError] = useState('');

  // 5 Real Project Sites State
  const [activeProjectTab, setActiveProjectTab] = useState(0);

  // Core Services Category Filter State
  const [activeServiceCategory, setActiveServiceCategory] = useState('All Services');

  // Custom User-Uploaded Projects (Password Protected)
  const [customProjects, setCustomProjects] = useState([]);
  const [isAddProjectOpen, setIsAddProjectOpen] = useState(false);
  const [show3DViewer, setShow3DViewer] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const triggerLoad = () => setShow3DViewer(true);
    const events = ['pointerdown', 'pointermove', 'wheel', 'touchstart', 'keydown'];
    events.forEach((evt) => window.addEventListener(evt, triggerLoad, { once: true, passive: true }));
    return () => {
      events.forEach((evt) => window.removeEventListener(evt, triggerLoad));
    };
  }, []);

  // Load custom projects from BigRock PHP API or localStorage
  useEffect(() => {
    const loadProjects = async () => {
      let loaded = [];
      try {
        const res = await fetch('/api/projects.php');
        const data = await res.json();
        if (data.success && Array.isArray(data.projects) && data.projects.length > 0) {
          loaded = data.projects;
        }
      } catch (_) {}

      // Fallback or merge with localStorage
      try {
        const local = JSON.parse(localStorage.getItem('rdc_custom_projects') || '[]');
        if (local && local.length > 0) {
          const ids = new Set(loaded.map((p) => p.id));
          for (const lp of local) {
            if (!ids.has(lp.id)) loaded.push(lp);
          }
        }
      } catch (_) {}

      setCustomProjects(loaded);
    };

    loadProjects();
  }, []);

  const handleProjectAdded = (newProject) => {
    setCustomProjects((prev) => [newProject, ...prev]);
    setActiveProjectTab(0);
  };

  const handleDeleteProject = async (id) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      try {
        await fetch('/api/projects.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'delete_project',
            password: localStorage.getItem('rdc_admin_password') || 'rdc2026',
            id,
          }),
        });
      } catch (_) {}

      const updated = customProjects.filter((p) => p.id !== id);
      setCustomProjects(updated);
      try {
        localStorage.setItem('rdc_custom_projects', JSON.stringify(updated));
      } catch (_) {}
      setActiveProjectTab(0);
    }
  };

  // Client Logos Category Filter State
  const [activeClientCategory, setActiveClientCategory] = useState('All');

  // Dynamic Metrics (Auto-updates with current year and project additions)
  const currentYear = new Date().getFullYear();
  const dynamicYears = Math.max(30, currentYear - 1995);
  const dynamicProjectsCount = (1500 + customProjects.length).toLocaleString('en-IN') + '+';
  const dynamicClientsCount = (850 + Math.floor(customProjects.length * 0.5)).toLocaleString('en-IN') + '+';

  const cleanPhone = (settings.primaryPhone || '+918896921318').replace(/\s+/g, '');
  const cleanWhatsAppNumber = (settings.whatsappNumber || '+918896921318').replace(/[^0-9]/g, '');

  const handleAssessmentSubmit = async (e) => {
    e.preventDefault();
    setAssessmentLoading(true);
    setAssessmentError('');

    const enquiryId = 'RDC-' + Math.floor(100000 + Math.random() * 900000);
    const submittedData = {
      enquiryId,
      fullName: assessmentForm.fullName,
      organization: assessmentForm.organization,
      phone: assessmentForm.phone,
      email: assessmentForm.email,
      description: assessmentForm.description,
    };

    // Dispatch lead directly to Supabase
    try {
      const payload = {
        enquiryId,
        fullName: submittedData.fullName,
        companyName: submittedData.organization,
        mobileNumber: submittedData.phone,
        email: submittedData.email,
        projectDescription: submittedData.description,
        serviceRequired: 'Site Assessment & Diagnostic Survey',
        facilityType: 'Commercial / Industrial Facility',
        source: 'Homepage Site Assessment Section',
      };
      await submitLeadEverywhere(payload);
    } catch (_) {}

    setAssessmentSuccess({
      enquiryId,
      ...submittedData,
    });
    setAssessmentForm({ fullName: '', organization: '', phone: '', email: '', description: '' });
    setAssessmentLoading(false);
  };

  // Real Service Cards with Real Photos from Shukla Enterprises Presentation
  const realServices = [
    {
      title: 'HVAC Duct Cleaning',
      slug: 'commercial-hvac-duct-cleaning',
      image: '/images/services_v2/hvac_clean_galvanized.webp',
      alt: 'Clean HVAC circular duct before and after restoration',
      description: 'Filter wash, AHU sanitization & HEPA air extraction for commercial air handling ductwork.',
    },
    {
      title: 'Robotic Duct Cleaning',
      slug: 'robotic-duct-cleaning',
      image: '/images/services_v2/robotic_cctv_collage.webp',
      alt: '4-Wheel robotic inspection crawler vehicle with CCTV and high pressure spray',
      description: 'Inspection from 4mm diameter to unlimited pipe lengths with 220V crawlers.',
    },
    {
      title: 'Kitchen Exhaust Duct Cleaning',
      slug: 'commercial-kitchen-exhaust-cleaning',
      image: '/images/services_v2/kitchen_hood_clean_1.webp',
      alt: 'Commercial kitchen grease exhaust hood before and after bare metal degreasing',
      description: 'NFPA 96 fire safety degreasing down to bare metal for commercial kitchens.',
    },
    {
      title: 'Pipeline Cleaning Services',
      slug: 'pipeline-cleaning-services',
      image: '/images/services_v2/pipeline_cctv_scale_collage.webp',
      alt: 'Industrial pipeline hydro-jetting, augers and mineral scale descaling',
      description: 'High-pressure hydro-jetting, mechanical augers, and eco-friendly chemical descaling for industrial and municipal pipelines.',
    },
    {
      title: 'Chiller Water Cleaning Services',
      slug: 'chiller-water-cleaning-services',
      image: '/images/services_v2/chiller_condenser_tubes.webp',
      alt: 'Commercial HVAC chiller condenser tube bundle mechanical brushing and water jetting',
      description: 'Mechanical tube brushing, cooling tower water loop descaling, and condenser chemical flushing for central chiller plants.',
    },
    {
      title: 'Industrial Duct Cleaning',
      slug: 'industrial-duct-cleaning',
      image: '/images/services_v2/hvac_ahu_hall_clean.webp',
      alt: 'Industrial exhaust duct before and after combustible dust remediation',
      description: 'Mastic sealing, air leakage elimination, and industrial dust extraction.',
    },
    {
      title: 'Pipe & Industrial Tube Cleaning',
      slug: 'industrial-sludge-cleaning',
      image: '/images/services_v2/sludge_separator_plant.webp',
      alt: 'High pressure hydro-jetting and heavy chemical sludge descaling',
      description: 'High-pressure hydro-jetting, augers, and eco-friendly descaling agents.',
    },
    {
      title: 'Industrial Chimney & DG Stack',
      slug: 'industrial-chimney-cleaning',
      image: '/images/services_v2/chimney_factory_stack_1.webp',
      alt: 'Industrial boiler stack and DG exhaust chimney cleaning',
      description: 'Top-down robotic scrubbing for boiler stacks and generator exhausts.',
    },
    {
      title: 'Air Balancing & IAQ Testing',
      slug: 'air-balancing-iaq-testing',
      image: '/images/services_v2/iaq_co2_meter.webp',
      alt: 'Air balancing digital velocity measurement and IAQ airflow testing',
      description: 'Digital velocity measurement, damper optimization, and air balancing.',
    },
    {
      title: 'Kitchen Canopy & Hood Degreasing',
      slug: 'hotel-kitchen-exhaust-cleaning',
      image: '/images/services_v2/kitchen_hotel_hood_clean.webp',
      alt: 'Commercial stainless steel kitchen hood damper and canopy cleaning',
      description: 'Grease baffle filters, fire dampers, and canopy steam chemical restoration.',
    },
    {
      title: 'Hospital OT & Cleanroom Duct Sanitization',
      slug: 'hospital-duct-cleaning',
      image: '/images/services_v2/hospital_sterile_wipe.webp',
      alt: 'Hospital sterile duct decontamination, AHU blower, and air filter sanitization',
      description: 'NABH sterile containment, bio-fogging, and surgical suite air purity.',
    },
  ];

  const serviceCategoryMap = {
    'HVAC & Robotic Ducts': [
      'commercial-hvac-duct-cleaning',
      'robotic-duct-cleaning',
      'industrial-duct-cleaning',
      'hospital-duct-cleaning',
      'air-balancing-iaq-testing',
    ],
    'Kitchen & Chimney Exhaust': [
      'commercial-kitchen-exhaust-cleaning',
      'hotel-kitchen-exhaust-cleaning',
      'industrial-chimney-cleaning',
    ],
    'Pipelines & Chiller Water': [
      'pipeline-cleaning-services',
      'chiller-water-cleaning-services',
      'industrial-sludge-cleaning',
    ],
  };

  const serviceCategories = [
    'All Services',
    'HVAC & Robotic Ducts',
    'Kitchen & Chimney Exhaust',
    'Pipelines & Chiller Water',
  ];

  const filteredServices =
    activeServiceCategory === 'All Services'
      ? realServices
      : realServices.filter((s) =>
          serviceCategoryMap[activeServiceCategory]?.includes(s.slug)
        );

  // Home Page displays exactly 4 featured projects (remaining move to dedicated /projects section)
  const displayProjects = [...customProjects, ...REAL_PROJECTS].slice(0, 4);

  // Full Roster of Trusted Leading Organizations from Shukla Enterprises PDF with Official Logos
  const allClients = [
    // Govt & PSUs
    { name: 'ONGC', sub: 'Oil & Natural Gas Corp', category: 'Government & PSUs', tag: 'PSU', logo: '/images/clients_official/ongc.png' },
    { name: 'ISRO', sub: 'Space Research Organisation', category: 'Government & PSUs', tag: 'Govt of India', logo: '/images/clients_official/isro.png' },
    { name: 'NTPC', sub: 'National Thermal Power', category: 'Government & PSUs', tag: 'PSU', logo: '/images/clients_official/ntpc.png' },
    { name: 'BHEL', sub: 'Bharat Heavy Electricals', category: 'Government & PSUs', tag: 'PSU', logo: '/images/clients_official/bhel.png' },
    { name: 'SPMCIL', sub: 'Security Printing & Minting', category: 'Government & PSUs', tag: 'Govt of India', logo: '/images/clients_official/spmcil.png' },
    { name: 'British High Commission', sub: 'New Delhi High Commission', category: 'Government & PSUs', tag: 'Diplomatic', logo: '/images/clients_official/british_high_commission.png' },
    { name: 'Indian Air Force Hospital', sub: 'Armed Forces Medical Services', category: 'Government & PSUs', tag: 'Defence', logo: '/images/clients_official/indian_air_force.png' },
    { name: 'Rifle Factory Ishapore', sub: 'Ministry of Defence', category: 'Government & PSUs', tag: 'Defence', logo: '/images/clients_official/rifle_factory_ishapore.png' },
    { name: 'AHRR Army Hospital', sub: 'Research & Referral', category: 'Government & PSUs', tag: 'Defence Health', logo: '/images/clients_official/army_hospital_ahrr.png' },
    { name: 'Analogics', sub: 'Redefining Technologies', category: 'Government & PSUs', tag: 'Technology', logo: '/images/clients_official/analogics.png' },
    
    // Hospitality
    { name: 'Taj Hotels', sub: 'Palaces & Resorts', category: 'Hotels & Hospitality', tag: '5-Star Luxury', logo: '/images/clients_official/taj.png' },
    { name: 'The Leela Palaces', sub: 'Hotels & Resorts', category: 'Hotels & Hospitality', tag: '5-Star Luxury', logo: '/images/clients_official/the_leela.png' },
    { name: 'ITC Hotels', sub: 'Responsible Luxury', category: 'Hotels & Hospitality', tag: 'Luxury', logo: '/images/clients_official/itc_hotels.png' },
    { name: 'Radisson Hotels', sub: 'Radisson Shimla & Hatgad', category: 'Hotels & Hospitality', tag: '5-Star', logo: '/images/clients_official/radisson.png' },
    { name: 'Club Mahindra', sub: 'Holidays & Resorts India', category: 'Hotels & Hospitality', tag: 'Luxury Resorts', logo: '/images/clients_official/club_mahindra.png' },
    { name: 'Hyatt Regency', sub: 'Luxury Hotels & Resorts', category: 'Hotels & Hospitality', tag: '5-Star', logo: '/images/clients_official/hyatt_regency.png' },
    { name: 'Novotel Hotels', sub: 'Hotels, Suites & Resorts', category: 'Hotels & Hospitality', tag: 'Hospitality', logo: '/images/clients_official/novotel.png' },
    { name: 'Lemon Tree Hotels', sub: 'Premier Business Hotels', category: 'Hotels & Hospitality', tag: 'Hospitality', logo: '/images/clients_official/lemon_tree.png' },
    { name: 'The Khyber', sub: 'Himalayan Resort & Spa', category: 'Hotels & Hospitality', tag: 'Resort & Spa', logo: '/images/clients_official/the_khyber.png' },
    { name: 'Fortune Hotels', sub: 'Member ITC Hotels Group', category: 'Hotels & Hospitality', tag: 'Business Hotels', logo: '/images/clients_official/fortune_itc.png' },
    { name: 'Burger King', sub: 'Commercial Kitchens Chain', category: 'Hotels & Hospitality', tag: 'Quick Service', logo: '/images/clients_official/burger_king.png' },
    { name: 'Namaste India', sub: 'Dairy & Food Facilities', category: 'Hotels & Hospitality', tag: 'Food & Dairy', logo: '/images/clients_official/namaste_india.png' },

    // Hospitals & Healthcare
    { name: 'AIIMS New Delhi', sub: 'Apex Medical Institute', category: 'Hospitals & Healthcare', tag: 'Apex Healthcare', logo: '/images/clients_official/aiims.png' },
    { name: 'PGIMER Chandigarh', sub: 'Medical Education & Research', category: 'Hospitals & Healthcare', tag: 'National Institute', logo: '/images/clients_official/pgimer.png' },
    { name: 'Fortis Healthcare', sub: 'Fortis Kolkata & Pan-India', category: 'Hospitals & Healthcare', tag: 'Super Specialty', logo: '/images/clients_official/fortis.png' },
    { name: 'Apollo Hospitals', sub: 'Touching Lives', category: 'Hospitals & Healthcare', tag: 'Healthcare Group', logo: '/images/clients_official/apollo_hospitals.png' },
    { name: 'Kiran Hospital', sub: 'Kiran Medical College, Surat', category: 'Hospitals & Healthcare', tag: 'Medical College', logo: '/images/clients_official/kiran_hospital.png' },
    { name: 'CARE Hospitals', sub: 'Multi-Specialty Healthcare', category: 'Hospitals & Healthcare', tag: 'Hospitals', logo: '/images/clients_official/care_hospitals.png' },
    { name: 'Aster DM Healthcare', sub: 'Aster Hospitals Network', category: 'Hospitals & Healthcare', tag: 'Healthcare', logo: '/images/clients_official/aster_healthcare.png' },
    { name: 'CK Birla Hospitals', sub: 'RBH Jaipur', category: 'Hospitals & Healthcare', tag: 'Super Specialty', logo: '/images/clients_official/ck_birla_hospital.png' },
    { name: 'Prakash Netra Kendr', sub: 'Specialty Eye & Surgery Center', category: 'Hospitals & Healthcare', tag: 'Specialty Center', logo: '/images/clients_official/prakash_netra_kendr.png' },

    // Industry & Engineering
    { name: 'DLF & DLF Magnolias', sub: 'Golf Links & Cyber City', category: 'Industry & Engineering', tag: 'Infrastructure', logo: '/images/clients_official/dlf.png' },
    { name: 'The Crest', sub: 'DLF Ultra Luxury Residences', category: 'Industry & Engineering', tag: 'High-Rise IAQ', logo: '/images/clients_official/the_crest.png' },
    { name: 'Colliers', sub: 'Corporate Real Estate & FM', category: 'Industry & Engineering', tag: 'Facility Mgmt', logo: '/images/clients_official/colliers.png' },
    { name: 'Aditya Birla Nuvo', sub: 'Industrial Conglomerate', category: 'Industry & Engineering', tag: 'Conglomerate', logo: '/images/clients_official/aditya_birla.png' },
    { name: 'Simbhaoli Sugars', sub: 'Sugar & Chemical Refining', category: 'Industry & Engineering', tag: 'Refining Plants', logo: '/images/clients_official/simbhaoli_sugars.png' },
    { name: 'Bajaj Energy', sub: 'Power Generation & Turbines', category: 'Industry & Engineering', tag: 'Power Plants', logo: '/images/clients_official/bajaj_energy.png' },
    { name: 'Triveni Engineering', sub: 'Heavy Engineering & Turbines', category: 'Industry & Engineering', tag: 'Engineering', logo: '/images/clients_official/triveni.png' },
    { name: 'Yash Papers', sub: 'Paper & Packaging Mills', category: 'Industry & Engineering', tag: 'Manufacturing', logo: '/images/clients_official/yash_papers.png' },
    { name: 'KEI Wires & Cables', sub: 'Power Behind the Power', category: 'Industry & Engineering', tag: 'Manufacturing', logo: '/images/clients_official/kei_wires.png' },
    { name: 'Adani University', sub: 'Educational & Research Campus', category: 'Industry & Engineering', tag: 'Campus IAQ', logo: '/images/clients_official/adani_university.png' },
    { name: 'Patel Infrastructure', sub: 'Engineering & Construction Ltd.', category: 'Industry & Engineering', tag: 'Infrastructure', logo: '/images/clients_official/patel_infrastructure.png' },
  ];

  const filteredClients =
    activeClientCategory === 'All'
      ? allClients
      : allClients.filter((c) => c.category === activeClientCategory);

  return (
    <>
      <SEO
        title="Duct Cleaning & Robotic HVAC Services India | RDC"
        description="Certified robotic, AC, HVAC and kitchen exhaust duct cleaning across India. 4K video inspection and free online air duct cleaning quote: +91 88969 21318."
        canonical="https://www.roboticductcleaning.com/"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'Robotic Duct Cleaning — Shukla Enterprises',
          url: 'https://www.roboticductcleaning.com/',
        }}
      />

      {/* ==================================================
          SECTION 1: HERO SECTION (SPLIT COCKPIT HUD DESIGN)
          ================================================== */}
      {/* ==================================================
          SECTION 1: HERO - FULL SECTION 3D ROBOTIC DUCT CLEANING
          Interactive 3D Crawler Robot spans full section with 360° rotation
          ================================================== */}
      <section className="relative min-h-[640px] lg:min-h-[720px] flex items-center bg-slate-50 overflow-hidden border-b border-slate-200">
        {/* Subtle Engineering Dot Grid */}
        <div
          className="absolute inset-0 pointer-events-none opacity-30"
          style={{
            backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        ></div>

        {/* Full-Section Interactive 3D Robotic Crawler (Deferred after FCP for Mobile Speed) */}
        <div className="absolute inset-0 z-0">
          {show3DViewer && (
            <Suspense fallback={null}>
              <RoboticCrawler3DViewer isFullHero={true} className="w-full h-full" />
            </Suspense>
          )}
        </div>

        {/* Left Gradient Overlay to keep text 100% readable while 3D robot shines through */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-50/95 via-slate-50/80 to-transparent pointer-events-none z-1"></div>

        {/* Hero Foreground Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 relative z-10 w-full">
          <div className="max-w-2xl lg:max-w-3xl space-y-6 pointer-events-none text-left">
            {/* Engineering Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-sm border border-slate-300 text-slate-800 text-xs font-semibold tracking-wide shadow-xs pointer-events-auto">
              <span>Specialist Robotic HVAC & Exhaust Remediation Since 1995 ({dynamicYears}+ Years)</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-heading font-black text-slate-900 tracking-tight leading-[1.08]">
              Robotic <span className="text-rose-600">Duct Cleaning</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-700 font-normal leading-relaxed max-w-xl bg-white/70 backdrop-blur-xs p-3 rounded-xl border border-slate-200/60 shadow-xs pointer-events-auto">
              Equipped with advanced CCTV robotic crawlers and eco-friendly food-grade chemicals.
              Trusted by leading hospitals, 5-star hotels, factories, and defense establishments pan-India.
            </p>

            {/* Hero Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-4 pointer-events-auto">
              {/* Direct Download Profile PDF */}
              <a
                href="/downloads/company-profile.pdf"
                download="Shukla_Enterprises_Company_Profile.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-slate-900 hover:bg-rose-600 text-white font-bold text-xs sm:text-sm uppercase tracking-wider px-8 py-4 rounded-xl border border-slate-900 hover:border-rose-600 transition shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 flex items-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4 text-rose-400" />
                <span>Download Profile</span>
              </a>
            </div>

            {/* Micro Trust Proofs */}
            <div className="pt-2 flex flex-wrap items-center gap-6 text-xs text-slate-700 pointer-events-auto bg-white/85 backdrop-blur-xs p-3.5 rounded-2xl border border-slate-200 shadow-xs inline-flex">
              <span className="flex items-center gap-1.5 font-semibold text-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Zero Shutdown Downtime</span>
              </span>
              <span className="flex items-center gap-1.5 font-semibold text-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>NABH & NFPA 96 Certified</span>
              </span>
              <span className="flex items-center gap-1.5 font-semibold text-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>50m Tether Remote Crawlers</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 24/7 Rapid Emergency Response Desk */}
      <EmergencyResponseBanner />

      {/* ==================================================
          SECTION 2: TRUSTED BY ENGINEERS & INDUSTRIAL FACILITIES
          (Updated: Google Reviews Removed, Authentic Certifications Added)
          ================================================== */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Narrative & Real Certification Badges */}
            <div className="lg:col-span-7 space-y-6">
              <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                Trusted by Engineers & Industrial Facilities
              </div>

              <h2 className="text-4xl sm:text-5xl font-heading font-black text-slate-900 tracking-tight">
                Since 1995
              </h2>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                <strong>SHUKLA ENTERPRISES</strong> is a professionally qualified engineering team dedicated
                to optimizing indoor environments and HVAC infrastructure through scientific precision. Specializing in{' '}
                <strong>Robotic Duct Cleaning</strong>, <strong>Kitchen Exhaust Systems</strong>,{' '}
                <strong>Pipe Hydro-Jetting</strong>, and <strong>Industrial Stack Remediation</strong>, we provide international-standard
                maintenance for Healthcare, Aviation, IT, and Heavy Industry across India.
              </p>

              {/* Technical Specifications Highlights from Presentation */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="flex items-start gap-2.5 bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-1.5 shrink-0"></span>
                  <span className="text-xs text-slate-700">
                    <strong>Inspection:</strong> 4mm to any diameter pipe & duct (3m probe)
                  </span>
                </div>
                <div className="flex items-start gap-2.5 bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-1.5 shrink-0"></span>
                  <span className="text-xs text-slate-700">
                    <strong>Cleaning Range:</strong> 30mm to 127mm (12m) & 127mm+ any length
                  </span>
                </div>
                <div className="flex items-start gap-2.5 bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-1.5 shrink-0"></span>
                  <span className="text-xs text-slate-700">
                    <strong>Robotics:</strong> 220V top-down vertical & horizontal crawler scrubbing
                  </span>
                </div>
                <div className="flex items-start gap-2.5 bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-1.5 shrink-0"></span>
                  <span className="text-xs text-slate-700">
                    <strong>Chemicals:</strong> 100% Eco-friendly, food-grade safe & non-hazardous
                  </span>
                </div>
              </div>

              {/* Exact Accreditations & Certifications Row (Google Reviews REMOVED) */}
              <div className="pt-4 space-y-2">
                <div className="text-xs font-semibold text-slate-600 uppercase tracking-wider">
                  Accredited & Certified Standards
                </div>
                <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-1">
                  <div className="p-2 bg-slate-50 rounded-lg border border-slate-200 hover:border-slate-300 transition shadow-sm">
                    <img
                      src="/images/badges/iso_9001.webp"
                      alt="ISO 9001:2015 Certified Systems"
                      width="116"
                      height="70"
                      loading="lazy"
                      className="h-10 sm:h-12 w-auto object-contain hover:scale-105 transition"
                    />
                  </div>
                  <div className="p-2 bg-slate-50 rounded-lg border border-slate-200 hover:border-slate-300 transition shadow-sm">
                    <img
                      src="/images/badges/iso_14001.webp"
                      alt="ISO 14001 Environmental Management System"
                      width="116"
                      height="70"
                      loading="lazy"
                      className="h-10 sm:h-12 w-auto object-contain hover:scale-105 transition"
                    />
                  </div>
                  <div className="p-2 bg-slate-50 rounded-lg border border-slate-200 hover:border-slate-300 transition shadow-sm">
                    <img
                      src="/images/badges/ohsas_18001.webp"
                      alt="OHSAS 18001 Occupational Health & Safety"
                      width="116"
                      height="70"
                      loading="lazy"
                      className="h-10 sm:h-12 w-auto object-contain hover:scale-105 transition"
                    />
                  </div>
                  <div className="p-2 bg-slate-50 rounded-lg border border-slate-200 hover:border-slate-300 transition shadow-sm">
                    <img
                      src="/images/badges/ishrae.webp"
                      alt="ISHRAE Member"
                      width="109"
                      height="70"
                      loading="lazy"
                      className="h-10 sm:h-12 w-auto object-contain hover:scale-105 transition"
                    />
                  </div>
                  <div className="p-2 bg-slate-50 rounded-lg border border-slate-200 hover:border-slate-300 transition shadow-sm">
                    <img
                      src="/images/badges/iaqa.webp"
                      alt="IAQA Indoor Air Quality Association"
                      width="102"
                      height="70"
                      loading="lazy"
                      className="h-10 sm:h-12 w-auto object-contain hover:scale-105 transition"
                    />
                  </div>
                  <div className="p-2 bg-slate-50 rounded-lg border border-slate-200 hover:border-slate-300 transition shadow-sm">
                    <img
                      src="/images/badges/msme.webp"
                      alt="MSME Government of India"
                      width="116"
                      height="70"
                      loading="lazy"
                      className="h-10 sm:h-12 w-auto object-contain hover:scale-105 transition"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: 4 Big Dynamic Counters */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-8 pt-4">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="text-4xl sm:text-5xl font-heading font-black text-slate-900 tracking-tight">
                  {dynamicYears}+
                </div>
                <div className="text-xs sm:text-sm font-semibold text-slate-600 mt-1">
                  Years Experience (Est. 1995)
                </div>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="text-4xl sm:text-5xl font-heading font-black text-slate-900 tracking-tight">
                  {dynamicClientsCount}
                </div>
                <div className="text-xs sm:text-sm font-semibold text-slate-600 mt-1">
                  Industrial & Corporate Clients
                </div>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="text-4xl sm:text-5xl font-heading font-black text-slate-900 tracking-tight">
                  {dynamicProjectsCount}
                </div>
                <div className="text-xs sm:text-sm font-semibold text-slate-600 mt-1">
                  Projects Completed Pan-India
                </div>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="text-4xl sm:text-5xl font-heading font-black text-slate-900 tracking-tight text-emerald-600">
                  100%
                </div>
                <div className="text-xs sm:text-sm font-semibold text-slate-600 mt-1">
                  Safety & Audit Compliance Record
                </div>
              </div>

              {/* 14 Pan-India Locations Banner */}
              <div className="col-span-2 p-4 bg-slate-900 text-white rounded-2xl space-y-2">
                <div className="text-xs font-bold text-rose-400 uppercase tracking-widest">
                  Pan-India Presence
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Lucknow • Delhi • Kolkata • Chandigarh • Surat • Ahmedabad • Chennai • Bangalore • Kota • Indore • Varanasi • Faridabad • Patna • Ranchi
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================
          SECTION 3: SERVICES GRID (REAL PRESENTATION PHOTOS)
          ================================================== */}
      <section className="py-20 bg-slate-50 border-b border-slate-200 relative overflow-hidden">
        {/* Subtle Engineering Dot Grid */}
        <div
          className="absolute inset-0 pointer-events-none opacity-30"
          style={{
            backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        ></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="text-xs font-bold text-rose-600 uppercase tracking-widest mb-1">
              Specialized Engineering Divisions
            </div>
            <h2 className="text-3xl sm:text-4xl font-heading font-black text-slate-900 tracking-tight">
              Our Core Services
            </h2>
            <p className="text-slate-600 text-sm mt-2">
              Equipped with high-definition CCTV robotic crawlers, motorized scrubbing systems, and eco-friendly chemical applications.
            </p>
          </div>

          {/* Service Category Filter Tabs (Swipeable on Mobile) */}
          <div className="flex items-center sm:justify-center gap-2 mb-10 overflow-x-auto scrollbar-none pb-2 px-2 -mx-4 sm:mx-0 sm:flex-wrap">
            {serviceCategories.map((cat) => {
              const isActive = activeServiceCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveServiceCategory(cat)}
                  className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold tracking-wide transition-all whitespace-nowrap cursor-pointer shrink-0 ${
                    isActive
                      ? 'bg-rose-600 text-white shadow-lg shadow-rose-950/20 scale-105'
                      : 'bg-white text-slate-700 hover:bg-slate-200 hover:text-slate-900 border border-slate-200 shadow-xs'
                  }`}
                >
                  <span>{cat}</span>
                  {isActive && (
                    <span className="ml-2 text-[10px] bg-rose-700 px-1.5 py-0.5 rounded-full font-mono">
                      {filteredServices.length}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service) => (
              <div
                key={service.slug}
                className="group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between h-full"
              >
                {/* Real Image */}
                <div className="h-64 sm:h-72 w-full overflow-hidden bg-slate-100 relative">
                  <img
                    src={service.image}
                    alt={service.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-xs text-white text-[10px] font-mono px-2.5 py-1 rounded-md border border-slate-700">
                    CERTIFIED PROCESS
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4 flex flex-col justify-between flex-1">
                  <div>
                    <h3 className="text-lg font-heading font-bold text-slate-900 group-hover:text-rose-600 transition">
                      {service.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1 line-clamp-2 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                    <Link
                      to={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-slate-800 hover:text-rose-600 uppercase tracking-wider transition"
                    >
                      <span>Explore Scope</span>
                      <ChevronRight className="w-3.5 h-3.5 text-rose-500" />
                    </Link>

                    {/* Compact WhatsApp Key */}
                    <a
                      href={`https://wa.me/918896921318?text=${encodeURIComponent(
                        `*SERVICE QUOTE ENQUIRY*\n━━━━━━━━━━━━━━━━━━━━━━\n📌 *Service:* ${service.title}\n🏢 *Facility:* Commercial / Industrial Facility\n💬 *Message:* Hello Shukla Enterprises, please share quotation for this service.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold transition shrink-0 shadow-xs cursor-pointer"
                      title="Quick WhatsApp Quote"
                    >
                      <MessageSquare className="w-3 h-3" />
                      <span>Quote</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inside-The-Duct 3D Robotic Crawler Simulator & Technology Visualizer */}
      <RoboticCrawlerSimulator />

      {/* ==================================================
          SECTION 4: TRUSTED BY LEADING ORGANIZATIONS
          (Full Client Roster with Category Filters & Hover Effects)
          ================================================== */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="text-xs font-bold text-rose-600 uppercase tracking-widest mb-1">
              Valued Corporate Clients
            </div>
            <h3 className="text-3xl sm:text-4xl font-heading font-black text-slate-900">
              Trusted by Leading Organizations
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm mt-2">
              Proud to deliver certified duct cleaning, kitchen exhaust degreasing, and IAQ services for premier institutions across India.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex items-center sm:justify-center gap-2 mb-10 overflow-x-auto scrollbar-none pb-2 px-2 -mx-4 sm:mx-0 sm:flex-wrap">
            {['All', 'Government & PSUs', 'Hospitals & Healthcare', 'Hotels & Hospitality', 'Industry & Engineering'].map(
              (cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveClientCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold tracking-wide transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    activeClientCategory === cat
                      ? 'bg-slate-900 text-white shadow-md scale-105'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                  }`}
                >
                  {cat}
                </button>
              )
            )}
          </div>

          {/* Interactive Client Cards with Clean Official Logos & 3D Hover */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {filteredClients.map((client, i) => (
              <div
                key={i}
                className="group relative p-4 bg-white hover:bg-slate-50/80 rounded-2xl border border-slate-200 hover:border-rose-500 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between h-36"
              >
                <div className="flex items-center justify-between gap-1 mb-1">
                  <span className="text-[9px] font-bold uppercase tracking-wider text-slate-600 group-hover:text-rose-600 transition">
                    {client.tag}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-200 group-hover:bg-rose-500 transition"></span>
                </div>

                {/* Clean Logo Container */}
                <div className="h-16 flex items-center justify-center p-1 my-0.5">
                  <img
                    src={client.logo}
                    alt={`${client.name} logo`}
                    className="max-h-full max-w-full object-contain filter group-hover:scale-110 transition-transform duration-300"
                    loading="lazy"
                  />
                </div>

                <div className="pt-1.5 border-t border-slate-100">
                  <h4 className="font-heading font-bold text-slate-900 text-[11px] sm:text-xs truncate">
                    {client.name}
                  </h4>
                  <p className="text-[10px] text-slate-500 truncate">
                    {client.sub}
                  </p>
                </div>
              </div>
            ))}
          </div>

                  </div>
      </section>

      {/* ==================================================
          SECTION 5: EMPIRICAL EVIDENCE & RECENT REAL PROJECT SITES
          (Interactive Tabs + Before & After Sliders + Admin Project Desk)
          ================================================== */}
      <section id="projects" className="py-20 bg-slate-100 border-b border-slate-200 scroll-mt-20 relative overflow-hidden">
        {/* Subtle Engineering Dot Grid */}
        <div
          className="absolute inset-0 pointer-events-none opacity-30"
          style={{
            backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        ></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl sm:text-4xl font-heading font-black text-slate-900">
                Projects
              </h2>
              <p className="text-slate-600 text-sm mt-2">
                Verified photographic documentation, completion certificates & engineering reports from our recent commercial and industrial maintenance projects pan-India.
              </p>
            </div>

            {/* Admin Project Desk Button (Email & Password Protected) */}
            <button
              onClick={() => setIsAddProjectOpen(true)}
              className="inline-flex items-center gap-2 bg-slate-900 hover:bg-rose-600 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-md transition self-start md:self-auto shrink-0 cursor-pointer border border-slate-800"
              title="Add New Project (Admin Login Protected)"
            >
              <Plus className="w-4 h-4 text-rose-400 group-hover:text-white" />
              <span>Add Project</span>
            </button>
          </div>

          {/* Project Site Selector Tabs (Swipeable on Mobile) */}
          <div className="flex items-center sm:justify-center gap-2.5 mb-10 overflow-x-auto scrollbar-none pb-2 px-2 -mx-4 sm:mx-0 sm:flex-wrap">
            {displayProjects.map((p, idx) => (
              <button
                key={p.id || idx}
                onClick={() => setActiveProjectTab(idx)}
                className={`px-5 py-3 rounded-xl text-xs sm:text-sm font-bold tracking-wide transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  activeProjectTab === idx
                    ? 'bg-gradient-to-r from-rose-600 to-rose-500 text-white shadow-lg shadow-rose-600/25 scale-[1.03]'
                    : 'bg-white text-slate-700 hover:bg-slate-100 hover:border-slate-400 border border-slate-300 shadow-xs'
                }`}
              >
                <span>{p.shortName || p.name}</span>
              </button>
            ))}
          </div>

          {/* Active Project Card with Interactive Before/After Comparison */}
          {displayProjects[activeProjectTab] && (
            <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-10 shadow-xl shadow-slate-200/60 space-y-8">
              {/* Project Header Info */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-6 border-b border-slate-200">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2.5">
                    <span className="inline-block bg-rose-50 text-rose-700 text-xs font-bold px-3 py-1 rounded-full border border-rose-200">
                      {displayProjects[activeProjectTab].category}
                    </span>
                    {displayProjects[activeProjectTab].certificateUrl && (
                      <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 border border-blue-200 text-xs font-bold px-3 py-1 rounded-full">
                        <Award className="w-3.5 h-3.5 text-blue-600" />
                        <span>Clearance Certificate Attached</span>
                      </span>
                    )}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-heading font-black text-slate-900 tracking-tight">
                    {displayProjects[activeProjectTab].name}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1.5 flex items-center gap-1.5 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                    <span>{displayProjects[activeProjectTab].location}</span>
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <div className="bg-slate-900 text-white p-4 sm:px-5 rounded-2xl border border-slate-800 shadow-md min-w-[240px]">
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      Service Executed
                    </div>
                    <div className="text-sm font-bold text-white mt-0.5">
                      {displayProjects[activeProjectTab].serviceType}
                    </div>
                    <div className="text-xs text-emerald-400 font-semibold mt-1.5 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      <span>{displayProjects[activeProjectTab].keyResult}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Before & After Comparison */}
              <div className="max-w-5xl mx-auto">
                <BeforeAfterSlider
                  beforeImage={displayProjects[activeProjectTab].beforeImage}
                  afterImage={displayProjects[activeProjectTab].afterImage}
                  title={`${displayProjects[activeProjectTab].name} — Before & After Verification`}
                  beforeLabel="Before"
                  afterLabel="After"
                />
              </div>

              {/* Side-by-side Overview Plate & Scope */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-2 bg-slate-50/80 p-5 sm:p-6 rounded-2xl border border-slate-200/80">
                <div className="lg:col-span-7 relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 shadow-md">
                  <img
                    src={displayProjects[activeProjectTab].overviewImage || displayProjects[activeProjectTab].afterImage}
                    alt={`${displayProjects[activeProjectTab].name} audit overview`}
                    width="1200"
                    height="750"
                    loading="lazy"
                    className="w-full h-auto object-cover max-h-[380px]"
                  />
                  <div className="absolute bottom-3 left-3 bg-slate-950/85 backdrop-blur-xs text-white text-[11px] font-bold px-3 py-1.5 rounded-lg border border-white/15">
                    Verified Site Execution Overview
                  </div>
                </div>
                <div className="lg:col-span-5 space-y-4">
                  <h4 className="text-lg font-heading font-extrabold text-slate-900">
                    Remediation Methodology & Scope
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {displayProjects[activeProjectTab].scope}
                  </p>
                  <ul className="space-y-2 text-xs text-slate-700">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Certified CCTV digital camera inspection before & after execution</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>100% biodegradable, food-grade safe emulsifying agents</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Zero disruption shutdown execution with complete containment</span>
                    </li>
                  </ul>
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <a
                      href="#site-assessment"
                      className="inline-flex items-center gap-2 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-xl transition shadow"
                    >
                      <span>Request Inspection</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => printProjectReport(displayProjects[activeProjectTab])}
                      className="inline-flex items-center gap-2 bg-white hover:bg-slate-100 text-slate-900 border border-slate-300 font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-xl transition shadow-xs cursor-pointer"
                    >
                      <span>Sample Audit Report</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* View All Projects in Dedicated Section CTA */}
          <div className="pt-8 text-center">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2.5 bg-slate-900 hover:bg-rose-600 text-white font-bold text-xs sm:text-sm uppercase tracking-wider px-8 py-4 rounded-xl shadow-md hover:shadow-xl transition transform hover:-translate-y-0.5 cursor-pointer"
            >
              <span>View All Projects in Dedicated Section ({REAL_PROJECTS.length}+ Projects)</span>
              <ArrowRight className="w-4 h-4 text-rose-400" />
            </Link>
          </div>
        </div>
      </section>

      {/* Live Field Video Evidence & Work Reels from Shukla Enterprises Official YouTube Channel */}
      <VideoProofSection />

      {/* ==================================================
          SECTION 6: REQUEST A SITE ASSESSMENT
          (India Map + Elevated Form Card + Contact Info Bar)
          ================================================== */}
      <section id="site-assessment" className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-heading font-black text-slate-900 tracking-tight">
              Request a Site Assessment &amp; Online Quote
            </h2>
            <p className="text-slate-600 text-sm mt-2">
              Get an online air duct cleaning quote for commercial HVAC, industrial, or whole house vent cleaning &amp; duct and vent cleaning services near you.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left: Interactive India Map with Hover Location Cards */}
            <div className="lg:col-span-6 flex flex-col items-center">
              <InteractiveIndiaMap />
            </div>

            {/* Right: Acme Duct Floating White Form Card */}
            <div className="lg:col-span-6">
              <div className="bg-white p-8 sm:p-10 rounded-2xl border border-slate-200 shadow-xl space-y-4">
                {assessmentSuccess ? (
                  <div className="text-center py-6 sm:py-8 space-y-4">
                    <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
                      <CheckCircle2 className="w-9 h-9" />
                    </div>
                    <div>
                      <span className="text-[10px] font-extrabold tracking-widest uppercase px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700 inline-block mb-1">
                        Direct Lead Dispatch Ready
                      </span>
                      <h4 className="text-2xl font-heading font-black text-slate-900">
                        Assessment Request Received!
                      </h4>
                      <p className="text-slate-600 text-xs sm:text-sm mt-1">
                        Tracking Ref: <strong className="font-mono text-rose-600">{assessmentSuccess.enquiryId}</strong>
                      </p>
                    </div>

                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-left text-xs space-y-1.5 font-sans">
                      <div className="flex justify-between text-slate-500">
                        <span>Organization:</span>
                        <strong className="text-slate-800">{assessmentSuccess.organization || 'Corporate Client'}</strong>
                      </div>
                      <div className="flex justify-between text-slate-500">
                        <span>Contact Person:</span>
                        <strong className="text-slate-800">{assessmentSuccess.fullName}</strong>
                      </div>
                      <div className="flex justify-between text-slate-500">
                        <span>Phone:</span>
                        <strong className="text-slate-800">{assessmentSuccess.phone}</strong>
                      </div>
                      <div className="flex justify-between text-slate-500">
                        <span>Email:</span>
                        <strong className="text-slate-800">{assessmentSuccess.email}</strong>
                      </div>
                    </div>

                    <p className="text-xs text-slate-500">
                      Your request has been saved securely. Our engineering team will review your facility details and contact you shortly.
                    </p>

                    <div className="pt-2">
                      <button
                        onClick={() => setAssessmentSuccess(null)}
                        className="text-xs text-rose-600 font-bold hover:underline"
                      >
                        Submit another request
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleAssessmentSubmit} className="space-y-4">
                    {assessmentError && (
                      <div className="bg-rose-50 text-rose-600 p-3 rounded-xl border border-rose-200 text-xs flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{assessmentError}</span>
                      </div>
                    )}

                    {/* Name */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Enter your first name"
                        value={assessmentForm.fullName}
                        onChange={(e) =>
                          setAssessmentForm({ ...assessmentForm, fullName: e.target.value })
                        }
                        className="w-full bg-white border border-slate-300 rounded-lg p-3 text-sm focus:border-slate-800 focus:outline-none transition"
                      />
                    </div>

                    {/* Organization / Company Name (Second field requested by user) */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Organization / Company Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Radisson Resort / Hospital / Facility"
                        value={assessmentForm.organization}
                        onChange={(e) =>
                          setAssessmentForm({ ...assessmentForm, organization: e.target.value })
                        }
                        className="w-full bg-white border border-slate-300 rounded-lg p-3 text-sm focus:border-slate-800 focus:outline-none transition"
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Phone *
                      </label>
                      <div className="relative flex items-center">
                        <span className="absolute left-3 text-base">🇮🇳</span>
                        <input
                          type="tel"
                          required
                          placeholder="Enter your phone number"
                          value={assessmentForm.phone}
                          onChange={(e) =>
                            setAssessmentForm({ ...assessmentForm, phone: e.target.value })
                          }
                          className="w-full bg-white border border-slate-300 rounded-lg py-3 pl-10 pr-3 text-sm focus:border-slate-800 focus:outline-none transition"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="Enter your email"
                        value={assessmentForm.email}
                        onChange={(e) =>
                          setAssessmentForm({ ...assessmentForm, email: e.target.value })
                        }
                        className="w-full bg-white border border-slate-300 rounded-lg p-3 text-sm focus:border-slate-800 focus:outline-none transition"
                      />
                    </div>

                    {/* Description */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Description *
                      </label>
                      <textarea
                        rows="3"
                        required
                        placeholder="Briefly describe your facility and service requirement"
                        value={assessmentForm.description}
                        onChange={(e) =>
                          setAssessmentForm({ ...assessmentForm, description: e.target.value })
                        }
                        className="w-full bg-white border border-slate-300 rounded-lg p-3 text-sm focus:border-slate-800 focus:outline-none transition"
                      ></textarea>
                    </div>

                    {/* Submit Button */}
                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={assessmentLoading}
                        className="w-full bg-slate-900 hover:bg-rose-600 text-white font-bold text-xs uppercase tracking-wider py-4 rounded-xl shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
                      >
                        {assessmentLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                        Request Site Assessment
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Admin Quick Upload Modal (Password Protected, Lazy-Loaded) */}
      {isAddProjectOpen && (
        <Suspense fallback={null}>
          <AddProjectModal
            isOpen={isAddProjectOpen}
            onClose={() => setIsAddProjectOpen(false)}
            onProjectAdded={handleProjectAdded}
            customProjects={customProjects}
            onDeleteProject={handleDeleteProject}
          />
        </Suspense>
      )}
    </>
  );
};

export default HomePage;
