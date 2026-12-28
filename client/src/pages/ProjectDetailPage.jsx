import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  MapPin,
  Calendar,
  Building,
  CheckCircle2,
  Shield,
  ArrowRight,
  ChevronRight,
  Wrench,
  Phone,
} from 'lucide-react';
import API, { HAS_REMOTE_API } from '../services/api';
import { useModal } from '../context/ModalContext';
import { useSettings } from '../context/SettingsContext';
import SEO from '../components/common/SEO';
import BeforeAfterSlider from '../components/common/BeforeAfterSlider';

const ProjectDetailPage = () => {
  const { slug } = useParams();
  const { openInspectionModal } = useModal();
  const { settings } = useSettings();
  const cleanPhone = (settings.primaryPhone || '+918896921318').replace(/\s+/g, '');
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!HAS_REMOTE_API) {
      setLoading(false);
      return;
    }
    const fetchProject = async () => {
      setLoading(true);
      try {
        const res = await API.get(`/projects/${slug}`);
        if (res.data?.success) {
          setProject(res.data.project);
        }
      } catch (err) {
        console.error('Error fetching project details:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProject();
  }, [slug]);

  if (loading) {
    return (
      <div className="py-32 text-center bg-slate-50">
        <div className="w-12 h-12 border-4 border-safety-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-slate-600 text-sm">Loading project documentation...</p>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="py-32 text-center bg-slate-50">
        <h2 className="text-2xl font-bold text-navy-950 mb-2">Project Record Not Found</h2>
        <Link
          to="/projects"
          className="bg-navy-900 text-white font-bold text-xs uppercase px-6 py-3 rounded-lg"
        >
          Back to Projects Portfolio
        </Link>
      </div>
    );
  }

  return (
    <>
      <SEO
        title={`${project.title} | Case Study | Robotic Duct Cleaning`}
        description={project.description}
        canonical={`https://www.roboticductcleaning.com/projects/${project.slug}`}
      />

      {/* Header */}
      <section className="bg-navy-950 text-white py-14 sm:py-20 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-slate-400 mb-4">
            <Link to="/" className="hover:text-white">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/projects" className="hover:text-white">Case Studies</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-safety-400 truncate">{project.title}</span>
          </div>

          <div className="max-w-4xl space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="bg-safety-500/20 text-safety-400 border border-safety-500/30 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                {project.serviceCategory}
              </span>
              <span className="bg-navy-800 text-slate-300 text-xs font-mono px-3 py-1 rounded-full border border-navy-700">
                {project.facilityType}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-heading font-black tracking-tight text-white leading-tight">
              {project.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 text-xs text-slate-300 pt-2">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-safety-400" />
                <span>{project.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Building className="w-4 h-4 text-safety-400" />
                <span>{project.clientName}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-safety-400" />
                <span>
                  Completed{' '}
                  {new Date(project.completionDate).toLocaleDateString('en-US', {
                    month: 'long',
                    year: 'numeric',
                  })}
                </span>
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
              {/* Before/After Interactive Comparison */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <h2 className="text-lg font-heading font-bold text-navy-950 uppercase tracking-wide">
                  Before & After Bare-Metal Remediation Proof
                </h2>
                <BeforeAfterSlider
                  beforeImage={project.beforeImage}
                  afterImage={project.afterImage}
                  title="Drag slider horizontally to inspect internal wall cleanliness"
                />
              </div>

              {/* Scope of Work & Narrative */}
              <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <h3 className="text-xl font-heading font-bold text-navy-950">
                  Project Scope & Field Narrative
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line">
                  {project.description}
                </p>

                <div className="mt-4 pt-4 border-t border-slate-100">
                  <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-slate-400 mb-2">
                    Scope Summary
                  </h4>
                  <p className="text-slate-700 text-sm font-medium">
                    {project.projectScope}
                  </p>
                </div>
              </div>

              {/* Technical Results Measured */}
              {project.results && project.results.length > 0 && (
                <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
                  <h3 className="text-xl font-heading font-bold text-navy-950 mb-4 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                    Verified Technical Results & Client Outcomes
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {project.results.map((res, i) => (
                      <div
                        key={i}
                        className="bg-emerald-50/50 border border-emerald-100 p-3.5 rounded-xl flex items-start gap-2.5 text-xs text-slate-700"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{res}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar Specifications */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-navy-900 text-white p-6 rounded-2xl border border-navy-700 shadow-xl space-y-4">
                <h3 className="text-base font-heading font-bold text-white uppercase tracking-wider border-b border-navy-800 pb-3 flex items-center gap-2">
                  <Wrench className="w-4 h-4 text-safety-400" /> Engineering Specifications
                </h3>

                <div className="space-y-3 text-xs">
                  <div>
                    <div className="text-slate-400">Facility Type</div>
                    <div className="font-bold text-white mt-0.5">{project.facilityType}</div>
                  </div>
                  <div>
                    <div className="text-slate-400">Location</div>
                    <div className="font-bold text-white mt-0.5">{project.location}</div>
                  </div>
                  {project.ductSpecifications?.ductSize && (
                    <div>
                      <div className="text-slate-400">Duct Size & Material</div>
                      <div className="font-bold text-white mt-0.5">{project.ductSpecifications.ductSize}</div>
                    </div>
                  )}
                  {project.ductSpecifications?.lengthCleaned && (
                    <div>
                      <div className="text-slate-400">Length Cleaned</div>
                      <div className="font-bold text-white mt-0.5">{project.ductSpecifications.lengthCleaned}</div>
                    </div>
                  )}
                  {project.ductSpecifications?.contaminationLevel && (
                    <div>
                      <div className="text-slate-400">Pre-Remediation Hazard Level</div>
                      <div className="font-bold text-safety-400 mt-0.5">{project.ductSpecifications.contaminationLevel}</div>
                    </div>
                  )}
                  {project.ductSpecifications?.roboticPlatformUsed && (
                    <div>
                      <div className="text-slate-400">Remediation Equipment Deployed</div>
                      <div className="font-bold text-blue-400 mt-0.5">{project.ductSpecifications.roboticPlatformUsed}</div>
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-navy-800">
                  <button
                    onClick={() => openInspectionModal(project.serviceCategory)}
                    className="w-full bg-safety-500 hover:bg-safety-600 text-white font-bold text-xs uppercase tracking-wider py-3.5 rounded-xl shadow-lg transition"
                  >
                    Request Similar Facility Audit
                  </button>
                </div>
              </div>

              {/* Direct Call Box */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 text-center space-y-2">
                <div className="text-xs text-slate-500">Need immediate technical assessment?</div>
                <a
                  href={`tel:${cleanPhone}`}
                  className="inline-flex items-center gap-2 text-navy-950 font-bold text-base hover:text-safety-600 transition"
                >
                  <Phone className="w-4 h-4 text-safety-500" />
                  {settings.primaryPhone || '+91 88969 21318'}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ProjectDetailPage;
