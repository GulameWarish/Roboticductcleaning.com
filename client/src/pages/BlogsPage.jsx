import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Calendar, User, ArrowRight, BookOpen, Clock } from 'lucide-react';
import API, { HAS_REMOTE_API } from '../services/api';
import SEO from '../components/common/SEO';

const STATIC_GUIDES = [
  {
    _id: 'guide-1',
    slug: 'what-is-robotic-duct-cleaning',
    targetUrl: '/services/robotic-duct-cleaning',
    title: 'What Is Robotic Duct Cleaning & How 4K CCTV Crawlers Work',
    category: 'Robotic Technology',
    readTime: '5 min read',
    createdAt: '2026-12-15',
    coverImage: '/images/services_v2/robotic_cctv_collage.webp',
    summary:
      'Learn how remote-controlled 4WD duct cleaning robots navigate concealed vertical risers and long horizontal trunks with 1,400 RPM rotary brushes and HEPA negative-air containment.',
    author: { name: 'Shukla Enterprises Engineering Desk' },
  },
  {
    _id: 'guide-2',
    slug: 'nfpa-96-kitchen-exhaust-fire-safety',
    targetUrl: '/services/commercial-kitchen-exhaust-cleaning',
    title: 'NFPA 96 Kitchen Exhaust Cleaning & Bare-Metal Grease Safety',
    category: 'Kitchen Fire Safety',
    readTime: '6 min read',
    createdAt: '2026-12-12',
    coverImage: '/images/services_v2/kitchen_hood_clean_1.webp',
    summary:
      'Why hotel, restaurant, and cloud-kitchen exhaust hoods require periodic bare-metal degreasing across baffle filters, plenums, vertical ducts, and rooftop blowers.',
    author: { name: 'Fire Safety & Kitchen Division' },
  },
  {
    _id: 'guide-3',
    slug: 'ahu-fcu-cleaning-indoor-air-quality',
    targetUrl: '/services/ahu-cleaning',
    title: 'AHU & FCU Duct Cleaning: Improving Airflow CFM & Energy Efficiency',
    category: 'Robotic Technology',
    readTime: '5 min read',
    createdAt: '2026-12-10',
    coverImage: '/images/services_v2/hvac_rooftop_ahu_blowers.webp',
    summary:
      'Biofilm on AHU cooling coils and dust on blower impellers spike chiller power bills. Discover non-corrosive coil descaling, drain pan sanitization, and FCU cleaning protocols.',
    author: { name: 'HVAC Hygiene Team' },
  },
  {
    _id: 'guide-4',
    slug: 'hospital-hvac-duct-decontamination-nabh',
    targetUrl: '/services/hospital-duct-cleaning',
    title: 'Hospital HVAC & OT Duct Decontamination for NABH Compliance',
    category: 'Healthcare HVAC',
    readTime: '6 min read',
    createdAt: '2026-12-08',
    coverImage: '/images/services_v2/hospital_sterile_wipe.webp',
    summary:
      'How HEPA H14 containment, UVC/ozone sanitization, and zero-downtime night-shift execution protect ICUs, operation theaters, and sterile hospital corridors.',
    author: { name: 'Healthcare IAQ Specialists' },
  },
  {
    _id: 'guide-5',
    slug: 'industrial-combustible-dust-duct-cleaning',
    targetUrl: '/services/industrial-duct-cleaning',
    title: 'Industrial Duct Cleaning & NFPA 652 Combustible Dust Control',
    category: 'Robotic Technology',
    readTime: '5 min read',
    createdAt: '2026-12-05',
    coverImage: '/images/services_v2/hvac_ahu_hall_clean.webp',
    summary:
      'Explosion-safe ATEX HEPA extraction and grounded pneumatic brushing for factory dust collectors, textile lint ducts, and manufacturing process exhausts.',
    author: { name: 'Industrial Remediation Desk' },
  },
  {
    _id: 'guide-6',
    slug: 'five-step-duct-cleaning-process-india',
    targetUrl: '/process',
    title: '5-Step Robotic & Manual Duct Cleaning SOP with Video Verification',
    category: 'Healthcare HVAC',
    readTime: '4 min read',
    createdAt: '2026-12-01',
    coverImage: '/images/services_v2/iaq_co2_meter.webp',
    summary:
      'From pre-cleaning 4K CCTV survey and negative-air zoning to rotary agitation, sanitization, and final before-and-after video handover.',
    author: { name: 'Shukla Enterprises QA Team' },
  },
  {
    _id: 'guide-7',
    slug: 'robotic-vs-manual-hvac-duct-cleaning',
    targetUrl: '/services/robotic-duct-cleaning',
    title: 'Robotic vs Manual HVAC Duct Cleaning: Choosing the Right Method',
    category: 'Robotic Technology',
    readTime: '5 min read',
    createdAt: '2026-11-28',
    coverImage: '/images/services_v2/robotic_cctv_collage.webp',
    summary:
      'Fair engineering comparison of duct geometry, accessibility, 4K CCTV inspection, and negative-air extraction for Indian commercial facilities.',
    author: { name: 'Shukla Enterprises Engineering Desk' },
  },
  {
    _id: 'guide-8',
    slug: 'what-is-cctv-duct-inspection',
    targetUrl: '/services/cctv-duct-inspection',
    title: 'What Is CCTV Duct Inspection? Camera Crawler Audit Guide',
    category: 'Robotic Technology',
    readTime: '4 min read',
    createdAt: '2026-11-25',
    coverImage: '/images/services_v2/robotic_cctv_collage.webp',
    summary:
      'How pan-tilt-zoom 4K camera crawlers detect internal debris, moisture corrosion, and blocked dampers before and after duct cleaning.',
    author: { name: 'CCTV Inspection Team' },
  },
  {
    _id: 'guide-9',
    slug: 'how-often-commercial-hvac-ducts-inspected',
    targetUrl: '/services/commercial-hvac-duct-cleaning',
    title: 'How Often Should Commercial HVAC Ducts Be Inspected & Cleaned?',
    category: 'Robotic Technology',
    readTime: '5 min read',
    createdAt: '2026-11-22',
    coverImage: '/images/services_v2/hvac_clean_galvanized.webp',
    summary:
      'Facility-type, occupancy, ambient PM2.5 dust, and maintenance-record factors that determine commercial HVAC inspection schedules.',
    author: { name: 'HVAC Maintenance Desk' },
  },
  {
    _id: 'guide-10',
    slug: 'what-should-hvac-duct-cleaning-report-include',
    targetUrl: '/services/commercial-hvac-duct-cleaning',
    title: 'What Should an HVAC Duct Cleaning Completion Report Include?',
    category: 'Healthcare HVAC',
    readTime: '4 min read',
    createdAt: '2026-11-18',
    coverImage: '/images/services_v2/cleanroom_engineers.webp',
    summary:
      'Essential audit checklist: scope, pre/post 4K CCTV photographs, airflow CFM logs, and signed verification for NABH and corporate audits.',
    author: { name: 'QA & Compliance Desk' },
  },
  {
    _id: 'guide-11',
    slug: 'how-to-select-commercial-duct-cleaning-contractor',
    targetUrl: '/corporate-solutions',
    title: 'How to Select a Commercial Duct Cleaning Contractor in India',
    category: 'Robotic Technology',
    readTime: '5 min read',
    createdAt: '2026-11-15',
    coverImage: '/images/services_v2/hvac_ahu_hall_clean.webp',
    summary:
      'Key evaluation criteria for facility managers: HEPA H14 containment, robotic video proof, safety compliance, and GST/SLA transparency.',
    author: { name: 'Enterprise Solutions Team' },
  },
  {
    _id: 'guide-12',
    slug: 'hvac-duct-cleaning-cost-factors-india',
    targetUrl: '/contact',
    title: 'HVAC Duct Cleaning Cost in India: Key Factors That Affect Quotes',
    category: 'Robotic Technology',
    readTime: '4 min read',
    createdAt: '2026-11-12',
    coverImage: '/images/services_v2/hvac_clean_galvanized.webp',
    summary:
      'Understand how duct linear length, false-ceiling access, grease/dust load, and night-shift scheduling shape accurate site-survey pricing.',
    author: { name: 'Estimation & Survey Desk' },
  },
  {
    _id: 'guide-13',
    slug: 'signs-commercial-hvac-ducts-need-inspection',
    targetUrl: '/services/cctv-duct-inspection',
    title: 'Signs Your Commercial HVAC Ducts Need CCTV Inspection',
    category: 'Healthcare HVAC',
    readTime: '4 min read',
    createdAt: '2026-11-08',
    coverImage: '/images/services_v2/iaq_co2_meter.webp',
    summary:
      'Visible supply-diffuser dust, uneven room airflow, musty odors, and rising chiller power bills warrant a diagnostic borescope/CCTV check.',
    author: { name: 'IAQ Diagnostics Team' },
  },
  {
    _id: 'guide-14',
    slug: 'hotel-hvac-duct-cleaning-and-grease-safety',
    targetUrl: '/services/hotel-kitchen-exhaust-cleaning',
    title: 'Hotel HVAC Duct Cleaning, Banquet Kitchens & Grease Safety Guide',
    category: 'Kitchen Fire Safety',
    readTime: '5 min read',
    createdAt: '2026-11-05',
    coverImage: '/images/services_v2/kitchen_hotel_hood_clean.webp',
    summary:
      'Coordinating guest-room VRF/AHU hygiene with overnight NFPA 96 kitchen hood and vertical exhaust riser degreasing in 5-star hotels.',
    author: { name: 'Hospitality Division' },
  },
  {
    _id: 'guide-15',
    slug: 'how-to-document-before-after-duct-cleaning',
    targetUrl: '/projects',
    title: 'How to Document Before-and-After Duct Cleaning Proof',
    category: 'Robotic Technology',
    readTime: '4 min read',
    createdAt: '2026-11-01',
    coverImage: '/images/services_v2/robotic_cctv_collage.webp',
    summary:
      'Case-study methodology for timestamped before-and-after photographs, 4K crawler video, and verified project handovers.',
    author: { name: 'Shukla Enterprises QA Team' },
  },
  {
    _id: 'guide-16',
    slug: 'commercial-hvac-duct-cleaning-delhi-ncr',
    targetUrl: '/duct-cleaning-delhi',
    title: 'Commercial HVAC Duct Cleaning in Delhi NCR: Service Guide',
    category: 'Healthcare HVAC',
    readTime: '5 min read',
    createdAt: '2026-10-28',
    coverImage: '/images/real_projects/sri_balaji_action/after_custom.jpg',
    summary:
      'PM2.5 filtration, night-shift corporate tower cleaning, and hospital exhaust remediation across Delhi, Noida, Gurugram, and Ghaziabad.',
    author: { name: 'Delhi NCR Regional Office' },
  },
  {
    _id: 'guide-17',
    slug: 'robotic-duct-cleaning-mumbai-facilities',
    targetUrl: '/duct-cleaning-mumbai',
    title: 'Robotic Duct Cleaning in Mumbai & MIDC Facility Requirements',
    category: 'Kitchen Fire Safety',
    readTime: '5 min read',
    createdAt: '2026-10-24',
    coverImage: '/images/services_v2/kitchen_hood_clean_1.webp',
    summary:
      'Coastal monsoon mold control, BKC corporate AHU hygiene, and overnight restaurant/hotel kitchen exhaust cleaning across Mumbai & Thane.',
    author: { name: 'West India Operations' },
  },
  {
    _id: 'guide-18',
    slug: 'hvac-duct-cleaning-bengaluru-it-parks',
    targetUrl: '/duct-cleaning-bangalore',
    title: 'HVAC Duct Cleaning in Bengaluru: IT Parks & Commercial Guide',
    category: 'Robotic Technology',
    readTime: '5 min read',
    createdAt: '2026-10-20',
    coverImage: '/images/services_v2/hvac_ahu_hall_clean.webp',
    summary:
      'Weekend multi-crew negative-air duct cleaning for Whitefield, Electronic City, and Outer Ring Road IT campuses and hospitals.',
    author: { name: 'South India Operations' },
  },
  {
    _id: 'guide-19',
    slug: 'hvac-duct-cleaning-patna-bihar',
    targetUrl: '/duct-cleaning-patna',
    title: 'HVAC Duct Cleaning in Patna & Bihar Institutional Facilities',
    category: 'Healthcare HVAC',
    readTime: '4 min read',
    createdAt: '2026-10-15',
    coverImage: '/images/services_v2/hospital_sterile_wipe.webp',
    summary:
      'Hospital OT/ICU ventilation hygiene, hotel kitchen exhaust degreasing, and commercial AHU cleaning across Patna and Bihar.',
    author: { name: 'East India Operations' },
  },
  {
    _id: 'guide-20',
    slug: 'grease-duct-cleaning-facility-managers-guide',
    targetUrl: '/kitchen-exhaust-cleaning',
    title: 'Grease Duct Cleaning: What Facility Managers Should Know',
    category: 'Kitchen Fire Safety',
    readTime: '5 min read',
    createdAt: '2026-10-10',
    coverImage: '/images/services_v2/kitchen_greasy_plenum.webp',
    summary:
      'Inspecting baffle filters, plenum access panels, vertical risers, and rooftop blowers to eliminate grease flashover fire hazards.',
    author: { name: 'Fire Safety & Kitchen Division' },
  },
];

const BlogsPage = () => {
  const [blogs, setBlogs] = useState(STATIC_GUIDES);
  const [filteredBlogs, setFilteredBlogs] = useState(STATIC_GUIDES);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!HAS_REMOTE_API) {
      setLoading(false);
      return;
    }
    const fetchBlogs = async () => {
      try {
        const res = await API.get('/blogs');
        if (res.data?.success) {
          setBlogs(res.data.blogs);
          setFilteredBlogs(res.data.blogs);
        }
      } catch (err) {
        console.error('Error fetching blogs:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  useEffect(() => {
    let result = blogs;
    if (activeCategory !== 'all') {
      result = result.filter((b) => b.category === activeCategory);
    }
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          b.summary.toLowerCase().includes(q) ||
          b.category.toLowerCase().includes(q)
      );
    }
    setFilteredBlogs(result);
  }, [activeCategory, searchQuery, blogs]);

  const categories = ['all', 'Robotic Technology', 'Kitchen Fire Safety', 'Healthcare HVAC'];

  return (
    <>
      <SEO
        title="HVAC & Robotic Duct Cleaning Blog | RDC Pvt Ltd"
        description="Technical articles on NFPA 96 grease fire safety, robotic CCTV duct inspection audits, and healthcare cleanroom HVAC hygiene in India."
        canonical="https://www.roboticductcleaning.com/blog"
      />

      {/* Header */}
      <section className="bg-navy-950 text-white py-16 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold text-safety-400 uppercase tracking-widest">
              Technical Insights & Case Law
            </span>
            <h1 className="text-3xl sm:text-5xl font-heading font-extrabold text-white tracking-tight">
              HVAC & Kitchen Ventilation Knowledgebase
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Engineering research on IAQ standards, NFPA 96 fire safety codes, robotic video inspection, and hospital-acquired infection control.
            </p>
          </div>
        </div>
      </section>

      {/* Search and Category Filter */}
      <section className="bg-white border-b border-slate-200 py-6 sticky top-16 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 flex-wrap">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase transition ${
                    activeCategory === cat
                      ? 'bg-navy-900 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {cat === 'all' ? 'All Articles' : cat}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                placeholder="Search articles & codes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-9 pr-4 py-2 text-xs sm:text-sm focus:border-safety-500 focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-16 bg-slate-100 text-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {filteredBlogs.map((b) => (
              <div
                key={b._id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={b.coverImage}
                    alt={b.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 bg-navy-900/90 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded shadow">
                    {b.category}
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center gap-3 text-[11px] text-slate-400 mb-2">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> {b.readTime || '5 min read'}
                      </span>
                      <span>•</span>
                      <span>
                        {new Date(b.createdAt).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </span>
                    </div>

                    <h2 className="font-heading font-bold text-navy-950 text-base mb-2 group-hover:text-safety-600 transition line-clamp-2">
                      <Link to={b.targetUrl || `/blog/${b.slug}`}>{b.title}</Link>
                    </h2>

                    <p className="text-slate-600 text-xs leading-relaxed line-clamp-3">
                      {b.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] text-slate-500 font-medium">
                      By {b.author?.name || 'Technical Team'}
                    </span>
                    <Link
                      to={b.targetUrl || `/blog/${b.slug}`}
                      className="text-xs font-bold text-navy-900 group-hover:text-safety-600 flex items-center gap-1 transition"
                    >
                      Read Full Article <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default BlogsPage;
