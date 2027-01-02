import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  Menu,
  X,
} from 'lucide-react';
import { useModal } from '../../context/ModalContext';
import { useSettings } from '../../context/SettingsContext';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);
  const { openInspectionModal } = useModal();
  const { settings } = useSettings();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesDropdown(false);
  }, [location.pathname]);

  const cleanPhone = (settings.primaryPhone || '+918896921318').replace(/\s+/g, '');

  const topCities = [
    { title: 'Delhi NCR', slug: '/duct-cleaning-delhi' },
    { title: 'Noida', slug: '/duct-cleaning-noida' },
    { title: 'Gurugram', slug: '/duct-cleaning-gurgaon' },
    { title: 'Mumbai', slug: '/duct-cleaning-mumbai' },
    { title: 'Bengaluru', slug: '/duct-cleaning-bangalore' },
    { title: 'Hyderabad', slug: '/duct-cleaning-hyderabad' },
    { title: 'Lucknow (HQ)', slug: '/duct-cleaning-lucknow' },
    { title: 'Kochi (Kerala)', slug: '/duct-cleaning-kochi' },
    { title: 'Kolkata', slug: '/duct-cleaning-kolkata' },
  ];

  const acmeServices = [
    { title: 'HVAC Duct Cleaning', slug: 'commercial-hvac-duct-cleaning' },
    { title: 'Robotic Duct Cleaning', slug: 'robotic-duct-cleaning' },
    { title: 'Kitchen Exhaust Duct Cleaning', slug: 'commercial-kitchen-exhaust-cleaning' },
    { title: 'AHU & FCU Cleaning', slug: 'ahu-cleaning' },
    { title: 'Hospital OT Duct Cleaning', slug: 'hospital-duct-cleaning' },
    { title: 'Industrial Duct Cleaning', slug: 'industrial-duct-cleaning' },
    { title: 'Industrial Chimney & DG Stack', slug: 'industrial-chimney-cleaning' },
    { title: 'Air Balancing & IAQ Testing', slug: 'air-balancing-iaq-testing' },
  ];

  return (
    <header className="w-full z-50 sticky top-0 transition-all duration-300">
      {/* Main Acme Duct Clean White Navigation Bar */}
      <div
        className={`bg-white/95 backdrop-blur-md border-b border-slate-200 transition-all duration-300 ${
          isScrolled ? 'shadow-md py-3' : 'py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Official Brand Logo */}
          <Link to="/" className="flex items-center gap-2 group py-0.5">
            <img
              src="/images/robotic_duct_cleaning_logo.webp"
              alt="Robotic Duct Cleaning"
              className="h-11 sm:h-12 md:h-13 w-auto object-contain transition-transform group-hover:scale-105"
            />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8 text-[15px] font-medium text-slate-700">
            <Link
              to="/"
              className={`transition hover:text-rose-600 ${
                location.pathname === '/' ? 'text-rose-600 font-bold' : ''
              }`}
            >
              Home
            </Link>

            <Link
              to="/about"
              className={`transition hover:text-rose-600 ${
                location.pathname === '/about' ? 'text-rose-600 font-bold' : ''
              }`}
            >
              About
            </Link>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesDropdown(true)}
              onMouseLeave={() => setServicesDropdown(false)}
            >
              <Link
                to="/services"
                className={`flex items-center gap-1 transition hover:text-rose-600 ${
                  location.pathname.startsWith('/services') ? 'text-rose-600 font-bold' : ''
                }`}
              >
                Services
                <ChevronDown className="w-4 h-4 text-slate-400" />
              </Link>

              {servicesDropdown && (
                <div className="absolute top-full left-0 w-[640px] bg-white border border-slate-200 rounded-2xl shadow-2xl p-4 z-50 animate-fadeIn">
                  <div className="grid grid-cols-12 gap-4">
                    <div className="col-span-5 space-y-1">
                      <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-2 py-1">
                        Core Services
                      </div>
                      {acmeServices.map((s) => (
                        <Link
                          key={s.slug}
                          to={`/services/${s.slug}`}
                          className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-700 hover:text-rose-600 hover:bg-slate-50 transition group"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-300 group-hover:bg-rose-500 shrink-0"></span>
                          <span>{s.title}</span>
                        </Link>
                      ))}
                    </div>

                    <div className="col-span-4 space-y-1 border-l border-slate-100 pl-3">
                      <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-2 py-1">
                        Top Cities (India)
                      </div>
                      <div className="grid grid-cols-1 gap-0.5">
                        {topCities.map((c) => (
                          <Link
                            key={c.slug}
                            to={c.slug}
                            className="px-2 py-1 rounded-lg text-xs font-medium text-slate-600 hover:text-rose-600 hover:bg-slate-50 transition"
                          >
                            {c.title}
                          </Link>
                        ))}
                      </div>
                    </div>

                    <div className="col-span-3 space-y-2 border-l border-slate-100 pl-3 flex flex-col justify-between">
                      <div className="space-y-1.5">
                        <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider py-1">
                          Special Divisions
                        </div>
                        <Link
                          to="/submarine-duct-cleaning"
                          className="block p-2.5 rounded-xl bg-slate-900 text-white hover:bg-rose-600 transition text-xs font-bold"
                        >
                          Submarine &amp; Marine Division →
                        </Link>
                        <Link
                          to="/hvac-cleaning"
                          className="block px-2.5 py-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs font-semibold"
                        >
                          HVAC Division
                        </Link>
                        <Link
                          to="/kitchen-exhaust-cleaning"
                          className="block px-2.5 py-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs font-semibold"
                        >
                          Kitchen Division
                        </Link>
                      </div>
                      <Link
                        to="/services"
                        className="text-xs text-rose-600 hover:text-rose-700 font-bold flex items-center justify-between pt-2 border-t border-slate-100"
                      >
                        <span>All Services</span>
                        <span>→</span>
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Direct Link to Projects Section */}
            <a
              href="/#projects"
              className="transition hover:text-rose-600"
            >
              Projects
            </a>

            {/* Direct Link to Blogs & Video Proof Section */}
            <a
              href="/#blogs"
              className="transition hover:text-rose-600 flex items-center gap-1.5"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse"></span>
              <span>Blogs</span>
            </a>

            <Link
              to="/contact"
              className={`transition hover:text-rose-600 ${
                location.pathname === '/contact' ? 'text-rose-600 font-bold' : ''
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Action Button */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={() => openInspectionModal()}
              className="bg-slate-900 hover:bg-rose-600 text-white font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded-xl transition shadow-md"
            >
              Request Assessment
            </button>
          </div>

          {/* Mobile menu toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 hover:text-slate-900 hover:bg-slate-100"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 py-4 px-6 max-h-[85vh] overflow-y-auto shadow-xl">
          <div className="flex flex-col space-y-3">
            <Link to="/" className="text-slate-800 hover:text-rose-600 font-bold text-sm py-1">
              Home
            </Link>
            <Link to="/about" className="text-slate-800 hover:text-rose-600 font-semibold text-sm py-1">
              About
            </Link>
            <Link to="/services" className="text-slate-800 hover:text-rose-600 font-semibold text-sm py-1">
              Services
            </Link>
            <div className="pl-4 space-y-1.5 border-l-2 border-slate-100">
              {acmeServices.map((s) => (
                <Link
                  key={s.slug}
                  to={`/services/${s.slug}`}
                  className="block text-xs text-slate-600 hover:text-rose-600 py-1"
                >
                  • {s.title}
                </Link>
              ))}
            </div>

            <a
              href="/#projects"
              onClick={() => setMobileMenuOpen(false)}
              className="text-slate-800 hover:text-rose-600 font-semibold text-sm py-1"
            >
              Projects
            </a>

            <a
              href="/#blogs"
              onClick={() => setMobileMenuOpen(false)}
              className="text-slate-800 hover:text-rose-600 font-semibold text-sm py-1 flex items-center gap-1.5"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse"></span>
              <span>Blogs</span>
            </a>

            <Link to="/contact" className="text-slate-800 hover:text-rose-600 font-semibold text-sm py-1">
              Contact
            </Link>

            <div className="pt-4 border-t border-slate-100 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  openInspectionModal();
                }}
                className="w-full bg-rose-600 text-white font-bold py-3 rounded-xl uppercase tracking-wider text-xs shadow-md text-center"
              >
                Request a Site Assessment
              </button>
              <a
                href={`tel:${cleanPhone}`}
                className="text-center font-bold text-slate-800 text-xs py-2 hover:text-rose-600"
              >
                Call: {settings.primaryPhone || '+91 88969 21318'}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
