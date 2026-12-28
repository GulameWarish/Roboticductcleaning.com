import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Fan,
  Flame,
  Search,
  MapPin,
  Calendar,
  ArrowRight,
  Shield,
} from 'lucide-react';
import API, { HAS_REMOTE_API } from '../services/api';
import { useModal } from '../context/ModalContext';
import SEO from '../components/common/SEO';
import BeforeAfterSlider from '../components/common/BeforeAfterSlider';
import { REAL_PROJECTS } from '../data/projectsData';

const formattedRealProjects = REAL_PROJECTS.map((rp) => ({
  _id: rp.id,
  title: rp.name,
  slug: rp.slug,
  location: rp.location,
  division: rp.division,
  facilityType: rp.facilityType,
  serviceCategory: rp.serviceType,
  beforeImage: rp.beforeImage,
  afterImage: rp.afterImage,
  projectScope: rp.scope,
  completionDate: rp.completionDate,
}));

const ProjectsPage = () => {
  const { openInspectionModal } = useModal();
  const [projects, setProjects] = useState(formattedRealProjects);
  const [filteredProjects, setFilteredProjects] = useState(formattedRealProjects);
  const [activeDivision, setActiveDivision] = useState('all');
  const [activeFacility, setActiveFacility] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!HAS_REMOTE_API) return;
    const fetchProjects = async () => {
      try {
        const res = await API.get('/projects');
        if (res.data?.success && Array.isArray(res.data.projects) && res.data.projects.length > 0) {
          // Merge API custom projects with verified real projects
          const merged = [...res.data.projects, ...formattedRealProjects];
          const unique = Array.from(new Map(merged.map((m) => [m.slug || m._id, m])).values());
          setProjects(unique);
          setFilteredProjects(unique);
        }
      } catch (err) {
        console.error('Error fetching projects:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  useEffect(() => {
    let result = projects;

    if (activeDivision !== 'all') {
      result = result.filter((p) => p.division === activeDivision);
    }
    if (activeFacility !== 'all') {
      result = result.filter((p) => p.facilityType === activeFacility);
    }
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.location.toLowerCase().includes(q) ||
          p.clientName.toLowerCase().includes(q) ||
          p.facilityType.toLowerCase().includes(q)
      );
    }

    setFilteredProjects(result);
  }, [activeDivision, activeFacility, searchQuery, projects]);

  return (
    <>
      <SEO
        title="Duct Cleaning Projects & Before/After Proof | RDC"
        description="Browse completed robotic HVAC duct cleaning and kitchen exhaust degreasing projects across India with before-and-after visual proof."
        canonical="https://www.roboticductcleaning.com/projects"
      />

      {/* Header */}
      <section className="bg-navy-950 text-white py-16 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold text-safety-400 uppercase tracking-widest">
              Demonstrated Field Operations
            </span>
            <h1 className="text-3xl sm:text-5xl font-heading font-extrabold text-white tracking-tight">
              Industrial Project Portfolio & Case Studies
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Explore documented mechanical remediation executed across leading 5-star hotels, tertiary care hospitals, automotive plants, and corporate IT parks.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Feature Hero Comparison */}
      <section className="py-12 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <BeforeAfterSlider
                beforeImage="/images/real_projects/radisson_resort/photo_1.jpeg"
                afterImage="/images/real_projects/radisson_resort/photo_2.jpeg"
                title="5-Star Hotel Kitchen Exhaust Degreasing"
                beforeLabel="Before"
                afterLabel="After"
              />
            </div>
            <div className="lg:col-span-5 space-y-4">
              <span className="bg-safety-100 text-safety-800 text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                Uncompromising Quality
              </span>
              <h2 className="text-2xl font-heading font-extrabold text-navy-950">
                Verified Photographic & Video Proof for Every Project
              </h2>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                We believe that in the duct cleaning industry, if you cannot see it, it was not cleaned. Every commercial project includes complete digital borescope records before client sign-off.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => openInspectionModal()}
                  className="bg-navy-900 hover:bg-navy-850 text-white font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-xl transition"
                >
                  Request Facility Assessment
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter and Search Bar */}
      <section className="bg-white border-b border-slate-200 py-6 sticky top-16 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 flex-wrap w-full md:w-auto">
              <button
                onClick={() => setActiveDivision('all')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase transition ${
                  activeDivision === 'all'
                    ? 'bg-navy-900 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                All Divisions
              </button>
              <button
                onClick={() => setActiveDivision('hvac')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase flex items-center gap-1 transition ${
                  activeDivision === 'hvac'
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Fan className="w-3 h-3" /> HVAC Robotic
              </button>
              <button
                onClick={() => setActiveDivision('kitchen')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase flex items-center gap-1 transition ${
                  activeDivision === 'kitchen'
                    ? 'bg-safety-500 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Flame className="w-3 h-3" /> Kitchen Exhaust
              </button>
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                placeholder="Search by client, city or industry..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-9 pr-4 py-2 text-xs sm:text-sm focus:border-safety-500 focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 bg-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((p) => (
              <div
                key={p._id}
                className="bg-white rounded-2xl border border-slate-200 shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col justify-between group"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={p.afterImage || p.beforeImage}
                    alt={p.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 bg-navy-900/90 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded shadow">
                    {p.facilityType}
                  </div>
                  <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm text-navy-950 text-[10px] font-bold px-2.5 py-1 rounded shadow flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-safety-500" /> {p.location}
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="text-[11px] font-mono font-bold text-safety-600 uppercase tracking-wider mb-1">
                      {p.serviceCategory}
                    </div>
                    <h3 className="font-heading font-bold text-navy-950 text-base mb-2 group-hover:text-safety-600 transition">
                      <Link to={`/projects/${p.slug}`}>{p.title}</Link>
                    </h3>
                    <p className="text-slate-600 text-xs leading-relaxed line-clamp-3">
                      {p.projectScope}
                    </p>
                  </div>

                  {p.ductSpecifications && (
                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-[11px] space-y-1">
                      <div className="text-slate-600">
                        <strong>Duct Specs:</strong> {p.ductSpecifications.ductSize}
                      </div>
                      <div className="text-slate-600">
                        <strong>Length Remediated:</strong> {p.ductSpecifications.lengthCleaned}
                      </div>
                    </div>
                  )}

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] font-mono text-slate-400">
                      {new Date(p.completionDate).toLocaleDateString('en-US', {
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                    <Link
                      to={`/projects/${p.slug}`}
                      className="bg-navy-900 group-hover:bg-safety-500 text-white text-xs font-bold px-4 py-2 rounded-lg transition flex items-center gap-1.5"
                    >
                      Case Study Specs <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default ProjectsPage;
