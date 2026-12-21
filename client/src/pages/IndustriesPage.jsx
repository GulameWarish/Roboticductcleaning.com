import React from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Phone,
  ArrowRight,
} from 'lucide-react';
import { useModal } from '../context/ModalContext';
import { useSettings } from '../context/SettingsContext';
import SEO from '../components/common/SEO';

const IndustriesPage = () => {
  const { openInspectionModal } = useModal();
  const { settings } = useSettings();
  const cleanPhone = (settings.primaryPhone || '+918896921318').replace(/\s+/g, '');

  const sectorList = [
    {
      id: 'hotels',
      title: 'Hotels & Luxury Resorts',
      badge: 'NFPA 96 & Guest IAQ',
      image: '/images/real_projects/radisson_resort/photo_2.jpeg',
      description: 'Luxury hospitality venues manage continuous banquet cooking while maintaining immaculate guest air quality. Kitchen grease build-up in vertical risers presents extreme fire and liability risks, while moldy guest room fan coil units lead to immediate customer complaints.',
      solutions: [
        'Overnight bare-metal degreasing of main banquet and all-day dining hoods',
        'Multi-story vertical kitchen grease riser rotary cable cleaning',
        'Guestroom VRF and concealed ducted fan coil unit sanitization',
        'Banquet hall high-volume supply air duct decontamination',
      ],
      compliance: 'Conforms to NFPA 96 Fire Codes & FSSAI commercial kitchen hygiene guidelines.',
    },
    {
      id: 'hospitals',
      title: 'Hospitals & Healthcare Facilities',
      badge: 'NABH & CDC Standards',
      image: '/images/services_real/hospital_air_filter_cleaning.jpg',
      description: 'Surgical suites, ICUs, and oncology wards require sterile, pathogen-free air distribution. Aspergillus mold, Legionella, and bio-films colonizing hospital ducts lead directly to deadly Hospital-Acquired Infections (HAIs).',
      solutions: [
        'Robotic borescope inspection with microscopic contamination mapping',
        'Hospital-grade negative pressure isolation containment barriers',
        'Biocidal atomization with EPA-approved, non-toxic sterilants',
        'Laser particle counter verification and microbial culture agar plates',
      ],
      compliance: 'Certified alignment with NABH, JCI, CDC, and ASHRAE Standard 170 for healthcare air quality.',
    },
    {
      id: 'restaurants',
      title: 'Restaurants & Cloud Kitchen Networks',
      badge: 'Fire Safety & Zero Downtime',
      image: '/images/services_real/kitchen_duct_cleaning_before_after.jpg',
      description: 'High-production cloud kitchens and high-table-turnover casual dining chains cook 16 to 24 hours a day, generating enormous volumes of vaporized fats. Exhaust failures or fire marshal shut-down orders cause immediate business collapse.',
      solutions: [
        'Scheduled recurring quarterly or bi-monthly preventative AMCs',
        'Overnight 1:00 AM to 6:00 AM rapid turnaround execution',
        'Baffle filter decarbonization soak tanks & canopy polishing',
        'Rooftop exhaust fan dynamic balancing and motor grease protection',
      ],
      compliance: 'Certified NFPA 96 stickers affixed to hoods for insurance and municipal fire inspection.',
    },
    {
      id: 'corporate',
      title: 'Corporate Offices & Commercial Towers',
      badge: 'Sick Building Syndrome (SBS) Elimination',
      image: '/images/services_real/hvac_duct_round_before_after.png',
      description: 'In modern sealed commercial buildings, over 80% of air is recirculated. Settled dust, particulate soot, and volatile compounds cause headaches, eye fatigue, and reduced worker productivity across office workstations.',
      solutions: [
        'Rotary mechanical brushing with 5000 CFM negative HEPA vacuum extractors',
        'Cooling coil pressure washing restoring heat transfer efficiency and lowering chiller draw',
        'Antimicrobial misting neutralizing stale indoor odors and airborne allergens',
        'Weekend execution ensuring staff return Monday morning to fresh, clean air',
      ],
      compliance: 'Meets ASHRAE 62.1 Ventilation for Acceptable IAQ and WELL Building Air Standards.',
    },
    {
      id: 'it-parks',
      title: 'IT Parks & Tech Campuses',
      badge: 'Precision Air & Energy Efficiency',
      image: '/images/services_real/air_balancing_aqi_testing.jpg',
      description: 'Multi-acre tech campuses operate dozens of large air handling units serving thousands of tech workers and mission-critical server rooms. Dirty cooling coils and high duct static pressure drive up facility electricity bills.',
      solutions: [
        'Large-scale campus HVAC duct remediation programs',
        'AHU blower impeller cleaning and precision cooling air balancing',
        'Complete photographic before/after documentation for building audits',
        'Significant electrical energy savings (15% to 22% documented on chiller loads)',
      ],
      compliance: 'Energy Conservation Building Code (ECBC) & LEED Green Building credit support.',
    },
    {
      id: 'pharma',
      title: 'Pharmaceutical & Biotechnology Facilities',
      badge: 'ISO Cleanrooms & WHO-GMP',
      image: '/images/real_projects/fresenius_kabi/photo_2.jpeg',
      description: 'Oral Solid Dosage (OSD), sterile injectables, and vaccine manufacturing require absolute prevention of cross-contamination during product campaign transitions and regulatory audits.',
      solutions: [
        'Non-particulating sterile robotic crawlers for stainless steel cleanroom ducts',
        'Strict cleanroom gowning and gowning anteroom protocols during work',
        'Surface swab testing to confirm eradication of active pharmaceutical residues',
        'Complete audit dossiers compliant with US-FDA, EU-GMP, and WHO standards',
      ],
      compliance: 'ISO 14644-1 Cleanroom Particulate Standards & Schedule M WHO-GMP protocols.',
    },
    {
      id: 'factories',
      title: 'Factories & Industrial Manufacturing',
      badge: 'Combustible Dust & ATEX Safety',
      image: '/images/services_real/chimney_industrial_hero.webp',
      description: 'Automobile plants, textile mills, and engineering foundries generate combustible dust, oil mist, and toxic fumes that settle inside industrial exhaust ducts, creating flash fire and explosion hazards.',
      solutions: [
        'ATEX explosion-proof vacuum collectors and grounded extraction lines',
        'Heavy-duty pneumatic scrapers removing thick industrial sludge',
        'High-bay scissor lift and confined space certified technical teams',
        'Annual shutdown and turnaround round-the-clock maintenance shifts',
      ],
      compliance: 'Indian Factories Act 1948, OSHA Combustible Dust Standards, and State Pollution Control norms.',
    },
    {
      id: 'residential',
      title: 'Luxury Villas & High-End Penthouses',
      badge: '100% Dust-Free Villa Care',
      image: '/images/acme/service-odor-removal.png',
      description: 'Modern luxury homes with concealed VRF ducted air conditioning accumulate renovation dust, pet hair, and humidity mold that aggravate asthma and allergies among family members.',
      solutions: [
        'Drop-sheet protection of all luxury furniture, hardwood floors, and artwork',
        'Whisper-quiet HEPA vacuum units maintaining continuous inward suction',
        'Natural botanical sanitization leaving home air crisp, fresh, and allergen-free',
        'Careful hand-detailing and re-installation of architectural ceiling diffusers',
      ],
      compliance: 'Residential indoor air allergy relief and complete dust-free cleanliness guarantee.',
    },
  ];

  return (
    <>
      <SEO
        title="Industries Served | Commercial Duct Cleaning India"
        description="Specialized duct cleaning for hotels, hospitals, restaurants, corporate offices, IT campuses, pharma cleanrooms, and factories across India."
        canonical="https://www.roboticductcleaning.com/industries"
      />

      {/* Hero */}
      <section className="bg-navy-950 text-white py-16 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold text-safety-400 uppercase tracking-widest">
              Sectoral Engineering Expertise
            </span>
            <h1 className="text-3xl sm:text-5xl font-heading font-extrabold text-white tracking-tight">
              Industries We Serve Across India
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Every industry faces unique air distribution hazards—from grease fires in luxury hotel kitchens to airborne pathogens in surgical theaters. Discover our customized sector solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Sector List */}
      <section className="py-16 bg-slate-100 text-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {sectorList.map((sector, index) => {
            const isEven = index % 2 === 0;

            return (
              <div
                key={sector.id}
                id={sector.id}
                className={`bg-white rounded-3xl border border-slate-200 shadow-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-10 ${
                  isEven ? '' : 'lg:flex-row-reverse'
                }`}
              >
                <div className={`lg:col-span-5 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div className="relative rounded-2xl overflow-hidden shadow-xl h-72 sm:h-96">
                    <img
                      src={sector.image}
                      alt={sector.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute top-4 left-4 bg-navy-950/80 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                      <span>{sector.badge}</span>
                    </div>
                  </div>
                </div>

                <div className={`lg:col-span-7 space-y-4 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="text-rose-600 font-bold text-xs uppercase tracking-widest">
                    Sector Engineering Protocol
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-navy-950">
                    {sector.title}
                  </h2>

                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    {sector.description}
                  </p>

                  <div className="pt-2">
                    <h3 className="font-heading font-bold text-xs text-navy-950 uppercase tracking-wider mb-2">
                      Tailored Engineering Interventions:
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                      {sector.solutions.map((sol, i) => (
                        <div key={i} className="flex items-start gap-2 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{sol}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 p-3 rounded-xl text-xs text-blue-900">
                    <strong>Regulatory Compliance:</strong> {sector.compliance}
                  </div>

                  <div className="pt-3 flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => openInspectionModal(sector.title)}
                      className="bg-navy-900 hover:bg-navy-800 text-white font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-xl transition"
                    >
                      Request Sector Audit
                    </button>
                    <a
                      href={`tel:${cleanPhone}`}
                      className="text-xs font-bold text-navy-950 hover:text-safety-600 flex items-center gap-1"
                    >
                      <Phone className="w-3.5 h-3.5 text-safety-500" />
                      Speak to Sector Specialist
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
};

export default IndustriesPage;
