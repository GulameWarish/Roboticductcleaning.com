import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  Shield,
  ArrowRight,
  CheckCircle2,
  Building,
} from 'lucide-react';
import API, { HAS_REMOTE_API } from '../services/api';
import { useModal } from '../context/ModalContext';
import SEO from '../components/common/SEO';
import { PAN_INDIA_LOCATIONS } from '../data/locationsData';

const LocationsPage = () => {
  const { openInspectionModal } = useModal();
  const [locations, setLocations] = useState(PAN_INDIA_LOCATIONS);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!HAS_REMOTE_API) return;
    const fetchLocations = async () => {
      try {
        const res = await API.get('/locations');
        if (res.data?.success && res.data.locations?.length > 0) {
          setLocations(res.data.locations);
        }
      } catch (err) {
        // Keep static verified PAN_INDIA_LOCATIONS
      }
    };
    fetchLocations();
  }, []);

  return (
    <>
      <SEO
        title="Duct Cleaning Service Locations in India | RDC Pvt Ltd"
        description="Robotic HVAC duct cleaning and kitchen exhaust degreasing in Delhi NCR, Mumbai, Bengaluru, Hyderabad, Pune, Chennai, Lucknow, Kochi & Pan-India."
        canonical="https://www.roboticductcleaning.com/locations"
      />

      {/* Header */}
      <section className="bg-navy-950 text-white py-16 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold text-safety-400 uppercase tracking-widest">
              Pan-India Engineering Presence
            </span>
            <h1 className="text-3xl sm:text-5xl font-heading font-extrabold text-white tracking-tight">
              Service Locations & Operational Hubs
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Equipped with self-contained mobile vacuum trucks and autonomous robotic crawler consoles, our specialized rapid response units provide 24/7 service across India.
            </p>
          </div>
        </div>
      </section>

      {/* Locations Grid */}
      <section className="py-16 bg-slate-100 text-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {locations.map((loc) => (
              <div
                key={loc._id}
                className="bg-white rounded-2xl border border-slate-200 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between p-6 group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-safety-600 uppercase tracking-wider">
                      {loc.region}
                    </span>
                    <span className="bg-slate-100 text-slate-700 text-[10px] font-bold px-2 py-0.5 rounded">
                      {loc.completedProjectsCount}+ Projects
                    </span>
                  </div>

                  <div>
                    <h2 className="text-xl font-heading font-extrabold text-navy-950 group-hover:text-safety-600 transition">
                      <Link to={`/locations/${loc.slug}`}>{loc.name}</Link>
                    </h2>
                    <p className="text-xs text-slate-400 mt-0.5">{loc.state}</p>
                  </div>

                  <p className="text-slate-600 text-xs leading-relaxed line-clamp-3">
                    {loc.overview}
                  </p>

                  <div className="pt-2 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                    <div className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-safety-500 shrink-0" />
                      <a href={`tel:${loc.phone}`} className="hover:underline font-semibold text-slate-800">
                        {loc.phone}
                      </a>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate text-slate-500">{loc.hubOffice || 'Regional Operations Desk'}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-5 mt-4 border-t border-slate-100 flex items-center justify-between">
                  <button
                    onClick={() => openInspectionModal(`Service in ${loc.name}`)}
                    className="text-xs font-bold text-safety-600 hover:text-safety-700 uppercase"
                  >
                    Request Inspection
                  </button>
                  <Link
                    to={`/locations/${loc.slug}`}
                    className="text-xs font-bold text-navy-900 group-hover:text-safety-600 flex items-center gap-1 transition"
                  >
                    City Portal <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default LocationsPage;
