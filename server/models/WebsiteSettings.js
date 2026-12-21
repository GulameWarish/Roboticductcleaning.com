import mongoose from 'mongoose';

const officeSchema = new mongoose.Schema(
  {
    title: { type: String, default: '' },
    address: { type: String, default: '' },
    city: { type: String, default: '' },
    state: { type: String, default: '' },
    pincode: { type: String, default: '' },
    country: { type: String, default: 'India' },
    phone: { type: String, default: '' },
    mapUrl: { type: String, default: '' },
  },
  { _id: false }
);

const websiteSettingsSchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      default: 'Robotic Duct Cleaning',
    },
    tagline: {
      type: String,
      default: 'Specialist Robotic HVAC & Commercial Kitchen Exhaust Duct Cleaning Solutions Across India',
    },
    primaryPhone: {
      type: String,
      default: '+91 88969 21318',
    },
    secondaryPhone: {
      type: String,
      default: '+91 92206 01573',
    },
    whatsappNumber: {
      type: String,
      default: '+91 88969 21318',
    },
    email: {
      type: String,
      default: 'sales@shuklaenterprises.in',
    },
    salesEmail: {
      type: String,
      default: 'sales@shuklaenterprises.in',
    },
    supportEmail: {
      type: String,
      default: 'contact@roboticductcleaning.com',
    },
    emergencyHelpline: {
      type: String,
      default: '1800-202-3344',
    },
    operatingHours: {
      type: String,
      default: '24x7 Operations & Scheduled Shutdown Execution',
    },
    registeredOffice: {
      type: officeSchema,
      default: () => ({
        title: 'Registered Office',
        address: 'UGF 8, 92/200, Unnao Arcade Building, 5 Gautam Buddha Marg, Lucknow - 226018, Uttar Pradesh, India',
        city: 'Lucknow',
        state: 'Uttar Pradesh',
        pincode: '226018',
        country: 'India',
        phone: '+91 88969 21318',
        mapUrl: 'https://maps.google.com/?q=Unnao+Arcade+Building+5+Gautam+Buddha+Marg+Lucknow+226018',
      }),
    },
    delhiOffice: {
      type: officeSchema,
      default: () => ({
        title: 'Delhi Office',
        address: '14A, Uttam Vihar, Block F, Mahavir Enclave Part 3, Bindapur, New Delhi, Delhi - 110059, India',
        city: 'New Delhi',
        state: 'Delhi',
        pincode: '110059',
        country: 'India',
        phone: '+91 88969 21318 / +91 92206 01573',
        mapUrl: 'https://maps.google.com/?q=14A+Uttam+Vihar+Block+F+Mahavir+Enclave+Part+3+Bindapur+New+Delhi+110059',
      }),
    },
    keralaOffice: {
      type: officeSchema,
      default: () => ({
        title: 'Kerala State Headquarters & Regional Office',
        address: 'First Floor, Building No. 18/143/08, St. Joseph Tower, Mannuthy Nadathara Road, Pattalamkunnu, Thrissur, Kerala - 680655',
        city: 'Thrissur',
        state: 'Kerala',
        pincode: '680655',
        country: 'India',
        phone: '+91 88969 21318 / +91 92206 01573',
        mapUrl: 'https://maps.google.com/?q=St+Joseph+Tower+Mannuthy+Nadathara+Road+Pattalamkunnu+Thrissur+Kerala+680655',
      }),
    },
    aluvaOffice: {
      type: officeSchema,
      default: () => ({
        title: 'Aluva Branch Office',
        address: '16/557A, Konathedath Road, Kunnumpuram, PO, Desom, Aluva, Kochi, Kerala - 683102',
        city: 'Aluva, Kochi',
        state: 'Kerala',
        pincode: '683102',
        country: 'India',
        phone: '+91 88969 21318',
        mapUrl: 'https://maps.google.com/?q=Konathedath+Road+Kunnumpuram+Desom+Aluva+Kochi+Kerala+683102',
      }),
    },
    branches: {
      type: [String],
      default: [
        'New Delhi',
        'Mumbai',
        'Chennai',
        'Noida',
        'Kolkata',
        'Bangalore',
        'Chandigarh',
        'Ahmedabad',
        'Lucknow',
        'Thrissur',
        'Kochi (Aluva)',
        'Trivandrum',
      ],
    },
    socialLinks: {
      facebook: { type: String, default: 'https://www.facebook.com/acsaleslko' },
      twitter: { type: String, default: 'https://x.com/ShuklaEnterpri5' },
      instagram: { type: String, default: 'https://www.instagram.com/shukla_enterprises?igsh=OGh1NnIwcmx3ZnQ1' },
      youtube: { type: String, default: 'https://www.youtube.com/@shuklaenterprises2895' },
      linkedin: { type: String, default: 'https://www.linkedin.com/company/shukla-enterprises/' },
    },
    stats: {
      yearsOfExperience: { type: String, default: '30+' },
      completedProjects: { type: String, default: '1,500+' },
      commercialProjectsCompleted: { type: Number, default: 1500 },
      sqftDuctCleaned: { type: String, default: '12M+ Sq. Ft.' },
      kitchenExhaustSystemsCleaned: { type: Number, default: 2200 },
      corporateClients: { type: Number, default: 850 },
      panIndiaCities: { type: Number, default: 16 },
    },
    googleAnalyticsId: {
      type: String,
      default: 'G-RDCLEAN2026',
    },
  },
  {
    timestamps: true,
  }
);

const WebsiteSettings = mongoose.model('WebsiteSettings', websiteSettingsSchema);
export default WebsiteSettings;
