import React, { createContext, useContext, useState, useEffect } from 'react';
import API from '../services/api';

const defaultSettings = {
  companyName: 'Robotic Duct Cleaning',
  tagline: 'Specialist Robotic HVAC & Commercial Kitchen Exhaust Duct Cleaning Solutions Across India',
  primaryPhone: '+91 88969 21318',
  secondaryPhone: '+91 88969 21318',
  whatsappNumber: '+91 88969 21318',
  email: 'sales@shuklaenterprises.in',
  salesEmail: 'sales@shuklaenterprises.in',
  supportEmail: 'shuklaenter@gmail.com',
  emergencyHelpline: '1800-202-3344',
  operatingHours: '24x7 Operations & Scheduled Shutdown Execution',
  registeredOffice: {
    title: 'Registered Office',
    address: '92, 200, 5, Gautam Buddha Marg, Nazirabad, Naka Hindola, Lucknow, Uttar Pradesh 226001',
    city: 'Lucknow',
    state: 'Uttar Pradesh',
    pincode: '226001',
    country: 'India',
    phone: '+91 88969 21318',
    mapUrl: 'https://maps.google.com/?q=92+200+5+Gautam+Buddha+Marg+Nazirabad+Naka+Hindola+Lucknow+Uttar+Pradesh+226001',
  },
  delhiOffice: {
    title: 'Delhi Office',
    address: '14A, Uttam Vihar, Block F, Mahavir Enclave Part 3, Bindapur, New Delhi, Delhi - 110059, India',
    city: 'New Delhi',
    state: 'Delhi',
    pincode: '110059',
    country: 'India',
    phone: '+91 88969 21318',
    mapUrl: 'https://maps.google.com/?q=14A+Uttam+Vihar+Block+F+Mahavir+Enclave+Part+3+Bindapur+New+Delhi+110059',
  },
  keralaOffice: {
    title: 'Keralam Aircon Private Limited (Kerala Hub)',
    address: 'Keralam Aircon Private Limited, 16/557A, Konathedath Road, PO, Kunnumpuram, Desom, Aluva, Kochi, Keralam 683102',
    city: 'Aluva, Kochi',
    state: 'Kerala',
    pincode: '683102',
    country: 'India',
    phone: '+91 88969 21318',
    mapUrl: 'https://maps.google.com/?q=16/557A+Konathedath+Road+Kunnumpuram+Desom+Aluva+Kochi+Keralam+683102',
  },
  aluvaOffice: {
    title: 'Aluva Branch Office',
    address: '16/557A, Konathedath Road, Kunnumpuram, PO, Desom, Aluva, Kochi, Kerala - 683102',
    city: 'Aluva, Kochi',
    state: 'Kerala',
    pincode: '683102',
    country: 'India',
    phone: '+91 88969 21318',
    mapUrl: 'https://maps.google.com/?q=Konathedath+Road+Kunnumpuram+Desom+Aluva+Kochi+Kerala+683102',
  },
  branches: [
    'Lucknow',
    'Delhi',
    'Kolkata',
    'Chandigarh',
    'Surat',
    'Ahmedabad',
    'Chennai',
    'Bangalore',
    'Kota',
    'Indore',
    'Varanasi',
    'Faridabad',
    'Patna',
    'Ranchi',
  ],
  socialLinks: {
    facebook: 'https://www.facebook.com/acsaleslko',
    twitter: 'https://x.com/ShuklaEnterpri5',
    instagram: 'https://www.instagram.com/shukla_enterprises?igsh=OGh1NnIwcmx3ZnQ1',
    youtube: 'https://www.youtube.com/@shuklaenterprises2895',
    linkedin: 'https://www.linkedin.com/company/shukla-enterprises/',
  },
  stats: {
    yearsOfExperience: '30+',
    completedProjects: '1,500+',
    commercialProjectsCompleted: 1500,
    sqftDuctCleaned: '12M+ Sq. Ft.',
    kitchenExhaustSystemsCleaned: 2200,
    corporateClients: 850,
    panIndiaCities: 16,
    safetyComplianceRecord: '100%',
  },
};

const SettingsContext = createContext({
  settings: defaultSettings,
  refreshSettings: () => {},
});

export const SettingsProvider = ({ children }) => {
  const [settings, setSettings] = useState(defaultSettings);

  const fetchSettings = async () => {
    try {
      const res = await API.get('/settings');
      if (res.data?.success && res.data?.settings) {
        const sanitizePhone = (ph) => {
          if (!ph || ph.includes('98111')) return '+91 88969 21318';
          return ph;
        };
        const s = res.data.settings;
        setSettings((prev) => ({
          ...prev,
          ...s,
          primaryPhone: sanitizePhone(s.primaryPhone),
          secondaryPhone: sanitizePhone(s.secondaryPhone),
          whatsappNumber: sanitizePhone(s.whatsappNumber),
          registeredOffice: {
            ...prev.registeredOffice,
            ...s.registeredOffice,
            phone: sanitizePhone(s.registeredOffice?.phone),
          },
          delhiOffice: {
            ...prev.delhiOffice,
            ...s.delhiOffice,
            phone: sanitizePhone(s.delhiOffice?.phone),
          },
          keralaOffice: {
            ...prev.keralaOffice,
            ...s.keralaOffice,
            phone: sanitizePhone(s.keralaOffice?.phone),
          },
          aluvaOffice: {
            ...prev.aluvaOffice,
            ...s.aluvaOffice,
            phone: sanitizePhone(s.aluvaOffice?.phone),
          },
          socialLinks: { ...prev.socialLinks, ...s.socialLinks },
          stats: {
            ...prev.stats,
            ...s.stats,
            yearsOfExperience:
              !s.stats?.yearsOfExperience || s.stats.yearsOfExperience === '18+'
                ? `${Math.max(30, new Date().getFullYear() - 1995)}+`
                : s.stats.yearsOfExperience,
            completedProjects:
              !s.stats?.completedProjects || s.stats.completedProjects === '650+'
                ? '1,500+'
                : s.stats.completedProjects,
            corporateClients:
              !s.stats?.corporateClients || Number(s.stats.corporateClients) === 280
                ? 850
                : s.stats.corporateClients,
            safetyComplianceRecord: '100%',
          },
        }));
      }
    } catch (err) {
      console.warn('Could not fetch remote settings, using default credentials.');
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  return (
    <SettingsContext.Provider value={{ settings, refreshSettings: fetchSettings }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => useContext(SettingsContext);
export default SettingsContext;
