import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, MessageSquare } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';

const Footer = () => {
  const { settings } = useSettings();

  const cleanPhone = (settings.primaryPhone || '+918896921318').replace(/\s+/g, '');
  const cleanWhatsApp = (settings.whatsappNumber || '+918896921318').replace(/[^0-9]/g, '');

  return (
    <footer className="bg-slate-50 border-t border-slate-200 text-slate-600 text-xs pt-14 pb-24 md:pb-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Brand Name Title & Official Logo */}
        <div className="mb-8">
          <Link to="/" className="inline-flex items-center gap-3 group">
            <img
              src="/images/robotic_duct_cleaning_logo.webp"
              alt="Robotic Duct Cleaning Private Limited"
              className="h-12 sm:h-14 w-auto object-contain transition-transform group-hover:scale-105"
            />
            <span className="text-xl font-heading font-black text-slate-900 tracking-tight">
              Robotic Duct Cleaning Private Limited
            </span>
          </Link>
        </div>

        {/* 4 Corporate Columns (Acme Duct Layout) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-slate-200">
          {/* Col 1: Corporate Contact */}
          <div className="space-y-2">
            <h3 className="font-heading font-bold text-slate-900 text-sm mb-3">
              Corporate Contact
            </h3>
            <div>
              <span className="text-slate-500 block">Email -</span>
              <a
                href={`mailto:${settings.email || 'sales@shuklaenterprises.in'}`}
                className="text-slate-800 hover:text-rose-600 font-medium"
              >
                {settings.email || 'sales@shuklaenterprises.in'}
              </a>
            </div>
            <div>
              <span className="text-slate-500 block">Phone:</span>
              <a href={`tel:${cleanPhone}`} className="text-slate-800 hover:text-rose-600 font-bold">
                +91 88969 21318
              </a>
            </div>
            <div className="pt-2">
              <a
                href="/downloads/company-profile.pdf"
                download="Shukla-Enterprises-Company-Profile.pdf"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-900 hover:bg-rose-600 text-white font-bold text-[11px] uppercase tracking-wider transition"
              >
                Download Company Profile (PDF)
              </a>
            </div>
          </div>

          {/* Col 2: Registered Office (Lucknow) */}
          <div className="space-y-2">
            <h3 className="font-heading font-bold text-slate-900 text-sm mb-3">
              Registered Office (HQ)
            </h3>
            <p className="text-slate-600 leading-relaxed">
              {settings.registeredOffice?.address ||
                '92, 200, 5, Gautam Buddha Marg, Nazirabad, Naka Hindola, Lucknow, Uttar Pradesh 226001'}
            </p>
            <div className="pt-1">
              <span className="text-slate-500">Phone - </span>
              <a href={`tel:${cleanPhone}`} className="text-slate-800 font-semibold hover:text-rose-600">
                {settings.registeredOffice?.phone || settings.primaryPhone || '+91 88969 21318'}
              </a>
            </div>
          </div>

          {/* Col 3: Delhi Office */}
          <div className="space-y-2">
            <h3 className="font-heading font-bold text-slate-900 text-sm mb-3">
              Delhi Regional Office
            </h3>
            <p className="text-slate-600 leading-relaxed">
              {settings.delhiOffice?.address ||
                'First Floor Back Side, Plot No 468, Street Number 44, Mahavir Enclave Part 2, Mahavir Enclave Part 3, Mahavir Enclave, Delhi, 110059'}
            </p>
            <div className="pt-1">
              <span className="text-slate-500">Phone - </span>
              <a href={`tel:${cleanPhone}`} className="text-slate-800 font-semibold hover:text-rose-600">
                +91 88969 21318
              </a>
            </div>
          </div>

          {/* Col 4: Kerala Regional Hub (Thrissur & Kochi) */}
          <div className="space-y-2">
            <h3 className="font-heading font-bold text-slate-900 text-sm mb-3">
              Kochi Regional Office (Kerala)
            </h3>
            <p className="text-slate-600 leading-relaxed">
              {settings.keralaOffice?.address ||
                '16/557A, Konathedath Road, PO, Kunnumpuram, Desom, Aluva, Kochi, Keralam 683102'}
            </p>
            <div className="pt-1">
              <span className="text-slate-500">Phone - </span>
              <a href={`tel:${cleanPhone}`} className="text-slate-800 font-semibold hover:text-rose-600">
                {settings.keralaOffice?.phone || '+91 88969 21318'}
              </a>
            </div>
          </div>
        </div>

        {/* Official Social Media Channels Row */}
        <div className="py-6 border-b border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-rose-500"></span>
            <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              Official Channels (Shukla Enterprises):
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <a
              href={settings.socialLinks?.youtube || "https://www.youtube.com/@shuklaenterprises2895"}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-rose-50 border border-slate-200 hover:border-rose-300 text-slate-700 hover:text-rose-600 transition text-[11px] font-semibold"
            >
              <svg className="w-3.5 h-3.5 text-red-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
              <span>YouTube</span>
            </a>

            <a
              href={settings.socialLinks?.linkedin || "https://www.linkedin.com/company/shukla-enterprises/"}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-blue-50 border border-slate-200 hover:border-blue-300 text-slate-700 hover:text-blue-700 transition text-[11px] font-semibold"
            >
              <svg className="w-3.5 h-3.5 text-[#0A66C2]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
              <span>LinkedIn</span>
            </a>

            <a
              href={settings.socialLinks?.instagram || "https://www.instagram.com/shukla_enterprises?igsh=OGh1NnIwcmx3ZnQ1"}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-pink-50 border border-slate-200 hover:border-pink-300 text-slate-700 hover:text-pink-600 transition text-[11px] font-semibold"
            >
              <svg className="w-3.5 h-3.5 text-[#E4405F]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
              <span>Instagram</span>
            </a>

            <a
              href={settings.socialLinks?.facebook || "https://www.facebook.com/acsaleslko"}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-blue-50 border border-slate-200 hover:border-blue-300 text-slate-700 hover:text-blue-600 transition text-[11px] font-semibold"
            >
              <svg className="w-3.5 h-3.5 text-[#1877F2]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              <span>Facebook</span>
            </a>

            <a
              href={settings.socialLinks?.twitter || "https://www.x.com/ShuklaEnterpri5"}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-200 border border-slate-200 hover:border-slate-400 text-slate-700 hover:text-slate-900 transition text-[11px] font-semibold"
            >
              <svg className="w-3.5 h-3.5 text-slate-900" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
              <span>Twitter / X</span>
            </a>
          </div>
        </div>

        {/* Quick Navigation: Divisions, Top Cities & Technical Guides */}
        <div className="py-6 border-b border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h4 className="font-heading font-bold text-slate-900 text-xs uppercase tracking-wider mb-2.5">
              Core &amp; Special Divisions
            </h4>
            <div className="flex flex-wrap gap-x-4 gap-y-1.5">
              <Link to="/services" className="hover:text-rose-600 font-medium">All Services</Link>
              <Link to="/services/robotic-duct-cleaning" className="hover:text-rose-600 font-medium">Robotic Cleaning</Link>
              <Link to="/hvac-cleaning" className="hover:text-rose-600 font-medium">HVAC Division</Link>
              <Link to="/kitchen-exhaust-cleaning" className="hover:text-rose-600 font-medium">Kitchen Exhaust</Link>
              <Link to="/submarine-duct-cleaning" className="text-slate-900 font-bold hover:text-rose-600">Submarine Division</Link>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-bold text-slate-900 text-xs uppercase tracking-wider mb-2.5">
              Top Indian Service Hubs
            </h4>
            <div className="flex flex-wrap gap-x-3.5 gap-y-1.5">
              <Link to="/duct-cleaning-delhi" className="hover:text-rose-600">Delhi</Link>
              <Link to="/duct-cleaning-noida" className="hover:text-rose-600">Noida</Link>
              <Link to="/duct-cleaning-gurgaon" className="hover:text-rose-600">Gurugram</Link>
              <Link to="/duct-cleaning-mumbai" className="hover:text-rose-600">Mumbai</Link>
              <Link to="/duct-cleaning-bangalore" className="hover:text-rose-600">Bengaluru</Link>
              <Link to="/duct-cleaning-hyderabad" className="hover:text-rose-600">Hyderabad</Link>
              <Link to="/duct-cleaning-lucknow" className="hover:text-rose-600">Lucknow</Link>
              <Link to="/duct-cleaning-kochi" className="hover:text-rose-600">Kochi</Link>
              <Link to="/duct-cleaning-kolkata" className="hover:text-rose-600">Kolkata</Link>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-bold text-slate-900 text-xs uppercase tracking-wider mb-2.5">
              Resources &amp; Verification
            </h4>
            <div className="flex flex-wrap gap-x-4 gap-y-1.5">
              <Link to="/blog" className="hover:text-rose-600 font-medium">Technical Blog</Link>
              <Link to="/projects" className="hover:text-rose-600 font-medium">Case Studies</Link>
              <Link to="/corporate-solutions" className="hover:text-rose-600 font-medium">Corporate AMC</Link>
              <Link to="/locations" className="hover:text-rose-600 font-medium">All Locations</Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright, GSTIN & Navigation */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500">
          <div className="text-center sm:text-left space-y-1">
            <div>
              © {new Date().getFullYear()} Robotic Duct Cleaning Private Limited (Shukla Enterprises). All rights reserved.
            </div>
            <div className="text-[11px] font-semibold text-slate-600">
              GSTIN: <span className="text-slate-900 font-bold">09BUBPS4962H1Z7</span> | Registered HQ: Lucknow, Uttar Pradesh 226001
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link to="/" className="hover:text-slate-800">
              Home
            </Link>
            <Link to="/about" className="hover:text-slate-800">
              About
            </Link>
            <Link to="/services" className="hover:text-slate-800">
              Services
            </Link>
            <Link to="/contact" className="hover:text-slate-800">
              Contact
            </Link>
            <Link to="/privacy-policy" className="hover:text-slate-800">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-slate-800">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
