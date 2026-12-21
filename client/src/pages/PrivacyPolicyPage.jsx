import React from 'react';
import { Link } from 'react-router-dom';
import SEO, { buildBreadcrumbSchema } from '../components/common/SEO';

const PrivacyPolicyPage = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-16">
      <SEO
        title="Privacy Policy | Robotic Duct Cleaning Private Limited"
        description="Privacy Policy for Robotic Duct Cleaning Private Limited (Shukla Enterprises). How we collect, protect, and use site inspection and quotation data."
        canonical="https://www.roboticductcleaning.com/privacy-policy"
        schema={buildBreadcrumbSchema([
          { name: 'Home', url: 'https://www.roboticductcleaning.com/' },
          { name: 'Privacy Policy', url: 'https://www.roboticductcleaning.com/privacy-policy' },
        ])}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 shadow-sm space-y-6">
          <div className="text-xs font-bold uppercase tracking-widest text-rose-600">
            Legal &amp; Compliance
          </div>
          <h1 className="text-3xl sm:text-4xl font-heading font-black text-slate-900">
            Privacy Policy
          </h1>
          <p className="text-sm text-slate-500">
            Last Updated: December 14, 2026 | Robotic Duct Cleaning Private Limited (Shukla Enterprises) | GSTIN: 09BUBPS4962H1Z7
          </p>

          <section className="space-y-3 text-sm text-slate-700 leading-relaxed">
            <h2 className="text-lg font-heading font-bold text-slate-900">1. Information We Collect</h2>
            <p>
              When you request a free site inspection, quotation, or emergency duct cleaning service on{' '}
              <strong>www.roboticductcleaning.com</strong>, we collect your name, company or facility name,
              phone number, email address, city, and project scope details.
            </p>
          </section>

          <section className="space-y-3 text-sm text-slate-700 leading-relaxed">
            <h2 className="text-lg font-heading font-bold text-slate-900">2. How We Use Your Information</h2>
            <p>
              Your details are used strictly to schedule technical site surveys, prepare engineering quotations,
              share CCTV inspection reports, and coordinate service execution. We never sell, rent, or trade
              client contact data to third-party marketers.
            </p>
          </section>

          <section className="space-y-3 text-sm text-slate-700 leading-relaxed">
            <h2 className="text-lg font-heading font-bold text-slate-900">3. Data Storage &amp; Security</h2>
            <p>
              Enquiry submissions are transmitted over HTTPS encryption and stored securely for project follow-up
              and GST billing compliance.
            </p>
          </section>

          <section className="space-y-3 text-sm text-slate-700 leading-relaxed">
            <h2 className="text-lg font-heading font-bold text-slate-900">4. Contact Our Compliance Desk</h2>
            <p>
              For data deletion or privacy questions, contact{' '}
              <a href="mailto:sales@shuklaenterprises.in" className="text-rose-600 font-semibold underline">
                sales@shuklaenterprises.in
              </a>{' '}
              or call{' '}
              <a href="tel:+918896921318" className="text-rose-600 font-semibold underline">
                +91 88969 21318
              </a>
              . Registered Office: 92, 200, 5, Gautam Buddha Marg, Nazirabad, Naka Hindola, Lucknow, Uttar Pradesh 226001.
            </p>
          </section>

          <div className="pt-4 border-t border-slate-200 flex gap-4 text-xs font-semibold">
            <Link to="/terms-and-conditions" className="text-rose-600 hover:underline">
              Terms &amp; Conditions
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

export default PrivacyPolicyPage;
