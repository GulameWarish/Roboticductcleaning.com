import React, { useState, useEffect } from 'react';
import { MessageSquare, Phone, Calendar, ArrowUp } from 'lucide-react';
import { useModal } from '../../context/ModalContext';
import { useSettings } from '../../context/SettingsContext';

const FloatingActionButtons = () => {
  const { openInspectionModal } = useModal();
  const { settings } = useSettings();
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cleanWhatsAppNumber = (settings.whatsappNumber || '+918896921318').replace(/[^0-9]/g, '');
  const cleanPhone = (settings.primaryPhone || '+918896921318').replace(/\s+/g, '');

  const whatsappUrl = `https://wa.me/${cleanWhatsAppNumber}?text=Hello%20Robotic%20Duct%20Cleaning,%20I%20would%20like%20to%20request%20information%20and%20schedule%20a%20site%20inspection%20for%20our%20facility.`;

  return (
    <>
      {/* Floating CTA Group Bottom Right (Offset bottom-20 on mobile to avoid overlapping mobile sticky bar) */}
      <div className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-40 flex flex-col items-end gap-2.5 pointer-events-auto">
        {/* Scroll To Top Button */}
        {showScrollTop && (
          <button
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="w-10 h-10 rounded-full bg-slate-900 text-slate-300 hover:text-white hover:bg-rose-600 border border-slate-700 flex items-center justify-center shadow-lg transition-all transform hover:scale-110 active:scale-95 cursor-pointer"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        )}

        {/* Floating Call Button */}
        <a
          href={`tel:${cleanPhone}`}
          aria-label="Call Helpline"
          className="w-12 h-12 rounded-full bg-slate-900 hover:bg-rose-600 text-white flex items-center justify-center shadow-2xl transition-all transform hover:scale-110 active:scale-95 border border-slate-700 cursor-pointer"
        >
          <Phone className="w-5 h-5 text-rose-400" />
        </a>

        {/* Floating WhatsApp Button */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center shadow-2xl shadow-emerald-500/30 transition-all transform hover:scale-110 active:scale-95 group relative cursor-pointer"
        >
          <MessageSquare className="w-7 h-7" />
          {/* Pulsing indicator */}
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-600 text-[9px] font-bold text-white items-center justify-center">
              1
            </span>
          </span>
        </a>
      </div>

      {/* Mobile Sticky Bottom Call & WhatsApp Bar */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-950/95 backdrop-blur-md border-t border-slate-800 p-2.5 flex items-center gap-2">
        <a
          href={`tel:${cleanPhone}`}
          className="flex-1 bg-slate-800 text-white text-xs font-bold py-3 px-3 rounded-xl flex items-center justify-center gap-1.5 border border-slate-700"
        >
          <Phone className="w-3.5 h-3.5 text-rose-400" />
          Call {settings.primaryPhone || '+91 88969 21318'}
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 bg-emerald-600 text-white text-xs font-bold py-3 px-3 rounded-xl flex items-center justify-center gap-1.5 shadow"
        >
          <MessageSquare className="w-3.5 h-3.5" />
          WhatsApp
        </a>
      </div>
    </>
  );
};

export default FloatingActionButtons;
