import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Download,
  Phone,
  Mail,
  CheckCircle2,
  Shield,
  Building,
  MapPin,
  Clock,
} from 'lucide-react';
import { useModal } from '../context/ModalContext';
import { useSettings } from '../context/SettingsContext';
import SEO from '../components/common/SEO';

const AboutPage = () => {
  const { openInspectionModal, openBrochureModal } = useModal();
  const { settings } = useSettings();

  const cleanPhone = (settings.primaryPhone || '+918896921318').replace(/\s+/g, '');

  // Dynamic Metrics (Auto-updates with current year and project additions, matching HomePage)
  const [customProjectsCount, setCustomProjectsCount] = useState(0);

  useEffect(() => {
    try {
      const local = JSON.parse(localStorage.getItem('rdc_custom_projects') || '[]');
      if (Array.isArray(local)) setCustomProjectsCount(local.length);
    } catch (_) {}

    fetch('/api/projects.php')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.projects)) {
          setCustomProjectsCount(data.projects.length);
        }
      })
      .catch(() => {});
  }, []);

  const currentYear = new Date().getFullYear();
  const dynamicYears = Math.max(30, currentYear - 1995);
  const dynamicProjectsCount = (1500 + customProjectsCount).toLocaleString('en-IN') + '+';
  const dynamicClientsCount = (850 + Math.floor(customProjectsCount * 0.5)).toLocaleString('en-IN') + '+';

  const allOfficialClients = [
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

  const [activeClientCategory, setActiveClientCategory] = useState('All');
  const filteredClients =
    activeClientCategory === 'All'
      ? allOfficialClients
      : allOfficialClients.filter((c) => c.category === activeClientCategory);

  return (
    <>
      <SEO
        title="About Shukla Enterprises | Robotic Duct Cleaning India"
        description="Established in 1995, Shukla Enterprises delivers robotic HVAC duct cleaning, kitchen exhaust degreasing, and AHU sanitization across India."
        canonical="https://www.roboticductcleaning.com/about"
      />

      {/* ==================================================
          SECTION 1: HERO (ACME DUCT EXACT ABOUT US)
          ================================================== */}
      <section className="py-20 sm:py-24 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-heading font-black text-slate-900 tracking-tight leading-tight">
              Setting the Standard
              <br />
              for Industrial Air Quality
              <br />
              Since 1995.
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              Certified expertise in HVAC hygiene, robotic cleaning, and environmental remediation
              for India's most critical facilities.
            </p>
          </div>
        </div>
      </section>

      {/* ==================================================
          SECTION 2: THE STORY & STATS (ACME DUCT LAYOUT)
          ================================================== */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Story Text */}
            <div className="lg:col-span-7 space-y-6">
              <h2 className="text-3xl font-heading font-black text-slate-900">
                The Robotic Duct Story
              </h2>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                <strong>ROBOTIC DUCT CLEANING</strong> is a professionally qualified industrial HVAC
                cleaning company dedicated to optimizing indoor environments. Since our founding in
                1995, our mission has remained unchanged: to bring scientific precision and
                international standards to the industrial cleaning industry.
              </p>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Specializing in <strong>Robotic Duct Cleaning</strong>, <strong>Kitchen Exhaust
                Systems</strong>, and <strong>Industrial Ventilation</strong>, we serve the sectors
                that keep the world moving — Healthcare, Aviation, IT, and Hospitality. Our team
                of highly skilled technicians adopts a "Safety-First" approach, ensuring your
                facility remains compliant, efficient, and clean.
              </p>

              <div className="pt-2">
                <a
                  href="/downloads/company-profile.pdf"
                  download="Shukla_Enterprises_Company_Profile.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-slate-900 hover:bg-rose-600 text-white font-bold text-xs uppercase tracking-wider px-7 py-3.5 rounded-xl transition shadow-md"
                >
                  <Download className="w-4 h-4 text-rose-500" />
                  <span>Download Profile</span>
                </a>
              </div>
            </div>

            {/* 4 Big Numbers (Exact layout and dynamic counters like HomePage) */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4 sm:gap-6 pt-2">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 shadow-sm">
                <div className="text-4xl sm:text-5xl font-heading font-black text-slate-900 tracking-tight">
                  {dynamicYears}+
                </div>
                <div className="text-xs sm:text-sm font-semibold text-slate-600 mt-1">
                  Years Experience (Est. 1995)
                </div>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 shadow-sm">
                <div className="text-4xl sm:text-5xl font-heading font-black text-slate-900 tracking-tight">
                  {dynamicClientsCount}
                </div>
                <div className="text-xs sm:text-sm font-semibold text-slate-600 mt-1">
                  Industrial & Corporate Clients
                </div>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 shadow-sm">
                <div className="text-4xl sm:text-5xl font-heading font-black text-slate-900 tracking-tight">
                  {dynamicProjectsCount}
                </div>
                <div className="text-xs sm:text-sm font-semibold text-slate-600 mt-1">
                  Projects Completed Pan-India
                </div>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 shadow-sm">
                <div className="text-4xl sm:text-5xl font-heading font-black text-slate-900 tracking-tight text-emerald-600">
                  100%
                </div>
                <div className="text-xs sm:text-sm font-semibold text-slate-600 mt-1">
                  Safety & Audit Compliance Record
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================
          SECTION 3: CERTIFICATIONS & INDUSTRY STANDARDS
          ================================================== */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-14">
            <h2 className="text-3xl sm:text-4xl font-heading font-black text-slate-900 tracking-tight">
              Certifications & Industry Standards
            </h2>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            {/* ISO 9001 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-5 hover:border-rose-400 transition">
              <img
                src="/images/badges/iso_9001.png"
                alt="ISO 9001:2015"
                className="w-20 h-20 object-contain shrink-0"
              />
              <div>
                <h3 className="text-lg font-heading font-bold text-slate-900">
                  ISO 9001:2015 Quality Management Systems
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Certified Quality Management Systems ensuring consistent, reproducible engineering execution across all HVAC and kitchen exhaust maintenance projects.
                </p>
              </div>
            </div>

            {/* OHSAS 18001 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-5 hover:border-rose-400 transition">
              <img
                src="/images/badges/ohsas_18001.png"
                alt="OHSAS 18001"
                className="w-20 h-20 object-contain shrink-0"
              />
              <div>
                <h3 className="text-lg font-heading font-bold text-slate-900">
                  OHSAS 18001 / ISO 45001 Occupational Health & Safety
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Certified occupational safety protocols for confined-space duct entry, heavy industrial rigging, and hazardous kitchen grease remediation.
                </p>
              </div>
            </div>

            {/* ISHRAE */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-5 hover:border-rose-400 transition">
              <img
                src="/images/badges/ishrae.png"
                alt="ISHRAE Member"
                className="w-20 h-20 object-contain shrink-0"
              />
              <div>
                <h3 className="text-lg font-heading font-bold text-slate-900">
                  ISHRAE (Indian Society of Heating, Refrigerating & Air Conditioning Engineers)
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Corporate member implementing national Indian HVAC standards for commercial ventilation efficiency, AHU performance, and clean air balance.
                </p>
              </div>
            </div>

            {/* ISO 14001 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-5 hover:border-rose-400 transition">
              <img
                src="/images/badges/iso_14001.png"
                alt="ISO 14001"
                className="w-20 h-20 object-contain shrink-0"
              />
              <div>
                <h3 className="text-lg font-heading font-bold text-slate-900">
                  ISO 14001:2015 Environmental Management System
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Strict environmental stewardship utilizing 100% biodegradable, non-toxic, food-grade safe chemical agents that safeguard building occupants and wastewater.
                </p>
              </div>
            </div>

            {/* MSME */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-5 hover:border-rose-400 transition">
              <img
                src="/images/badges/msme.png"
                alt="MSME Govt of India"
                className="w-20 h-20 object-contain shrink-0"
              />
              <div>
                <h3 className="text-lg font-heading font-bold text-slate-900">
                  MSME Registered Enterprise (Government of India)
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Officially registered Micro, Small & Medium Enterprise with the Government of India, delivering certified contracting for PSUs and corporate enterprises.
                </p>
              </div>
            </div>

            {/* IAQA */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-5 hover:border-rose-400 transition">
              <img
                src="/images/badges/iaqa.png"
                alt="IAQA Member"
                className="w-20 h-20 object-contain shrink-0"
              />
              <div>
                <h3 className="text-lg font-heading font-bold text-slate-900">
                  IAQA (Indoor Air Quality Association)
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Adherence to global indoor air quality science for airborne particulate removal, fungal spore eradication, and hospital sterile environment protection.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================
          SECTION 4: TRUSTED BY INDUSTRY LEADERS
          ================================================== */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold text-rose-600 uppercase tracking-widest block mb-2">
              Verified Client Portfolio
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-black text-slate-900 tracking-tight">
              Trusted by Industry Leaders
            </h2>
            <p className="text-slate-600 text-sm mt-3 leading-relaxed">
              Serving premier government institutions, 5-star hotel chains, super-specialty hospitals, and industrial power plants across India.
            </p>

            {/* Category Filter Pills (Mobile Swipeable) */}
            <div className="mt-8 flex items-center sm:justify-center gap-2 overflow-x-auto scrollbar-none pb-2 px-2 -mx-4 sm:mx-0 sm:flex-wrap">
              {[
                'All',
                'Government & PSUs',
                'Hotels & Hospitality',
                'Hospitals & Healthcare',
                'Industry & Engineering',
              ].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveClientCategory(cat)}
                  className={`text-xs font-bold px-4 py-2 rounded-full transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                    activeClientCategory === cat
                      ? 'bg-slate-900 text-white shadow-md'
                      : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Real Full-Color Logos with Rich Interactive Hover Effect */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-6">
            {filteredClients.map((client, i) => (
              <div
                key={i}
                className="group relative bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 hover:border-rose-400 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col items-center justify-between min-h-[140px] text-center transform hover:-translate-y-1.5 hover:scale-[1.03] cursor-pointer"
              >
                {/* Top Badge */}
                <span className="text-[9px] font-mono font-bold tracking-wider uppercase px-2 py-0.5 rounded-full bg-slate-100 group-hover:bg-rose-50 text-slate-500 group-hover:text-rose-600 transition">
                  {client.tag}
                </span>

                {/* Logo Image in Real Full Colors (No Grayscale) */}
                <div className="my-auto py-2 w-full flex items-center justify-center h-14">
                  <img
                    src={client.logo}
                    alt={client.name}
                    className="max-h-12 max-w-[85%] object-contain transition-transform duration-300 group-hover:scale-110 drop-shadow-sm"
                    loading="lazy"
                  />
                </div>

                {/* Client Name */}
                <div className="w-full pt-1.5 border-t border-slate-100 group-hover:border-rose-100 transition">
                  <h4 className="text-[11px] font-heading font-black text-slate-900 group-hover:text-rose-600 transition truncate">
                    {client.name}
                  </h4>
                  <p className="text-[9px] text-slate-400 group-hover:text-slate-600 transition truncate">
                    {client.sub}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================
          SECTION 5: LET'S BUILD A HEALTHIER ENVIRONMENT TOGETHER
          ================================================== */}
      <section className="py-20 bg-slate-100 border-b border-slate-200 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-3xl sm:text-4xl font-heading font-black text-slate-900">
            Let's Build a Healthier Environment Together
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Your facility deserves a scientific approach to air hygiene. Whether you need a one-time
            deep clean or a scheduled maintenance program for multiple sites, our team is ready to
            assist.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <a
              href={`tel:${cleanPhone}`}
              className="bg-white hover:bg-slate-50 text-slate-900 font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl border border-slate-300 transition shadow-sm flex items-center gap-2"
            >
              <Phone className="w-4 h-4 text-rose-500" />
              Call Our Team
            </a>

            <button
              onClick={() => openInspectionModal()}
              className="bg-slate-900 hover:bg-rose-600 text-white font-bold text-xs uppercase tracking-wider px-7 py-3.5 rounded-xl transition shadow-md"
            >
              Request a Site Assessment
            </button>

            <a
              href={`mailto:${settings.email || 'sales@shuklaenterprises.in'}`}
              className="bg-white hover:bg-slate-50 text-slate-900 font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl border border-slate-300 transition shadow-sm flex items-center gap-2"
            >
              <Mail className="w-4 h-4 text-rose-500" />
              Email Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutPage;
