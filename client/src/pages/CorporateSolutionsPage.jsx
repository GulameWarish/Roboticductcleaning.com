import React, { useState } from 'react';
import {
  Shield,
  Building,
  CheckCircle2,
  Clock,
  Award,
  Phone,
  FileCheck,
  ArrowRight,
} from 'lucide-react';
import { useModal } from '../context/ModalContext';
import { submitLeadEverywhere } from '../services/supabaseLeadService';
import SEO from '../components/common/SEO';

const CorporateSolutionsPage = () => {
  const { openInspectionModal, openBrochureModal } = useModal();
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    mobileNumber: '',
    email: '',
    city: 'New Delhi',
    facilityType: 'Corporate Offices',
    projectSize: 'Multi-Location Annual AMC',
    projectDescription: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const enquiryId = 'RDC-AMC-' + Math.floor(100000 + Math.random() * 900000);
    const payload = {
      ...formData,
      enquiryId,
      serviceRequired: 'Corporate Enterprise AMC Contract',
      source: 'Corporate Solutions Dedicated Portal',
    };

    // Dispatch lead directly to Supabase
    try {
      await submitLeadEverywhere(payload);
    } catch (err) {
      console.error(err);
    }

    setSubmitted(true);
    setLoading(false);
  };

  return (
    <>
      <SEO
        title="Enterprise Air Duct Cleaning & AMC India | RDC"
        description="Enterprise air duct cleaning and Pan-India AMCs for hotel chains, hospital networks and IT parks. Standardized SLAs & night-shift service: +91 88969 21318."
        canonical="https://www.roboticductcleaning.com/corporate-solutions"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'Enterprise Air Duct Cleaning & Corporate AMC Solutions',
          provider: {
            '@type': 'Organization',
            name: 'Shukla Enterprises',
            url: 'https://www.roboticductcleaning.com',
          },
          areaServed: 'India',
        }}
      />

      {/* Header */}
      <section className="bg-navy-950 text-white py-16 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold text-safety-400 uppercase tracking-widest">
              Enterprise Partnerships & AMCs
            </span>
            <h1 className="text-3xl sm:text-5xl font-heading font-extrabold text-white tracking-tight">
              Enterprise Air Duct Cleaning &amp; Corporate AMC Solutions
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Standardized nationwide Service Level Agreements (SLAs), multi-location commercial duct cleaning services, and 24x7 night-shift rapid mobilization for India's largest facility management enterprises.
            </p>
          </div>
        </div>
      </section>

      {/* Key Corporate Advantages */}
      <section className="py-16 bg-white text-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl font-heading font-extrabold text-navy-950">
              Why Corporate Chains Partner With Us
            </h2>
            <p className="text-slate-600 text-sm mt-2">
              Managing duct hygiene across 10, 20, or 50 outlets requires a dependable engineering partner with nationwide coverage and standardized SOPs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200">
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center mb-4">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-navy-950 text-lg mb-2">
                Unified Pan-India SLA
              </h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                One single contract, standardized service specifications, and uniform billing across all your outlets in Delhi, Mumbai, Bengaluru, Hyderabad, and Pune.
              </p>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200">
              <div className="w-12 h-12 rounded-xl bg-safety-100 text-safety-600 flex items-center justify-center mb-4">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-navy-950 text-lg mb-2">
                Zero Daytime Interruption
              </h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                100% of our commercial kitchen exhaust and office duct operations are performed overnight (1:00 AM – 6:00 AM) or during weekend facility shutdowns.
              </p>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-4">
                <FileCheck className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-navy-950 text-lg mb-2">
                Digital Audit Vault
              </h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                Centralized access to timestamped before-and-after video recordings, airflow CFM certificates, and NFPA 96 stickers for insurance and health audits.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SLA Benchmarks */}
      <section className="py-16 bg-navy-900 text-white border-y border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold text-safety-400 uppercase tracking-widest">
              Service Guarantees
            </span>
            <h2 className="text-3xl font-heading font-extrabold text-white mt-1">
              Enterprise SLA Performance Benchmarks
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="bg-navy-950 p-6 rounded-2xl border border-navy-800">
              <div className="text-3xl font-heading font-black text-safety-400">&lt; 4 Hours</div>
              <div className="text-xs text-slate-300 mt-2 font-medium">Emergency Response SLA</div>
            </div>
            <div className="bg-navy-950 p-6 rounded-2xl border border-navy-800">
              <div className="text-3xl font-heading font-black text-white">100%</div>
              <div className="text-xs text-slate-300 mt-2 font-medium">Bare-Metal Cleanliness Proof</div>
            </div>
            <div className="bg-navy-950 p-6 rounded-2xl border border-navy-800">
              <div className="text-3xl font-heading font-black text-safety-400">18+ Cities</div>
              <div className="text-xs text-slate-300 mt-2 font-medium">Simultaneous Deployment</div>
            </div>
            <div className="bg-navy-950 p-6 rounded-2xl border border-navy-800">
              <div className="text-3xl font-heading font-black text-white">0% Penalties</div>
              <div className="text-xs text-slate-300 mt-2 font-medium">Zero Fire Audit Failure Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Corporate Quotation Form */}
      <section className="py-20 bg-slate-100 text-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-8 sm:p-12">
            <div className="text-center mb-8">
              <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-navy-950">
                Request an Enterprise Corporate Proposal
              </h2>
              <p className="text-slate-600 text-xs sm:text-sm mt-1">
                Our Director of Enterprise Operations will contact you with a customized SLA proposal and volume rate card.
              </p>
            </div>

            {submitted ? (
              <div className="text-center py-8 space-y-3">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold text-navy-950">Proposal Request Received</h3>
                <p className="text-slate-600 text-sm max-w-md mx-auto">
                  Thank you. Our enterprise account executive has been assigned to your facility portfolio.
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-xs font-bold text-safety-600 underline"
                  >
                    Submit another enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alok Singhania"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 text-slate-900 text-sm rounded-lg p-2.5 focus:border-safety-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Company / Facility Brand *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Radisson Hotels / Rebel Foods"
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 text-slate-900 text-sm rounded-lg p-2.5 focus:border-safety-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Direct Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98XXX XXXXX"
                      value={formData.mobileNumber}
                      onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 text-slate-900 text-sm rounded-lg p-2.5 focus:border-safety-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Corporate Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="name@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 text-slate-900 text-sm rounded-lg p-2.5 focus:border-safety-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Primary Operating City *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Pan India / Delhi NCR"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 text-slate-900 text-sm rounded-lg p-2.5 focus:border-safety-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Facility Industry Vertical
                    </label>
                    <select
                      value={formData.facilityType}
                      onChange={(e) => setFormData({ ...formData, facilityType: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 text-slate-900 text-sm rounded-lg p-2.5 focus:border-safety-500 focus:outline-none"
                    >
                      <option value="Hotels and Resorts">Hotels & Luxury Resorts</option>
                      <option value="Hospitals">Hospitals & Healthcare Networks</option>
                      <option value="Restaurants and Cloud Kitchens">Restaurants & Cloud Kitchens</option>
                      <option value="Corporate Offices">Corporate Real Estate & Tech Parks</option>
                      <option value="Factories">Industrial & Manufacturing Plants</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Portfolio Details / Estimated Locations & Requirements *
                  </label>
                  <textarea
                    required
                    rows={3}
                    placeholder="e.g. We have 14 restaurants in Mumbai and Delhi requiring quarterly kitchen exhaust cleaning under a consolidated AMC contract."
                    value={formData.projectDescription}
                    onChange={(e) => setFormData({ ...formData, projectDescription: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 text-slate-900 text-sm rounded-lg p-2.5 focus:border-safety-500 focus:outline-none"
                  ></textarea>
                </div>

                <div className="pt-2 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={openBrochureModal}
                    className="text-xs text-navy-950 font-bold underline"
                  >
                    View Capability Brochure
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="bg-navy-900 hover:bg-navy-850 text-white font-bold text-xs uppercase tracking-wider px-8 py-3.5 rounded-xl shadow-lg transition"
                  >
                    {loading ? 'Submitting...' : 'Request Enterprise AMC Proposal'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default CorporateSolutionsPage;
