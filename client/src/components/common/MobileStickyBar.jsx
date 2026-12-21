import React from 'react';
import { Phone, MessageSquare } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';

const MobileStickyBar = () => {
  const { settings } = useSettings();
  const cleanPhone = (settings.primaryPhone || '+918896921318').replace(/\s+/g, '');
  const cleanWhatsApp = (settings.whatsappNumber || '+918896921318').replace(/[^0-9]/g, '');

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-slate-950/95 backdrop-blur-md border-t border-slate-800 px-3 py-2.5 shadow-[0_-8px_24px_rgba(0,0,0,0.25)]">
      <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
        <a
          href={`tel:${cleanPhone}`}
          className="flex items-center justify-center gap-2 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs py-3 rounded-xl shadow-md transition"
        >
          <Phone className="w-4 h-4 shrink-0" />
          <span>Call Now</span>
        </a>
        <a
          href={`https://wa.me/${cleanWhatsApp}?text=Hello%20Robotic%20Duct%20Cleaning%20Team,%20we%20need%20a%20duct%20cleaning%20quote.`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-3 rounded-xl shadow-md transition"
        >
          <MessageSquare className="w-4 h-4 shrink-0" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
};

export default MobileStickyBar;
