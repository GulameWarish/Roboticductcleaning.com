import React from 'react';
import { CheckCircle2, AlertTriangle, ShieldCheck } from 'lucide-react';

const BeforeAfterSlider = ({
  beforeImage,
  afterImage,
  beforeLabel = 'Before',
  afterLabel = 'After',
  className = '',
  title = '',
}) => {
  return (
    <div className={`relative select-none overflow-hidden rounded-2xl shadow-xl border border-slate-700 bg-slate-950 ${className}`}>
      {/* Clean Top Header Bar */}
      <div className="bg-slate-900 px-5 py-3 border-b border-slate-800 flex items-center justify-between text-xs text-slate-300">
        <div className="flex items-center gap-2 truncate">
          <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
          <span className="font-semibold text-white truncate text-xs sm:text-sm">
            {title || 'Before & After Photographic Evidence'}
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>Verified Field Proof</span>
        </div>
      </div>

      {/* Direct Side-by-Side Comparison Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-slate-950">
        {/* Before Box */}
        <div className="relative rounded-xl overflow-hidden aspect-[16/10] bg-slate-900 border-2 border-rose-500/40 group shadow-lg">
          <img
            src={beforeImage}
            alt={`Before cleaning - ${beforeLabel}`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/30 pointer-events-none" />
          <div className="absolute top-3 left-3 bg-rose-600 text-white text-[11px] font-black px-3 py-1.5 rounded-lg shadow-lg uppercase tracking-widest flex items-center gap-1.5 border border-rose-400/40">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>BEFORE CLEANING</span>
          </div>
          <div className="absolute bottom-0 inset-x-0 px-3.5 py-2.5 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-rose-200 tracking-wide">
              Before: Contaminated / Pre-Cleaning
            </span>
            <span className="text-[10px] font-semibold text-rose-300/90 uppercase tracking-wider bg-rose-950/80 px-2 py-0.5 rounded border border-rose-500/30">
              {beforeLabel}
            </span>
          </div>
        </div>

        {/* After Box */}
        <div className="relative rounded-xl overflow-hidden aspect-[16/10] bg-slate-900 border-2 border-emerald-500/40 group shadow-lg">
          <img
            src={afterImage}
            alt={`After cleaning - ${afterLabel}`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/30 pointer-events-none" />
          <div className="absolute top-3 left-3 bg-emerald-700 text-white text-[11px] font-black px-3 py-1.5 rounded-lg shadow-lg uppercase tracking-widest flex items-center gap-1.5 border border-emerald-400/40">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>AFTER CLEANING</span>
          </div>
          <div className="absolute bottom-0 inset-x-0 px-3.5 py-2.5 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-emerald-200 tracking-wide">
              After: Bare-Metal Restored
            </span>
            <span className="text-[10px] font-semibold text-emerald-300/90 uppercase tracking-wider bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-500/30">
              {afterLabel}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BeforeAfterSlider;
