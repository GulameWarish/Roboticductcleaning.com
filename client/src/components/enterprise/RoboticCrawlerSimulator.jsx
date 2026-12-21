import React, { useState } from 'react';
import {
  CheckCircle2,
  Play,
  MessageSquare,
  ArrowRight,
  Activity,
  ExternalLink,
  Shield,
  Gauge,
  Wind,
  Layers,
} from 'lucide-react';
import { useModal } from '../../context/ModalContext';
import { useSettings } from '../../context/SettingsContext';

const STAGES = [
  {
    id: 1,
    title: 'Stage 1: 4K Pan-Tilt CCTV Inspection',
    short: '4K CCTV Survey',
    stepNumber: '01',
    badge: 'Diagnostic Survey',
    telemetry: {
      distance: '14.2 m inside duct',
      brushRpm: '0 RPM (Camera Mode)',
      airflow: '2,150 CFM (Choked)',
      greaseThickness: '1,420 µm (Heavy Residue)',
    },
    heading: 'High-Definition Internal Duct Diagnostic Assessment',
    description:
      'Before a single brush is inserted, our tethered robotic crawler navigates deep inside horizontal and vertical duct risers up to 50 meters from a single access port. High-intensity LED clusters and a 360° pan-tilt 4K camera capture uncompressed timestamped video evidence.',
    highlights: [
      'Pinpoints hidden blockages, damper defects, and hazardous grease deposits',
      'Non-destructive: Zero cutting or tearing down of expensive false ceilings',
      'Provides indisputable timestamped video proof for insurance and Fire NOC',
      'Operates in ducts as compact as 150mm up to 1,200mm+ industrial trunks',
    ],
  },
  {
    id: 2,
    title: 'Stage 2: 360° Pneumatic Crawler Scrubbing',
    short: 'Crawler Scrubbing',
    stepNumber: '02',
    badge: 'Mechanical Stripping',
    telemetry: {
      distance: '18.6 m inside duct',
      brushRpm: '1,250 RPM (Scrubbing)',
      airflow: '3,100 CFM (Loosening)',
      greaseThickness: '320 µm (Bare Metal Restored)',
    },
    heading: 'High-Torque Surface Stripping Down to Bare Metal',
    description:
      'The crawler deploys twin high-torque rotary brush assemblies spinning at up to 1,400 RPM in alternating directions. Using soft anti-static nylon for galvanized HVAC ducts or heavy-gauge abrasive silicon carbide for baked commercial kitchen exhaust grease, deposits are pulverized instantly.',
    highlights: [
      'Cleans all 4 corners of rectangular ducts with centrifugal bristle expansion',
      'Safeguards zinc galvanization & internal acoustic liners without scratching',
      'Dislodges decades-old baked carbon grease and industrial chemical sludge',
      'Eliminates manual human hazards inside confined toxic ductwork',
    ],
  },
  {
    id: 3,
    title: 'Stage 3: Negative Air H14 HEPA Vacuum Extraction',
    short: 'H14 HEPA Extraction',
    stepNumber: '03',
    badge: 'Dust Containment',
    telemetry: {
      distance: '22.0 m inside duct',
      brushRpm: '850 RPM (Fine Sweep)',
      airflow: '4,650 CFM (High Vacuum)',
      greaseThickness: '0 µm (Bare Metal Clean)',
    },
    heading: 'Medical-Grade 5,000 CFM Negative Air Extraction',
    description:
      'While the robotic brushes agitate, an industrial high-static negative air machine creates a sealed vacuum chamber inside the duct system. All loosened particulate, soot, and toxic fibers are pulled into multi-stage filtration ending in an H14 True HEPA filter capturing 99.995% down to 0.3 microns.',
    highlights: [
      'Continuous negative pressure ensures ZERO dust leaks into hospital wards or hotel kitchens',
      'H14 Medical-Grade HEPA filtration certified for sterile cleanroom compliance',
      'Extracts up to 5,000 CFM of airborne particulate directly outside the building',
      'Meets US-EPA and ISHRAE Indoor Air Quality containment protocols',
    ],
  },
  {
    id: 4,
    title: 'Stage 4: EPA-Approved Biocidal Fogging & Disinfection',
    short: 'Biocidal Fogging',
    stepNumber: '04',
    badge: 'Sterilization Phase',
    telemetry: {
      distance: 'Full Length Complete',
      brushRpm: '0 RPM (ULV Fogging)',
      airflow: '4,850 CFM (Optimized)',
      greaseThickness: '0 µm (100% Sanitized)',
    },
    heading: 'Hospital-Grade Pathogen & Mold Spore Neutralization',
    description:
      'Once bare metal is achieved, an Ultra-Low Volume (ULV) cold aerosol fogger disperses an EPA-registered broad-spectrum biocide throughout the entire duct run. The micro-droplets (5-15 microns) coat all internal surfaces, eradicating mold spores, Aspergillus, Legionella, and lingering odors.',
    highlights: [
      'Eliminates 99.99% of airborne bacteria, mold fungi, and HVAC viruses',
      'Non-toxic, food-safe, non-corrosive biocide safe for commercial kitchens & OTs',
      'Neutralizes stubborn stale tobacco, rancid oil, and chemical odors permanently',
      'Provides long-lasting anti-microbial barrier preventing mold re-growth',
    ],
  },
];

const RoboticCrawlerSimulator = () => {
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const [playVideo, setPlayVideo] = useState(false);
  const { openInspectionModal } = useModal();
  const { settings } = useSettings();
  const cleanWhatsApp = (settings.whatsappNumber || '+918896921318').replace(/[^0-9]/g, '');

  const stage = STAGES[activeStageIndex];

  return (
    <section
      id="technology-simulator"
      className="py-16 sm:py-20 bg-slate-50 text-slate-900 relative overflow-hidden border-b border-slate-200"
    >
      {/* Subtle Engineering Dot Grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      ></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header (Clean, Authoritative & Professional) */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-white text-slate-800 border border-slate-300 text-xs font-semibold px-4 py-1.5 rounded-full mb-3 shadow-xs">
            <span>Inside-The-Duct Robotic Technology • Est. 1995</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black text-slate-900 tracking-tight">
            Inside-The-Duct <span className="text-rose-600">Robotic Crawler</span> Methodology
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            Human hands can only reach 2 feet from grilles. Our remote robotic crawlers traverse 50 meters inside sealed HVAC and kitchen exhaust shafts, executing 4 precision engineering stages.
          </p>
        </div>

        {/* Industrial Pipeline Stepper Timeline (01 ──► 02 ──► 03 ──► 04) */}
        <div className="mb-12">
          <div className="relative">
            {/* Desktop Connecting Pipe Line */}
            <div className="hidden md:block absolute top-1/2 left-8 right-8 h-1 bg-slate-200 -translate-y-1/2 z-0">
              <div
                className="h-full bg-rose-500 transition-all duration-500"
                style={{ width: `${(activeStageIndex / (STAGES.length - 1)) * 100}%` }}
              ></div>
            </div>

            {/* Stepper Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 relative z-10">
              {STAGES.map((s, idx) => {
                const isSelected = activeStageIndex === idx;
                const isPassed = activeStageIndex > idx;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActiveStageIndex(idx)}
                    className={`group relative p-4 rounded-2xl border text-left transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'bg-white border-2 border-rose-600 text-slate-900 shadow-md ring-2 ring-rose-500/10'
                        : isPassed
                        ? 'bg-white border-slate-300 text-slate-800 hover:border-slate-400 hover:bg-slate-50'
                        : 'bg-slate-100/80 border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-7 h-7 rounded-xl flex items-center justify-center font-mono text-xs font-bold transition-all ${
                            isSelected
                              ? 'bg-rose-600 text-white shadow-xs'
                              : isPassed
                              ? 'bg-emerald-600 text-white'
                              : 'bg-slate-200 text-slate-700'
                          }`}
                        >
                          {isPassed ? '✓' : s.stepNumber}
                        </div>
                        <span
                          className={`text-[10px] font-mono uppercase tracking-wider font-bold ${
                            isSelected ? 'text-rose-600' : 'text-slate-500'
                          }`}
                        >
                          STAGE {s.stepNumber}
                        </span>
                      </div>
                    </div>
                    <div>
                      <div
                        className={`text-xs sm:text-sm font-bold leading-snug ${
                          isSelected ? 'text-slate-900' : 'text-slate-700'
                        }`}
                      >
                        {s.short}
                      </div>
                      <div className="text-[10px] text-slate-500 mt-1 font-mono flex items-center gap-1">
                        <span className={isSelected ? 'text-rose-600' : 'text-slate-400'}>●</span>
                        <span>{s.badge}</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Main Display: 2-Column Responsive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Video Player & CCTV Monitor (Full Width in Left Column) */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            {/* Single Simple YouTube Reel Label */}
            <div className="flex items-center justify-between mb-3 w-full">
              <span className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-white text-slate-800 border border-slate-300 flex items-center gap-1.5 shadow-xs">
                <Play className="w-3.5 h-3.5 text-rose-600 fill-current" />
                <span>YouTube Reel (Shukla Enterprises)</span>
              </span>
              <a
                href="https://www.youtube.com/@shuklaenterprises2895"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-rose-600 hover:text-rose-700 font-bold inline-flex items-center gap-1 hover:underline"
              >
                <span>Watch on YouTube</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* Handheld CCTV Monitor Bezel - Click-to-Load YouTube Facade */}
            <div className="w-full flex-1 min-h-[440px] sm:min-h-[520px] aspect-[9/16] sm:aspect-[16/9] lg:aspect-auto rounded-3xl overflow-hidden bg-slate-950 border-4 border-slate-300 shadow-2xl relative flex items-center justify-center group">
              {playVideo ? (
                <iframe
                  src="https://www.youtube-nocookie.com/embed/IMm4RUOb0as?autoplay=1&rel=0&modestbranding=1"
                  title="Shukla Enterprises YouTube Inspection Video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0 absolute inset-0"
                ></iframe>
              ) : (
                <button
                  type="button"
                  onClick={() => setPlayVideo(true)}
                  aria-label="Play Shukla Enterprises YouTube Inspection Video"
                  className="absolute inset-0 w-full h-full cursor-pointer block"
                >
                  <img
                    src="https://img.youtube.com/vi/IMm4RUOb0as/hqdefault.jpg"
                    alt="Shukla Enterprises Robotic Duct Cleaning CCTV Video"
                    loading="lazy"
                    width="480"
                    height="360"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-slate-950/35 group-hover:bg-slate-950/20 transition-colors flex flex-col items-center justify-center gap-3">
                    <span className="w-16 h-16 rounded-full bg-rose-600 group-hover:bg-rose-500 text-white flex items-center justify-center shadow-2xl transition-transform group-hover:scale-110">
                      <Play className="w-7 h-7 fill-current ml-1" />
                    </span>
                    <span className="bg-slate-950/85 text-white text-xs font-bold px-3.5 py-1.5 rounded-full border border-white/15">
                      Click to Watch Live CCTV Feed
                    </span>
                  </div>
                </button>
              )}

              {/* Watermark overlay */}
              <div className="absolute top-3 left-3 bg-slate-950/85 backdrop-blur-xs px-2.5 py-1 rounded-lg text-[10px] font-mono text-emerald-400 border border-slate-800 pointer-events-none z-10">
                REC ● 1080p | 50m TETHER | RX-4
              </div>
              <div className="absolute bottom-3 right-3 bg-slate-950/85 backdrop-blur-xs px-2.5 py-1 rounded-lg text-[10px] font-mono text-slate-300 pointer-events-none border border-slate-800 font-bold z-10">
                SHUKLA ENTERPRISES
              </div>
            </div>

            <p className="text-[11px] text-slate-500 font-mono mt-2.5 text-center sm:text-left">
              *Live internal CCTV inspection feed recorded inside HVAC & exhaust shaft.
            </p>
          </div>

          {/* Right: Technical Explanation & Live Telemetry Card (6 cols) */}
          <div className="lg:col-span-6 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 lg:p-10 space-y-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 bg-rose-50 text-rose-700 font-bold text-xs uppercase px-3 py-1 rounded-full mb-3 border border-rose-200">
                <Shield className="w-3.5 h-3.5 text-rose-600" />
                <span>{stage.badge} • Certified ISHRAE & NFPA 96</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-heading font-black text-slate-900 tracking-tight">
                {stage.heading}
              </h3>

              <p className="text-sm text-slate-600 leading-relaxed mt-3">
                {stage.description}
              </p>
            </div>

            {/* Technical Highlights */}
            <div className="space-y-2.5">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-700 block font-mono">
                Methodology & Protective Safeguards:
              </span>
              {stage.highlights.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* Live Telemetry Grid HUD Card */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-600 border-b border-slate-200 pb-2">
                <div className="flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="font-bold text-slate-800 uppercase">STAGE 0{stage.id} TELEMETRY DATA</span>
                </div>
                <span className="text-emerald-700 font-bold text-[10px]">CRAWLER SENSORS ACTIVE</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-[11px] font-mono">
                <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-xs">
                  <span className="text-slate-500 block text-[9px] uppercase tracking-wider">Penetration</span>
                  <span className="text-slate-900 font-bold text-xs mt-0.5 block">{stage.telemetry.distance}</span>
                </div>
                <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-xs">
                  <span className="text-slate-500 block text-[9px] uppercase tracking-wider">Scrubbing Unit</span>
                  <span className="text-amber-700 font-bold text-xs mt-0.5 block">{stage.telemetry.brushRpm}</span>
                </div>
                <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-xs">
                  <span className="text-slate-500 block text-[9px] uppercase tracking-wider">Negative Extraction</span>
                  <span className="text-emerald-700 font-bold text-xs mt-0.5 block">{stage.telemetry.airflow}</span>
                </div>
                <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-xs">
                  <span className="text-slate-500 block text-[9px] uppercase tracking-wider">Cleanliness Rating</span>
                  <span className="text-sky-700 font-bold text-xs mt-0.5 block">{stage.telemetry.greaseThickness}</span>
                </div>
              </div>
            </div>

            {/* Direct Consult CTA */}
            <div className="pt-2">
              <a
                href={`https://wa.me/${cleanWhatsApp}?text=ROBOTIC%20CRAWLER%20INQUIRY:%20I%20reviewed%20Stage%200${stage.id}%20(${stage.short})%20on%20your%20website%20and%20would%20like%20to%20discuss%20our%20facility%20ductwork.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-slate-900 hover:bg-rose-600 text-white font-bold text-xs uppercase tracking-wider py-4 px-6 rounded-xl transition flex items-center justify-center gap-2 cursor-pointer shadow-md hover:shadow-lg"
              >
                <MessageSquare className="w-4 h-4 text-emerald-400" />
                <span>Discuss Stage 0{stage.id} Methodology on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RoboticCrawlerSimulator;
