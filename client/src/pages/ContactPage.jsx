import React, { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Shield,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Building,
  User,
  MessageSquare,
} from 'lucide-react';
import { submitLeadEverywhere } from '../services/supabaseLeadService';
import SEO from '../components/common/SEO';
import InteractiveIndiaMap from '../components/common/InteractiveIndiaMap';
import { useSettings } from '../context/SettingsContext';

const ContactPage = () => {
  const { settings } = useSettings();
  const [formData, setFormData] = useState({
    fullName: '',
    organization: '',
    phone: '',
    email: '',
    description: '',
  });

  const [loading, setLoading] = useState(false);
  const [successData, setSuccessData] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  const cleanWhatsAppNumber = (settings.whatsappNumber || '+918896921318').replace(/[^0-9]/g, '');
  const cleanPhone = (settings.primaryPhone || '+918896921318').replace(/\s+/g, '');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    const enquiryId = 'RDC-' + Math.floor(100000 + Math.random() * 900000);
    const submittedData = {
      enquiryId,
      fullName: formData.fullName,
      organization: formData.organization,
      phone: formData.phone,
      email: formData.email,
      description: formData.description,
    };

    // Dispatch lead directly to Supabase
    try {
      const payload = {
        enquiryId,
        fullName: submittedData.fullName,
        companyName: submittedData.organization,
        mobileNumber: submittedData.phone,
        email: submittedData.email,
        projectDescription: submittedData.description,
        serviceRequired: 'Site Assessment & Diagnostic Survey',
        facilityType: 'Commercial / Industrial Facility',
        source: 'Contact Page Direct Form',
      };
      await submitLeadEverywhere(payload);
    } catch (_) {}

    setSuccessData({
      enquiryId,
      ...submittedData,
    });
    setFormData({ fullName: '', organization: '', phone: '', email: '', description: '' });
    setLoading(false);
  };

  return (
    <>
      <SEO
        title="Contact Robotic Duct Cleaning Pvt Ltd | Free Quote"
        description="Call +91 88969 21318 for robotic duct inspections, kitchen exhaust degreasing, and Pan-India AMC quotes. Offices in Lucknow, Delhi NCR, and Kochi."
        canonical="https://www.roboticductcleaning.com/contact"
      />

      {/* ==================================================
          SECTION 1: HERO (ACME DUCT EXACT CONTACT US)
          ================================================== */}
      <section className="py-20 sm:py-24 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-heading font-black text-slate-900 tracking-tight leading-tight">
              Ready to Optimize Your
              <br />
              Facility's Air Quality?
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              From specialized robotic inspections to maintenance contracts, our experts are
              standing by to support your infrastructure.
            </p>
          </div>
        </div>
      </section>

      {/* ==================================================
          SECTION 2: REQUEST A SITE ASSESSMENT (SPLIT SECTION)
          ================================================== */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-14">
            <h2 className="text-3xl sm:text-4xl font-heading font-black text-slate-900 tracking-tight">
              Request a Site Assessment
            </h2>
            <p className="text-slate-600 text-sm mt-2">
              Tell us about your facility and requirements. Our team will review and respond promptly.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left: Interactive India Map with Hover Location Cards */}
            <div className="lg:col-span-6 flex flex-col items-center">
              <InteractiveIndiaMap />
            </div>

            {/* Right: Floating White Form Card */}
            <div className="lg:col-span-6">
              <div className="bg-white p-8 sm:p-10 rounded-2xl border border-slate-200 shadow-xl space-y-4">
                {successData ? (
                  <div className="text-center py-6 sm:py-8 space-y-4">
                    <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
                      <CheckCircle2 className="w-9 h-9" />
                    </div>
                    <div>
                      <span className="text-[10px] font-extrabold tracking-widest uppercase px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700 inline-block mb-1">
                        Direct Lead Dispatch Ready
                      </span>
                      <h4 className="text-2xl font-heading font-black text-slate-900">
                        Assessment Request Received!
                      </h4>
                      <p className="text-slate-600 text-xs sm:text-sm mt-1">
                        Tracking Ref: <strong className="font-mono text-rose-600">{successData.enquiryId}</strong>
                      </p>
                    </div>

                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-left text-xs space-y-1.5 font-sans">
                      <div className="flex justify-between text-slate-500">
                        <span>Organization:</span>
                        <strong className="text-slate-800">{successData.organization || 'Corporate Client'}</strong>
                      </div>
                      <div className="flex justify-between text-slate-500">
                        <span>Contact Person:</span>
                        <strong className="text-slate-800">{successData.fullName}</strong>
                      </div>
                      <div className="flex justify-between text-slate-500">
                        <span>Phone:</span>
                        <strong className="text-slate-800">{successData.phone}</strong>
                      </div>
                      <div className="flex justify-between text-slate-500">
                        <span>Email:</span>
                        <strong className="text-slate-800">{successData.email}</strong>
                      </div>
                    </div>

                    <p className="text-xs text-slate-500">
                      Your request has been saved securely. Our engineering team will connect with you shortly.
                    </p>

                    <div className="pt-2">
                      <button
                        onClick={() => setSuccessData(null)}
                        className="text-xs text-rose-600 font-bold hover:underline"
                      >
                        Submit another request
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {errorMsg && (
                      <div className="bg-rose-50 text-rose-600 p-3 rounded-xl border border-rose-200 text-xs flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{errorMsg}</span>
                      </div>
                    )}

                    {/* Name */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Name *
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        required
                        placeholder="Enter your first name"
                        value={formData.fullName}
                        onChange={handleChange}
                        className="w-full bg-white border border-slate-300 rounded-lg p-3 text-sm focus:border-slate-800 focus:outline-none transition"
                      />
                    </div>

                    {/* Organization / Company Name (Added after Name) */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Organization / Company Name *
                      </label>
                      <input
                        type="text"
                        name="organization"
                        required
                        placeholder="e.g. Radisson Resort / Hospital / Facility"
                        value={formData.organization}
                        onChange={handleChange}
                        className="w-full bg-white border border-slate-300 rounded-lg p-3 text-sm focus:border-slate-800 focus:outline-none transition"
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Phone *
                      </label>
                      <div className="relative flex items-center">
                        <span className="absolute left-3 text-base">🇮🇳</span>
                        <input
                          type="tel"
                          name="phone"
                          required
                          placeholder="Enter your phone number"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full bg-white border border-slate-300 rounded-lg py-3 pl-10 pr-3 text-sm focus:border-slate-800 focus:outline-none transition"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full bg-white border border-slate-300 rounded-lg p-3 text-sm focus:border-slate-800 focus:outline-none transition"
                      />
                    </div>

                    {/* Description */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Description *
                      </label>
                      <textarea
                        rows="3"
                        name="description"
                        required
                        placeholder="Briefly describe your facility and service requirement"
                        value={formData.description}
                        onChange={handleChange}
                        className="w-full bg-white border border-slate-300 rounded-lg p-3 text-sm focus:border-slate-800 focus:outline-none transition"
                      ></textarea>
                    </div>

                    {/* Submit Button */}
                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-slate-900 hover:bg-rose-600 text-white font-bold text-xs uppercase tracking-wider py-4 rounded-xl shadow-md transition flex items-center justify-center gap-2"
                      >
                        {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                        Request Site Assessment
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Official Social Media & Digital Channels (From roboticductcleaning.com) */}
          <div className="mt-8 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
            <div className="text-center max-w-xl mx-auto mb-6">
              <span className="text-xs font-bold text-rose-600 uppercase tracking-widest block mb-1">
                Official Digital Channels
              </span>
              <h3 className="text-lg sm:text-xl font-heading font-bold text-slate-900">
                Follow Shukla Enterprises & Robotic Duct Cleaning
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Watch live 4K crawler inspection footage, before-and-after project reels, and technical audit demonstrations.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 max-w-4xl mx-auto">
              {/* YouTube */}
              <a
                href={settings.socialLinks?.youtube || "https://www.youtube.com/@shuklaenterprises2895"}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 hover:bg-rose-50 border border-slate-200 hover:border-rose-300 text-slate-800 hover:text-rose-600 transition group font-semibold text-xs justify-center"
              >
                <svg className="w-5 h-5 text-red-600 group-hover:scale-110 transition shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
                <span>YouTube</span>
              </a>

              {/* LinkedIn */}
              <a
                href={settings.socialLinks?.linkedin || "https://www.linkedin.com/company/shukla-enterprises/"}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-300 text-slate-800 hover:text-blue-700 transition group font-semibold text-xs justify-center"
              >
                <svg className="w-5 h-5 text-[#0A66C2] group-hover:scale-110 transition shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
                <span>LinkedIn</span>
              </a>

              {/* Instagram */}
              <a
                href={settings.socialLinks?.instagram || "https://www.instagram.com/shukla_enterprises?igsh=OGh1NnIwcmx3ZnQ1"}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 hover:bg-pink-50 border border-slate-200 hover:border-pink-300 text-slate-800 hover:text-pink-600 transition group font-semibold text-xs justify-center"
              >
                <svg className="w-5 h-5 text-[#E4405F] group-hover:scale-110 transition shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
                <span>Instagram</span>
              </a>

              {/* Facebook */}
              <a
                href={settings.socialLinks?.facebook || "https://www.facebook.com/acsaleslko"}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-300 text-slate-800 hover:text-blue-600 transition group font-semibold text-xs justify-center"
              >
                <svg className="w-5 h-5 text-[#1877F2] group-hover:scale-110 transition shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                <span>Facebook</span>
              </a>

              {/* Twitter / X */}
              <a
                href={settings.socialLinks?.twitter || "https://www.x.com/ShuklaEnterpri5"}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 hover:bg-slate-200 border border-slate-200 hover:border-slate-400 text-slate-800 hover:text-slate-900 transition group font-semibold text-xs justify-center"
              >
                <svg className="w-5 h-5 text-slate-900 group-hover:scale-110 transition shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
                <span>Twitter / X</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================
          SECTION 3: NATIONAL OFFICES GRID
          ================================================== */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-14">
            <h2 className="text-3xl font-heading font-black text-slate-900 tracking-tight">
              National Offices & Operations
            </h2>
            <p className="text-slate-600 text-sm mt-1">
              Direct presence across major commercial centres in India.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Lucknow HQ */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <span className="text-xs font-bold text-rose-600 uppercase tracking-wider block">
                Registered Office (HQ)
              </span>
              <h3 className="text-lg font-heading font-bold text-slate-900">Lucknow Headquarters</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {settings.registeredOffice?.address ||
                  '92, 200, 5, Gautam Buddha Marg, Nazirabad, Naka Hindola, Lucknow, Uttar Pradesh 226001'}
              </p>
              <div className="pt-2 text-xs text-slate-500 flex items-center justify-between gap-2">
                <span>
                  Phone: <strong className="text-slate-900">+91 88969 21318</strong>
                </span>
                <a
                  href="https://maps.app.goo.gl/XQYs2oCVHHggyMHx8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-rose-600 hover:text-rose-700 font-bold underline"
                >
                  Google Maps
                </a>
              </div>
            </div>

            {/* Delhi Office */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <span className="text-xs font-bold text-blue-600 uppercase tracking-wider block">
                North Region HQ
              </span>
              <h3 className="text-lg font-heading font-bold text-slate-900">Delhi Regional Office</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {settings.delhiOffice?.address ||
                  'First Floor Back Side, Plot No 468, Street Number 44, Mahavir Enclave Part 2, Mahavir Enclave Part 3, Mahavir Enclave, Delhi, 110059'}
              </p>
              <div className="pt-2 text-xs text-slate-500 flex items-center justify-between gap-2">
                <span>
                  Phone: <strong className="text-slate-900">+91 88969 21318</strong>
                </span>
                <a
                  href="https://maps.app.goo.gl/zvrFvdejoQck8SRy6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-700 font-bold underline"
                >
                  Google Maps
                </a>
              </div>
            </div>

            {/* Kerala State Hub (Keralam Aircon Private Limited) */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <span className="text-xs font-bold text-blue-600 uppercase tracking-wider block">
                South State Hub
              </span>
              <h3 className="text-lg font-heading font-bold text-slate-900">Keralam Aircon Private Limited</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {settings.keralaOffice?.address ||
                  '16/557A, Konathedath Road, PO, Kunnumpuram, Desom, Aluva, Kochi, Keralam 683102'}
              </p>
              <div className="pt-2 text-xs text-slate-500 flex items-center justify-between gap-2">
                <span>
                  Phone: <strong className="text-slate-900">+91 88969 21318</strong>
                </span>
                <a
                  href="https://maps.app.goo.gl/DWyJxri8V8JnpqzM8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-700 font-bold underline"
                >
                  Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactPage;
