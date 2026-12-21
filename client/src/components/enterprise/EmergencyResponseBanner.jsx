import React from 'react';
import { Phone, MessageSquare } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';

const EmergencyResponseBanner = () => {
  const { settings } = useSettings();
  const phone = settings.primaryPhone || '+91 88969 21318';
  const cleanPhone = phone.replace(/\s+/g, '');
  const cleanWhatsApp = (settings.whatsappNumber || '+918896921318').replace(/[^0-9]/g, '');

  return (
    <div className="bg-slate-900 text-white border-y border-slate-800 py-3.5 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-4">
        {/* Left: Simple Status & Description */}
        <div className="flex items-center gap-3 text-center lg:text-left">
          <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0"></span>

          <div>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 text-xs">
              <span className="font-bold text-white uppercase tracking-wider">
                24/7 Rapid Response Desk
              </span>
              <span className="text-slate-400 hidden sm:inline">
                • On-Site Mobilization Within 4 Hours
              </span>
              <span className="text-slate-400 hidden md:inline">
                • Zero-Downtime Night Shifts (8 PM - 6 AM)
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Facing an unscheduled shutdown, kitchen smoke backdraft, or impending NABH / Fire Safety audit deadline?
            </p>
          </div>
        </div>

        {/* Right: Clean, Simple Buttons (Not Colorful/Glowy) */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={`tel:${cleanPhone}`}
            aria-label="Direct Emergency Call"
            className="flex items-center gap-1.5 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs px-4 py-2 rounded-lg shadow-lg shadow-rose-900/40 transition"
          >
            <Phone className="w-3.5 h-3.5 text-white" />
            <span>Emergency Call: +91 88969 21318</span>
          </a>

          <a
            href={`https://wa.me/${cleanWhatsApp}?text=EMERGENCY%20SUPPORT%20REQUEST:%20We%20require%20urgent%20on-site%20duct%20inspection%20mobilization%20within%204%20hours.%20Please%20connect%20immediately.`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs px-3.5 py-2 rounded-lg border border-slate-700 transition"
          >
            <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
            <span>24/7 WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default EmergencyResponseBanner;
