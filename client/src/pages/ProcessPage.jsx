import React from 'react';
import {
  Eye,
  FileSpreadsheet,
  Fan,
  CheckCircle2,
  FileCheck,
  Shield,
  Wrench,
  ArrowRight,
  Phone,
} from 'lucide-react';
import { useModal } from '../context/ModalContext';
import SEO from '../components/common/SEO';

const ProcessPage = () => {
  const { openInspectionModal } = useModal();

  const steps = [
    {
      num: '01',
      title: 'Robotic Site Inspection & Diagnostic Mapping',
      icon: Eye,
      summary: 'Mapping internal duct geometry, particulate loading, and damper integrity before any work begins.',
      points: [
        'Motorized 4WD crawler insertion through existing inspection ports or test apertures',
        'Continuous 1080p full-HD video recording with pan-tilt-zoom (PTZ) 360° optical camera',
        'Identification of moisture accumulation, bio-films, mold colonies, and insulation damage',
        'Preliminary gravimetric dust measurement following NADCA vacuum test templates',
      ],
      tag: 'NADCA Step 1',
    },
    {
      num: '02',
      title: 'Engineering Assessment & Containment Planning',
      icon: FileSpreadsheet,
      summary: 'Calculating required static pressure, isolation zones, and chemical emulsification ratios.',
      points: [
        'HVAC blueprint review to determine fire damper positions, reheat coils, and sound attenuators',
        'Containment strategy: pneumatic bladders and magnetic sealing of all room diffusers',
        'Selection of chemical cleaners: alkaline foaming agents for grease or hospital-grade biocides',
        'Customized timeline planning ensuring 100% after-hours or weekend execution',
      ],
      tag: 'Safety Architecture',
    },
    {
      num: '03',
      title: 'Mechanical Agitation & High-Vacuum Extraction',
      icon: Fan,
      summary: 'Stripping contaminants down to bare metal under continuous negative pressure.',
      points: [
        'Negative air vacuum hookup generating up to 5,000 CFM continuous inward suction',
        'Medical-grade three-stage HEPA filtration capturing 99.97% of particulates down to 0.3 microns',
        'High-torque bidirectional rotary shafts with silica and nylon brushes scouring duct walls',
        'Hot-water pressure jetting (190°F+ at 2000 PSI) for commercial kitchen grease ducts',
      ],
      tag: 'Bare-Metal Execution',
    },
    {
      num: '04',
      title: 'Final Verification & Particle Counter Testing',
      icon: CheckCircle2,
      summary: 'Empirical validation of cleanliness before access ports are sealed.',
      points: [
        'Second robotic video pass capturing unalterable footage of bare metal surfaces',
        'Laser airborne particle counter validation (0.3, 0.5, and 5.0 micron channels)',
        'Microbiological swab cultures incubated for hospital cleanrooms and OT wards',
        'Differential static pressure check across AHU coils confirming airflow restoration',
      ],
      tag: 'Zero-Guesswork Audit',
    },
    {
      num: '05',
      title: 'Compliance Certification & Digital Handover',
      icon: FileCheck,
      summary: 'Permanent audit documentation delivered to facility leadership and insurance carriers.',
      points: [
        'Airtight resealing of all test ports using UL 1978 gaskets and high-temperature closures',
        'Issuance of official NADCA ACR 2021 or NFPA 96 Fire Safety Compliance Certificate',
        'Cloud access link containing raw timestamped before-and-after high-definition video files',
        'Preventative maintenance recommendations and scheduling of next statutory inspection interval',
      ],
      tag: 'Certified Handover',
    },
  ];

  return (
    <>
      <SEO
        title="5-Step Robotic Duct Cleaning Process | RDC Pvt Ltd"
        description="Our 5-step duct cleaning process: robotic CCTV inspection, negative air containment, rotary brushing, video verification, and compliance handover."
        canonical="https://www.roboticductcleaning.com/process"
      />

      {/* Hero */}
      <section className="bg-navy-950 text-white py-16 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold text-safety-400 uppercase tracking-widest">
              Standard Operating Procedure
            </span>
            <h1 className="text-3xl sm:text-5xl font-heading font-extrabold text-white tracking-tight">
              The 5-Step Engineering Workflow
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              We operate with rigorous mechanical precision. Every phase of duct inspection, negative pressure containment, mechanical agitation, and certification is documented.
            </p>
          </div>
        </div>
      </section>

      {/* Step by step cards */}
      <section className="py-20 bg-slate-100 text-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {steps.map((st, idx) => {
            const Icon = st.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-3xl border border-slate-200 shadow-lg p-6 sm:p-10 flex flex-col md:flex-row gap-8 items-start hover:border-safety-500/60 transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-2xl bg-navy-950 text-safety-400 font-heading font-black text-2xl flex items-center justify-center shrink-0 border border-navy-800 shadow-md">
                  {st.num}
                </div>

                <div className="flex-1 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="bg-safety-100 text-safety-800 text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                      {st.tag}
                    </span>
                    <span className="text-xs text-slate-400 font-mono">Stage {st.num} of 05</span>
                  </div>

                  <h2 className="text-2xl font-heading font-extrabold text-navy-950">
                    {st.title}
                  </h2>

                  <p className="text-slate-600 text-sm leading-relaxed">
                    {st.summary}
                  </p>

                  <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {st.points.map((pt, pIdx) => (
                      <div
                        key={pIdx}
                        className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex items-start gap-2.5 text-xs text-slate-700"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Strip */}
      <section className="py-16 bg-navy-900 text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white">
            Ready to Begin Step 1 with a Diagnostic Video Inspection?
          </h2>
          <p className="text-slate-300 text-sm max-w-xl mx-auto">
            Book our certified inspection crawler team to examine your facility’s internal ductwork.
          </p>
          <div className="pt-2 flex justify-center gap-4">
            <button
              onClick={() => openInspectionModal()}
              className="bg-safety-500 hover:bg-safety-600 text-white font-bold text-xs uppercase tracking-wider px-8 py-3.5 rounded-xl shadow-lg transition"
            >
              Request Step 1 Inspection
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default ProcessPage;
