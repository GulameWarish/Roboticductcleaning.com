import React, { useState, useRef } from 'react';

/**
 * RoboticViewfinderView
 * Clean, subtle 3D card tilt & elevation on hover for industrial equipment & service cards.
 * No noisy neon game HUDs or spinning reticles - clean, executive feel.
 */
const RoboticViewfinderView = ({
  children,
  className = '',
  scale = 1.02,
}) => {
  const cardRef = useRef(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    if (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(pointer: coarse)').matches) {
      return;
    }
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Subtle rotation (-4 to +4 degrees max)
    const rotX = ((y / rect.height) - 0.5) * -8;
    const rotY = ((x / rect.width) - 0.5) * 8;

    setCoords({ x: rotX, y: rotY });
  };

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => {
    setIsHovered(false);
    setCoords({ x: 0, y: 0 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: '1000px',
      }}
      className={`relative group ${className}`}
    >
      <div
        style={{
          transform: isHovered
            ? `rotateX(${coords.x}deg) rotateY(${coords.y}deg) scale3d(${scale}, ${scale}, ${scale})`
            : 'rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
          transition: isHovered ? 'transform 0.1s ease-out' : 'transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)',
          transformStyle: 'preserve-3d',
        }}
        className={`w-full h-full relative rounded-2xl transition-all duration-300 ${
          isHovered ? 'shadow-xl ring-1 ring-slate-300' : ''
        }`}
      >
        {children}
      </div>
    </div>
  );
};

export default RoboticViewfinderView;
