import React from 'react';
import { X, Printer, Shield, CheckCircle2, Fan, Flame, MapPin, Phone, Mail } from 'lucide-react';
import { useModal } from '../../context/ModalContext';
import { useSettings } from '../../context/SettingsContext';

const CompanyProfileModal = () => {
  const { isBrochureOpen, closeBrochureModal } = useModal();
  const { settings } = useSettings();

  if (!isBrochureOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/85 backdrop-blur-sm overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-4xl bg-white text-slate-800 rounded-2xl shadow-2xl overflow-hidden my-8 border border-slate-300">
        {/* Action Header */}
        <div className="no-print bg-navy-900 text-white px-6 py-4 flex items-center justify-between border-b border-navy-800">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-safety-500" />
            <span className="font-heading font-bold text-sm tracking-wide uppercase">
              Corporate Credentials Profile & Capability Statement
            </span>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="/downloads/company-profile.pdf"
              download="Shukla-Enterprises-Company-Profile.pdf"
              className="bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold px-3.5 py-1.5 rounded flex items-center gap-1.5 transition"
            >
              Download PDF
            </a>
            <button
              onClick={() => window.print()}
              className="bg-navy-800 hover:bg-navy-700 text-slate-200 text-xs font-semibold px-3 py-1.5 rounded flex items-center gap-1.5 border border-navy-700 transition"
            >
              <Printer className="w-4 h-4 text-safety-400" /> Print / Save as PDF
            </button>
            <button
              onClick={closeBrochureModal}
              className="text-slate-400 hover:text-white p-1 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Document Body */}
        <div className="p-8 sm:p-12 space-y-8 print:p-0">
          {/* Cover / Header */}
          <div className="border-b-2 border-navy-900 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-safety-600 font-bold text-xs uppercase tracking-widest">
                <Shield className="w-4 h-4" /> Engineering Enterprise Capability Profile
              </div>
              <h1 className="text-3xl sm:text-4xl font-heading font-extrabold text-navy-950 mt-1">
                ROBOTIC DUCT CLEANING
              </h1>
              <p className="text-slate-600 text-sm font-medium mt-1">
                Industrial HVAC Robotic Cleaning & Commercial Kitchen Exhaust Solutions India
              </p>
            </div>
            <div className="text-right text-xs text-slate-500">
              <div>Website: https://www.roboticductcleaning.com</div>
              <div>National Toll-Free: {settings.emergencyHelpline || '1800-202-3344'}</div>
              <div>Direct: {settings.primaryPhone || '+91 88969 21318'} / {settings.secondaryPhone || '+91 92206 01573'}</div>
              <div>Email: {settings.email || 'sales@shuklaenterprises.in'}</div>
            </div>
          </div>

          {/* Section 1: Executive Overview */}
          <div>
            <h2 className="text-lg font-heading font-bold text-navy-900 uppercase tracking-wide border-b border-slate-200 pb-1 mb-3">
              1. Executive Overview & Mission
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              <strong>Robotic Duct Cleaning</strong> is India's leading industrial mechanical remediation firm specialized in high-risk, inaccessible HVAC and commercial kitchen grease ventilation networks. Operating Pan-India across {settings.stats?.panIndiaCities || '16+'} metropolitan hubs, we deploy specialized robotic crawlers, certified negative air extractors with true HEPA filtration, and high-temperature rotary jetting to restore internal duct hygiene down to bare metal.
            </p>
          </div>

          {/* Section 2: Core Engineering Divisions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-slate-200 rounded-xl p-5 bg-slate-50">
              <div className="flex items-center gap-2 text-blue-700 font-bold text-sm mb-2">
                <Fan className="w-5 h-5" /> DIVISION A: HVAC & ROBOTIC DUCT
              </div>
              <ul className="text-xs space-y-1.5 text-slate-700">
                <li>• Commercial HVAC Duct Remediation (Negative Air + Rotary Brushes)</li>
                <li>• Tracked Robotic Video Inspection with 360° PTZ Telemetry</li>
                <li>• Hospital OT, Cleanroom & ICU Microbial Air Decontamination</li>
                <li>• Industrial Factory Ventilation & Combustible Dust Extraction</li>
                <li>• Air Handling Unit (AHU) Deep Chemical Coil Cleaning & Balancing</li>
                <li>• Acoustic Insulation Remediation & Encapsulation</li>
              </ul>
            </div>

            <div className="border border-slate-200 rounded-xl p-5 bg-slate-50">
              <div className="flex items-center gap-2 text-safety-600 font-bold text-sm mb-2">
                <Flame className="w-5 h-5" /> DIVISION B: COMMERCIAL KITCHEN EXHAUST
              </div>
              <ul className="text-xs space-y-1.5 text-slate-700">
                <li>• Complete NFPA 96 Bare-Metal Kitchen Exhaust Degreasing</li>
                <li>• Vertical Risers & Horizontal Grease Shaft Cable Scraping</li>
                <li>• Commercial Stainless Steel Canopy & Hood Decarbonization</li>
                <li>• Heated Ultrasonic Baffle Filter Cleaning & Restoration</li>
                <li>• Rooftop Centrifugal Exhaust Blower Degreasing & Vibration Balancing</li>
                <li>• Scheduled Preventative AMC for Hotel Chains & Cloud Kitchens</li>
              </ul>
            </div>
          </div>

          {/* Section 3: Compliance & Certifications */}
          <div>
            <h2 className="text-lg font-heading font-bold text-navy-900 uppercase tracking-wide border-b border-slate-200 pb-1 mb-3">
              2. Technical Standards & Regulatory Compliance
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
              <div className="p-3 border border-slate-200 rounded-lg">
                <div className="font-bold text-xs text-navy-900">NADCA ACR 2021</div>
                <div className="text-[10px] text-slate-500">HVAC Duct Assessment & Cleaning Standard</div>
              </div>
              <div className="p-3 border border-slate-200 rounded-lg">
                <div className="font-bold text-xs text-navy-900">NFPA 96</div>
                <div className="text-[10px] text-slate-500">Commercial Cooking Fire Safety & Grease Limit</div>
              </div>
              <div className="p-3 border border-slate-200 rounded-lg">
                <div className="font-bold text-xs text-navy-900">ASHRAE 62.1 & 170</div>
                <div className="text-[10px] text-slate-500">Ventilation for Acceptable IAQ & Healthcare</div>
              </div>
              <div className="p-3 border border-slate-200 rounded-lg">
                <div className="font-bold text-xs text-navy-900">ISO 9001:2015</div>
                <div className="text-[10px] text-slate-500">Quality Management System Certified</div>
              </div>
            </div>
          </div>

          {/* Section 4: National Office Network */}
          <div>
            <h2 className="text-lg font-heading font-bold text-navy-900 uppercase tracking-wide border-b border-slate-200 pb-1 mb-3">
              3. National Offices & Operations Network
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="p-3 border border-slate-200 rounded-lg">
                <div className="font-bold text-navy-900">Registered Office (Lucknow HQ):</div>
                <div className="text-slate-600 mt-0.5">
                  {settings.registeredOffice?.address || '92, 200, 5, Gautam Buddha Marg, Nazirabad, Naka Hindola, Lucknow, Uttar Pradesh 226001'}
                </div>
              </div>
              <div className="p-3 border border-slate-200 rounded-lg">
                <div className="font-bold text-navy-900">Delhi Office (North Hub):</div>
                <div className="text-slate-600 mt-0.5">
                  {settings.delhiOffice?.address || '14A, Uttam Vihar, Block F, Mahavir Enclave Part 3, Bindapur, New Delhi - 110059'}
                </div>
              </div>
              <div className="p-3 border border-slate-200 rounded-lg">
                <div className="font-bold text-navy-900">Kochi Regional Office(Kochi):</div>
                <div className="text-slate-600 mt-0.5">
                  {settings.keralaOffice?.address || '16/557A, Konathedath Road, PO, Kunnumpuram, Desom, Aluva, Kochi, Keralam 683102'}
                </div>
              </div>
              <div className="p-3 border border-slate-200 rounded-lg">
                <div className="font-bold text-navy-900">Aluva Branch Office (Kochi Hub):</div>
                <div className="text-slate-600 mt-0.5">
                  {settings.aluvaOffice?.address || '16/557A, Konathedath Road, Kunnumpuram, Desom, Aluva, Kochi - 683102'}
                </div>
              </div>
            </div>
          </div>

          {/* Contact Bar */}
          <div className="border-t-2 border-navy-900 pt-4 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-600">
            <div>
              <strong>National Helpline:</strong> {settings.primaryPhone || '+91 88969 21318'} | {settings.secondaryPhone || '+91 92206 01573'}
            </div>
            <div className="mt-2 sm:mt-0 font-bold text-navy-900">
              Email: {settings.email || 'sales@shuklaenterprises.in'} | 24x7 Night Shift Support
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyProfileModal;
