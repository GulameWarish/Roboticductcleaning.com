import os

home_path = r'f:\college project\Roboticductcleaning\client\src\pages\HomePage.jsx'
with open(home_path, 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Add imports if not present
if 'InteractiveIndiaMap' not in content:
    content = content.replace(
        "import SEO from '../components/common/SEO';",
        "import SEO from '../components/common/SEO';\nimport InteractiveIndiaMap from '../components/common/InteractiveIndiaMap';\nimport RoboticViewfinderView from '../components/common/RoboticViewfinderView';"
    )
    print("1. Added InteractiveIndiaMap and RoboticViewfinderView imports")

# 2. Update realProjects array to 6 sites
projects_target_start = "  // 5 Real Project Sites Data (from official Shukla Enterprises PDF Reports)"
projects_replacement = """  // 6 Real Project Sites Data (from official Shukla Enterprises PDF Reports)
  const realProjects = [
    {
      name: 'Radisson Resort Hatgad Saputara',
      shortName: 'Radisson Resort',
      location: 'Saputara-Nashik Highway, Hatgad, Nashik, Maharashtra - 422211',
      serviceType: '5-Star Luxury Resort Kitchen Exhaust Cleaning',
      category: 'Hotels & Luxury Resorts',
      beforeImage: '/images/real_projects/radisson_resort/photo_1.jpeg',
      afterImage: '/images/real_projects/radisson_resort/photo_2.jpeg',
      overviewImage: '/images/real_projects/radisson_resort/before_after_overview.png',
      scope: 'Nighttime comprehensive chemical degreasing of 5 resort kitchen hoods, grease ducts, plenum chambers, and high-static rooftop blowers. Official PO #2610000055 issued by Neelkanth Leisure LLP.',
      keyResult: 'Zero operational downtime for dining halls; exhaust motor load reduced and hood suction boosted by 35%.',
    },
    {
      name: 'Fresenius Kabi Oncology Ltd.',
      shortName: 'Fresenius Kabi',
      location: 'Baddi 2, Nalagarh, Solan (H.P.) - 174101',
      serviceType: 'Commercial Kitchen & Exhaust Duct Degreasing',
      category: 'Pharmaceutical Plant Facility',
      beforeImage: '/images/real_projects/fresenius_kabi/photo_1.jpeg',
      afterImage: '/images/real_projects/fresenius_kabi/photo_2.jpeg',
      overviewImage: '/images/real_projects/fresenius_kabi/before_after_overview.png',
      scope: 'Deep cleaning and chemical degreasing of commercial kitchen hoods, exhaust duct risers, grease filters, and centrifugal blowers.',
      keyResult: '100% of flammable grease removed to bare metal; fire safety compliance fully certified.',
    },
    {
      name: 'Kiran Hospital & Medical College',
      shortName: 'Kiran Medical College',
      location: 'Katargam, Surat, Gujarat - 395004',
      serviceType: 'Hospital HVAC & Cleanroom Duct Decontamination',
      category: 'Healthcare & Medical Institutions',
      beforeImage: '/images/real_projects/kiran_medical_college/photo_1.jpeg',
      afterImage: '/images/real_projects/kiran_medical_college/photo_2.jpeg',
      overviewImage: '/images/real_projects/kiran_medical_college/before_after_overview.png',
      scope: 'Multi-speciality medical college and hospital HVAC duct decontamination, robotic inspection, AHU biocidal disinfection, and dietary kitchen grease duct cleaning.',
      keyResult: 'NABH air quality standards fully satisfied; sterile operating theater air balance verified with 99.8% pathogen reduction.',
    },
    {
      name: 'Sri Balaji Action Medical Institute',
      shortName: 'Balaji Action Hospital',
      location: 'Paschim Vihar, New Delhi - 110063',
      serviceType: 'Hospital Dietary Kitchen & Duct Sanitization',
      category: 'Healthcare & Super-Specialty Hospitals',
      beforeImage: '/images/real_projects/sri_balaji_action/photo_1.jpeg',
      afterImage: '/images/real_projects/sri_balaji_action/photo_2.jpeg',
      overviewImage: '/images/real_projects/sri_balaji_action/before_after_overview.png',
      scope: 'Hospital dietary kitchen exhaust degreasing, duct sanitization, and microbial biocidal fogging under NABH healthcare guidelines.',
      keyResult: 'NABH air hygiene standards fully satisfied; fire safety clearance and microbial decontamination issued.',
    },
    {
      name: 'Mira Engineering Pvt. Ltd.',
      shortName: 'Mira Engineering',
      location: 'Serampore, Hooghly - 712201, West Bengal',
      serviceType: 'Industrial Kitchen & Grease Duct Cleaning',
      category: 'Industrial Kitchens & Corporate Facilities',
      beforeImage: '/images/real_projects/mira_engineering/photo_1.jpeg',
      afterImage: '/images/real_projects/mira_engineering/photo_2.jpeg',
      overviewImage: '/images/real_projects/mira_engineering/before_after_overview.png',
      scope: 'Exhaust canopy degreasing, baffle filter chemical wash, horizontal and vertical grease duct extraction.',
      keyResult: 'All carbonized grease layers eliminated; ventilation restored to bare metal hygiene.',
    },
    {
      name: 'Mahindra Holidays & Resorts India (CM Emerald Palm)',
      shortName: 'Mahindra Holidays (Goa)',
      location: 'Pedda, Varca, Salcete, Goa - 403721',
      serviceType: 'Luxury Resort Kitchen Canopy & Grease Duct Remediation',
      category: 'Hotels & Luxury Resorts',
      beforeImage: '/images/real_projects/club_mahindra/page_3_img_1.jpg',
      afterImage: '/images/real_projects/club_mahindra/page_3_img_2.jpg',
      overviewImage: '/images/real_projects/club_mahindra/page_4_img_1.jpg',
      scope: 'Comprehensive degreasing and robotic inspection of Club Mahindra Emerald Palm Goa resort kitchen hoods, grease ducts, plenum chambers, and high-static blowers.',
      keyResult: 'Heavy grease accumulation removed to bare metal; zero interruption to guest culinary operations.',
    },
  ];"""

# Replace realProjects block
start_pos = content.find("  // 5 Real Project Sites Data (from official Shukla Enterprises PDF Reports)")
end_pos = content.find("  // Full Roster of Trusted Leading Organizations from Shukla Enterprises PDF")
if start_pos != -1 and end_pos != -1:
    content = content[:start_pos] + projects_replacement + "\n\n" + content[end_pos:]
    print("2. Replaced realProjects array with 6 sites")
else:
    print("Warning: Could not locate realProjects block")

# 3. Update allClients array with real logo images
clients_replacement = """  // Full Roster of Trusted Leading Organizations from Shukla Enterprises PDF with Official Logos
  const allClients = [
    // Govt & PSUs
    { name: 'ONGC', sub: 'Oil & Natural Gas Corp', category: 'Government & PSUs', tag: 'PSU', logo: '/images/clients_official/ongc.png' },
    { name: 'ISRO', sub: 'Space Research Organisation', category: 'Government & PSUs', tag: 'Govt of India', logo: '/images/clients_official/isro.png' },
    { name: 'NTPC', sub: 'National Thermal Power', category: 'Government & PSUs', tag: 'PSU', logo: '/images/clients_official/ntpc.png' },
    { name: 'BHEL', sub: 'Bharat Heavy Electricals', category: 'Government & PSUs', tag: 'PSU', logo: '/images/clients_official/bhel.png' },
    { name: 'SPMCIL', sub: 'Security Printing & Minting', category: 'Government & PSUs', tag: 'Govt of India', logo: '/images/clients_official/spmcil.png' },
    { name: 'British High Commission', sub: 'New Delhi High Commission', category: 'Government & PSUs', tag: 'Diplomatic', logo: '/images/clients_official/british_high_commission.png' },
    { name: 'Indian Air Force Hospital', sub: 'Armed Forces Medical Services', category: 'Government & PSUs', tag: 'Defence', logo: '/images/clients_official/indian_air_force.png' },
    { name: 'Rifle Factory Ishapore', sub: 'Ministry of Defence', category: 'Government & PSUs', tag: 'Defence', logo: '/images/clients_official/rifle_factory_ishapore.png' },
    { name: 'AHRR Army Hospital', sub: 'Research & Referral', category: 'Government & PSUs', tag: 'Defence Health', logo: '/images/clients_official/army_hospital_ahrr.png' },
    { name: 'Analogics', sub: 'Redefining Technologies', category: 'Government & PSUs', tag: 'Technology', logo: '/images/clients_official/analogics.png' },
    
    // Hospitality
    { name: 'Taj Hotels', sub: 'Palaces & Resorts', category: 'Hotels & Hospitality', tag: '5-Star Luxury', logo: '/images/clients_official/taj.png' },
    { name: 'The Leela Palaces', sub: 'Hotels & Resorts', category: 'Hotels & Hospitality', tag: '5-Star Luxury', logo: '/images/clients_official/the_leela.png' },
    { name: 'ITC Hotels', sub: 'Responsible Luxury', category: 'Hotels & Hospitality', tag: 'Luxury', logo: '/images/clients_official/itc_hotels.png' },
    { name: 'Radisson Hotels', sub: 'Radisson Shimla & Hatgad', category: 'Hotels & Hospitality', tag: '5-Star', logo: '/images/clients_official/radisson.png' },
    { name: 'Club Mahindra', sub: 'Holidays & Resorts India', category: 'Hotels & Hospitality', tag: 'Luxury Resorts', logo: '/images/clients_official/club_mahindra.png' },
    { name: 'Hyatt Regency', sub: 'Luxury Hotels & Resorts', category: 'Hotels & Hospitality', tag: '5-Star', logo: '/images/clients_official/hyatt_regency.png' },
    { name: 'Novotel Hotels', sub: 'Hotels, Suites & Resorts', category: 'Hotels & Hospitality', tag: 'Hospitality', logo: '/images/clients_official/novotel.png' },
    { name: 'Lemon Tree Hotels', sub: 'Premier Business Hotels', category: 'Hotels & Hospitality', tag: 'Hospitality', logo: '/images/clients_official/lemon_tree.png' },
    { name: 'The Khyber', sub: 'Himalayan Resort & Spa', category: 'Hotels & Hospitality', tag: 'Resort & Spa', logo: '/images/clients_official/the_khyber.png' },
    { name: 'Fortune Hotels', sub: 'Member ITC Hotels Group', category: 'Hotels & Hospitality', tag: 'Business Hotels', logo: '/images/clients_official/fortune_itc.png' },
    { name: 'Burger King', sub: 'Commercial Kitchens Chain', category: 'Hotels & Hospitality', tag: 'Quick Service', logo: '/images/clients_official/burger_king.png' },
    { name: 'Namaste India', sub: 'Dairy & Food Facilities', category: 'Hotels & Hospitality', tag: 'Food & Dairy', logo: '/images/clients_official/namaste_india.png' },

    // Hospitals & Healthcare
    { name: 'AIIMS New Delhi', sub: 'Apex Medical Institute', category: 'Hospitals & Healthcare', tag: 'Apex Healthcare', logo: '/images/clients_official/aiims.png' },
    { name: 'PGIMER Chandigarh', sub: 'Medical Education & Research', category: 'Hospitals & Healthcare', tag: 'National Institute', logo: '/images/clients_official/pgimer.png' },
    { name: 'Fortis Healthcare', sub: 'Fortis Kolkata & Pan-India', category: 'Hospitals & Healthcare', tag: 'Super Specialty', logo: '/images/clients_official/fortis.png' },
    { name: 'Apollo Hospitals', sub: 'Touching Lives', category: 'Hospitals & Healthcare', tag: 'Healthcare Group', logo: '/images/clients_official/apollo_hospitals.png' },
    { name: 'Kiran Hospital', sub: 'Kiran Medical College, Surat', category: 'Hospitals & Healthcare', tag: 'Medical College', logo: '/images/clients_official/kiran_hospital.png' },
    { name: 'CARE Hospitals', sub: 'Multi-Specialty Healthcare', category: 'Hospitals & Healthcare', tag: 'Hospitals', logo: '/images/clients_official/care_hospitals.png' },
    { name: 'Aster DM Healthcare', sub: 'Aster Hospitals Network', category: 'Hospitals & Healthcare', tag: 'Healthcare', logo: '/images/clients_official/aster_healthcare.png' },
    { name: 'CK Birla Hospitals', sub: 'RBH Jaipur', category: 'Hospitals & Healthcare', tag: 'Super Specialty', logo: '/images/clients_official/ck_birla_hospital.png' },
    { name: 'Prakash Netra Kendr', sub: 'Specialty Eye & Surgery Center', category: 'Hospitals & Healthcare', tag: 'Specialty Center', logo: '/images/clients_official/prakash_netra_kendr.png' },

    // Industry & Engineering
    { name: 'DLF & DLF Magnolias', sub: 'Golf Links & Cyber City', category: 'Industry & Engineering', tag: 'Infrastructure', logo: '/images/clients_official/dlf.png' },
    { name: 'The Crest', sub: 'DLF Ultra Luxury Residences', category: 'Industry & Engineering', tag: 'High-Rise IAQ', logo: '/images/clients_official/the_crest.png' },
    { name: 'Colliers', sub: 'Corporate Real Estate & FM', category: 'Industry & Engineering', tag: 'Facility Mgmt', logo: '/images/clients_official/colliers.png' },
    { name: 'Aditya Birla Nuvo', sub: 'Industrial Conglomerate', category: 'Industry & Engineering', tag: 'Conglomerate', logo: '/images/clients_official/aditya_birla.png' },
    { name: 'Simbhaoli Sugars', sub: 'Sugar & Chemical Refining', category: 'Industry & Engineering', tag: 'Refining Plants', logo: '/images/clients_official/simbhaoli_sugars.png' },
    { name: 'Bajaj Energy', sub: 'Power Generation & Turbines', category: 'Industry & Engineering', tag: 'Power Plants', logo: '/images/clients_official/bajaj_energy.png' },
    { name: 'Triveni Engineering', sub: 'Heavy Engineering & Turbines', category: 'Industry & Engineering', tag: 'Engineering', logo: '/images/clients_official/triveni.png' },
    { name: 'Yash Papers', sub: 'Paper & Packaging Mills', category: 'Industry & Engineering', tag: 'Manufacturing', logo: '/images/clients_official/yash_papers.png' },
    { name: 'KEI Wires & Cables', sub: 'Power Behind the Power', category: 'Industry & Engineering', tag: 'Manufacturing', logo: '/images/clients_official/kei_wires.png' },
    { name: 'Adani University', sub: 'Educational & Research Campus', category: 'Industry & Engineering', tag: 'Campus IAQ', logo: '/images/clients_official/adani_university.png' },
    { name: 'Patel Infrastructure', sub: 'Engineering & Construction Ltd.', category: 'Industry & Engineering', tag: 'Infrastructure', logo: '/images/clients_official/patel_infrastructure.png' },
  ];"""

start_pos_c = content.find("  // Full Roster of Trusted Leading Organizations from Shukla Enterprises PDF")
end_pos_c = content.find("  const filteredClients =")
if start_pos_c != -1 and end_pos_c != -1:
    content = content[:start_pos_c] + clients_replacement + "\n\n" + content[end_pos_c:]
    print("3. Replaced allClients array with official logo data")
else:
    print("Warning: Could not locate allClients block")

# 4. Remove NADCA and NFPA badges from the Since 2009 section and ensure 6 authentic badges
badges_old = """                  <div className="p-2 bg-slate-50 rounded-lg border border-slate-200 hover:border-slate-300 transition shadow-sm">
                    <img
                      src="/images/acme/badge-nadca.png"
                      alt="NADCA Guidelines"
                      className="h-10 sm:h-12 w-auto object-contain hover:scale-105 transition"
                    />
                  </div>
                  <div className="p-2 bg-slate-50 rounded-lg border border-slate-200 hover:border-slate-300 transition shadow-sm">
                    <img
                      src="/images/acme/badge-nfpa.png"
                      alt="NFPA 96 Compliance"
                      className="h-10 sm:h-12 w-auto object-contain hover:scale-105 transition"
                    />
                  </div>"""

badges_new = """                  <div className="p-2 bg-slate-50 rounded-lg border border-slate-200 hover:border-slate-300 transition shadow-sm">
                    <img
                      src="/images/badges/msme.png"
                      alt="MSME Government of India"
                      className="h-10 sm:h-12 w-auto object-contain hover:scale-105 transition"
                    />
                  </div>"""

if badges_old in content:
    content = content.replace(badges_old, badges_new)
    print("4. Replaced NADCA/NFPA badges with MSME badge")

# 5. Update client cards grid rendering to display clean official logo images
client_cards_old = """          {/* Interactive Client Cards with Smooth Hover Effects */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {filteredClients.map((client, i) => (
              <div
                key={i}
                className="group relative p-4 bg-slate-50 hover:bg-white rounded-2xl border border-slate-200 hover:border-rose-400/60 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between h-28"
              >
                <div>
                  <div className="flex items-center justify-between gap-1 mb-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 group-hover:text-rose-600 transition">
                      {client.tag}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-300 group-hover:bg-rose-500 transition"></span>
                  </div>
                  <h4 className="font-heading font-bold text-slate-800 group-hover:text-slate-900 text-xs sm:text-sm line-clamp-1">
                    {client.name}
                  </h4>
                  <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                    {client.sub}
                  </p>
                </div>

                <div className="w-full h-0.5 bg-slate-200 group-hover:bg-gradient-to-r group-hover:from-rose-500 group-hover:to-orange-500 rounded transition-all"></div>
              </div>
            ))}
          </div>"""

client_cards_new = """          {/* Interactive Client Cards with Clean Official Logos & 3D Hover */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {filteredClients.map((client, i) => (
              <div
                key={i}
                className="group relative p-4 bg-white hover:bg-slate-50/80 rounded-2xl border border-slate-200 hover:border-rose-500 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between h-36"
              >
                <div className="flex items-center justify-between gap-1 mb-1">
                  <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 group-hover:text-rose-600 transition">
                    {client.tag}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-200 group-hover:bg-rose-500 transition"></span>
                </div>

                {/* Clean Logo Container */}
                <div className="h-16 flex items-center justify-center p-1 my-0.5">
                  <img
                    src={client.logo}
                    alt={`${client.name} logo`}
                    className="max-h-full max-w-full object-contain filter group-hover:scale-110 transition-transform duration-300"
                    loading="lazy"
                  />
                </div>

                <div className="pt-1.5 border-t border-slate-100">
                  <h4 className="font-heading font-bold text-slate-900 text-[11px] sm:text-xs truncate">
                    {client.name}
                  </h4>
                  <p className="text-[10px] text-slate-500 truncate">
                    {client.sub}
                  </p>
                </div>
              </div>
            ))}
          </div>"""

if client_cards_old in content:
    content = content.replace(client_cards_old, client_cards_new)
    print("5. Updated client cards grid to render clean logo images")
else:
    print("Warning: Could not locate client_cards_old block")

# 6. Replace static India map image with InteractiveIndiaMap
map_target_old = """            {/* Left: Real Acme Duct India Map Graphic */}
            <div className="lg:col-span-6 flex flex-col items-center">
              <div className="relative max-w-md w-full">
                <img
                  src="/images/acme/map-india.png"
                  alt="Pan-India operational hubs and serviceable presence"
                  className="w-full h-auto object-contain drop-shadow-md"
                />
              </div>
              <div className="mt-4 flex items-center justify-center gap-6 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500 inline-block"></span>
                  <span>Active Hubs (Lucknow HQ, Delhi, Kerala)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-sky-400 inline-block"></span>
                  <span>14 Serviceable Metros Across India</span>
                </div>
              </div>
            </div>"""

map_target_new = """            {/* Left: Interactive India Map with Hover Location Cards */}
            <div className="lg:col-span-6 flex flex-col items-center">
              <InteractiveIndiaMap />
            </div>"""

if map_target_old in content:
    content = content.replace(map_target_old, map_target_new)
    print("6. Replaced static map graphic with InteractiveIndiaMap component")
else:
    print("Warning: Could not locate map_target_old block")

# 7. Wrap Services in RoboticViewfinderView
services_grid_old = """          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {realServices.map((service) => (
              <div
                key={service.slug}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
              >"""

services_grid_new = """          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {realServices.map((service) => (
              <RoboticViewfinderView
                key={service.slug}
                reticleText={`ROBOTIC SCAN: ${service.title.toUpperCase()}`}
                scale={1.03}
                className="h-full"
              >
              <div
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between h-full"
              >"""

services_grid_end_old = """                </div>
              </div>
            ))}
          </div>"""

services_grid_end_new = """                </div>
              </div>
              </RoboticViewfinderView>
            ))}
          </div>"""

if services_grid_old in content and services_grid_end_old in content:
    content = content.replace(services_grid_old, services_grid_new)
    content = content.replace(services_grid_end_old, services_grid_end_new)
    print("7. Wrapped services grid with RoboticViewfinderView")

# 8. Wrap Project Before/After Card with RoboticViewfinderView
proj_card_old = """          {/* Active Project Card with Interactive Before/After Comparison */}
          {realProjects[activeProjectTab] && (
            <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xl space-y-8">"""

proj_card_new = """          {/* Active Project Card with Interactive Before/After Comparison & 3D Telescope Effect */}
          {realProjects[activeProjectTab] && (
            <RoboticViewfinderView
              key={activeProjectTab}
              reticleText={`PROJECT AUDIT: ${realProjects[activeProjectTab].shortName.toUpperCase()}`}
              scale={1.015}
              className="w-full"
            >
            <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xl space-y-8">"""

proj_card_end_old = """            </div>
          )}"""

proj_card_end_new = """            </div>
            </RoboticViewfinderView>
          )}"""

if proj_card_old in content and proj_card_end_old in content:
    content = content.replace(proj_card_old, proj_card_new)
    content = content.replace(proj_card_end_old, proj_card_end_new)
    print("8. Wrapped project showcase card with RoboticViewfinderView")

with open(home_path, 'w', encoding='utf-8') as f:
    f.write(content)
print("Finished updating HomePage.jsx successfully!")
