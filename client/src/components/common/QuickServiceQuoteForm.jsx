import React, { useState } from 'react';
import { CheckCircle2, Loader2, Send } from 'lucide-react';
import { submitLeadEverywhere } from '../../services/supabaseLeadService';

const QuickServiceQuoteForm = ({ serviceName = 'Duct Cleaning Service' }) => {
  const [form, setForm] = useState({
    fullName: '',
    mobileNumber: '',
    city: '',
    facilityType: 'Commercial Office / IT Park',
  });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const enquiryId = 'RDC-' + Math.floor(100000 + Math.random() * 900000);
    try {
      await submitLeadEverywhere({
        enquiryId,
        fullName: form.fullName,
        mobileNumber: form.mobileNumber,
        city: form.city,
        facilityType: form.facilityType,
        serviceRequired: serviceName,
        source: `Service Page Quick Quote (${serviceName})`,
      });
    } catch (_) {}
    setDone(enquiryId);
    setForm({ fullName: '', mobileNumber: '', city: '', facilityType: 'Commercial Office / IT Park' });
    setLoading(false);
  };

  if (done) {
    return (
      <div className="bg-emerald-950/80 border border-emerald-500/40 rounded-2xl p-6 text-center space-y-2 max-w-2xl mx-auto">
        <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
        <h3 className="text-lg font-heading font-bold text-white">Quote Request Received!</h3>
        <p className="text-xs text-emerald-200">
          Ref: <span className="font-mono font-bold">{done}</span> — Our engineering desk will call you shortly.
        </p>
        <button
          type="button"
          onClick={() => setDone(null)}
          className="text-xs font-bold text-emerald-300 underline pt-1 cursor-pointer"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-slate-800/90 border border-slate-700 rounded-2xl p-5 sm:p-6 max-w-3xl mx-auto text-left space-y-4"
    >
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-sm font-heading font-bold text-white uppercase tracking-wider">
          Online Air Duct Cleaning Quote — {serviceName} (4-Field Instant Request)
        </h3>
        <span className="text-[11px] font-semibold text-emerald-400">Reply within 2 hrs</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <input
          type="text"
          required
          placeholder="Your Name *"
          value={form.fullName}
          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
          className="bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-rose-500"
        />
        <input
          type="tel"
          required
          placeholder="Phone Number *"
          value={form.mobileNumber}
          onChange={(e) => setForm({ ...form, mobileNumber: e.target.value })}
          className="bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-rose-500"
        />
        <input
          type="text"
          required
          placeholder="City *"
          value={form.city}
          onChange={(e) => setForm({ ...form, city: e.target.value })}
          className="bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-rose-500"
        />
        <select
          value={form.facilityType}
          onChange={(e) => setForm({ ...form, facilityType: e.target.value })}
          className="bg-slate-900 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-rose-500"
        >
          <option value="Commercial Office / IT Park">Office / IT Park</option>
          <option value="Hospital / Healthcare">Hospital / Healthcare</option>
          <option value="Hotel / Restaurant Kitchen">Hotel / Restaurant</option>
          <option value="Factory / Industrial Plant">Factory / Industrial</option>
          <option value="Mall / Residential Complex">Mall / Residential</option>
        </select>
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center gap-2 bg-rose-600 hover:bg-rose-500 disabled:opacity-60 text-white font-bold text-xs uppercase tracking-wider px-6 py-2.5 rounded-xl transition cursor-pointer"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
          <span>{loading ? 'Sending...' : 'Get Free Quote'}</span>
        </button>
      </div>
    </form>
  );
};

export default QuickServiceQuoteForm;
