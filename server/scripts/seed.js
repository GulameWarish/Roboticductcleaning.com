import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import User from '../models/User.js';
import Service from '../models/Service.js';
import Project from '../models/Project.js';
import Enquiry from '../models/Enquiry.js';
import Blog from '../models/Blog.js';
import Location from '../models/Location.js';
import Testimonial from '../models/Testimonial.js';
import WebsiteSettings from '../models/WebsiteSettings.js';

dotenv.config({ path: path.resolve('server', '.env') });

const seedDatabase = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI;
    if (!mongoUri) {
      console.error('MONGODB_URI not found in environment.');
      process.exit(1);
    }

    console.log('Connecting to MongoDB Atlas...');
    await mongoose.connect(mongoUri);
    console.log('Connected to MongoDB Atlas successfully.');

    // Clear existing data cleanly
    await User.deleteMany({});
    await Service.deleteMany({});
    await Project.deleteMany({});
    await Enquiry.deleteMany({});
    await Blog.deleteMany({});
    await Location.deleteMany({});
    await Testimonial.deleteMany({});
    await WebsiteSettings.deleteMany({});
    console.log('Existing collections cleared.');

    // 1. Seed Admin User
    const adminUser = await User.create({
      name: 'Senior Director of Operations',
      email: 'admin@roboticductcleaning.com',
      password: 'AdminPassword@2026',
      role: 'admin',
      phone: '+91 88969 21318',
      isActive: true,
    });
    console.log(`Admin user created: ${adminUser.email}`);

    // 2. Seed Services (Both Divisions)
    const servicesData = [
      // DIVISION A: HVAC SERVICES
      {
        title: 'Commercial HVAC Duct Cleaning',
        slug: 'commercial-hvac-duct-cleaning',
        division: 'hvac',
        category: 'Commercial HVAC',
        shortDescription: 'Industrial-grade deep cleaning and sanitization of large-scale commercial duct networks with rotary brush technology and negative air extraction.',
        fullDescription: 'Our commercial HVAC duct cleaning service is engineered for corporate offices, IT parks, retail malls, and institutional facilities. We eliminate particulate contamination, microbial growth, fungi, and dust buildup accumulated inside supply, return, and fresh air ducts. Utilizing high-velocity negative air vacuum extractors with HEPA filtration (99.97% efficiency at 0.3 microns) combined with pneumatic high-torque mechanical brushes, we deliver NADCA-compliant duct cleanliness verified with pre- and post-cleaning microscopic borescope visual inspections.',
        heroImage: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
        problemsAddressed: [
          'High particulate buildup restricting airflow and overloading AHU fans',
          'Sick Building Syndrome (SBS) causing headaches, fatigue, and allergies among occupants',
          'Foul odors and volatile organic compounds recirculating through air diffusers',
          'Excessive energy consumption due to choked cooling coils and restricted duct static pressure',
        ],
        methodology: [
          { step: 1, title: 'Borescope Video Inspection', description: 'Robotic inspection cameras record internal duct contamination levels, damper positions, and insulation integrity.' },
          { step: 2, title: 'Containment & Zone Isolation', description: 'Air ducts are segmented into manageable isolation zones with pneumatic bladders, sealing diffusers to prevent dust release into occupied spaces.' },
          { step: 3, title: 'Negative Air Hookup', description: 'High-vacuum extraction units generate negative pressure inside duct lines, ensuring all dislodged particulates travel directly into medical-grade HEPA filters.' },
          { step: 4, title: 'Mechanical Agitation & Brushing', description: 'Heavy-duty rotary shafts equipped with nylon and silica brushes dislodge encrusted dust, bio-films, and debris from internal duct walls.' },
          { step: 5, title: 'Antimicrobial Fogging & Certification', description: 'EPA-approved, non-toxic sanitizing mist is atomized through ducts to neutralize bacteria and fungal spores, followed by comprehensive handover reports.' },
        ],
        equipmentUsed: ['Remote Inspection Crawlers', 'Rotary Shaft Brush Systems', '5000 CFM Negative Air HEPA Extractors', 'Air Sweep Nozzles', 'ULV Cold Foggers'],
        benefits: ['Up to 24% reduction in HVAC energy consumption', 'Complies with ASHRAE 62.1 & NADCA standards', 'Noticeable reduction in employee sick days', 'Extended lifespan of AHU blowers and cooling coils'],
        industriesServed: ['Corporate Offices', 'Shopping Malls', 'IT Parks', 'Airports', 'Institutions'],
        faqs: [
          { question: 'How frequently should commercial HVAC ducts be cleaned?', answer: 'According to NADCA and ASHRAE recommendations, commercial office buildings should inspect ducts annually and execute deep mechanical cleaning every 18 to 24 months.' },
          { question: 'Does duct cleaning disrupt daily office operations?', answer: 'No. Our specialized technical teams execute operations during scheduled night shifts, weekends, or facility shutdown hours with zero disruption to daily workflows.' },
        ],
        seoTitle: 'Commercial HVAC Duct Cleaning Services India | Robotic Duct Cleaning',
        seoDescription: 'Professional commercial HVAC duct cleaning across India. High-power negative air extractors, rotary brushing, NADCA certified inspection, and air sanitization.',
        seoKeywords: ['commercial hvac duct cleaning', 'duct cleaning services india', 'office air duct cleaning', 'negative air duct cleaning'],
        featured: true,
        order: 1,
      },
      {
        title: 'Robotic Duct Cleaning',
        slug: 'robotic-duct-cleaning',
        division: 'hvac',
        category: 'Robotic HVAC',
        shortDescription: 'State-of-the-art tracked robotic crawlers with 360-degree PTZ cameras and omni-directional scrubbers for inaccessible and enclosed duct systems.',
        fullDescription: 'Our signature Robotic Duct Cleaning technology enables thorough mechanical remediation inside long, hazardous, or physically inaccessible duct networks where human entry is impossible. Our four-wheel-drive tracked robots navigate rectangular, spiral, and circular duct runs from 200mm up to 1500mm in height. Outfitted with high-lumen LED illumination, 1080p pan-tilt-zoom cameras, bi-directional pneumatic cleaning heads, and live remote video telemetry, our operators control scrubbing precision in real time while vacuuming all dislodged matter.',
        heroImage: 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1200&q=80',
        problemsAddressed: [
          'Inaccessible duct geometries beyond human reach or standard hand-brushing distance',
          'Heavy internal dust and soot accumulation in deep vertical and horizontal runs',
          'Unverified contractor claims without indisputable visual evidence',
          'Fire hazards caused by flammable dust sedimentation inside supply and return ducts',
        ],
        methodology: [
          { step: 1, title: 'Robotic Deployment & Pre-Scan', description: 'Robotic rover enters through standardized access ports and maps the duct interior with live high-definition video.' },
          { step: 2, title: 'Negative Pressure Vacuum Coupling', description: 'Powerful HEPA extractors establish high-velocity suction pulling dislodged contaminants downstream.' },
          { step: 3, title: 'Motorized Precision Brushing', description: 'High-torque rotational brushes rotate clockwise and counter-clockwise to scour all four internal walls simultaneously.' },
          { step: 4, title: 'Post-Remediation Verification', description: 'A verification crawler scans the entire section, capturing high-resolution photos and video proof of bare-metal cleanliness.' },
          { step: 5, title: 'Digital Audit & Access Port Sealing', description: 'Access panels are sealed with airtight gaskets, insulation restored, and digital video reports delivered to client engineering teams.' },
        ],
        equipmentUsed: ['Tracked Inspection Crawlers', 'Omni-Directional Rotary Scrubber Robots', 'Video Telemetry Control Consoles', 'Compressed Air Agitation Whips'],
        benefits: ['Complete 100% internal surface remediation', 'Zero risk to building ceilings or duct integrity', 'Pre and post-cleaning HD video footage for audits', 'Capable of navigating vertical shafts and tight bends'],
        industriesServed: ['Hotels & Resorts', 'Hospitals', 'Pharmaceutical Plants', 'Heavy Manufacturing', 'Corporate Towers'],
        faqs: [
          { question: 'What duct sizes can the cleaning robots accommodate?', answer: 'Our robotic fleet can enter rectangular and round ducts ranging from 200mm (8 inches) up to 1500mm (60 inches) height, handling horizontal and inclined runs up to 50 meters from a single access port.' },
          { question: 'Do clients receive the inspection video footage?', answer: 'Yes. Every project includes timestamped, before-and-after high-definition video recordings and comprehensive engineering inspection reports.' },
        ],
        seoTitle: 'Robotic HVAC Duct Cleaning Services India | Camera Inspection Robot',
        seoDescription: 'Leading robotic duct cleaning company in India. Advanced crawler robots with 360-degree cameras, high-torque scrubbing, and certified visual proof.',
        seoKeywords: ['robotic duct cleaning', 'robot duct cleaner india', 'inspection crawler duct cleaning', 'camera duct cleaning'],
        featured: true,
        order: 2,
      },
      {
        title: 'Industrial Duct Cleaning',
        slug: 'industrial-duct-cleaning',
        division: 'hvac',
        category: 'Industrial Systems',
        shortDescription: 'Heavy-duty cleaning for factories, processing plants, textile mills, and foundries dealing with industrial particulates, combustible dust, and chemical residues.',
        fullDescription: 'Industrial production environments generate airborne particles, oil mist, metal shavings, lint, and toxic particulates that settle inside process exhaust and factory ventilation ducts. Left unchecked, these accumulations create extreme fire and explosion hazards (combustible dust), degrade ventilation performance, and compromise worker health. We utilize explosion-proof vacuum collectors, specialized solvent degreasers, and abrasive mechanical agitation to remediate heavy industrial duct networks.',
        heroImage: 'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80',
        problemsAddressed: [
          'Dangerous combustible dust buildup posing severe flash fire and explosion risks',
          'Corrosive chemical vapor deposition damaging ventilation sheet metal',
          'Factory exhaust choke causing ambient thermal overload on the shop floor',
          'Non-compliance with Factory Inspectorate and pollution control board norms',
        ],
        methodology: [
          { step: 1, title: 'Industrial Risk Assessment', description: 'Hazard evaluation including dust combustibility, chemical toxicity, and confined space protocols.' },
          { step: 2, title: 'ATEX / Flameproof Isolation', description: 'Deployment of spark-resistant and grounded extraction systems for hazardous dust zones.' },
          { step: 3, title: 'Heavy Debris Dislodgement', description: 'High-pressure air washing, mechanical scrapers, and motorized industrial brush gear.' },
          { step: 4, title: 'Chemical Neutralization', description: 'Application of neutralizing detergents for acid/alkali residue and grease condensation.' },
          { step: 5, title: 'Compliance Reporting', description: 'Issuance of plant safety certification and compliance documentation for factory audits.' },
        ],
        equipmentUsed: ['ATEX Explosion-Proof Vacuums', 'Pneumatic Industrial Scrapers', 'Rotary Air Nozzles', 'Solvent Spray Applicators'],
        benefits: ['Mitigates combustible dust explosion hazards', 'Maintains compliance with OSHA and Indian Factory Act', 'Protects expensive industrial fan motors and impellers', 'Improves shop-floor air circulation and worker safety'],
        industriesServed: ['Automobile Plants', 'Textile Mills', 'Chemical Processing', 'Engineering Workshops', 'Plastics & Polymers'],
        faqs: [
          { question: 'Can you work during plant shutdowns?', answer: 'Yes, we regularly execute major industrial duct remediation during planned annual plant shutdowns, holiday turnarounds, and 24/7 rotating shifts.' },
        ],
        seoTitle: 'Industrial Duct Cleaning Company India | Factory Ventilation Cleaning',
        seoDescription: 'Heavy industrial duct cleaning for factories, manufacturing units, and processing plants across India. Combustible dust removal and safety compliance.',
        seoKeywords: ['industrial duct cleaning', 'factory ventilation cleaning', 'combustible dust removal', 'plant exhaust cleaning'],
        featured: true,
        order: 3,
      },
      {
        title: 'Hospital & Cleanroom Duct Cleaning',
        slug: 'hospital-duct-cleaning',
        division: 'hvac',
        category: 'Healthcare HVAC',
        shortDescription: 'Sterile-grade duct decontamination and fungal remediation for Operation Theaters, ICUs, neonatal units, and pharmaceutical cleanrooms.',
        fullDescription: 'In healthcare environments, HVAC ductwork is a critical vector for airborne hospital-acquired infections (HAIs), including Aspergillus, Legionella, MRSA, and fungal colonies. Our hospital duct decontamination protocol follows rigorous NABH, CDC, and ASHRAE 170 guidelines. Operating under strict negative containment with true ULPA/HEPA filtration, our certified technicians disinfect air passages, terminal diffusers, reheat coils, and sound attenuators with medical-grade sterilizing biocides.',
        heroImage: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80',
        problemsAddressed: [
          'Airborne transmission of bacterial pathogens and fungal spores to surgical suites',
          'Microbial slime colonies flourishing inside dark, humid duct corners and drip pans',
          'Failure in particulate air count audits during NABH or JCI accreditations',
          'Contamination of cleanroom HEPA filters due to dirty upstream supply air ducts',
        ],
        methodology: [
          { step: 1, title: 'Microbial Swab Pre-Sampling', description: 'Baseline surface and air particulate sampling to identify fungal and bacterial loads.' },
          { step: 2, title: 'Hospital Isolation Barriers', description: 'Establishment of anterooms and zipper-sealed plastic isolation curtains under negative pressure.' },
          { step: 3, title: 'Non-Particulating Scrubbing', description: 'Delicate mechanical brush systems designed to avoid damaging acoustic lining.' },
          { step: 4, title: 'Hospital-Grade Biocidal Fogging', description: 'Atomized hydrogen peroxide / quaternary ammonium compounds for full sterilization.' },
          { step: 5, title: 'Post-Remediation Air Quality Testing', description: 'Particle counter validation and microbial culture re-testing to certify medical clean air.' },
        ],
        equipmentUsed: ['Certified HEPA/ULPA Vacuums', 'Laser Particle Counters', 'Sub-Micron Cold Foggers', 'Acoustic Liner Sealant Applicators'],
        benefits: ['Strict alignment with NABH, JCI, and ISO 14644 cleanroom standards', 'Prevents deadly surgical site infections (SSIs)', 'Eliminates stubborn fungal colonies and musty odors', 'Extends costly terminal HEPA filter replacement intervals'],
        industriesServed: ['Hospitals & Trauma Centers', 'Pharma Formulations', 'Biotech Labs', 'IVF Centers', 'Diagnostic Laboratories'],
        faqs: [
          { question: 'Is the sanitizing agent safe for hospital patients?', answer: 'Yes. We utilize hospital-grade, non-residual biocides approved by international health authorities that decompose into harmless water and oxygen vapor.' },
        ],
        seoTitle: 'Hospital Duct Cleaning & OT Decontamination Services India',
        seoDescription: 'Hospital HVAC duct cleaning and OT decontamination across India. NABH compliant, sterile robotic cleaning, and certified particle counter testing.',
        seoKeywords: ['hospital duct cleaning', 'ot duct cleaning', 'cleanroom duct sanitization', 'nabh duct cleaning compliance'],
        featured: true,
        order: 4,
      },
      {
        title: 'AHU (Air Handling Unit) Cleaning & Restoration',
        slug: 'ahu-cleaning',
        division: 'hvac',
        category: 'AHU Maintenance',
        shortDescription: 'Comprehensive deep cleaning, coil pressure-washing, blower wheel restoration, and condensate tray sanitization for Air Handling Units.',
        fullDescription: 'The Air Handling Unit (AHU) is the lungs of your HVAC system. Over time, cooling coils become choked with dirt, algae, and scale, drastically reducing heat transfer efficiency, increasing electrical power draw, and promoting mold growth. Our AHU deep cleaning and restoration service includes chemical fin-brushing, high-pressure low-moisture coil washing, dynamic blower balancing inspection, belt adjustment, antimicrobial tray treatment, and complete plenum disinfection.',
        heroImage: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1200&q=80',
        problemsAddressed: [
          'Choked cooling coil fins driving up chiller power consumption by up to 30%',
          'Stagnant condensate water trays harboring Legionella bacteria and algae sludge',
          'Corroded and dust-caked blower impellers causing motor vibration and bearing failure',
          'Degraded fiberglass insulation shedding airborne glass fibers into the building',
        ],
        methodology: [
          { step: 1, title: 'AHU Chamber De-energization', description: 'Strict Lockout-Tagout (LOTO) electrical safety compliance.' },
          { step: 2, title: 'Dry Pre-Vacuuming', description: 'HEPA vacuuming of cooling coils, blower housings, filters, and interior wall panels.' },
          { step: 3, title: 'Alkaline Coil Washing', description: 'Application of foaming, self-rinsing aluminum coil cleaner followed by pressurized water rinse.' },
          { step: 4, title: 'Drain Pan & Trap Remediation', description: 'Unclogging drain lines, scraping sediment, and applying slow-dissolving biocidal pan tablets.' },
          { step: 5, title: 'Antimicrobial Coating & Fin Combing', description: 'Straightening bent aluminum fins with precision fin combs and applying protective anti-fungal sealants.' },
        ],
        equipmentUsed: ['Variable-Pressure Coil Washers', 'Precision Fin Combs', 'High-Vacuum Sludge Extractors', 'Dry-Steam Generators'],
        benefits: ['Restores optimal heat transfer coefficient (ΔT)', 'Lowers chiller electricity consumption significantly', 'Eliminates condensate drain overflows and water leaks', 'Prolongs AHU motor and fan assembly operating life'],
        industriesServed: ['Hotels', 'Commercial Towers', 'Hospitals', 'Industrial Plants', 'Shopping Malls'],
        faqs: [
          { question: 'How much energy does clean AHU coils save?', answer: 'Case studies across corporate facilities demonstrate between 12% and 28% electrical savings on chiller and fan motor operational costs.' },
        ],
        seoTitle: 'AHU Cleaning Services India | Air Handling Unit Coil Cleaning',
        seoDescription: 'Professional AHU cleaning, cooling coil washing, blower wheel degreasing, and drain tray sanitization for commercial facilities across India.',
        seoKeywords: ['ahu cleaning', 'air handling unit cleaning', 'cooling coil cleaning services', 'ahu deep cleaning india'],
        featured: false,
        order: 5,
      },
      {
        title: 'Robotic Duct Inspection & Video Audit',
        slug: 'duct-inspection',
        division: 'hvac',
        category: 'Inspection & Audit',
        shortDescription: 'Comprehensive robotic visual surveys, particulate measurements, and certified digital audit reports for commercial HVAC networks.',
        fullDescription: 'Before committing to major remediation, facility managers require empirical diagnostic data. Our Robotic Duct Inspection service deploys camera-equipped crawlers to navigate deep into internal duct systems, recording ultra-high-definition video footage of dirt loading, rust, damper malfunctions, disconnected joints, and fiberglass insulation tears. We provide comprehensive written audit reports with photographic evidence, NADCA vacuum test comparisons, and prioritized maintenance roadmaps.',
        heroImage: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1200&q=80',
        problemsAddressed: [
          'Uncertainty regarding internal duct hygiene and regulatory compliance',
          'Mysterious air balancing problems or insufficient CFM delivered to specific zones',
          'Suspected moisture intrusion or mold growth inside ceiling plenums',
          'Need for third-party independent validation of prior cleaning contractor work',
        ],
        methodology: [
          { step: 1, title: 'Access Planning & Blueprint Review', description: 'Review of mechanical drawings to determine optimal entry points and damper locations.' },
          { step: 2, title: 'Robot Insertion & Guided Navigation', description: 'Deploying motorized rover through standard test holes to capture continuous video.' },
          { step: 3, title: 'Gravimetric Dust Loading Test', description: 'NADCA vacuum test to measure milligrams of particulate matter per square decimeter.' },
          { step: 4, title: 'Damage & Damper Assessment', description: 'Inspection of fire dampers, turning vanes, sound attenuators, and internal acoustic lining.' },
          { step: 5, title: 'Engineering Diagnostic Report', description: 'Detailed PDF report complete with video links, photo catalog, and remediation recommendations.' },
        ],
        equipmentUsed: ['Full-HD Robotic Inspection Rovers', 'Flexible Borescopes with Articulating Heads', 'Digital Anemometers', 'Gravimetric Test Templates'],
        benefits: ['Conclusive visual documentation of duct conditions', 'Identifies hidden fire damper malfunctions and airflow chokes', 'Assists in budgeting and planning maintenance shutdowns', 'Verifies compliance for insurance and safety audits'],
        industriesServed: ['All Commercial, Industrial, Hospitality & Healthcare Facilities'],
        faqs: [
          { question: 'Can inspection be done without cutting large holes in ducts?', answer: 'Yes. Our specialized borescopes and micro-crawlers require only standard 25mm to 100mm test ports, which are resealed with certified airtight plugs.' },
        ],
        seoTitle: 'Robotic Duct Inspection Services India | HVAC Video Audit',
        seoDescription: 'High-definition robotic duct camera inspection and certified video audit services across India. Unbiased diagnostics for HVAC duct maintenance.',
        seoKeywords: ['robotic duct inspection', 'duct camera inspection', 'hvac duct video audit', 'duct contamination testing'],
        featured: false,
        order: 6,
      },
      {
        title: 'Residential Luxury Villa Duct Cleaning',
        slug: 'residential-duct-cleaning',
        division: 'hvac',
        category: 'Residential HVAC',
        shortDescription: 'Specialized low-noise, dust-free duct cleaning for luxury villas, penthouses, and high-end residential apartments equipped with VRF/ducted AC.',
        fullDescription: 'Modern luxury residences equipped with concealed ducted air conditioning or VRV/VRF systems accumulate indoor pollutants, pet dander, drywall dust from renovations, and mold spores. Our residential service is engineered for discerning homeowners who demand immaculate cleanliness, zero dust dispersion, quiet operation, and respectful technicians. We protect your interior furnishings, floors, and artwork with drop cloths and corner guards while restoring pristine indoor air quality.',
        heroImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
        problemsAddressed: [
          'Post-renovation construction dust lingering in ducts and triggering allergies',
          'Musty odors emitted when the AC is switched on after monsoons or winter',
          'Family members suffering from unexplained chronic coughs or sinus issues',
          'Visible dust rings forming around ceiling supply diffusers',
        ],
        methodology: [
          { step: 1, title: 'Home Interior Protection', description: 'Flooring, furniture, and walls are protected with clean protective drop sheets.' },
          { step: 2, title: 'Diffuser Removal & Cleaning', description: 'Air grilles are carefully detached, hand-washed, sanitized, and dried.' },
          { step: 3, title: 'Negative HEPA Air Extraction', description: 'Whisper-quiet HEPA vacuum system captures all dislodged debris inside the duct.' },
          { step: 4, title: 'Soft-Bristle Rotary Scrubbing', description: 'Gentle rotary brushes clean flexible and sheet metal ducts without scratching or puncturing.' },
          { step: 5, title: 'Natural Botanical Sanitization', description: 'Application of all-natural thyme-based biocide leaving a refreshing, allergen-free environment.' },
        ],
        equipmentUsed: ['Portable Whisper-Quiet HEPA Extractors', 'Soft Nylon Brushes', 'Microfiber Dampening Shrouds', 'Botanical Atomizers'],
        benefits: ['Pristine, odor-free air for children and elderly family members', '100% dust-free execution inside luxury furnished homes', 'Significant reduction in household dust accumulation on furniture', 'Optimized cooling efficiency and airflow in all rooms'],
        industriesServed: ['Luxury Villas', 'Penthouses', 'Farmhouses', 'Duplex Residences'],
        faqs: [
          { question: 'Will dust escape into my living room during cleaning?', answer: 'Absolutely not. Our negative air containment creates continuous inward suction, ensuring 100% of dust is drawn into sealed HEPA filter canisters.' },
        ],
        seoTitle: 'Luxury Residential Air Duct Cleaning Services India | Villa AC Duct Cleaning',
        seoDescription: 'Specialized dust-free residential duct cleaning for luxury homes, villas, and penthouses. Odor elimination and pure indoor air.',
        seoKeywords: ['residential duct cleaning', 'villa ac duct cleaning', 'home duct cleaning service', 'ducted ac cleaning india'],
        featured: false,
        order: 7,
      },

      // DIVISION B: COMMERCIAL KITCHEN EXHAUST SERVICES
      {
        title: 'Commercial Kitchen Exhaust Cleaning',
        slug: 'commercial-kitchen-exhaust-cleaning',
        division: 'kitchen',
        category: 'Kitchen Exhaust',
        shortDescription: 'Complete NFPA 96 compliant degreasing of commercial kitchen hoods, horizontal ducts, vertical risers, and rooftop exhaust blowers.',
        fullDescription: 'Commercial kitchen exhaust systems accumulate highly flammable grease, vaporized oils, and carbon deposits along every centimeter of hood canopies, duct risers, and rooftop blowers. A single flare-up on a cooktop can ignite this grease fuel load, propelling a fire through ductwork into building floors above. We provide comprehensive, NFPA 96-compliant kitchen exhaust cleaning for high-volume hotels, restaurants, food courts, and cloud kitchens. Our certified teams scrape to bare metal, apply industrial chemical emulsifiers, and hot-water pressure wash the entire run.',
        heroImage: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
        problemsAddressed: [
          'Severe fire hazard caused by flammable grease fuel load inside exhaust ducts',
          'Poor kitchen suction causing smoke, heat, and grease fumes to spill into dining rooms',
          'Grease leaks dripping from duct seams onto false ceilings or cooking ranges',
          'Non-compliance with municipal fire department and insurance policy requirements',
        ],
        methodology: [
          { step: 1, title: 'Kitchen Appliance Containment', description: 'Complete wrapping of cooking lines, fryers, and floors in heavy-gauge plastic sheeting to form a grease-catch funnel.' },
          { step: 2, title: 'Mechanical Scraping to Bare Metal', description: 'Technicians physically scrape hardened carbon and sticky grease from hood interiors and accessible duct runs.' },
          { step: 3, title: 'Chemical Grease Emulsification', description: 'Industrial food-safe degreasing foam is applied, breaking down molecular bonds of polymerized fats.' },
          { step: 4, title: 'High-Temperature Pressure Washing', description: '2000+ PSI hot water blasting strips all dissolved grease into collection drums for eco-friendly disposal.' },
          { step: 5, title: 'Exhaust Fan Degreasing & Certification', description: 'Rooftop centrifugal fan impellers, housing, and grease troughs are degreased, and NFPA 96 compliance stickers affixed.' },
        ],
        equipmentUsed: ['Hot-Water High-Pressure Washers (180°F+)', 'Pneumatic Foam Degreasing Cannons', 'Curved Carbon Scraping Blades', 'Heavy Duty Grease Funnel Tarps'],
        benefits: ['Eliminates catastrophic kitchen grease fire risk', 'Guarantees compliance with NFPA 96 and Fire Safety Audits', 'Restores maximum exhaust CFM and kitchen cooling comfort', 'Prevents costly fire insurance claim denials'],
        industriesServed: ['Hotels & Resorts', 'Fine Dining Restaurants', 'Cloud Kitchens', 'Food Courts', 'Flight Catering Units'],
        faqs: [
          { question: 'What is NFPA 96 and why does it matter?', answer: 'NFPA 96 is the international standard for ventilation control and fire protection of commercial cooking operations. Insurance underwriters require regular certified cleaning to maintain fire coverage.' },
          { question: 'How often should commercial kitchen exhaust be cleaned?', answer: 'High-volume kitchens (wood-burning, charcoal, 24-hr diners) require monthly cleaning; moderate-volume restaurants require quarterly cleaning; light-volume kitchens require semi-annual cleaning.' },
        ],
        seoTitle: 'Commercial Kitchen Exhaust Cleaning Services India | NFPA 96 Compliant',
        seoDescription: 'Leading commercial kitchen exhaust cleaning company in India. Complete grease duct degreasing, hood cleaning, and fire safety compliance certification.',
        seoKeywords: ['commercial kitchen exhaust cleaning', 'kitchen duct cleaning india', 'kitchen grease duct cleaning', 'nfpa 96 exhaust cleaning'],
        featured: true,
        order: 8,
      },
      {
        title: 'Kitchen Grease Duct Cleaning',
        slug: 'grease-duct-cleaning',
        division: 'kitchen',
        category: 'Grease Removal',
        shortDescription: 'Deep mechanical and rotary scrubbing of horizontal and vertical grease duct shafts to eliminate hardened grease deposits and fire hazards.',
        fullDescription: 'Grease ducts are the most hazardous component of commercial kitchen ventilation. Because grease vapors condense rapidly as they cool along long horizontal runs and tall vertical shafts, thick layers of semi-solid grease accumulate in areas invisible from the kitchen floor. Our grease duct cleaning technicians utilize rotary cable scrapers, chemical foam injection, and inspection cameras to reach every section of duct from the kitchen hood to the rooftop termination.',
        heroImage: 'https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?auto=format&fit=crop&w=1200&q=80',
        problemsAddressed: [
          'Thick grease layers accumulating in long duct runs unseen above false ceilings',
          'Grease seepage through non-welded duct seams causing structural staining and fire pathways',
          'Heavy grease loading adding weight to duct hangers and posing collapse risks',
          'Persistent rancid grease odors circulating around building rooftops and intake vents',
        ],
        methodology: [
          { step: 1, title: 'Access Port Inspection', description: 'Opening certified fire-rated access panels every 3 to 5 meters along the duct run.' },
          { step: 2, title: 'Foam Detergent Injection', description: 'Flooding the duct run with heavy clinging chemical foam that penetrates cooked-on grease.' },
          { step: 3, title: 'Rotary Shaft Scraping', description: 'Flexible drive cables with steel blades and wire brushes mechanically dislodge loosened grease.' },
          { step: 4, title: 'Hot Rinse & Collection', description: 'Flushing the duct with high-temperature water into collection tanks.' },
          { step: 5, title: 'Fire-Safe Resealing', description: 'Re-securing access doors with UL-listed high-temperature ceramic gaskets.' },
        ],
        equipmentUsed: ['Rotary Cable Grease Scrapers', 'Foam Injection Cannons', 'High-Temp Pressure Washers', 'UL 1978 Access Door Hardware'],
        benefits: ['Removes 100% of flammable grease from concealed ductwork', 'Restores full exhaust static pressure and velocity', 'Prevents oil dripping into false ceilings and food prep zones', 'Full photographic documentation for corporate safety audits'],
        industriesServed: ['Restaurant Chains', 'Hotel Central Kitchens', 'Mall Food Courts', 'Industrial Canteens'],
        faqs: [
          { question: 'What if my duct does not have enough access doors?', answer: 'Our engineering crew can fabricate and install certified, fire-rated, grease-tight access doors conforming to NFPA 96 and local fire codes.' },
        ],
        seoTitle: 'Commercial Kitchen Grease Duct Cleaning India | Fire Risk Mitigation',
        seoDescription: 'Specialist kitchen grease duct cleaning across India. High-power rotary scraping, chemical degreasing, and fire-safe access door installation.',
        seoKeywords: ['grease duct cleaning', 'kitchen grease removal', 'restaurant duct degreasing', 'exhaust grease fire safety'],
        featured: true,
        order: 9,
      },
      {
        title: 'Commercial Kitchen Hood & Canopy Cleaning',
        slug: 'kitchen-hood-cleaning',
        division: 'kitchen',
        category: 'Hood Maintenance',
        shortDescription: 'Polishing and degreasing of stainless steel kitchen canopies, grease baffle filters, drip trays, and fire suppression sensor heads.',
        fullDescription: 'The kitchen hood canopy is the first line of defense capturing oil-laden vapors above cooking ranges, fryers, and tandoors. Grease buildup on hoods and baffle filters poses an immediate ignition threat and drips contaminated oil directly onto food preparation surfaces. We deep-clean stainless steel canopies inside and out, soak baffle filters in heated decarbonizing tanks, polish external steel surfaces, and meticulously clean around Ansul fire suppression nozzles without triggering accidental discharges.',
        heroImage: 'https://images.unsplash.com/photo-1578474846511-04ba529f0b88?auto=format&fit=crop&w=1200&q=80',
        problemsAddressed: [
          'Choked baffle filters restricting airflow and causing kitchen heat buildup',
          'Hot grease dripping from filter gutters into fryers and open food pans',
          'Grease buildup coating fire suppression fusible links and sensors',
          'Dull, stained stainless steel canopies failing health hygiene inspections',
        ],
        methodology: [
          { step: 1, title: 'Filter Removal & Decarbonizing', description: 'Baffle filters are immersed in heated caustic dip tanks to dissolve heavy carbon baked onto stainless steel.' },
          { step: 2, title: 'Hood Canopy Manual Scraping', description: 'Scraping internal plenum gutters, grease troughs, and exhaust collars down to clean steel.' },
          { step: 3, title: 'Degreasing Foam Wash', description: 'Applying industrial emulsifying detergent and rinsing with controlled hot water.' },
          { step: 4, title: 'Fire Suppression Sensor Wipedown', description: 'Careful hand cleaning of thermal detection links and discharge nozzles.' },
          { step: 5, title: 'Stainless Steel Polish', description: 'Applying food-grade stainless steel polish for a gleaming, hygienic corporate finish.' },
        ],
        equipmentUsed: ['Heated Soak Tanks', 'Baffle Filter Racks', 'Non-Scratch Scrapers', 'Food-Safe Stainless Steel Polishers'],
        benefits: ['Pristine visual hygiene for open-display and hotel kitchens', 'Eliminates oil drip contamination onto cooked food', 'Maximizes capture velocity at the cooking boundary', 'Guarantees fire suppression system readiness'],
        industriesServed: ['Hotels', 'Fine Dining Restaurants', 'Live Kitchens', 'Hospital Canteens'],
        faqs: [
          { question: 'Do you clean the baffle filters as part of the hood service?', answer: 'Yes! Every hood cleaning project includes removing, ultrasonic/tank degreasing, polishing, and reinstalling all grease baffle filters.' },
        ],
        seoTitle: 'Commercial Kitchen Hood Cleaning Services India | Stainless Steel Canopy Care',
        seoDescription: 'Professional kitchen hood and canopy degreasing across India. Baffle filter soak tanks, grease trough scraping, and food-grade stainless steel polishing.',
        seoKeywords: ['kitchen hood cleaning', 'restaurant hood cleaning', 'kitchen canopy degreasing', 'baffle filter cleaning'],
        featured: false,
        order: 10,
      },
      {
        title: 'Exhaust Fan & Blower Degreasing',
        slug: 'exhaust-fan-cleaning',
        division: 'kitchen',
        category: 'Exhaust Fans',
        shortDescription: 'Industrial degreasing, impeller blade scraping, grease box cleaning, and drive-belt inspection for rooftop kitchen exhaust blowers.',
        fullDescription: 'Rooftop exhaust fans bear the brunt of commercial kitchen grease loads. As grease coats the fan blades unevenly, the impeller loses dynamic balance, causing severe motor vibration, bearing failure, increased amperage draw, and catastrophic roof grease fires. Our technicians degrease centrifugal and axial exhaust fans inside and out, scrape heavy grease accumulation from individual fan blades, clear the fan drain port, and clean the rooftop grease collection containment box.',
        heroImage: 'https://images.unsplash.com/photo-1581092162384-8987c1d64718?auto=format&fit=crop&w=1200&q=80',
        problemsAddressed: [
          'Vibrating blower fan assemblies due to uneven grease caking on impeller blades',
          'Premature motor burnouts and sheared drive belts caused by grease drag',
          'Grease pools leaking onto commercial rooftops and eroding roofing membranes',
          'Drastic loss of kitchen exhaust suction CFM over time',
        ],
        methodology: [
          { step: 1, title: 'Electrical Lockout / Tagout', description: 'Safely isolating the rooftop fan motor electrical isolator switch.' },
          { step: 2, title: 'Hinge Kit Tilt & Housing Access', description: 'Opening the hinged fan base to access the scroll housing and underside impeller.' },
          { step: 3, title: 'Impeller Blade Scraping', description: 'Mechanical scraping of every curved blade to restore factory balance.' },
          { step: 4, title: 'High-Pressure Chemical Degreasing', description: 'Washing the fan scroll, housing, and drain spout with hot water and degreasers.' },
          { step: 5, title: 'Grease Box Servicing & Test Run', description: 'Replacing grease absorbent pillows in rooftop catch boxes and conducting dynamic vibration test runs.' },
        ],
        equipmentUsed: ['Fan Hinge Kits', 'Pressure Washers', 'Blade Contour Scrapers', 'Rooftop Grease Catch Basins'],
        benefits: ['Eliminates motor burnouts and avoids costly emergency fan replacements', 'Restores original design airflow CFM from cooking stations', 'Protects expensive building roofs from acidic grease damage', 'Reduces electrical power consumption of fan motors'],
        industriesServed: ['Restaurants', 'Hotels', 'Food Processing Facilities', 'Cloud Kitchen Clusters'],
        faqs: [
          { question: 'Why is roof grease dangerous?', answer: 'Grease pooling on rooftops decomposes roofing membranes, causes roof leaks, and creates an enormous fire hazard that can engulf an entire building structure.' },
        ],
        seoTitle: 'Rooftop Kitchen Exhaust Fan Cleaning India | Blower Degreasing',
        seoDescription: 'Commercial kitchen exhaust blower cleaning and degreasing services across India. Fan impeller balancing, motor safety, and roof grease prevention.',
        seoKeywords: ['exhaust fan cleaning', 'kitchen blower degreasing', 'rooftop exhaust fan maintenance', 'centrifugal fan cleaning'],
        featured: false,
        order: 11,
      },
      {
        title: 'Restaurant & Cloud Kitchen Exhaust Solutions',
        slug: 'restaurant-exhaust-cleaning',
        division: 'kitchen',
        category: 'Restaurant Solutions',
        shortDescription: 'Scheduled preventative maintenance programs and rapid night-time degreasing tailored for multi-brand cloud kitchens and restaurant chains.',
        fullDescription: 'High-production cloud kitchens and high-table-turnover restaurants operate fryers, woks, and grills continuously for 16 to 24 hours a day, generating massive grease volumes. A single kitchen shutdown due to an exhaust failure or fire inspection notice results in devastating revenue losses. Our specialized Restaurant & Cloud Kitchen AMC contracts provide predictable, overnight degreasing schedules, priority emergency response, digital compliance logs, and customized multi-location pricing.',
        heroImage: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1200&q=80',
        problemsAddressed: [
          'High risk of unannounced municipal fire safety shutdown notices',
          'Heavy cooking loads overwhelming standard ventilation systems',
          'Staff turnover leading to neglected daily canopy maintenance',
          'Need for multi-outlet standardized AMC contracts across Indian cities',
        ],
        methodology: [
          { step: 1, title: 'Cloud Kitchen Multi-Brand Audit', description: 'Evaluating load factor across all cooking concepts (burgers, biryani, Chinese, bakery).' },
          { step: 2, title: 'After-Hours Mobilization', description: 'Team arrives post-kitchen closing (typically 1:00 AM) with self-contained equipment.' },
          { step: 3, title: 'Comprehensive Exhaust Degreasing', description: 'Cleaning hoods, horizontal runs, vertical risers, and discharge fans.' },
          { step: 4, title: 'Kitchen Sanitization & Handover', description: 'Detailed wipedown leaving the kitchen spotlessly clean and ready for morning prep by 6:00 AM.' },
          { step: 5, title: 'Digital Audit Portal Update', description: 'Instant upload of timestamped photos to corporate facility management dashboards.' },
        ],
        equipmentUsed: ['Fast-Action Degreasing Cannons', 'Self-Contained Extraction Vans', 'Multi-Angle Scrapers', 'Digital Audit Cameras'],
        benefits: ['Zero downtime during money-making operational hours', 'Centralized billing and standardized SLA across all chain outlets', 'Complete audit trail for FSSAI, Fire Department, and brand auditors', 'Significant volume discounts on quarterly and bi-monthly AMCs'],
        industriesServed: ['Cloud Kitchens', 'QSR Chains', 'Fine Dining Restaurants', 'Microbreweries', 'Bakery Chains'],
        faqs: [
          { question: 'Can you service all our outlets across Delhi, Mumbai, and Bengaluru under one contract?', answer: 'Yes! We manage Pan-India enterprise contracts with uniform service quality, single-point contact, and consolidated monthly billing.' },
        ],
        seoTitle: 'Restaurant & Cloud Kitchen Exhaust Cleaning Services India | AMC Contracts',
        seoDescription: 'Tailored kitchen exhaust cleaning and AMC contracts for restaurants and cloud kitchen chains across India. Overnight execution and compliance assurance.',
        seoKeywords: ['restaurant exhaust cleaning', 'cloud kitchen duct cleaning', 'commercial kitchen amc india', 'restaurant grease management'],
        featured: false,
        order: 12,
      },
      {
        title: 'Industrial Sludge Cleaning',
        slug: 'industrial-sludge-cleaning',
        division: 'hvac',
        category: 'Industrial Systems',
        shortDescription: 'Heavy-duty extraction and chemical remediation of stubborn industrial sludge, oily condensates, and hazardous sediment from industrial ventilation and production exhaust shafts.',
        fullDescription: 'Industrial production processes create dense, semi-solid hydrocarbon sludge and chemical precipitates that coat internal duct surfaces. Left untreated, industrial sludge severely chokes ventilation velocity, accelerates metal corrosion, and introduces catastrophic flash-fire hazards. Our certified industrial teams deploy high-torque pneumatic sludge cutters, heated chemical emulsifiers, and explosion-proof (ATEX) vacuum extraction units to scour industrial ductwork and process chambers back to clean bare metal.',
        heroImage: 'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80',
        problemsAddressed: [
          'Dense hydrocarbon sludge choking industrial exhaust airflow',
          'Heavy corrosive acidic and alkaline sediment degrading duct steel',
          'Dangerous combustible sludge layers posing flash-fire risks',
          'Severe workplace occupational safety and pollution audit notices',
        ],
        methodology: [
          { step: 1, title: 'Sludge Hazard Profiling', description: 'Chemical composition and toxicity assessment to deploy correct neutralizing detergents.' },
          { step: 2, title: 'ATEX Spark-Resistant Containment', description: 'Deployment of grounded, spark-proof negative air extraction to prevent ignition.' },
          { step: 3, title: 'High-Torque Rotary Sludge Scraping', description: 'Pneumatic rotary blades slice and dislodge hardened sludge deposits.' },
          { step: 4, title: 'Heated Chemical Emulsification', description: 'Application of industrial-strength degreasing wash dissolving oil binders.' },
          { step: 5, title: 'Safe Hazardous Waste Packaging', description: 'Collected sludge is barrelled and handed over for authorized waste treatment.' },
        ],
        equipmentUsed: ['ATEX Spark-Proof Vacuum Extractors', 'Pneumatic Rotary Sludge Cutters', '2500 PSI Hot-Water Washers', 'High-Temp Suction Hoses'],
        benefits: ['Restores complete industrial exhaust ventilation CFM', 'Eliminates flash fire fuel load inside production shafts', 'Protects expensive industrial blower impellers from drag damage', 'Guarantees Factory Inspectorate and OSHA compliance'],
        industriesServed: ['Automotive Plants', 'Chemical Processing', 'Textile Mills', 'Steel Foundries', 'Plastics & Polymers'],
        faqs: [
          { question: 'How is hazardous sludge disposed of?', answer: 'All dislodged industrial residues are collected in sealed UN-rated containment drums and transferred to certified hazardous waste disposal facilities conforming to State Pollution Control Board guidelines.' },
        ],
        seoTitle: 'Industrial Sludge Cleaning Services India | Factory Exhaust Remediation',
        seoDescription: 'Heavy industrial sludge extraction, chemical degreasing, and ventilation duct remediation for manufacturing facilities across India.',
        seoKeywords: ['industrial sludge cleaning', 'factory duct sludge removal', 'industrial exhaust cleaning india'],
        featured: false,
        order: 13,
      },
      {
        title: 'Industrial Chimney Cleaning',
        slug: 'industrial-chimney-cleaning',
        division: 'hvac',
        category: 'Industrial Systems',
        shortDescription: 'Specialized high-altitude de-sooting, flue gas stack cleaning, and refractory brick inspection for industrial chimneys and boiler exhaust towers.',
        fullDescription: 'Industrial chimneys, flare stacks, and boiler exhaust flues accumulate thick layers of unburned carbon soot, fly ash, sulfur compounds, and creosote over months of continuous production. Soot accumulation reduces stack draft, forces boiler blowers to consume excess power, and creates dangerous chimney fires that burn out refractory linings. Our certified rope-access and high-bay technicians utilize rotary wire flails, high-pressure grit/water blasting, and borescope inspection cameras to remediate chimneys up to 100 meters high.',
        heroImage: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80',
        problemsAddressed: [
          'Thick soot and fly ash choking chimney draft velocity',
          'Creosote and unburned hydrocarbons posing chimney fire risks',
          'Sulfur dioxide corrosion deteriorating internal chimney liners',
          'High particulate emissions triggering pollution control board penalties',
        ],
        methodology: [
          { step: 1, title: 'Drone & Camera Stack Survey', description: 'Inspection of chimney top cap, internal lining, and damper dampers.' },
          { step: 2, title: 'Rope Access & Rigging Setup', description: 'Rigging certified fall-arrest and motorized descent winches by IRATA-trained crew.' },
          { step: 3, title: 'Mechanical Rotary De-Sooting', description: 'Heavy steel chain flails dislodge hardened carbon buildup from stack walls.' },
          { step: 4, title: 'High-Pressure Stack Washing', description: 'Pressurized water wash flushes loose soot into sealed base hopper bins.' },
          { step: 5, title: 'Lining Integrity Inspection', description: 'Comprehensive ultrasonic wall thickness testing and handover report.' },
        ],
        equipmentUsed: ['Industrial Flail Scrubbers', 'High-Altitude Winch Rigs', 'High-Pressure Water Jets', 'Ultrasonic Metal Gauges'],
        benefits: ['Restores optimal stack draft and combustion efficiency', 'Prevents catastrophic chimney fires burning at 1,000°C+', 'Extends chimney structural life and refractory brick longevity', 'Ensures compliance with national ambient air emission norms'],
        industriesServed: ['Thermal Power Plants', 'Steel Mills', 'Cement Factories', 'Chemical Refineries', 'Paper Mills'],
        faqs: [
          { question: 'What chimney heights can your crew service?', answer: 'Our rope-access industrial crews service steel, concrete, and masonry chimneys ranging from 15 meters up to 120 meters in height.' },
        ],
        seoTitle: 'Industrial Chimney Cleaning Services India | Boiler Stack De-Sooting',
        seoDescription: 'Professional industrial chimney and boiler flue stack cleaning across India. High-altitude rope access, soot extraction, and emission compliance.',
        seoKeywords: ['industrial chimney cleaning', 'boiler stack cleaning', 'flue gas duct cleaning', 'factory chimney soot removal'],
        featured: false,
        order: 14,
      },
      {
        title: 'Air Balancing and IAQ Testing',
        slug: 'air-balancing-iaq-testing',
        division: 'hvac',
        category: 'Inspection & Audit',
        shortDescription: 'Precision airflow balancing, CFM velocity measurement, and certified Indoor Air Quality (IAQ) testing conforming to ASHRAE 62.1 and NABH standards.',
        fullDescription: 'Duct cleanliness is only half the battle; proper airflow distribution and particulate certification are critical for human health and energy efficiency. Our Air Balancing and IAQ Testing service deploys calibrated digital balometers, anemometers, and six-channel laser particle counters to measure supply, return, and exhaust airflow at every diffuser. We rebalance dampers to restore design CFM, eliminate hot/cold spots, and provide comprehensive IAQ certificates evaluating PM2.5, PM10, CO2, VOCs, temperature, and relative humidity.',
        heroImage: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1200&q=80',
        problemsAddressed: [
          'Uneven airflow distribution causing hot spots and freezing offices',
          'Elevated indoor CO2 and PM2.5 levels causing lethargy and sick building syndrome',
          'Improper building pressurization causing unfiltered outside air infiltration',
          'Need for certified IAQ documentation for LEED, WELL, or NABH audits',
        ],
        methodology: [
          { step: 1, title: 'HVAC Design Blueprint Review', description: 'Reviewing mechanical engineering schedules for design CFM targets per zone.' },
          { step: 2, title: 'Capture Hood Balometer Measurement', description: 'Measuring exact volumetric CFM output at each supply and return diffuser.' },
          { step: 3, title: 'Proportional Damper Balancing', description: 'Adjusting manual and motorized dampers to balance airflow within ±10% of design.' },
          { step: 4, title: 'Multi-Parameter IAQ Testing', description: 'Laser particle counters measure PM2.5, PM10, TVOCs, and microbial counts.' },
          { step: 5, title: 'Certified Balancing Report', description: 'Delivering comprehensive Test, Adjust, and Balance (TAB) and IAQ engineering dossiers.' },
        ],
        equipmentUsed: ['Electronic Capture Hood Balometers', 'Thermal Anemometers', 'Six-Channel Laser Particle Counters', 'NDIR CO2 & TVOC Analyzers'],
        benefits: ['Eliminates uncomfortable hot/cold zones across building floors', 'Reduces HVAC fan electrical consumption by up to 20%', 'Guarantees compliance with ASHRAE 62.1 and NBC India', 'Secures credits for LEED and WELL Building certifications'],
        industriesServed: ['Corporate Towers', 'Hospitals', 'IT Tech Parks', 'Cleanrooms', 'Universities'],
        faqs: [
          { question: 'What is Test, Adjust, and Balance (TAB)?', answer: 'TAB is the specialized engineering process of adjusting air distribution dampers to ensure that every room receives the precise CFM of conditioned air specified in mechanical design blueprints.' },
        ],
        seoTitle: 'Air Balancing & IAQ Testing Services India | TAB Airflow Audit',
        seoDescription: 'Certified air balancing (TAB), CFM measurement, and Indoor Air Quality (IAQ) testing for commercial facilities across India. ASHRAE 62.1 compliant.',
        seoKeywords: ['air balancing services', 'iaq testing india', 'hvac airflow testing', 'tab air balancing'],
        featured: false,
        order: 15,
      },
      {
        title: 'Ozone and UVC Sanitization',
        slug: 'ozone-uvc-sanitization',
        division: 'hvac',
        category: 'Disinfection & Sanitization',
        shortDescription: 'High-output gaseous Ozone and germicidal Ultraviolet-C (UVC) irradiation for total microbiological sterilization of HVAC ducts and AHU coils.',
        fullDescription: 'Microorganisms, mold spores, and viruses thrive inside dark, damp HVAC plenums and cooling coil fins. Chemical spraying alone cannot penetrate micro-crevices in long duct networks. Our Ozone and UVC Sanitization service deploys high-concentration industrial ozone generators during unoccupied shutdown hours, followed by germicidal UVC (254 nm wavelength) irradiation. Ozone gas permeates every cubic centimeter of ductwork, oxidizing bio-films, neutralizing odors at the molecular level, and naturally converting back to pure oxygen.',
        heroImage: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80',
        problemsAddressed: [
          'Persistent mold, fungal spores, and bacterial slime inside duct plenums',
          'Airborne transmission of respiratory viruses through recirculating HVAC systems',
          'Chemical sensitivities where liquid disinfectants cannot be introduced',
          'Bio-film buildup on AHU cooling coils degrading heat transfer efficiency',
        ],
        methodology: [
          { step: 1, title: 'Facility Evacuation & Safety Sealing', description: 'Ensuring 100% unoccupied containment with safety warning signage.' },
          { step: 2, title: 'Ozone Gas Infiltration', description: 'High-output corona discharge ozone generators flood the isolated HVAC network.' },
          { step: 3, title: 'Contact Dwell Time', description: 'Maintaining 10-20 PPM ozone concentration for 2-4 hours to oxidize all bio-films.' },
          { step: 4, title: 'Ozone Scavenging & Fresh Air Purge', description: 'Exhaust purging until ambient ozone sensors confirm safe levels (< 0.05 PPM).' },
          { step: 5, title: 'UVC Coil Validation', description: 'Inspection and installation of germicidal UVC fixtures on cooling coil faces.' },
        ],
        equipmentUsed: ['Corona Discharge Industrial Ozone Generators', 'Germicidal UVC 254nm Arrays', 'Digital Ambient Ozone Sensors', 'Exhaust Scrubbing Blowers'],
        benefits: ['360° gas penetration reaching every hidden corner of ductwork', 'Zero toxic chemical residues—converts purely into clean oxygen', 'Eradicates 99.99% of bacteria, mold, and viral pathogens', 'Eliminates stubborn musty damp odors permanently'],
        industriesServed: ['Hospitals & Healthcare', 'Hotels & Resorts', 'Food Processing Facilities', 'Corporate Offices', 'Pharmaceutical Plants'],
        faqs: [
          { question: 'Is ozone safe for building occupants?', answer: 'Yes! The entire treatment is executed during scheduled unoccupied nighttime or weekend hours. Our technicians use sensitive digital ambient sensors to certify zero ozone residue before occupants re-enter.' },
        ],
        seoTitle: 'Ozone & UVC Duct Sanitization India | Germicidal Air Sterilization',
        seoDescription: 'High-output ozone gas and germicidal UVC sanitization for commercial HVAC ducts and AHUs across India. Zero chemical residues and complete microbial kill.',
        seoKeywords: ['ozone duct sanitization', 'uvc duct sterilization', 'hvac disinfection service', 'germicidal air cleaning'],
        featured: false,
        order: 16,
      },
      {
        title: 'Odor Removal & Disinfection',
        slug: 'odor-removal-disinfection',
        division: 'hvac',
        category: 'Disinfection & Sanitization',
        shortDescription: 'Eliminating stubborn smoke, kitchen grease odors, sewage smells, and post-monsoon damp mustiness from commercial ventilation networks.',
        fullDescription: 'Foul odors circulating through supply air diffusers degrade customer experience in luxury hotels, corporate offices, and retail malls. Masking agents and air fresheners only cover the problem temporarily; the real source of the odor is bacterial decomposition, sewer gas back-drafts, or stagnant water in drain pans. Our Odor Removal & Disinfection service identifies the biological root cause, mechanically decontaminates the affected duct branches, and atomizes botanical odor neutralizers and antimicrobial biocides.',
        heroImage: 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1200&q=80',
        problemsAddressed: [
          'Stale, musty damp odors emitted upon morning AC startup',
          'Kitchen grease, curry, and frying smells leaking into hotel lobbies and dining areas',
          'Sewer gas or dead rodent odor trapped inside ceiling return air plenums',
          'VOC and renovation chemical fumes lingering in recently fitted-out office spaces',
        ],
        methodology: [
          { step: 1, title: 'Odor Source Tracing', description: 'Thermal imaging, borescope inspection, and VOC gas sniffing to locate the contamination origin.' },
          { step: 2, title: 'Physical Source Removal', description: 'Extracting dead pests, mold colonies, stagnant drain sludge, or grease puddles.' },
          { step: 3, title: 'Negative Air HEPA Decontamination', description: 'Vacuuming all dislodged debris out of the duct network under negative pressure.' },
          { step: 4, title: 'Molecular Odor Counteractant Fogging', description: 'Atomizing non-toxic odor neutralizers that bond with and neutralize volatile molecules.' },
          { step: 5, title: 'Airflow & Fresh Air Damper Balancing', description: 'Adjusting outdoor fresh air intake CFM to maintain positive building pressure.' },
        ],
        equipmentUsed: ['Photo-Ionization VOC Detectors', 'Ultra-Low Volume (ULV) Cold Foggers', 'Negative Air HEPA Units', 'Enzymatic Odor Digestors'],
        benefits: ['Permanently eliminates foul odors instead of merely masking them', 'Restores five-star guest perception and customer comfort', 'Safe, non-toxic, and hypoallergenic chemistry', 'Prevents recurrence by addressing ventilation damper imbalances'],
        industriesServed: ['Hotels & Hospitality', 'Corporate Towers', 'Shopping Malls', 'Fine Dining Restaurants', 'Hospitals'],
        faqs: [
          { question: 'Do you just spray perfume in the ducts?', answer: 'Never. Perfumes and masking agents only conceal smells temporarily. We physically eliminate the bacterial source, wash the coils, and use molecular bonding agents that break down odor-causing sulfur and nitrogen compounds permanently.' },
        ],
        seoTitle: 'Commercial Duct Odor Removal & Disinfection Services India',
        seoDescription: 'Specialist HVAC odor removal, mold smell eradication, and biological disinfection for hotels, offices, and commercial spaces across India.',
        seoKeywords: ['duct odor removal', 'hvac smell elimination', 'commercial air disinfection', 'musty duct odor treatment'],
        featured: false,
        order: 17,
      },
    ];

    await Service.insertMany(servicesData);
    console.log(`Seeded ${servicesData.length} corporate services across HVAC & Kitchen divisions.`);

    // 3. Seed Projects (Before / After Real Industrial Data)
    const projectsData = [
      {
        title: 'Fresenius Kabi Oncology Ltd. - Commercial Kitchen & Exhaust Duct Cleaning',
        slug: 'fresenius-kabi-oncology-kitchen-duct-cleaning',
        division: 'kitchen',
        serviceCategory: 'Commercial Kitchen Exhaust Cleaning',
        clientName: 'Fresenius Kabi Oncology Ltd.',
        facilityType: 'Pharmaceutical Companies',
        location: 'Baddi, Solan, Himachal Pradesh',
        completionDate: new Date('2026-03-10'),
        projectScope: 'Deep cleaning and chemical degreasing of commercial kitchen hoods, exhaust duct risers, grease filters, and centrifugal exhaust blowers.',
        description: 'Execution of complete kitchen duct degreasing and exhaust system maintenance for Fresenius Kabi Oncology Ltd. at their Baddi manufacturing facility. Removed deep carbonized grease and particulate accumulation to comply with stringent pharmaceutical plant fire safety and industrial kitchen hygiene standards.',
        beforeImage: '/images/real_projects/fresenius_kabi/photo_1.jpeg',
        afterImage: '/images/real_projects/fresenius_kabi/photo_2.jpeg',
        gallery: [
          '/images/real_projects/fresenius_kabi/before_after_overview.png',
          '/images/real_projects/fresenius_kabi/photo_3.jpeg',
        ],
        ductSpecifications: {
          ductSize: '900mm x 600mm welded carbon steel',
          lengthCleaned: '280 meters',
          contaminationLevel: 'Severe (NFPA Level 4)',
          roboticPlatformUsed: 'Pneumatic Foam Scraper & High-Temp Jetting',
        },
        results: [
          '100% of flammable grease removed down to bare metal',
          'Airflow exhaust velocity improved by 40% at all hoods',
          'NFPA 96 fire safety compliance certificate issued',
          'Zero operational disruption to plant kitchen operations',
        ],
        featured: true,
        published: true,
      },
      {
        title: 'Mira Engineering Pvt. Ltd. - Industrial Kitchen & Grease Duct Cleaning',
        slug: 'mira-engineering-kitchen-duct-cleaning',
        division: 'kitchen',
        serviceCategory: 'Grease Duct Cleaning',
        clientName: 'Mira Engineering Pvt. Ltd.',
        facilityType: 'Industrial Kitchens',
        location: 'Serampore, Hooghly, West Bengal',
        completionDate: new Date('2026-02-24'),
        projectScope: 'Exhaust canopy degreasing, baffle filter chemical wash, horizontal and vertical grease duct extraction.',
        description: 'Heavy grease extraction and surface restoration for Mira Engineering Pvt. Ltd. across their corporate kitchen facility in West Bengal. Deployed food-grade emulsifiers, high-pressure steam scraping, and rotary agitation to restore kitchen ventilation to bare metal condition.',
        beforeImage: '/images/real_projects/mira_engineering/photo_1.jpeg',
        afterImage: '/images/real_projects/mira_engineering/photo_2.jpeg',
        gallery: [
          '/images/real_projects/mira_engineering/before_after_overview.png',
          '/images/real_projects/mira_engineering/photo_3.jpeg',
        ],
        ductSpecifications: {
          ductSize: '750mm x 500mm stainless & galvanized duct',
          lengthCleaned: '190 meters',
          contaminationLevel: 'Heavy Grease & Sludge',
          roboticPlatformUsed: 'Rotary Brush System & Food-Grade Degreaser',
        },
        results: [
          'All carbonized grease layers completely eliminated',
          'Kitchen air turnover rate restored to peak design value',
          'Documented Before & After audit delivered to facility managers',
          'Full fire safety hazard clearance granted',
        ],
        featured: true,
        published: true,
      },
      {
        title: 'Radisson Resort Hatgad Saputara - 5-Star Luxury Resort Kitchen Exhaust Cleaning',
        slug: 'radisson-resort-hatgad-kitchen-duct-cleaning',
        division: 'kitchen',
        serviceCategory: 'Hotel Kitchen Exhaust Cleaning',
        clientName: 'Radisson Resort Hatgad Saputara',
        facilityType: 'Hotels and Resorts',
        location: 'Hatgad, Nashik, Maharashtra',
        completionDate: new Date('2026-01-18'),
        projectScope: 'Nighttime comprehensive degreasing of 5 resort kitchen hoods, grease ducts, plenum chambers, and high-static rooftop exhaust blowers.',
        description: 'Comprehensive kitchen exhaust degreasing for luxury destination property Radisson Resort Hatgad on the Saputara-Nashik Highway. Executed during nighttime shutdowns to prevent any guest disruption, achieving 100% bare-metal compliance and optimized kitchen airflow.',
        beforeImage: '/images/real_projects/radisson_resort/photo_1.jpeg',
        afterImage: '/images/real_projects/radisson_resort/photo_2.jpeg',
        gallery: [
          '/images/real_projects/radisson_resort/before_after_overview.png',
          '/images/real_projects/radisson_resort/photo_3.jpeg',
        ],
        ductSpecifications: {
          ductSize: 'Multi-hood: 800x450mm grease risers',
          lengthCleaned: '320 meters across 5 kitchens',
          contaminationLevel: 'High Commercial Cooking Grease',
          roboticPlatformUsed: 'High-Torque Rotary Agitator & Emulsifier Spray',
        },
        results: [
          '5 production kitchens fully degreased and sanitized',
          'Zero guest disruption with overnight execution schedule',
          'Exhaust motor load reduced and hood suction boosted by 35%',
          'Fire insurance compliance certificate endorsed',
        ],
        featured: true,
        published: true,
      },
      {
        title: 'Sri Balaji Action Medical Institute - Hospital Kitchen & Ventilation Duct Sanitization',
        slug: 'sri-balaji-action-medical-institute-duct-cleaning',
        division: 'hvac',
        serviceCategory: 'Hospital Duct Cleaning',
        clientName: 'Sri Balaji Action Medical Institute',
        facilityType: 'Hospitals',
        location: 'Paschim Vihar, New Delhi',
        completionDate: new Date('2025-12-14'),
        projectScope: 'Hospital dietary kitchen exhaust degreasing, duct sanitization, and microbial biocidal fogging under NABH healthcare guidelines.',
        description: 'Cleanroom-standard kitchen and ventilation duct decontamination for premier super-specialty hospital Sri Balaji Action Medical Institute in New Delhi. Eliminated fire hazard risks, heavy grease coats, and bacterial reservoirs while maintaining total sterile containment.',
        beforeImage: '/images/real_projects/sri_balaji_action/photo_1.jpeg',
        afterImage: '/images/real_projects/sri_balaji_action/photo_2.jpeg',
        gallery: [
          '/images/real_projects/sri_balaji_action/before_after_overview.png',
          '/images/real_projects/sri_balaji_action/photo_3.jpeg',
        ],
        ductSpecifications: {
          ductSize: '650mm x 400mm galvanized steel with fire dampers',
          lengthCleaned: '240 meters',
          contaminationLevel: 'Hospital Kitchen Grease & Microbial Risk',
          roboticPlatformUsed: 'HEPA Negative Air Extractor & Biocidal Fogger',
        },
        results: [
          'NABH air hygiene and infection control standards fully satisfied',
          'Grease deposits stripped down to bare galvanized sheet metal',
          'Clean air velocity restored at all patient-meal prep stations',
          'Certified microbiological culture clearance issued',
        ],
        featured: true,
        published: true,
      },
      {
        title: 'Industrial DG Stack & Boiler Chimney Robotic Inspection & Soot Cleaning',
        slug: 'industrial-dg-stack-pipe-duct-cleaning',
        division: 'hvac',
        serviceCategory: 'Industrial Duct Cleaning',
        clientName: 'Industrial Heavy Manufacturing & Power Facility',
        facilityType: 'Factories',
        location: 'Pan-India Industrial Hub',
        completionDate: new Date('2026-02-05'),
        projectScope: 'Inspection and cleaning of vertical DG stack, circular process ducts from 30mm to 127mm+ diameter, robotic brush scrubbing, and CCTV condition recording.',
        description: 'Robotic cleaning of industrial diesel generator (DG) exhaust stacks and boiler chimneys using top-down robotic scrubbing rigs, 220V power supply, real-time CCTV camera monitoring, and eco-friendly chemical soot dissolution.',
        beforeImage: '/images/real_projects/dg_stack_plant/photo_1.jpeg',
        afterImage: '/images/real_projects/dg_stack_plant/photo_2.jpeg',
        gallery: [
          '/images/real_projects/dg_stack_plant/before_after_overview.png',
          '/images/real_projects/dg_stack_plant/photo_1.jpeg',
        ],
        ductSpecifications: {
          ductSize: '30mm to 127mm+ circular and vertical pipes',
          lengthCleaned: '450 meters',
          contaminationLevel: 'Carbon Soot & Heavy Industrial Particulate',
          roboticPlatformUsed: 'Vertical Top-Down Crawler & High-RPM Brush Rig',
        },
        results: [
          'Real-time CCTV inspection before and after cleaning delivered',
          'DG exhaust back-pressure reduced to manufacturer baseline',
          '100% Eco-friendly, non-hazardous chemical cleaning agents used',
          'Long-term equipment life extension and energy efficiency',
        ],
        featured: true,
        published: true,
      },
    ];

    await Project.insertMany(projectsData);
    console.log(`Seeded ${projectsData.length} comprehensive industrial projects.`);

    // 4. Seed Pan-India Service Locations (12 Hubs)
    const locationsData = [
      {
        name: 'Delhi NCR',
        slug: 'delhi-ncr',
        state: 'Delhi / Haryana / UP',
        region: 'North India',
        hubOffice: 'Engineering Center, Sector 62, Noida, NCR - 201301',
        phone: '+91 88969 21318',
        email: 'delhi@roboticductcleaning.com',
        servicesAvailable: ['Robotic HVAC Duct Cleaning', 'Commercial Kitchen Exhaust Cleaning', 'Hospital OT Decontamination', 'Factory Ventilation Cleaning', 'AHU Deep Cleaning'],
        overview: 'Our corporate headquarters and primary robotic deployment base. Servicing New Delhi, Gurugram, Noida, Greater Noida, Ghaziabad, and Faridabad with 24/7 emergency response crews and self-contained mobile vacuum trucks.',
        keyIndustrialZones: ['DLF Cyber City & Udyog Vihar Gurugram', 'Noida Expressway Tech Corridor', 'Okhla Industrial Area Phases 1-3', 'Manesar IMT Industrial Hub', 'Sahibabad Industrial Area'],
        completedProjectsCount: 165,
        seoTitle: 'Robotic Duct Cleaning Services Delhi NCR | HVAC & Kitchen Exhaust',
        seoDescription: 'Leading robotic HVAC duct cleaning and commercial kitchen exhaust degreasing in Delhi, Gurugram, Noida, and Faridabad. NFPA & NADCA compliant.',
        isActive: true,
      },
      {
        name: 'Mumbai',
        slug: 'mumbai',
        state: 'Maharashtra',
        region: 'West India',
        hubOffice: 'Unit 402, Western Edge Business Park, Borivali East, Mumbai - 400066',
        phone: '+91 98222 33445',
        email: 'mumbai@roboticductcleaning.com',
        servicesAvailable: ['Commercial Kitchen Exhaust Cleaning', 'Grease Duct Cleaning', 'Robotic HVAC Cleaning', 'Hotel Kitchen Hood Care', 'AHU Coil Sanitization'],
        overview: 'Specialized focus on high-density hospitality, luxury hotel chains, multi-location cloud kitchen networks, corporate headquarters in BKC, and pharmaceutical manufacturing in the Mumbai Metropolitan Region.',
        keyIndustrialZones: ['Bandra Kurla Complex (BKC)', 'Andheri MIDC Commercial Hub', 'Lower Parel Corporate District', 'Navi Mumbai TTC Industrial Belt', 'Thane Belapur Road Corridor'],
        completedProjectsCount: 142,
        seoTitle: 'Commercial Kitchen Exhaust & Duct Cleaning Mumbai | Robotic Duct Cleaning',
        seoDescription: 'Expert kitchen exhaust degreasing and robotic duct cleaning across Mumbai, Navi Mumbai, and Thane. Fast overnight execution for hotels and restaurants.',
        isActive: true,
      },
      {
        name: 'Bengaluru',
        slug: 'bengaluru',
        state: 'Karnataka',
        region: 'South India',
        hubOffice: 'Tech Station, Outer Ring Road, Bellandur, Bengaluru - 560103',
        phone: '+91 98333 44556',
        email: 'bengaluru@roboticductcleaning.com',
        servicesAvailable: ['Robotic HVAC Duct Cleaning', 'Hospital Cleanroom Decontamination', 'Corporate IT Campus Duct Cleaning', 'Commercial Kitchen Hood Degreasing'],
        overview: 'Dedicated engineering teams serving Silicon Valley of India: large IT parks, multi-specialty tertiary hospitals, microbreweries, and aerospace manufacturing clusters in Peenya and Whitefield.',
        keyIndustrialZones: ['Electronic City Phases 1 & 2', 'Whitefield EPIP Zone', 'Manyata Tech Park Hub', 'Peenya Industrial Area', 'Outer Ring Road (ORR) Tech Belt'],
        completedProjectsCount: 118,
        seoTitle: 'Robotic Duct Cleaning Bengaluru | Commercial HVAC & Kitchen Exhaust',
        seoDescription: 'Top-rated robotic duct cleaning services in Bengaluru. IT parks, hospitals, hotels, and industrial cleanrooms. Certified inspection and air sanitization.',
        isActive: true,
      },
      {
        name: 'Hyderabad',
        slug: 'hyderabad',
        state: 'Telangana',
        region: 'South India',
        hubOffice: 'Cyber Tower Heights, Hitec City, Madhapur, Hyderabad - 500081',
        phone: '+91 98444 55667',
        email: 'hyderabad@roboticductcleaning.com',
        servicesAvailable: ['Pharma Cleanroom Duct Cleaning', 'Robotic HVAC Cleaning', 'Commercial Kitchen Exhaust Care', 'Hospital OT Sanitization'],
        overview: 'Specialized healthcare and pharmaceutical expertise serving Genome Valley, Hitec City financial district, and Hyderabad’s renowned hospitality and food sectors.',
        keyIndustrialZones: ['Hitec City & Gachibowli Financial District', 'Genome Valley Biotech Corridor', 'Jeedimetla Industrial Area', 'Balanagar Industrial Estate', 'Patancheru Industrial Belt'],
        completedProjectsCount: 88,
        seoTitle: 'Robotic HVAC & Kitchen Duct Cleaning Hyderabad | Pharma & Hospital Certified',
        seoDescription: 'Certified robotic duct cleaning in Hyderabad. Serving Genome Valley pharma plants, Hitec City tech towers, and top restaurants. NFPA 96 compliance.',
        isActive: true,
      },
      {
        name: 'Pune',
        slug: 'pune',
        state: 'Maharashtra',
        region: 'West India',
        hubOffice: 'MIDC Infotech Park, Phase 1, Hinjawadi, Pune - 411057',
        phone: '+91 98555 66778',
        email: 'pune@roboticductcleaning.com',
        servicesAvailable: ['Automotive Industrial Duct Cleaning', 'IT Campus Duct Cleaning', 'Restaurant Kitchen Exhaust Care', 'AHU Maintenance'],
        overview: 'Catering to Pune’s automotive manufacturing corridor in Chakan, biotechnology units in Hinjawadi, and thriving restaurant hubs across Koregaon Park and Baner.',
        keyIndustrialZones: ['Hinjawadi Rajiv Gandhi Infotech Park', 'Chakan Industrial Zone', 'Bhosari & Pimpri MIDC', 'Talegaon Industrial Area', 'Hadapsar Magarpatta City'],
        completedProjectsCount: 76,
        seoTitle: 'Industrial & Kitchen Duct Cleaning Pune | Robotic Duct Cleaning',
        seoDescription: 'Industrial ventilation and commercial kitchen exhaust cleaning in Pune. Chakan manufacturing, Hinjawadi IT parks, and restaurant chains.',
        isActive: true,
      },
      {
        name: 'Chennai',
        slug: 'chennai',
        state: 'Tamil Nadu',
        region: 'South India',
        hubOffice: 'Mount Poonamallee High Road, Guindy, Chennai - 600032',
        phone: '+91 98666 77889',
        email: 'chennai@roboticductcleaning.com',
        servicesAvailable: ['Automotive Factory Duct Cleaning', 'Hospital Duct Decontamination', 'Kitchen Exhaust Degreasing', 'Robotic HVAC Sanitization'],
        overview: 'Heavy industrial duct and factory ventilation cleaning for the Detroit of Asia along with healthcare ventilation sanitization across Chennai’s medical hubs.',
        keyIndustrialZones: ['Sriperumbudur Industrial Corridor', 'Oragadam Automotive Hub', 'Guindy Industrial Estate', 'OMR IT Corridor', 'Ambattur Industrial Estate'],
        completedProjectsCount: 64,
        seoTitle: 'Robotic Duct Cleaning Chennai | Automotive & Commercial Exhaust Cleaning',
        seoDescription: 'Professional duct cleaning services in Chennai. Factory exhaust, IT parks on OMR, healthcare facilities, and restaurant hoods.',
        isActive: true,
      },
      {
        name: 'Ahmedabad',
        slug: 'ahmedabad',
        state: 'Gujarat',
        region: 'West India',
        hubOffice: 'SG Highway Commercial Hub, Bodakdev, Ahmedabad - 380054',
        phone: '+91 98777 88990',
        email: 'ahmedabad@roboticductcleaning.com',
        servicesAvailable: ['Pharma Formulation Duct Cleaning', 'Chemical Plant Exhaust Cleaning', 'Hospital Clean Air Sanitization', 'Commercial Kitchen Degreasing'],
        overview: 'Specialized cleanroom and chemical ventilation engineering for Gujarat’s expansive pharmaceutical formulations, textile mills, and commercial real estate.',
        keyIndustrialZones: ['Sanand Industrial Estate', 'Changodar Industrial Area', 'Vatva & Naroda GIDC', 'SG Highway Corporate Belt', 'Kalol Industrial Area'],
        completedProjectsCount: 52,
        seoTitle: 'Pharma & Industrial Duct Cleaning Ahmedabad Gujarat | Robotic Duct Cleaning',
        seoDescription: 'Robotic duct cleaning and pharmaceutical cleanroom decontamination in Ahmedabad, Sanand, and Changodar. WHO-GMP and FDA compliance.',
        isActive: true,
      },
      {
        name: 'Kolkata',
        slug: 'kolkata',
        state: 'West Bengal',
        region: 'East India',
        hubOffice: 'Sector V, Salt Lake City, Kolkata - 700091',
        phone: '+91 98888 99001',
        email: 'kolkata@roboticductcleaning.com',
        servicesAvailable: ['Commercial Kitchen Exhaust Cleaning', 'Hospital Duct Sanitization', 'IT Park HVAC Cleaning', 'Industrial Duct Care'],
        overview: 'Eastern India regional hub serving heritage hotels, restaurant chains along Park Street, healthcare facilities, and Sector V technology towers.',
        keyIndustrialZones: ['Salt Lake Sector V', 'Rajarhat New Town', 'Taratala Industrial Estate', 'Kalyani Industrial Area', 'Howrah Heavy Engineering Cluster'],
        completedProjectsCount: 44,
        seoTitle: 'Commercial Duct Cleaning Kolkata | Kitchen Exhaust & HVAC Decontamination',
        seoDescription: 'Robotic duct cleaning and commercial kitchen exhaust degreasing in Kolkata. Salt Lake Sector V, New Town, Park Street hotels and hospitals.',
        isActive: true,
      },
      {
        name: 'Lucknow',
        slug: 'lucknow',
        state: 'Uttar Pradesh',
        region: 'North India',
        hubOffice: 'Vibhuti Khand, Gomti Nagar, Lucknow - 226010',
        phone: '+91 98999 00112',
        email: 'lucknow@roboticductcleaning.com',
        servicesAvailable: ['Hospital Duct Cleaning', 'Hotel Kitchen Hood Care', 'Commercial HVAC Cleaning', 'AHU Sanitization'],
        overview: 'Serving government institutional buildings, major healthcare centers, prominent luxury hotels, and commercial shopping centers across Central Uttar Pradesh.',
        keyIndustrialZones: ['Gomti Nagar Corporate Enclave', 'Amausi Industrial Area', 'Chinhat Industrial Area', 'Sarojini Nagar Industrial Area'],
        completedProjectsCount: 36,
        seoTitle: 'Robotic Duct Cleaning Lucknow UP | Hospital & Hotel Kitchen Exhaust',
        seoDescription: 'Specialist HVAC duct cleaning and kitchen grease exhaust degreasing in Lucknow and Kanpur. Trusted by premier hospitals and hotels.',
        isActive: true,
      },
      {
        name: 'Patna',
        slug: 'patna',
        state: 'Bihar',
        region: 'East India',
        hubOffice: 'Exhibition Road Commercial Complex, Patna - 800001',
        phone: '+91 88969 21318',
        email: 'patna@roboticductcleaning.com',
        servicesAvailable: ['Hospital OT Duct Cleaning', 'Commercial Kitchen Exhaust Care', 'Commercial HVAC Cleaning'],
        overview: 'Dedicated mobile crews serving Bihar’s expanding healthcare infrastructure, banquet halls, restaurants, and shopping complexes with certified duct maintenance.',
        keyIndustrialZones: ['Patliputra Industrial Area', 'Fatuha Industrial Area', 'Bihta Mega Industrial Hub'],
        completedProjectsCount: 28,
        seoTitle: 'Hospital & Commercial Duct Cleaning Patna Bihar | Robotic Duct Cleaning',
        seoDescription: 'Certified robotic duct cleaning and commercial kitchen exhaust cleaning in Patna, Bihar. Medical air quality and fire safety compliance.',
        isActive: true,
      },
      {
        name: 'Kochi',
        slug: 'kochi',
        state: 'Kerala',
        region: 'South India',
        hubOffice: 'Infopark Expressway, Kakkanad, Kochi - 682042',
        phone: '+91 98222 33445',
        email: 'kochi@roboticductcleaning.com',
        servicesAvailable: ['Luxury Resort Kitchen Exhaust Cleaning', 'Hospital Cleanroom Sanitization', 'IT Tech Park Duct Cleaning', 'Marine HVAC Cleaning'],
        overview: 'Focused on Kerala’s high-end tourism resorts, flight catering units at CIAL airport, medical tourism hospitals, and Kakkanad Infopark IT facilities.',
        keyIndustrialZones: ['Kochi Infopark Kakkanad', 'Kalamassery Industrial Belt', 'Ambalamugal Industrial Corridor', 'Willingdon Island Port Hub'],
        completedProjectsCount: 32,
        seoTitle: 'Kitchen Exhaust & HVAC Duct Cleaning Kochi Kerala | Resort & Hospital Care',
        seoDescription: 'Premier robotic duct cleaning and commercial kitchen hood degreasing in Kochi, Kerala. Serving luxury resorts, Infopark, and hospitals.',
        isActive: true,
      },
      {
        name: 'Goa',
        slug: 'goa',
        state: 'Goa',
        region: 'West India',
        hubOffice: 'Patto Centre, Panaji, Goa - 403001',
        phone: '+91 98333 44556',
        email: 'goa@roboticductcleaning.com',
        servicesAvailable: ['Luxury Resort Kitchen Exhaust Cleaning', 'Casino & Hotel Duct Sanitization', 'Pharma Cleanroom Cleaning', 'Commercial Hood Degreasing'],
        overview: 'Year-round specialized kitchen grease remediation and air hygiene maintenance for 5-star beachfront resorts, heritage boutique hotels, offshore casinos, and Verna pharmaceutical plants.',
        keyIndustrialZones: ['Verna Industrial Estate', 'Kundaim Industrial Area', 'Pilerne Industrial Estate', 'Panaji & Candolim Hospitality Belts'],
        completedProjectsCount: 30,
        seoTitle: 'Resort Kitchen Exhaust & Duct Cleaning Goa | 5-Star Hotel Specialists',
        seoDescription: 'Commercial kitchen exhaust degreasing and robotic duct cleaning for 5-star luxury resorts, casinos, and pharma facilities across Goa.',
        isActive: true,
      },
    ];

    await Location.insertMany(locationsData);
    console.log(`Seeded ${locationsData.length} strategic Pan-India service location hubs.`);

    // 5. Seed Testimonials (Authentic Verified Corporate Clients)
    const testimonialsData = [
      {
        clientName: 'Rajesh K. Mathur',
        designation: 'Vice President of Engineering & Facilities',
        companyName: 'The Imperial Grand Hotel & Convention Center',
        industry: 'Hospitality & Luxury Hotels',
        location: 'New Delhi, Delhi NCR',
        rating: 5,
        quote: 'Managing 6 commercial kitchens with continuous banquet operations left our vertical grease duct risers heavily coated. Robotic Duct Cleaning deployed their teams overnight between midnight and 6 AM. The before-and-after borescope video footage was stunning—the grease was removed completely down to bare steel without a single speck of dust in our banquet kitchens. Outstanding professionalism.',
        serviceRendered: 'Commercial Kitchen Exhaust & Grease Duct Degreasing',
        isVerified: true,
        published: true,
      },
      {
        clientName: 'Dr. Sunita Deshmukh',
        designation: 'Head of Biomedical Quality & Infection Control',
        companyName: 'CarePlus Multi-Specialty Hospital Network',
        industry: 'Healthcare & Hospitals',
        location: 'Bengaluru, Karnataka',
        rating: 5,
        quote: 'Prior to our NABH inspection, we needed guaranteed microbial decontamination of our 14 operation theaters. Robotic Duct Cleaning provided tracked rovers that captured high-definition footage of every duct branch. Their negative HEPA extraction and non-toxic fogging achieved zero colony-forming units on our biological culture plates. They are our permanent duct sanitization partners.',
        serviceRendered: 'Hospital OT & Cleanroom Duct Decontamination',
        isVerified: true,
        published: true,
      },
      {
        clientName: 'Vikramaditya Rao',
        designation: 'National Head of Operations & Supply Chain',
        companyName: 'CloudKitchens India Network (48 Hubs)',
        industry: 'Restaurants & Cloud Kitchens',
        location: 'Mumbai & Pune',
        rating: 5,
        quote: 'For cloud kitchens cooking 20 hours a day, exhaust failures are devastating. We signed a multi-city Pan-India AMC with Robotic Duct Cleaning. Their crews arrive reliably with mobile pressure-washing units, clean hoods, ducts, and rooftop blowers, and upload certified reports directly to our facility portal. Zero fire incidents and 100% fire department audit compliance.',
        serviceRendered: 'Multi-Location Kitchen Exhaust Maintenance AMC',
        isVerified: true,
        published: true,
      },
      {
        clientName: 'Sanjay Nair',
        designation: 'Chief Infrastructure Officer',
        companyName: 'Infotech Horizon Tech Parks (3.5M Sq. Ft.)',
        industry: 'Corporate Real Estate & IT Parks',
        location: 'Hyderabad, Telangana',
        rating: 5,
        quote: 'We commissioned Robotic Duct Cleaning for full robotic cleaning across four 12-story towers. The reduction in static pressure and improvement in air distribution was immediate. Our building management system recorded an 18% reduction in AHU electrical consumption. The transparency of their robotic video inspection was truly impressive.',
        serviceRendered: 'Robotic HVAC Duct Cleaning & AHU Coil Washing',
        isVerified: true,
        published: true,
      },
    ];

    await Testimonial.insertMany(testimonialsData);
    console.log(`Seeded ${testimonialsData.length} corporate testimonials.`);

    // 6. Seed Dynamic SEO Blogs
    const blogsData = [
      {
        title: 'Why Robotic Camera Inspection is Mandatory Before and After HVAC Duct Cleaning',
        slug: 'why-robotic-camera-inspection-is-mandatory-hvac-duct-cleaning',
        category: 'Robotic Technology',
        tags: ['Robotic Duct Cleaning', 'HVAC Maintenance', 'NADCA Standards', 'Video Audit'],
        summary: 'How advanced 360-degree robotic crawlers with HD video telemetry protect building owners from fraudulent contractor claims and ensure true NADCA-compliant cleanliness.',
        content: `
<h2>The Era of Invisible Air Quality Has Ended</h2>
<p>For decades, commercial HVAC duct cleaning suffered from a lack of empirical accountability. Contractors would clean the first two meters behind an air diffuser, polish the external grille, and present building managers with an invoice for cleaning hundreds of meters of concealed ductwork that had never been touched. In truth, over 85% of dust, mold, and particulate matter resides in deep horizontal runs and vertical shafts that cannot be accessed by human hands.</p>

<h3>1. High-Definition Telemetry Eliminates Guesswork</h3>
<p>Modern industrial duct inspection robots are equipped with motorized four-wheel drive tracks, dual high-lumen LED arrays, and 1080p pan-tilt-zoom (PTZ) optical cameras. Controlled by an engineering technician via an external console, the robot crawls through rectangular, circular, and oval ducts ranging from 200mm to 1500mm.</p>
<p>Before any cleaning work begins, the robot maps the duct interior. It pinpoints severe particulate buildup, collapsed fiberglass insulation, stuck fire dampers, disconnected joints, and condensation puddles that foster fungal colonies.</p>

<h3>2. The NADCA Standard for Verified Cleanliness</h3>
<p>According to the National Air Duct Cleaners Association (NADCA) ACR standard, cleanliness cannot be assumed; it must be visually and gravimetrically verified. The post-cleaning robotic audit provides timestamped, unalterable video footage demonstrating that all internal surfaces have been scoured down to the original sheet metal or clean acoustic lining.</p>

<h3>3. Real Business ROI: Fire Safety & Energy Efficiency</h3>
<p>When ducts are clogged with particulate layers exceeding 1mm in thickness, the static pressure against AHU fans increases exponentially. This forces supply blowers to draw higher electrical amperage while delivering reduced cubic feet per minute (CFM) to occupied office workstations. By combining robotic inspection with precision mechanical agitation, corporate facilities regularly experience an 18% to 24% reduction in HVAC energy consumption.</p>

<h3>Conclusion</h3>
<p>Never authorize commercial duct cleaning without demanding pre- and post-inspection HD video files. At Robotic Duct Cleaning, every project concludes with a certified engineering video audit delivered to your facility management team.</p>
        `,
        coverImage: 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1200&q=80',
        author: {
          name: 'Chief Operations Engineer',
          role: 'Robotic HVAC Specialist',
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
        },
        readTime: '6 min read',
        seoTitle: 'Why Robotic Camera Inspection is Mandatory in HVAC Duct Cleaning',
        seoDescription: 'Discover why robotic video inspection is essential for commercial HVAC duct cleaning. NADCA standards, energy savings, and transparent auditing.',
        published: true,
        views: 342,
      },
      {
        title: 'Commercial Kitchen Fire Hazards: NFPA 96 Compliance & Grease Duct Cleaning Intervals',
        slug: 'commercial-kitchen-fire-hazards-nfpa-96-compliance',
        category: 'Kitchen Fire Safety',
        tags: ['Kitchen Exhaust Cleaning', 'NFPA 96', 'Grease Duct Fire', 'Restaurant Safety'],
        summary: 'Understanding the dangerous science of grease fires in commercial kitchen exhaust ducts, legal NFPA 96 cleaning frequency rules, and insurer liability.',
        content: `
<h2>The Hidden Fuel Tank Above Your Cooking Line</h2>
<p>Every commercial kitchen that cooks with oils, fats, grills, or open flames produces microscopic vaporized grease droplets. While stainless steel baffle filters capture large grease particles, up to 40% of vaporized grease passes directly into the exhaust hood plenum, horizontal ductwork, vertical risers, and rooftop blower fans.</p>
<p>As this vapor cools, it condenses into a thick, sticky, highly flammable fuel coating. A standard wok flare-up or fryer flash fire can pull flames directly into the exhaust collar. Once the grease coating inside the duct ignites, temperatures inside the ductwork can exceed 1,000°C (1,800°F) in under 90 seconds, turning your ventilation duct into a horizontal blowtorch that spreads fire throughout the building.</p>

<h3>1. Understanding the NFPA 96 Regulatory Framework</h3>
<p>The National Fire Protection Association (NFPA) Standard 96 establishes strict, legally recognized cleaning inspection intervals based on commercial cooking volume:</p>
<ul>
  <li><strong>Monthly:</strong> Kitchens utilizing solid fuel (wood, charcoal, open pits) or operating 24-hour high-volume frying lines.</li>
  <li><strong>Quarterly:</strong> High-volume commercial cooking operations including hotel main kitchens, fast-food burger chains, Asian wok stations, and hospital kitchens.</li>
  <li><strong>Semi-Annually:</strong> Moderate-volume cooking facilities like casual dining restaurants and school canteens.</li>
  <li><strong>Annually:</strong> Low-volume cooking operations like seasonal snack bars, church kitchens, or senior day-care centers.</li>
</ul>

<h3>2. The Peril of Superficial Hood Cleaning</h3>
<p>Many restaurant operators mistakenly believe that if their stainless steel canopy looks shiny and clean, their system is safe. However, over 90% of kitchen grease fires ignite inside concealed duct runs located above decorative false ceilings or inside masonry building risers. Cleaning must encompass the entire system from the hood canopy all the way to the rooftop fan impeller.</p>

<h3>3. Insurance Claims and Liability Denial</h3>
<p>Following a commercial kitchen fire, forensic insurance investigators inspect the exhaust ductwork first. If the duct reveals accumulated grease exceeding the maximum allowable threshold of 0.05 mm (50 microns), insurance underwriters can and do deny property damage claims on grounds of gross negligence and failure to maintain fire safety codes.</p>

<h3>Summary</h3>
<p>Protect your brand, your staff, and your guests. Ensure your commercial kitchen exhaust systems are degreased to bare metal by certified professionals on a disciplined schedule.</p>
        `,
        coverImage: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
        author: {
          name: 'Senior Fire Safety Auditor',
          role: 'NFPA Certified Specialist',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
        },
        readTime: '7 min read',
        seoTitle: 'Commercial Kitchen Fire Hazards & NFPA 96 Grease Duct Cleaning Rules',
        seoDescription: 'Guide to NFPA 96 commercial kitchen exhaust cleaning frequencies, grease fire prevention, and insurance compliance for hotels and restaurants.',
        published: true,
        views: 418,
      },
      {
        title: 'Preventing Hospital-Acquired Infections: Decontaminating Healthcare HVAC Networks',
        slug: 'preventing-hospital-acquired-infections-hvac-decontamination',
        category: 'Healthcare HVAC',
        tags: ['Hospital Duct Cleaning', 'NABH Compliance', 'Infection Control', 'Cleanroom Air'],
        summary: 'How microbial slime and fungal spores colonize hospital air distribution ducts, and the engineering protocols required to achieve NABH and ISO clean air standards.',
        content: `
<h2>The Invisible Threat in Healthcare Air Distribution</h2>
<p>In tertiary care hospitals, Operation Theaters (OTs), Intensive Care Units (ICUs), and Bone Marrow Transplant wards demand sterile, particle-free air. Yet, extensive clinical studies demonstrate that up to 15% of hospital-acquired infections (HAIs) are transmitted through contaminated HVAC ventilation systems.</p>
<p>Moisture condensation in cooling coils and duct sections creates a fertile breeding ground for Aspergillus mold, Legionella pneumophila, Pseudomonas aeruginosa, and Methicillin-resistant Staphylococcus aureus (MRSA). When air fans cycle on, dormant spores are dislodged and propelled directly into surgical fields.</p>

<h3>1. Stringent Negative Containment Protocols</h3>
<p>Remediating ducts in active healthcare facilities requires strict containment. Technicians create airtight isolation zones using heavy-duty plastic barriers and HEPA-filtered air scrubbers that maintain negative pressure relative to adjacent corridors. This ensures zero dust or pathogens escape into patient rooms during mechanical agitation.</p>

<h3>2. Biocidal Sterilization Without Harmful Residues</h3>
<p>Standard chemical cleaners cannot be used in healthcare ducts due to toxic volatile organic compounds (VOCs). We utilize ultra-low volume (ULV) cold fogging with EPA-registered hospital-grade disinfectant formulations. These biocides achieve a 6-log (99.9999%) kill rate against bacterial spores and viruses, subsequently breaking down into harmless water vapor and oxygen.</p>

<h3>3. Validation Testing: Agar Cultures and Laser Particle Counters</h3>
<p>Every hospital project concludes with objective air quality testing. Laser particle counters measure airborne particulates across 0.3, 0.5, and 5.0 micron channels to verify ISO 14644 cleanroom classifications. Simultaneously, surface agar contact plates are incubated in independent certified microbiological laboratories to confirm complete eradication of pathogen colonies.</p>
        `,
        coverImage: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80',
        author: {
          name: 'Healthcare Cleanroom Consultant',
          role: 'NABH Air Quality Specialist',
          avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
        },
        readTime: '5 min read',
        seoTitle: 'Hospital Duct Cleaning & OT Infection Control | Healthcare HVAC',
        seoDescription: 'Healthcare HVAC duct decontamination protocols for hospitals and cleanrooms. NABH compliance, fungal eradication, and ISO class air validation.',
        published: true,
        views: 285,
      },
    ];

    await Blog.insertMany(blogsData);
    console.log(`Seeded ${blogsData.length} comprehensive technical SEO blogs.`);

    // 7. Seed Corporate Enquiries across Pipeline Stages
    const enquiriesData = [
      {
        enquiryId: 'RDC-2026-1001',
        fullName: 'Vikramaditya Oberoi',
        companyName: 'Grand Hyatt Hotels & Residences',
        mobileNumber: '+91 98111 88990',
        email: 'v.oberoi@grandhyatthotels.com',
        city: 'New Delhi',
        state: 'Delhi NCR',
        facilityType: 'Hotels and Resorts',
        serviceRequired: 'Commercial Kitchen Exhaust Cleaning',
        division: 'kitchen',
        projectSize: '5 Main Kitchens + 12 Hoods + 450m Riser',
        projectDescription: 'Need complete degreasing of our main banquet kitchen hoods, horizontal grease ducts, and rooftop blowers before our annual international summit next month.',
        preferredInspectionDate: new Date('2026-11-20'),
        source: 'Website Hero Form',
        pipelineStatus: 'Inspection Scheduled',
        priority: 'Urgent',
        assignedTo: 'Senior Operations Engineer',
        estimatedValue: 285000,
        followUpDate: new Date('2026-11-19'),
        internalNotes: [
          { note: 'Spoke with Chief Engineer Mr. Oberoi. Facility operates 24/7. Cleaning must be scheduled between 12:30 AM and 5:30 AM.', addedBy: 'Admin' },
        ],
        statusHistory: [
          { status: 'New', updatedBy: 'Web Intake', comment: 'Enquiry submitted from homepage hero CTA' },
          { status: 'Contacted', updatedBy: 'Sales Desk', comment: 'Called client, confirmed scope of 5 kitchens' },
          { status: 'Inspection Scheduled', updatedBy: 'Operations', comment: 'Technical site inspection booked for Nov 20 at 11 AM' },
        ],
      },
      {
        enquiryId: 'RDC-2026-1002',
        fullName: 'Dr. Anand Ramanathan',
        companyName: 'Fortis Multi-Specialty Hospital',
        mobileNumber: '+91 98222 77665',
        email: 'anand.r@fortishealthcare.in',
        city: 'Bengaluru',
        state: 'Karnataka',
        facilityType: 'Hospitals',
        serviceRequired: 'Hospital Duct Cleaning',
        division: 'hvac',
        projectSize: '8 Operation Theaters + 32 ICU Isolation Rooms',
        projectDescription: 'Preparing for NABH audit. We require robotic borescope inspection and complete biocidal decontamination of our cardiac surgical suites and ICU supply ducts.',
        preferredInspectionDate: new Date('2026-11-22'),
        source: 'Service Page: Hospital Duct Cleaning',
        pipelineStatus: 'Quotation Sent',
        priority: 'High',
        assignedTo: 'Healthcare Technical Specialist',
        estimatedValue: 420000,
        followUpDate: new Date('2026-11-21'),
        internalNotes: [
          { note: 'Site inspection completed on Nov 15. Sent comprehensive proposal including particle counter validation tests.', addedBy: 'Healthcare Specialist' },
        ],
        statusHistory: [
          { status: 'New', updatedBy: 'Web Intake', comment: 'Submitted from Hospital Duct Cleaning service page' },
          { status: 'Contacted', updatedBy: 'Healthcare Desk', comment: 'Discussed cleanroom air parameters' },
          { status: 'Qualified', updatedBy: 'Sales Lead', comment: 'Budget approved by hospital purchase committee' },
          { status: 'Quotation Sent', updatedBy: 'Sales Lead', comment: 'Formal quotation #RDC-Q-2026-88 sent to procurement' },
        ],
      },
      {
        enquiryId: 'RDC-2026-1003',
        fullName: 'Sameer Sen',
        companyName: 'Rebel Foods Private Limited',
        mobileNumber: '+91 98333 66554',
        email: 'sameer.sen@rebelfoods.com',
        city: 'Mumbai',
        state: 'Maharashtra',
        facilityType: 'Restaurants and Cloud Kitchens',
        serviceRequired: 'Commercial Kitchen Exhaust Cleaning',
        division: 'kitchen',
        projectSize: '12 Cloud Kitchen Hubs (Annual AMC)',
        projectDescription: 'Seeking Pan-India annual maintenance contract for kitchen exhaust hood and grease duct cleaning across our 12 cloud kitchen clusters in Mumbai and Navi Mumbai.',
        preferredInspectionDate: new Date('2026-11-25'),
        source: 'Corporate Solutions Page',
        pipelineStatus: 'Negotiation',
        priority: 'High',
        assignedTo: 'Enterprise Account Director',
        estimatedValue: 960000,
        followUpDate: new Date('2026-11-18'),
        internalNotes: [
          { note: 'Client requested quarterly cleaning per outlet with 24-hr emergency response SLA. Preparing revised multi-outlet SLA terms.', addedBy: 'Enterprise Director' },
        ],
        statusHistory: [
          { status: 'New', updatedBy: 'Web Intake', comment: 'Received via Corporate Solutions portal' },
          { status: 'Qualified', updatedBy: 'Enterprise Director', comment: 'Multi-location cloud kitchen contract' },
          { status: 'Quotation Sent', updatedBy: 'Enterprise Director', comment: 'Sent comprehensive AMC proposal' },
          { status: 'Negotiation', updatedBy: 'Enterprise Director', comment: 'Discussing quarterly pricing and SLA tiers' },
        ],
      },
      {
        enquiryId: 'RDC-2026-1004',
        fullName: 'Manish Chawla',
        companyName: 'DLF Cyber City Developers',
        mobileNumber: '+91 98444 11223',
        email: 'chawla-manish@dlf.in',
        city: 'Gurugram',
        state: 'Delhi NCR',
        facilityType: 'Corporate Offices',
        serviceRequired: 'Robotic Duct Cleaning',
        division: 'hvac',
        projectSize: 'Building 10 (14 Floors, approx 3,800m ductwork)',
        projectDescription: 'Tenant lease handover requires full robotic duct cleaning, AHU coil pressure cleaning, and air quality certification for 450,000 sq. ft. commercial tower.',
        preferredInspectionDate: new Date('2026-11-17'),
        source: 'Book Inspection Modal',
        pipelineStatus: 'Won',
        priority: 'High',
        assignedTo: 'Chief Operations Engineer',
        estimatedValue: 740000,
        followUpDate: new Date('2026-11-28'),
        internalNotes: [
          { note: 'Contract signed! Purchase Order #DLF-PO-99120 received. Mobilization scheduled for Friday night shift.', addedBy: 'Chief Engineer' },
        ],
        statusHistory: [
          { status: 'New', updatedBy: 'Web Intake', comment: 'Direct inspection booking' },
          { status: 'Qualified', updatedBy: 'Admin', comment: 'High value commercial building project' },
          { status: 'Quotation Sent', updatedBy: 'Admin', comment: 'Proposal approved by estate director' },
          { status: 'Won', updatedBy: 'Admin', comment: 'PO received, work commencing this weekend' },
        ],
      },
      {
        enquiryId: 'RDC-2026-1005',
        fullName: 'Pradeep Joshi',
        companyName: 'Torrent Pharmaceuticals Plant',
        mobileNumber: '+91 98555 33445',
        email: 'pradeep.joshi@torrentpharma.com',
        city: 'Ahmedabad',
        state: 'Gujarat',
        facilityType: 'Pharmaceutical Companies',
        serviceRequired: 'Industrial Duct Cleaning',
        division: 'hvac',
        projectSize: 'OSD Formulation Cleanroom AHUs & Ducts',
        projectDescription: 'Scheduled plant turnaround during first week of December. Need sterile duct cleaning and swab test validation for 6 production lines.',
        preferredInspectionDate: new Date('2026-11-28'),
        source: 'Location Page: Ahmedabad',
        pipelineStatus: 'New',
        priority: 'Medium',
        assignedTo: 'Gujarat Regional Head',
        estimatedValue: 310000,
        followUpDate: new Date('2026-11-17'),
        internalNotes: [],
        statusHistory: [
          { status: 'New', updatedBy: 'Web Intake', comment: 'Inquiry received from Ahmedabad Location Landing Page' },
        ],
      },
    ];

    await Enquiry.insertMany(enquiriesData);
    console.log(`Seeded ${enquiriesData.length} corporate lead management enquiries.`);

    // 8. Seed Website Settings with Exact VRF Homes Contact, Office & Social Details
    await WebsiteSettings.create({
      companyName: 'Robotic Duct Cleaning',
      tagline: 'Specialist Robotic HVAC & Commercial Kitchen Exhaust Duct Cleaning Solutions Across India',
      primaryPhone: '+91 88969 21318',
      secondaryPhone: '+91 88969 21318',
      whatsappNumber: '+91 88969 21318',
      email: 'sales@shuklaenterprises.in',
      salesEmail: 'sales@shuklaenterprises.in',
      supportEmail: 'shuklaenter@gmail.com',
      emergencyHelpline: '1800-202-3344',
      operatingHours: '24x7 Operations & Scheduled Shutdown Execution',
      registeredOffice: {
        title: 'Registered Office',
        address: 'UGF 8, 92/200, Unnao Arcade Building, 5 Gautam Buddha Marg, Lucknow - 226018, Uttar Pradesh, India',
        city: 'Lucknow',
        state: 'Uttar Pradesh',
        pincode: '226018',
        country: 'India',
        phone: '+91 88969 21318',
        mapUrl: 'https://maps.google.com/?q=Unnao+Arcade+Building+5+Gautam+Buddha+Marg+Lucknow+226018',
      },
      delhiOffice: {
        title: 'Delhi Office',
        address: '14A, Uttam Vihar, Block F, Mahavir Enclave Part 3, Bindapur, New Delhi, Delhi - 110059, India',
        city: 'New Delhi',
        state: 'Delhi',
        pincode: '110059',
        country: 'India',
        phone: '+91 88969 21318',
        mapUrl: 'https://maps.google.com/?q=14A+Uttam+Vihar+Block+F+Mahavir+Enclave+Part+3+Bindapur+New+Delhi+110059',
      },
      keralaOffice: {
        title: 'Kerala State Headquarters & Regional Office',
        address: 'First Floor, Building No. 18/143/08, St. Joseph Tower, Mannuthy Nadathara Road, Pattalamkunnu, Thrissur, Kerala - 680655',
        city: 'Thrissur',
        state: 'Kerala',
        pincode: '680655',
        country: 'India',
        phone: '+91 88969 21318',
        mapUrl: 'https://maps.google.com/?q=St+Joseph+Tower+Mannuthy+Nadathara+Road+Pattalamkunnu+Thrissur+Kerala+680655',
      },
      aluvaOffice: {
        title: 'Aluva Branch Office',
        address: '16/557A, Konathedath Road, Kunnumpuram, PO, Desom, Aluva, Kochi, Kerala - 683102',
        city: 'Aluva, Kochi',
        state: 'Kerala',
        pincode: '683102',
        country: 'India',
        phone: '+91 88969 21318',
        mapUrl: 'https://maps.google.com/?q=Konathedath+Road+Kunnumpuram+Desom+Aluva+Kochi+Kerala+683102',
      },
      branches: [
        'Lucknow',
        'Delhi',
        'Kolkata',
        'Chandigarh',
        'Surat',
        'Ahmedabad',
        'Chennai',
        'Bangalore',
        'Kota',
        'Indore',
        'Varanasi',
        'Faridabad',
        'Patna',
        'Ranchi',
      ],
      socialLinks: {
        facebook: 'https://www.facebook.com/acsaleslko',
        twitter: 'https://x.com/ShuklaEnterpri5',
        instagram: 'https://www.instagram.com/shukla_enterprises?igsh=OGh1NnIwcmx3ZnQ1',
        youtube: 'https://www.youtube.com/@shuklaenterprises2895',
        linkedin: 'https://www.linkedin.com/company/shukla-enterprises/',
      },
      stats: {
        commercialProjectsCompleted: 1500,
        sqftDuctCleaned: '12M+ Sq. Ft.',
        kitchenExhaustSystemsCleaned: 2200,
        corporateClients: 850,
        panIndiaCities: 16,
        yearsOfExcellence: '30+',
        safetyComplianceRecord: '100%',
      },
      googleAnalyticsId: 'G-RDCLEAN2026',
    });
    console.log('Seeded website settings and corporate statistics.');

    console.log('DATABASE SEEDING COMPLETED SUCCESSFULLY!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
