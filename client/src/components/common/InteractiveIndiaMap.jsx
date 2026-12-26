import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, CheckCircle, ExternalLink, X, Navigation, ArrowRight } from 'lucide-react';

const locations = [
  {
    id: 'lucknow',
    name: 'Lucknow (National HQ)',
    state: 'Uttar Pradesh',
    pinType: 'hq', // Red: Head Office
    top: '35.5%',
    left: '44.5%',
    address: '92, 200, 5, Gautam Buddha Marg, Nazirabad, Naka Hindola, Lucknow, Uttar Pradesh 226001',
    phone: '+91 88969 21318',
    mapUrl: 'https://maps.app.goo.gl/XQYs2oCVHHggyMHx8',
    badge: 'Head Office (HQ)',
  },
  {
    id: 'delhi',
    name: 'New Delhi (Regional Office)',
    state: 'Delhi NCR',
    pinType: 'office', // Blue: Normal / Branch Office
    top: '31.0%',
    left: '36.5%',
    address: 'First Floor Back Side, Plot No 468, Street Number 44, Mahavir Enclave Part 2, Mahavir Enclave Part 3, Mahavir Enclave, Delhi, 110059',
    phone: '+91 88969 21318',
    mapUrl: 'https://maps.app.goo.gl/zvrFvdejoQck8SRy6',
    badge: 'Regional Office',
  },
  {
    id: 'kerala',
    name: 'Kochi (Regional Office)',
    state: 'Kerala',
    pinType: 'office', // Blue: Normal / Branch Office
    top: '87.0%',
    left: '31.5%',
    address: '16/557A, Konathedath Road, PO, Kunnumpuram, Desom, Aluva, Kochi, Keralam 683102',
    phone: '+91 88969 21318',
    mapUrl: 'https://maps.app.goo.gl/DWyJxri8V8JnpqzM8',
    badge: 'Kerala Branch Office',
  },
  {
    id: 'kolkata',
    name: 'Kolkata & Hooghly',
    state: 'West Bengal',
    pinType: 'service', // Emerald: Service Location
    top: '50.0%',
    left: '58.0%',
    address: 'Salt Lake Sector V & Serampore, Hooghly - 712201, West Bengal',
    badge: 'Service Location',
  },
  {
    id: 'surat',
    name: 'Surat & South Gujarat',
    state: 'Gujarat',
    pinType: 'service',
    top: '54.0%',
    left: '23.5%',
    address: 'Katargam, Hazira & Ring Road Corridor, Surat, Gujarat',
    badge: 'Service Location',
  },
  {
    id: 'ahmedabad',
    name: 'Ahmedabad & Gandhinagar',
    state: 'Gujarat',
    pinType: 'service',
    top: '47.5%',
    left: '22.5%',
    address: 'SG Highway & Sanand GIDC Industrial Corridor, Ahmedabad, Gujarat',
    badge: 'Service Location',
  },
  {
    id: 'baddi',
    name: 'Baddi & Solan (Himachal)',
    state: 'Himachal Pradesh',
    pinType: 'service',
    top: '25.0%',
    left: '36.5%',
    address: 'Baddi-Barotiwala-Nalagarh Pharma Corridor, Solan - 174101',
    badge: 'Service Location',
  },
  {
    id: 'mumbai',
    name: 'Mumbai & Nashik',
    state: 'Maharashtra',
    pinType: 'service',
    top: '60.5%',
    left: '22.0%',
    address: 'BKC, Andheri MIDC, Navi Mumbai & Nashik-Saputara Corridor',
    badge: 'Service Location',
  },
  {
    id: 'goa',
    name: 'Goa Coastal Hub',
    state: 'Goa',
    pinType: 'service',
    top: '70.8%',
    left: '20.8%',
    address: 'Panaji, Varca & Verna Industrial Estate, Goa',
    badge: 'Service Location',
  },
  {
    id: 'bangalore',
    name: 'Bengaluru',
    state: 'Karnataka',
    pinType: 'service',
    top: '78.5%',
    left: '36.5%',
    address: 'Whitefield, Electronic City & Outer Ring Road Tech Parks, Bengaluru',
    badge: 'Service Location',
  },
  {
    id: 'chennai',
    name: 'Chennai',
    state: 'Tamil Nadu',
    pinType: 'service',
    top: '80.5%',
    left: '44.5%',
    address: 'OMR IT Corridor & Sriperumbudur Industrial Hub, Chennai',
    badge: 'Service Location',
  },
  {
    id: 'indore',
    name: 'Indore & Bhopal',
    state: 'Madhya Pradesh',
    pinType: 'service',
    top: '52.0%',
    left: '34.0%',
    address: 'Pithampur Industrial Corridor & Vijay Nagar, Indore',
    badge: 'Service Location',
  },
  {
    id: 'patna',
    name: 'Patna & Ranchi',
    state: 'Bihar & Jharkhand',
    pinType: 'service',
    top: '41.5%',
    left: '54.5%',
    address: 'Patliputra Industrial Area & Bailey Road, Patna',
    badge: 'Service Location',
  },
  {
    id: 'varanasi',
    name: 'Varanasi',
    state: 'Uttar Pradesh',
    pinType: 'service',
    top: '44.0%',
    left: '49.5%',
    address: 'BHU Health Corridor & Purvanchal Commercial Center, Varanasi',
    badge: 'Service Location',
  },
];

const getPinColors = (pinType) => {
  if (pinType === 'hq') {
    return {
      ring: 'bg-rose-500',
      core: 'bg-rose-600 border-white text-white shadow-rose-500/50',
      dot: 'bg-rose-600',
      badge: 'bg-rose-600/90 text-white',
    };
  }
  if (pinType === 'office') {
    return {
      ring: 'bg-blue-500',
      core: 'bg-blue-600 border-white text-white shadow-blue-500/50',
      dot: 'bg-blue-600',
      badge: 'bg-blue-600/90 text-white',
    };
  }
  return {
    ring: 'bg-emerald-500',
    core: 'bg-emerald-600 border-white text-white shadow-emerald-500/50',
    dot: 'bg-emerald-600',
    badge: 'bg-emerald-600/90 text-white',
  };
};

const HUB_GEO = [
  { id: 'lucknow', name: 'Lucknow (National HQ)', lat: 26.8467, lng: 80.9462, route: '/duct-cleaning-lucknow', dispatch: 'Lucknow HQ (Same-day inspection)' },
  { id: 'delhi', name: 'New Delhi (Regional Office)', lat: 28.6139, lng: 77.209, route: '/duct-cleaning-delhi', dispatch: 'Delhi NCR Regional Office' },
  { id: 'kerala', name: 'Kochi (Regional Office)', lat: 10.1076, lng: 76.3516, route: '/duct-cleaning-kochi', dispatch: 'Kochi Regional Office (Aluva)' },
  { id: 'kolkata', name: 'Kolkata & Hooghly', lat: 22.5726, lng: 88.3639, route: '/duct-cleaning-kolkata', dispatch: 'East India Mobile Crew' },
  { id: 'mumbai', name: 'Mumbai & Nashik', lat: 19.076, lng: 72.8777, route: '/duct-cleaning-mumbai', dispatch: 'West India Mobile Crew' },
  { id: 'bangalore', name: 'Bengaluru (Bangalore)', lat: 12.9716, lng: 77.5946, route: '/duct-cleaning-bangalore', dispatch: 'South India Mobile Crew' },
  { id: 'hyderabad', name: 'Hyderabad', lat: 17.385, lng: 78.4867, route: '/duct-cleaning-hyderabad', dispatch: 'South India Mobile Crew' },
  { id: 'chennai', name: 'Chennai', lat: 13.0827, lng: 80.2707, route: '/duct-cleaning-chennai', dispatch: 'South India Mobile Crew' },
  { id: 'ahmedabad', name: 'Ahmedabad & Gandhinagar', lat: 23.0225, lng: 72.5714, route: '/duct-cleaning-ahmedabad', dispatch: 'Gujarat Mobile Crew' },
  { id: 'surat', name: 'Surat & South Gujarat', lat: 21.1702, lng: 72.8311, route: '/duct-cleaning-surat', dispatch: 'Gujarat Mobile Crew' },
  { id: 'indore', name: 'Indore & Bhopal', lat: 22.7196, lng: 75.8577, route: '/duct-cleaning-indore', dispatch: 'Central India Mobile Crew' },
  { id: 'patna', name: 'Patna', lat: 25.5941, lng: 85.1376, route: '/duct-cleaning-patna', dispatch: 'East India Mobile Crew' },
  { id: 'jaipur', name: 'Jaipur', lat: 26.9124, lng: 75.7873, route: '/duct-cleaning-jaipur', dispatch: 'North India Mobile Crew' },
  { id: 'pune', name: 'Pune', lat: 18.5204, lng: 73.8567, route: '/duct-cleaning-pune', dispatch: 'West India Mobile Crew' },
];

const haversineKm = (lat1, lon1, lat2, lon2) => {
  const toRad = (d) => (d * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
};

const InteractiveIndiaMap = () => {
  const [hoveredLoc, setHoveredLoc] = useState(null);
  const [tappedLoc, setTappedLoc] = useState(null);
  const [geoStatus, setGeoStatus] = useState('idle'); // idle | locating | ready | error
  const [nearestHub, setNearestHub] = useState(null);
  const [geoError, setGeoError] = useState('');
  const hideTimerRef = useRef(null);

  const handleFindNearest = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setGeoStatus('error');
      setGeoError('Browser location is not available. Select your city hub on the map above.');
      return;
    }
    setGeoStatus('locating');
    setGeoError('');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        let best = null;
        for (const hub of HUB_GEO) {
          const dist = haversineKm(latitude, longitude, hub.lat, hub.lng);
          if (!best || dist < best.distanceKm) {
            best = { ...hub, distanceKm: dist };
          }
        }
        setNearestHub(best);
        setGeoStatus('ready');
        const mapPin = locations.find((l) => l.id === best?.id);
        if (mapPin) setTappedLoc(mapPin);
      },
      () => {
        setGeoStatus('error');
        setGeoError('Location permission denied. Please choose your nearest city hub above.');
      },
      { enableHighAccuracy: false, timeout: 8000, maximumAge: 60000 }
    );
  };

  const displayedLoc = hoveredLoc || tappedLoc;

  const handleEnter = (loc) => {
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    setHoveredLoc(loc);
  };

  const handleLeave = () => {
    hideTimerRef.current = setTimeout(() => {
      setHoveredLoc(null);
    }, 180);
  };

  const getGoogleMapsHref = (loc) =>
    loc.mapUrl ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${loc.address}, ${loc.state}, India`)}`;

  const openGoogleMaps = (loc) => {
    window.open(getGoogleMapsHref(loc), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="w-full flex flex-col items-center">
      {/* Map Container */}
      <div className="relative w-full max-w-lg bg-gradient-to-b from-slate-900/5 to-slate-900/10 rounded-3xl p-3 sm:p-5 border border-slate-200/80 shadow-inner flex flex-col items-center justify-center overflow-hidden">
        {/* Precision Map Canvas matching the exact 677:774 image aspect ratio */}
        <div className="relative w-full aspect-[677/774] max-w-[430px] mx-auto select-none">
          {/* Base Map Graphic */}
          <img
            src="/images/acme/map-india.webp"
            alt="Pan-India operational hubs and serviceable presence"
            width="677"
            height="774"
            loading="lazy"
            className="w-full h-full object-contain filter contrast-105 drop-shadow-md select-none pointer-events-none"
          />

          {/* Hotspot Location Pins */}
          {locations.map((loc) => {
            const isHighlighted = displayedLoc?.id === loc.id;
            const colors = getPinColors(loc.pinType);

            return (
              <div
                key={loc.id}
                style={{ top: loc.top, left: loc.left }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer group"
                onMouseEnter={() => handleEnter(loc)}
                onMouseLeave={handleLeave}
                onClick={() => {
                  if (tappedLoc?.id === loc.id) {
                    openGoogleMaps(loc);
                  } else {
                    setTappedLoc(loc);
                  }
                }}
              >
                {/* Pulsing Radar Ring */}
                <span
                  className={`absolute inset-0 rounded-full animate-ping opacity-70 ${colors.ring}`}
                  style={{ animationDuration: loc.pinType === 'hq' ? '2s' : '3s' }}
                ></span>

                {/* Pin Core */}
                <div
                  className={`relative flex items-center justify-center transition-all duration-300 ${
                    isHighlighted
                      ? 'w-7 h-7 sm:w-8 sm:h-8 scale-125 shadow-lg'
                      : loc.pinType === 'hq'
                      ? 'w-5 h-5 sm:w-6 sm:h-6'
                      : 'w-4 h-4 sm:w-5 sm:h-5'
                  } rounded-full border-2 ${colors.core}`}
                >
                  {isHighlighted || loc.pinType === 'hq' ? (
                    <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  ) : (
                    <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                  )}
                </div>

                {/* Mini Label on hover */}
                <div
                  className={`absolute left-1/2 -translate-x-1/2 top-full mt-1 px-2 py-0.5 rounded text-[10px] font-bold whitespace-nowrap shadow-md pointer-events-none transition-all duration-200 z-30 ${
                    isHighlighted
                      ? 'opacity-100 translate-y-0 bg-slate-900 text-white border border-slate-700'
                      : 'opacity-0 -translate-y-1'
                  }`}
                >
                  {loc.name.split('(')[0].trim()}
                </div>
              </div>
            );
          })}
        </div>

        {/* Hover / Tap Tooltip Card (Hidden by default so map stays 100% clear) */}
        {displayedLoc && (
          <div
            onMouseEnter={() => handleEnter(displayedLoc)}
            onMouseLeave={handleLeave}
            className="absolute bottom-3 left-3 right-3 sm:left-auto sm:right-3 sm:w-80 bg-slate-950/95 backdrop-blur-md text-white p-3.5 rounded-2xl border border-slate-700/80 shadow-2xl z-30 transition-all duration-200 animate-fadeIn pointer-events-auto"
          >
            <div className="flex items-start justify-between gap-2 border-b border-slate-800 pb-2">
              <div>
                <span
                  className={`text-[9px] font-black tracking-wider uppercase px-2 py-0.5 rounded-full inline-block ${
                    getPinColors(displayedLoc.pinType).badge
                  }`}
                >
                  {displayedLoc.badge}
                </span>
                <h4 className="text-xs sm:text-sm font-heading font-black text-white mt-1">
                  {displayedLoc.name}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => {
                  setHoveredLoc(null);
                  setTappedLoc(null);
                }}
                aria-label="Close location popup"
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <p className="text-[10px] sm:text-[11px] text-slate-300 leading-snug mt-2">
              {displayedLoc.address}
            </p>

            <div className="mt-2.5 pt-2 border-t border-slate-800/80 flex items-center justify-between gap-2 text-[9px] sm:text-[10px] text-slate-400">
              <span className="flex items-center gap-1 text-emerald-400 font-bold">
                <CheckCircle className="w-3 h-3" /> 24/7 Mobile Fleet
              </span>
              <a
                href={getGoogleMapsHref(displayedLoc)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 bg-rose-600 hover:bg-rose-500 text-white font-bold px-2.5 py-1 rounded-lg transition shadow-sm"
              >
                <MapPin className="w-3 h-3" />
                <span>Open Google Maps</span>
                <ExternalLink className="w-2.5 h-2.5" />
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Map Legend (3 Distinct Categories) */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-xs text-slate-600">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-600 inline-block"></span>
          <span className="font-semibold text-slate-800">Head Office (Lucknow HQ)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-blue-600 inline-block"></span>
          <span className="font-semibold text-slate-800">Regional Offices (Delhi, Kochi)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 inline-block"></span>
          <span className="font-semibold text-slate-800">Service Locations (Pan-India)</span>
        </div>
      </div>

      {/* Live Location "Near Me" Hub Matcher */}
      <div className="mt-4 w-full max-w-lg flex flex-col items-center gap-2.5">
        <button
          type="button"
          onClick={handleFindNearest}
          disabled={geoStatus === 'locating'}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-navy-950 hover:bg-navy-800 text-white text-xs font-bold shadow-sm transition cursor-pointer disabled:opacity-60"
        >
          <Navigation className="w-3.5 h-3.5 text-safety-400" />
          <span>
            {geoStatus === 'locating'
              ? 'Detecting Nearest Service Hub...'
              : 'Find Nearest Duct & Vent Cleaning Crew (Use Live Location)'}
          </span>
        </button>

        {geoStatus === 'ready' && nearestHub && (
          <div className="w-full rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs text-slate-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <p className="font-bold text-emerald-900">
                Nearest Hub: {nearestHub.name} (~{nearestHub.distanceKm} km away)
              </p>
              <p className="text-[11px] text-slate-600">{nearestHub.dispatch}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Link
                to={nearestHub.route}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] transition"
              >
                <span>City Services</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-navy-950 hover:bg-navy-800 text-white font-bold text-[11px] transition"
              >
                Online Quote
              </Link>
            </div>
          </div>
        )}

        {geoStatus === 'error' && geoError && (
          <p className="text-[11px] text-rose-600 text-center">{geoError}</p>
        )}
      </div>
    </div>
  );
};

export default InteractiveIndiaMap;
