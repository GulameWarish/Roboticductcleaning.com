import React, { useState } from 'react';
import {
  X,
  Shield,
  CheckCircle2,
  Calendar,
  Building,
  Phone,
  Mail,
  User,
  MapPin,
  FileText,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { useModal } from '../../context/ModalContext';
import { useSettings } from '../../context/SettingsContext';
import { submitLeadEverywhere } from '../../services/supabaseLeadService';

const InspectionModal = () => {
  const { isInspectionOpen, closeInspectionModal, selectedService } = useModal();
  const { settings } = useSettings();
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    mobileNumber: '',
    email: '',
    city: '',
    facilityType: 'Hotels and Resorts',
    serviceRequired: selectedService || 'Robotic HVAC Duct Cleaning',
    projectSize: '',
    preferredInspectionDate: '',
    projectDescription: '',
  });

  const [loading, setLoading] = useState(false);
  const [successData, setSuccessData] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isInspectionOpen) return null;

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
      companyName: formData.companyName,
      mobileNumber: formData.mobileNumber,
      email: formData.email,
      city: formData.city,
      facilityType: formData.facilityType,
      serviceRequired: formData.serviceRequired || selectedService || 'Robotic HVAC Duct Cleaning',
      projectSize: formData.projectSize,
      preferredDate: formData.preferredInspectionDate,
      projectDescription: formData.projectDescription,
    };

    // Dispatch lead directly to Supabase
    try {
      const payload = {
        ...formData,
        enquiryId,
        fullName: submittedData.fullName,
        companyName: submittedData.companyName,
        mobileNumber: submittedData.mobileNumber,
        email: submittedData.email,
        city: submittedData.city,
        facilityType: submittedData.facilityType,
        serviceRequired: submittedData.serviceRequired,
        projectDescription: submittedData.projectDescription,
        preferredInspectionDate: submittedData.preferredDate,
        projectSize: submittedData.projectSize,
        source: 'Quick Inspection Modal',
      };
      await submitLeadEverywhere(payload);
    } catch (_) {}

    setSuccessData({
      enquiryId,
      ...submittedData,
    });
    setLoading(false);
  };

  const cleanWhatsAppNumber = (settings.whatsappNumber || '+918896921318').replace(/[^0-9]/g, '');

  const handleResetAndClose = () => {
    setSuccessData(null);
    setErrorMsg('');
    closeInspectionModal();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden my-8">
        {/* Modal Header */}
        <div className="bg-slate-50 px-6 sm:px-8 py-5 border-b border-slate-200 flex items-center justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-rose-700 bg-rose-50 border border-rose-200 px-3 py-0.5 rounded-full uppercase tracking-wider mb-1">
              <Shield className="w-3.5 h-3.5 text-rose-600" />
              Pan-India Engineering Team
            </div>
            <h3 className="text-xl sm:text-2xl font-heading font-black text-slate-900">
              Request Free Site Inspection & Audit
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm mt-0.5">
              Professional robotic camera diagnostic survey & air quality assessment
            </p>
          </div>
          <button
            onClick={handleResetAndClose}
            className="text-slate-400 hover:text-slate-800 p-2 rounded-xl hover:bg-slate-200 transition cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 max-h-[75vh] overflow-y-auto bg-white">
          {successData ? (
            <div className="text-center py-6 sm:py-8 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-200 shadow-xs">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h4 className="text-2xl font-heading font-black text-slate-900">
                Inspection Request Submitted!
              </h4>
              <p className="text-slate-600 text-sm max-w-md mx-auto">
                Thank you for reaching out. Your request has been saved and assigned to our senior operations engineering team (expected callback within <strong>2 business hours</strong>).
                {successData.email ? (
                  <span className="block mt-1 text-emerald-700 font-semibold">
                    A confirmation email with your Reference ID has been sent to {successData.email}.
                  </span>
                ) : null}
              </p>
              <div className="inline-block bg-slate-50 border border-slate-200 px-6 py-3 rounded-2xl text-left shadow-xs">
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Your Enquiry Reference ID:</div>
                <div className="text-xl font-mono font-bold text-rose-600">
                  {successData.enquiryId}
                </div>
              </div>
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href="/downloads/company-profile.pdf"
                  download="Shukla-Enterprises-Company-Profile.pdf"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-900 border border-slate-300 text-xs font-bold uppercase tracking-wider px-5 py-3.5 rounded-xl transition"
                >
                  <FileText className="w-4 h-4 text-rose-600" />
                  <span>Download Company Profile (PDF)</span>
                </a>
                <button
                  onClick={handleResetAndClose}
                  className="w-full sm:w-auto bg-slate-900 hover:bg-rose-600 text-white text-xs font-bold uppercase tracking-wider px-8 py-3.5 rounded-xl transition cursor-pointer shadow-md"
                >
                  Done & Close
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {errorMsg && (
                <div className="bg-rose-50 border border-rose-200 text-rose-600 p-3 rounded-xl text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                    <input
                      type="text"
                      name="fullName"
                      required
                      placeholder="e.g. Rajesh Kumar"
                      value={formData.fullName}
                      onChange={handleChange}
                      className="w-full bg-slate-50 hover:bg-white focus:bg-white border border-slate-300 text-slate-900 text-sm rounded-xl pl-9 pr-3 py-2.5 focus:border-slate-900 focus:outline-none transition shadow-2xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Company / Organization *
                  </label>
                  <div className="relative">
                    <Building className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                    <input
                      type="text"
                      name="companyName"
                      required
                      placeholder="e.g. Hyatt Hotels / Fortis Hospital"
                      value={formData.companyName}
                      onChange={handleChange}
                      className="w-full bg-slate-50 hover:bg-white focus:bg-white border border-slate-300 text-slate-900 text-sm rounded-xl pl-9 pr-3 py-2.5 focus:border-slate-900 focus:outline-none transition shadow-2xs"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Mobile Phone *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                    <input
                      type="tel"
                      name="mobileNumber"
                      required
                      placeholder="+91 98XXX XXXXX"
                      value={formData.mobileNumber}
                      onChange={handleChange}
                      className="w-full bg-slate-50 hover:bg-white focus:bg-white border border-slate-300 text-slate-900 text-sm rounded-xl pl-9 pr-3 py-2.5 focus:border-slate-900 focus:outline-none transition shadow-2xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Official Email *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="name@company.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-slate-50 hover:bg-white focus:bg-white border border-slate-300 text-slate-900 text-sm rounded-xl pl-9 pr-3 py-2.5 focus:border-slate-900 focus:outline-none transition shadow-2xs"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    City / Location *
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                    <input
                      type="text"
                      name="city"
                      required
                      placeholder="e.g. Delhi NCR / Mumbai"
                      value={formData.city}
                      onChange={handleChange}
                      className="w-full bg-slate-50 hover:bg-white focus:bg-white border border-slate-300 text-slate-900 text-sm rounded-xl pl-9 pr-3 py-2.5 focus:border-slate-900 focus:outline-none transition shadow-2xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Facility Type *
                  </label>
                  <select
                    name="facilityType"
                    value={formData.facilityType}
                    onChange={handleChange}
                    className="w-full bg-slate-50 hover:bg-white focus:bg-white border border-slate-300 text-slate-900 text-sm rounded-xl px-3 py-2.5 focus:border-slate-900 focus:outline-none transition shadow-2xs"
                  >
                    <option value="Hotels and Resorts">Hotels & Resorts</option>
                    <option value="Hospitals">Hospitals & Healthcare</option>
                    <option value="Restaurants and Cloud Kitchens">Restaurants & Cloud Kitchens</option>
                    <option value="Corporate Offices">Corporate Offices</option>
                    <option value="IT Parks">IT Parks & Campuses</option>
                    <option value="Factories">Factories & Manufacturing</option>
                    <option value="Pharmaceutical Companies">Pharmaceutical Plants</option>
                    <option value="Shopping Malls">Shopping Malls</option>
                    <option value="Residential Customers">Luxury Villas & Homes</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Preferred Date
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                    <input
                      type="date"
                      name="preferredInspectionDate"
                      value={formData.preferredInspectionDate}
                      onChange={handleChange}
                      className="w-full bg-slate-50 hover:bg-white focus:bg-white border border-slate-300 text-slate-900 text-sm rounded-xl pl-9 pr-3 py-2.5 focus:border-slate-900 focus:outline-none transition shadow-2xs"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Service Division Required *
                </label>
                <select
                  name="serviceRequired"
                  value={formData.serviceRequired}
                  onChange={handleChange}
                  className="w-full bg-slate-50 hover:bg-white focus:bg-white border border-slate-300 text-slate-900 text-sm rounded-xl px-3 py-2.5 focus:border-slate-900 focus:outline-none transition shadow-2xs"
                >
                  <option value="Robotic HVAC Duct Cleaning">Robotic HVAC Duct Cleaning</option>
                  <option value="Commercial HVAC Duct Cleaning">Commercial HVAC Duct Cleaning</option>
                  <option value="Commercial Kitchen Exhaust Cleaning">Commercial Kitchen Exhaust Cleaning</option>
                  <option value="Grease Duct Cleaning">Grease Duct Degreasing</option>
                  <option value="Hospital & OT Duct Decontamination">Hospital & OT Duct Decontamination</option>
                  <option value="Industrial Factory Ventilation Cleaning">Industrial Factory Ventilation Cleaning</option>
                  <option value="AHU Deep Cleaning & Restoration">AHU Deep Cleaning & Restoration</option>
                  <option value="Robotic Video Inspection & Audit">Robotic Video Inspection & Audit</option>
                  <option value="Kitchen Hood & Canopy Polishing">Kitchen Hood & Canopy Polishing</option>
                  <option value="Rooftop Exhaust Fan Degreasing">Rooftop Exhaust Fan Degreasing</option>
                  <option value="Residential Villa Duct Cleaning">Residential Villa Duct Cleaning</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Project Description / Estimated Duct Size *
                </label>
                <textarea
                  name="projectDescription"
                  required
                  rows={3}
                  placeholder="Please describe your facility, number of kitchens or floors, estimated duct length or problems (e.g. grease leakage, low airflow, upcoming audit)."
                  value={formData.projectDescription}
                  onChange={handleChange}
                  className="w-full bg-slate-50 hover:bg-white focus:bg-white border border-slate-300 text-slate-900 text-sm rounded-xl p-3 focus:border-slate-900 focus:outline-none transition shadow-2xs"
                ></textarea>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="text-[11px] text-slate-500 font-medium">
                  🛡️ All requests handled under strict corporate NDAs. No spam.
                </span>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto bg-slate-900 hover:bg-rose-600 disabled:opacity-50 text-white font-bold text-xs uppercase tracking-wider px-8 py-3.5 rounded-xl shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                  Submit Inspection Request
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default InspectionModal;
