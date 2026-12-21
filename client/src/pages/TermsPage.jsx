import React from 'react';
import { Link } from 'react-router-dom';
import SEO, { buildBreadcrumbSchema } from '../components/common/SEO';

const TermsPage = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-16">
      <SEO
        title="Terms & Conditions | Robotic Duct Cleaning Private Limited"
        description="Terms and conditions for HVAC, robotic duct cleaning, and kitchen exhaust degreasing services by Robotic Duct Cleaning Private Limited."
        canonical="https://www.roboticductcleaning.com/terms-and-conditions"
        schema={buildBreadcrumbSchema([
          { name: 'Home', url: 'https://www.roboticductcleaning.com/' },
          { name: 'Terms & Conditions', url: 'https://www.roboticductcleaning.com/terms-and-conditions' },
        ])}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 shadow-sm space-y-6">
          <div className="text-xs font-bold uppercase tracking-widest text-rose-600">
            Service Terms
          </div>
          <h1 className="text-3xl sm:text-4xl font-heading font-black text-slate-900">
            Terms &amp; Conditions
          </h1>
          <p className="text-sm text-slate-500">
            Last Updated: December 14, 2026 | Robotic Duct Cleaning Private Limited (Shukla Enterprises) | GSTIN: 09BUBPS4962H1Z7
          </p>

          <section className="space-y-3 text-sm text-slate-700 leading-relaxed">
            <h2 className="text-lg font-heading font-bold text-slate-900">1. Site Survey &amp; Quotations</h2>
            <p>
              All quotations are issued based on physical site inspection, duct dimensions, contamination level,
              and accessibility. Final commercial terms are governed by the signed work order or AMC contract.
            </p>
          </section>

          <section className="space-y-3 text-sm text-slate-700 leading-relaxed">
            <h2 className="text-lg font-heading font-bold text-slate-900">2. Execution &amp; Safety Compliance</h2>
            <p>
              Our field crews follow PPE, lockout/tagout, and NADCA/NFPA-96 aligned cleaning procedures. Clients
              must provide safe access to AHU rooms, risers, power supply, and roof exhaust fans during scheduled work windows.
            </p>
          </section>

          <section className="space-y-3 text-sm text-slate-700 leading-relaxed">
            <h2 className="text-lg font-heading font-bold text-slate-900">3. Billing &amp; GST</h2>
            <p>
              All commercial and industrial invoices are raised under GSTIN <strong>09BUBPS4962H1Z7</strong> with
              applicable GST rates. Before-and-after CCTV inspection documentation is delivered upon completion.
            </p>
          </section>

          <div className="pt-4 border-t border-slate-200 flex gap-4 text-xs font-semibold">
            <Link to="/privacy-policy" className="text-rose-600 hover:underline">
              Privacy Policy
            </Link>
            <Link to="/contact" className="text-slate-700 hover:underline">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsPage;
