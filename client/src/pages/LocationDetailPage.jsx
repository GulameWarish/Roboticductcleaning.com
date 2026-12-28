import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  Shield,
  CheckCircle2,
  Building,
  ArrowRight,
  ChevronRight,
  Clock,
  FileCheck,
} from 'lucide-react';
import API, { HAS_REMOTE_API } from '../services/api';
import { useModal } from '../context/ModalContext';
import SEO from '../components/common/SEO';
import { getLocationBySlug, PAN_INDIA_LOCATIONS } from '../data/locationsData';
import { REAL_PROJECTS } from '../data/projectsData';

const LocationDetailPage = () => {
  const { slug } = useParams();
  const { openInspectionModal } = useModal();
  const [location, setLocation] = useState(() => getLocationBySlug(slug));
  const [localProjects, setLocalProjects] = useState(() => {
    const loc = getLocationBySlug(slug);
    if (!loc) return [];
    return REAL_PROJECTS.filter((p) =>
      p.location?.toLowerCase().includes(loc.name.toLowerCase()) ||
      p.location?.toLowerCase().includes(loc.state?.toLowerCase()) ||
      p.name?.toLowerCase().includes(loc.name.toLowerCase())
    );
  });
  const [loading, setLoading] = useState(!getLocationBySlug(slug));

  useEffect(() => {
    const staticLoc = getLocationBySlug(slug);
    if (staticLoc) {
      setLocation(staticLoc);
      setLoading(false);
    }

    if (!HAS_REMOTE_API) {
      setLoading(false);
      return;
    }

    const fetchLocationData = async () => {
      try {
        const res = await API.get(`/locations/${slug}`);
        if (res.data?.success) {
          setLocation(res.data.location);

          // Fetch projects in this location
          const projRes = await API.get(`/projects?location=${res.data.location.name}&limit=3`);
          if (projRes.data?.success && projRes.data.projects?.length > 0) {
            setLocalProjects(projRes.data.projects);
          }
        }
      } catch (err) {
        // Fallback to static verified location
      } finally {
        setLoading(false);
      }
    };
    fetchLocationData();
  }, [slug]);

  if (loading) {
    return (
      <div className="py-32 text-center bg-slate-50">
        <div className="w-12 h-12 border-4 border-safety-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-slate-600 text-sm">Loading location engineering portal...</p>
      </div>
    );
  }

  if (!location) {
    return (
      <div className="py-32 text-center bg-slate-50">
        <h2 className="text-2xl font-bold text-navy-950 mb-2">Location Not Found</h2>
        <Link
          to="/locations"
          className="bg-navy-900 text-white font-bold text-xs uppercase px-6 py-3 rounded-lg"
        >
          View All Locations
        </Link>
      </div>
    );
  }

  return (
    <>
      <SEO
        title={location.seoTitle || `Robotic Duct Cleaning Services in ${location.name} | HVAC & Kitchen Exhaust`}
        description={location.seoDescription || location.overview}
        canonical={`https://www.roboticductcleaning.com/locations/${location.slug}`}
        schema={{
          '@context': 'https://schema.org',
          '@type': 'LocalBusiness',
          name: `Robotic Duct Cleaning - ${location.name}`,
          telephone: location.phone,
          email: location.email,
          address: {
            '@type': 'PostalAddress',
            streetAddress: location.hubOffice || 'Engineering Hub',
            addressLocality: location.name,
            addressRegion: location.state,
            addressCountry: 'IN',
          },
        }}
      />

      {/* Header */}
      <section className="bg-navy-950 text-white py-14 sm:py-20 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-slate-400 mb-4">
            <Link to="/" className="hover:text-white">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/locations" className="hover:text-white">Locations</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-safety-400 truncate">{location.name}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="inline-flex items-center gap-1.5 bg-safety-500/20 text-safety-400 border border-safety-500/30 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                <MapPin className="w-3.5 h-3.5" /> {location.state} Regional Engineering Hub
              </span>

              <h1 className="text-3xl sm:text-5xl font-heading font-black tracking-tight text-white leading-tight">
                Robotic Duct Cleaning in <span className="text-safety-500">{location.name}</span>
              </h1>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
                {location.overview}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => openInspectionModal(`Service in ${location.name}`)}
                  className="bg-safety-500 hover:bg-safety-600 text-white font-bold text-xs sm:text-sm uppercase tracking-wider px-7 py-3.5 rounded-xl shadow-xl transition"
                >
                  Book Inspection in {location.name}
                </button>
                <a
                  href={`tel:${location.phone}`}
                  className="bg-navy-900 hover:bg-navy-850 text-white font-bold text-xs sm:text-sm uppercase tracking-wider px-6 py-3.5 rounded-xl border border-navy-700 flex items-center gap-2"
                >
                  <Phone className="w-4 h-4 text-safety-400" />
                  Call {location.phone}
                </a>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="bg-navy-900 p-6 rounded-2xl border border-navy-700 shadow-xl space-y-3">
                <div className="text-xs font-bold text-safety-400 uppercase tracking-widest">
                  Hub Operations Desk
                </div>
                <div className="text-sm font-bold text-white">{location.hubOffice || `${location.name} Hub`}</div>
                <div className="text-xs text-slate-300">
                  Direct Line: <strong className="text-white">{location.phone}</strong>
                </div>
                <div className="text-xs text-slate-300">
                  Email: <strong className="text-white">{location.email}</strong>
                </div>
                <div className="pt-2 text-xs text-slate-400 border-t border-navy-800">
                  ✓ Over {location.completedProjectsCount || 30}+ major commercial facilities cleaned in this zone.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Details */}
      <section className="py-16 bg-slate-50 text-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8 space-y-10">
              {/* Services Available */}
              <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <h2 className="text-2xl font-heading font-extrabold text-navy-950">
                  Services Active in {location.name}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {(location.servicesAvailable || [
                    'Robotic HVAC Duct Cleaning',
                    'Commercial Kitchen Exhaust Cleaning',
                    'Hospital OT Decontamination',
                    'AHU Deep Coil Cleaning',
                    'Grease Duct Degreasing',
                  ]).map((s, idx) => (
                    <div
                      key={idx}
                      className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex items-center gap-2 font-semibold text-slate-800"
                    >
                      <CheckCircle2 className="w-4 h-4 text-safety-500 shrink-0" />
                      <span>{s}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Industrial Zones */}
              {location.keyIndustrialZones && location.keyIndustrialZones.length > 0 && (
                <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                  <h3 className="text-xl font-heading font-bold text-navy-950">
                    Industrial & Commercial Corridors Covered in {location.name}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                    {location.keyIndustrialZones.map((zone, i) => (
                      <div
                        key={i}
                        className="bg-blue-50/60 p-3 rounded-xl border border-blue-100 flex items-center gap-2 font-medium"
                      >
                        <Building className="w-4 h-4 text-blue-600 shrink-0" />
                        <span>{zone}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Local Projects */}
              {localProjects.length > 0 && (
                <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                  <h3 className="text-xl font-heading font-bold text-navy-950">
                    Completed Case Studies in {location.name}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {localProjects.map((p) => (
                      <Link
                        key={p._id}
                        to={`/projects/${p.slug}`}
                        className="p-4 rounded-xl border border-slate-200 hover:border-safety-500 transition block group"
                      >
                        <div className="h-32 rounded-lg overflow-hidden mb-2">
                          <img
                            src={p.afterImage || p.beforeImage}
                            alt={p.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition"
                          />
                        </div>
                        <h4 className="font-heading font-bold text-xs text-navy-950 group-hover:text-safety-600 line-clamp-1">
                          {p.title}
                        </h4>
                        <div className="text-[10px] text-slate-400 mt-1">{p.facilityType}</div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-navy-900 text-white p-6 rounded-2xl border border-navy-700 shadow-xl space-y-4">
                <h3 className="text-base font-heading font-bold text-white uppercase tracking-wider">
                  Request Inspection in {location.name}
                </h3>
                <p className="text-slate-300 text-xs leading-relaxed">
                  Our regional mobile response unit can deploy to your facility within 24 to 48 hours.
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => openInspectionModal(`Inspection in ${location.name}`)}
                    className="w-full bg-safety-500 hover:bg-safety-600 text-white font-bold text-xs uppercase tracking-wider py-3.5 rounded-xl shadow-lg transition"
                  >
                    Schedule {location.name} Inspection
                  </button>
                </div>
                <div className="pt-3 border-t border-navy-800 text-xs text-slate-400 text-center">
                  Direct City Helpline: <a href={`tel:${location.phone}`} className="text-white font-bold">{location.phone}</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default LocationDetailPage;
