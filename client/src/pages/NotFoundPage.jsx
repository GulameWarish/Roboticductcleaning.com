import React from 'react';
import { Link } from 'react-router-dom';
import { Fan, Home, ArrowLeft } from 'lucide-react';
import SEO from '../components/common/SEO';

const NotFoundPage = () => {
  return (
    <>
      <SEO
        title="404 - Page Not Found | Robotic Duct Cleaning India"
        description="The page you are looking for does not exist on RoboticDuctCleaning.com."
      />
      <section className="py-32 bg-slate-50 text-slate-800 text-center">
        <div className="max-w-md mx-auto px-4 space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-navy-950 text-safety-500 flex items-center justify-center mx-auto shadow-xl">
            <Fan className="w-8 h-8" />
          </div>
          <h1 className="text-4xl font-heading font-black text-navy-950">404</h1>
          <h2 className="text-xl font-heading font-bold text-slate-800">Page Not Found</h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            The page or document you requested does not exist or has been relocated within our engineering portal.
          </p>
          <div className="pt-4 flex items-center justify-center gap-3">
            <Link
              to="/"
              className="bg-navy-900 hover:bg-navy-850 text-white font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-xl transition flex items-center gap-2"
            >
              <Home className="w-4 h-4" /> Return to Homepage
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default NotFoundPage;
