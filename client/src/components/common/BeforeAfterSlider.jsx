import React, { useState } from 'react';
import { Columns, SlidersHorizontal } from 'lucide-react';

const BeforeAfterSlider = ({
  beforeImage,
  afterImage,
  beforeLabel = 'Before',
  afterLabel = 'After',
  className = '',
  title = '',
}) => {
  const [mode, setMode] = useState('side'); // 'side' | 'slider'
  const [sliderPos, setSliderPos] = useState(50);

  return (
    <div
      className={`relative select-none overflow-hidden rounded-2xl shadow-xl border border-slate-700 bg-slate-950 ${className}`}
    >
      {/* Clean Top Header Bar */}
      <div className="bg-slate-900 px-4 sm:px-5 py-3 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
        <div className="flex items-center gap-2 truncate">
          <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0"></span>
          <span className="font-semibold text-white truncate text-xs sm:text-sm">
            {title || 'Before & After Photographic Proof'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-lg bg-slate-800 p-0.5 border border-slate-700">
            <button
              type="button"
              onClick={() => setMode('side')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold transition cursor-pointer ${
                mode === 'side' ? 'bg-slate-950 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Columns className="w-3 h-3" />
              <span>Side-by-Side</span>
            </button>
            <button
              type="button"
              onClick={() => setMode('slider')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold transition cursor-pointer ${
                mode === 'slider' ? 'bg-slate-950 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              <SlidersHorizontal className="w-3 h-3" />
              <span>Slider</span>
            </button>
          </div>
        </div>
      </div>

      {mode === 'side' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-slate-950">
          {/* Before Box */}
          <div className="relative rounded-xl overflow-hidden aspect-[16/10] bg-slate-900 border-2 border-rose-500/50 group shadow-lg">
            <img
              src={beforeImage}
              alt={`${beforeLabel} - ${title || 'Before Cleaning'}`}
              width={800}
              height={500}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
              decoding="async"
            />
            <span className="absolute top-3 left-3 bg-rose-600/95 text-white text-[10px] font-black px-2.5 py-1 rounded-md shadow uppercase tracking-widest">
              BEFORE
            </span>
          </div>

          {/* After Box */}
          <div className="relative rounded-xl overflow-hidden aspect-[16/10] bg-slate-900 border-2 border-emerald-500/50 group shadow-lg">
            <img
              src={afterImage}
              alt={`${afterLabel} - ${title || 'After Cleaning'}`}
              width={800}
              height={500}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
              decoding="async"
            />
            <span className="absolute top-3 left-3 bg-emerald-600/95 text-white text-[10px] font-black px-2.5 py-1 rounded-md shadow uppercase tracking-widest">
              AFTER
            </span>
          </div>
        </div>
      ) : (
        <div className="p-4 bg-slate-950">
          <div className="relative w-full aspect-[16/9] max-h-[460px] rounded-xl overflow-hidden bg-slate-900 border border-slate-700">
            <img
              src={afterImage}
              alt={`${afterLabel} - ${title || 'After Cleaning'}`}
              width={1200}
              height={675}
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
            />
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <img
                src={beforeImage}
                alt={`${beforeLabel} - ${title || 'Before Cleaning'}`}
                width={1200}
                height={675}
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
              />
            </div>

            <div
              className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,0.8)] pointer-events-none"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white text-slate-900 shadow-lg flex items-center justify-center font-black text-xs">
                ↔
              </div>
            </div>

            <span className="absolute top-3 left-3 bg-rose-600/95 text-white text-[10px] font-black px-2.5 py-1 rounded-md shadow uppercase tracking-widest pointer-events-none">
              BEFORE
            </span>
            <span className="absolute top-3 right-3 bg-emerald-600/95 text-white text-[10px] font-black px-2.5 py-1 rounded-md shadow uppercase tracking-widest pointer-events-none">
              AFTER
            </span>

            <input
              type="range"
              min="0"
              max="100"
              value={sliderPos}
              onChange={(e) => setSliderPos(Number(e.target.value))}
              aria-label="Slide to compare before and after cleaning"
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default BeforeAfterSlider;
