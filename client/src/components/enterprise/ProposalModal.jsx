import React from 'react';
import {
  X,
  Printer,
  Download,
  MessageSquare,
  CheckCircle2,
  Building,
  Calendar,
  FileText,
  Phone,
  Mail,
} from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';
import { submitLeadEverywhere } from '../../services/supabaseLeadService';

const ProposalModal = ({ isOpen, onClose, facility, ductArea, hoodCount, lastCleaned, stats }) => {
  const { settings } = useSettings();
  if (!isOpen) return null;

  const proposalId = 'SE-BOQ-' + Math.floor(100000 + Math.random() * 900000);
  const currentDate = new Date().toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  const cleanPhone = (settings.primaryPhone || '+91 88969 21318').replace(/\s+/g, '');
  const cleanWhatsApp = (settings.whatsappNumber || '+918896921318').replace(/[^0-9]/g, '');

  const handlePrint = () => {
    window.print();
  };

  const [booked, setBooked] = React.useState(false);

  const handleProposalBooking = async () => {
    const payload = {
      enquiryId: proposalId,
      fullName: 'Corporate Client',
      companyName: facility?.name || 'Commercial Client',
      mobileNumber: '+91 88969 21318',
      email: 'sales@shuklaenterprises.in',
      facilityType: facility?.name || 'Commercial Facility',
      serviceRequired: 'Official Engineering Proposal (BOQ Booking)',
      projectSize: `${ductArea?.toLocaleString('en-IN')} Sq.Ft Ducting, ${hoodCount} Hoods`,
      projectDescription: `Official Proposal Booking [${proposalId}]. Estimated Cost: ₹${stats?.minCost?.toLocaleString('en-IN')} - ₹${stats?.maxCost?.toLocaleString('en-IN')}. Annual Energy Savings: ₹${stats?.savingsInLakhs} Lakhs/yr.`,
      source: 'Instant Proposal BOQ Modal',
    };

    try {
      await submitLeadEverywhere(payload);
      setBooked(true);
    } catch (_) {}
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in overflow-y-auto print:p-0 print:bg-white print:fixed-none">
      <div className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-6 print:border-none print:shadow-none print:m-0">
        {/* Top Control Bar (Hidden when printing) */}
        <div className="bg-slate-900 text-white p-4 sm:p-5 flex items-center justify-between border-b border-slate-800 print:hidden">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
            <span className="text-sm font-bold uppercase tracking-wider">
              Instant Official Engineering Proposal (BOQ)
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-slate-800 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Proposal Body on Official Letterhead */}
        <div className="p-6 sm:p-10 max-h-[75vh] overflow-y-auto print:max-h-none print:p-8 print:overflow-visible text-slate-800 text-xs font-sans">
          {/* Letterhead Header */}
          <div className="border-b-2 border-slate-900 pb-5 mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex items-center gap-3">
              <img
                src="/images/robotic_duct_cleaning_logo.webp"
                alt="Robotic Duct Cleaning"
                className="h-14 sm:h-16 w-auto object-contain shrink-0"
              />
              <div>
                <div className="text-xl sm:text-2xl font-heading font-black text-slate-900 tracking-tight">
                  SHUKLA ENTERPRISES
                </div>
                <div className="text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                  Robotic Duct Cleaning & Industrial HVAC Hygiene Division
                </div>
                <div className="text-[10px] text-slate-500 mt-0.5">
                  ISO 9001:2015 Certified • ISHRAE Member • MSME Udyam Verified • Est. 1995
                </div>
              </div>
            </div>

            <div className="text-left sm:text-right text-[11px] text-slate-600 space-y-0.5">
              <div><strong>Ref No:</strong> <span className="font-mono text-slate-900">{proposalId}</span></div>
              <div><strong>Date:</strong> {currentDate}</div>
              <div><strong>Validity:</strong> 30 Days</div>
              <div><strong>Pan-India Helpline:</strong> +91 88969 21318</div>
            </div>
          </div>

          {/* Proposal Salutation & Facility Scope */}
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 mb-6">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
              Scope of Proposal & Client Facility Details
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
              <div>
                <span className="text-slate-500 block text-[10px] uppercase">Facility Type</span>
                <strong className="text-slate-900">{facility.name}</strong>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px] uppercase">Conditioned Duct Area</span>
                <strong className="text-slate-900">{ductArea.toLocaleString('en-IN')} Sq.Ft</strong>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px] uppercase">Kitchen Hoods & Risers</span>
                <strong className="text-slate-900">{hoodCount} Hood Units</strong>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px] uppercase">Compliance Mandate</span>
                <strong className="text-emerald-700">{facility.tag}</strong>
              </div>
            </div>
          </div>

          {/* Turnkey BOQ Line Items Table */}
          <div className="mb-6">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3 border-b pb-1">
              Bill of Quantities (BOQ) & Technical Specifications
            </h4>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100 text-[10px] uppercase font-bold text-slate-700 border-y border-slate-300">
                    <th className="py-2.5 px-3 w-12">Item</th>
                    <th className="py-2.5 px-3">Description of Engineering Service</th>
                    <th className="py-2.5 px-3 w-28">Compliance Code</th>
                    <th className="py-2.5 px-3 w-20 text-right">Qty</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-[11px]">
                  <tr>
                    <td className="py-2.5 px-3 font-mono font-bold">01</td>
                    <td className="py-2.5 px-3">
                      <strong>4K Pan-Tilt CCTV Robotic Video Survey (Pre-Clean)</strong>
                      <div className="text-slate-500 text-[10px]">
                        Internal 360° pan & 180° tilt camera navigation up to 50m to record timestamped evidence.
                      </div>
                    </td>
                    <td className="py-2.5 px-3 text-slate-600">ISHRAE / NADCA</td>
                    <td className="py-2.5 px-3 text-right font-mono">1 Lot</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-mono font-bold">02</td>
                    <td className="py-2.5 px-3">
                      <strong>High-Torque 360° Rotary Pneumatic & Carbide Scrubbing</strong>
                      <div className="text-slate-500 text-[10px]">
                        Stripping hardened grease and particulate down to bare metal without scratching galvanization.
                      </div>
                    </td>
                    <td className="py-2.5 px-3 text-slate-600">NFPA 96 Bare Metal</td>
                    <td className="py-2.5 px-3 text-right font-mono">{ductArea.toLocaleString('en-IN')} sq.ft</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-mono font-bold">03</td>
                    <td className="py-2.5 px-3">
                      <strong>Negative Air Vacuum Extraction with Medical-Grade H14 HEPA</strong>
                      <div className="text-slate-500 text-[10px]">
                        3,500 - 5,000 CFM negative pressure ensuring zero dust leaks into clean wards or kitchens.
                      </div>
                    </td>
                    <td className="py-2.5 px-3 text-slate-600">ISO 14644 / US-EPA</td>
                    <td className="py-2.5 px-3 text-right font-mono">Continuous</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-mono font-bold">04</td>
                    <td className="py-2.5 px-3">
                      <strong>Hospital-Grade Ultra-Low Volume (ULV) Biocidal Cold Fogging</strong>
                      <div className="text-slate-500 text-[10px]">
                        Aerosolized broad-spectrum biocide neutralizing Aspergillus, mold spores, and Legionella.
                      </div>
                    </td>
                    <td className="py-2.5 px-3 text-slate-600">NABH Clause 5.3</td>
                    <td className="py-2.5 px-3 text-right font-mono">1 Lot</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-mono font-bold">05</td>
                    <td className="py-2.5 px-3">
                      <strong>Post-Cleaning 4K CCTV Audit, Anemometer CFM Balancing & Digital Certificate</strong>
                      <div className="text-slate-500 text-[10px]">
                        Full photographic drive handover, CFM restoration report, and authorized digital stamp.
                      </div>
                    </td>
                    <td className="py-2.5 px-3 text-slate-600">Fire NOC Ready</td>
                    <td className="py-2.5 px-3 text-right font-mono">1 Cert</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Pricing & ROI Summary Card */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-900 text-white rounded-xl p-5 mb-6">
            <div>
              <div className="text-[10px] uppercase font-bold text-slate-400 mb-1">
                Estimated Project Investment
              </div>
              <div className="text-2xl font-black font-mono text-white">
                ₹{stats.minCost.toLocaleString('en-IN')} - ₹{stats.maxCost.toLocaleString('en-IN')}
              </div>
              <div className="text-[10px] text-slate-400 mt-1">
                *Subject to access panel availability & site inspection.
              </div>
            </div>

            <div className="border-t md:border-t-0 md:border-l border-slate-700 pt-3 md:pt-0 md:pl-5 space-y-1.5">
              <div className="flex justify-between text-[11px]">
                <span className="text-slate-400">Projected Annual Power Savings:</span>
                <span className="font-mono font-bold text-emerald-400">₹{stats.savingsInLakhs} Lakhs/year</span>
              </div>
              <div className="flex justify-between text-[11px]">
                <span className="text-slate-400">Estimated Payback Period:</span>
                <span className="font-mono font-bold text-white">~{stats.paybackMonths} Months</span>
              </div>
              <div className="flex justify-between text-[11px]">
                <span className="text-slate-400">Airflow Delivery Gain:</span>
                <span className="font-mono font-bold text-cyan-400">+{stats.cfmRestoration}</span>
              </div>
            </div>
          </div>

          {/* Terms & Authorization Stamp */}
          <div className="border-t border-slate-200 pt-4 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 text-[10px] text-slate-500">
            <div className="space-y-1 max-w-md">
              <div><strong>Terms:</strong> Night shift execution (8:00 PM - 6:00 AM) available at no extra charge.</div>
              <div><strong>Warranty:</strong> 100% Audit pass guarantee for Fire NOC & NABH inspections.</div>
              <div><strong>Corporate HQ:</strong> 92, 200, 5, Gautam Buddha Marg, Nazirabad, Naka Hindola, Lucknow, Uttar Pradesh 226001</div>
            </div>

            <div className="text-center sm:text-right">
              <div className="inline-block border border-slate-300 rounded p-2 text-center bg-slate-50 mb-1">
                <div className="font-bold text-slate-900 text-[11px]">SHUKLA ENTERPRISES</div>
                <div className="text-[9px] text-emerald-700 font-bold uppercase">Authorized Technical Stamp</div>
              </div>
              <div className="font-bold text-slate-800 text-[11px]">Lead Certified HVAC Inspector</div>
            </div>
          </div>
        </div>

        {/* Action Buttons (Hidden when printing) */}
        <div className="bg-slate-100 p-4 sm:p-5 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 print:hidden">
          <div className="text-xs text-slate-600 text-center sm:text-left">
            Need custom clauses or multi-site consolidated pricing?
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={handleProposalBooking}
              disabled={booked}
              className="flex-1 sm:flex-none bg-emerald-600 hover:bg-emerald-500 disabled:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider py-2.5 px-4 rounded-xl transition flex items-center justify-center gap-2 cursor-pointer shadow-md"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{booked ? `Booked (${proposalId})` : 'Confirm & Save Proposal'}</span>
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="flex-1 sm:flex-none bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider py-2.5 px-4 rounded-xl transition flex items-center justify-center gap-2 cursor-pointer shadow-md"
            >
              <Download className="w-4 h-4" />
              <span>Save / Print Proposal</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProposalModal;
