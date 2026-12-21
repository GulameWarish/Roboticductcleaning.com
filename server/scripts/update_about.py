with open(r'f:\college project\Roboticductcleaning\client\src\pages\AboutPage.jsx', 'r', encoding='utf-8') as f:
    content = f.read()

# Replace Certifications Section
cert_section_old = """          <div className="max-w-4xl mx-auto space-y-6">
            {/* NADCA */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-5">
              <img
                src="/images/acme/badge-nadca.png"
                alt="NADCA"
                className="w-16 h-16 object-contain shrink-0"
              />
              <div>
                <h3 className="text-lg font-heading font-bold text-slate-900">
                  NADCA (National Air Duct Cleaners Association)
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Certified for ASCS and CVI standards in HVAC inspection and cleaning.
                </p>
              </div>
            </div>

            {/* NFPA */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-5">
              <img
                src="/images/acme/badge-nfpa.png"
                alt="NFPA Member"
                className="w-16 h-16 object-contain shrink-0"
              />
              <div>
                <h3 className="text-lg font-heading font-bold text-slate-900">
                  NFPA (National Fire Protection Association)
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Strictly adhering to NFPA 96 standards for kitchen exhaust and fire safety.
                </p>
              </div>
            </div>

            {/* IKECA */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-5">
              <img
                src="/images/acme/badge-ikeca.png"
                alt="IKECA"
                className="w-16 h-16 object-contain shrink-0"
              />
              <div>
                <h3 className="text-lg font-heading font-bold text-slate-900">
                  IKECA (International Kitchen Exhaust Cleaning Association)
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Committed to the highest global standards for grease removal and fire prevention.
                </p>
              </div>
            </div>

            {/* ASHRAE */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-5">
              <img
                src="/images/acme/badge-ashrae.png"
                alt="ASHRAE"
                className="w-16 h-16 object-contain shrink-0"
              />
              <div>
                <h3 className="text-lg font-heading font-bold text-slate-900">
                  ASHRAE (American Society of Heating, Refrigerating and Air-Conditioning Engineers)
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Implementing the latest scientific guidelines for ventilation and air quality.
                </p>
              </div>
            </div>

            {/* ISO 9001 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-5">
              <img
                src="/images/badges/iso_9001.png"
                alt="ISO 9001:2015"
                className="w-16 h-16 object-contain shrink-0"
              />
              <div>
                <h3 className="text-lg font-heading font-bold text-slate-900">
                  ISO 9001:2015 Quality Management
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Certified Quality Management Systems ensuring consistent, reproducible engineering standards.
                </p>
              </div>
            </div>

            {/* ISO 14001 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-5">
              <img
                src="/images/badges/iso_14001.png"
                alt="ISO 14001 Environmental Management"
                className="w-16 h-16 object-contain shrink-0"
              />
              <div>
                <h3 className="text-lg font-heading font-bold text-slate-900">
                  ISO 14001:2015 Environmental Management
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Eco-friendly, biodegradable chemical degreasers protecting facility ecosystems and ambient air.
                </p>
              </div>
            </div>

            {/* OHSAS 18001 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-5">
              <img
                src="/images/badges/ohsas_18001.png"
                alt="OHSAS 18001 Occupational Health & Safety"
                className="w-16 h-16 object-contain shrink-0"
              />
              <div>
                <h3 className="text-lg font-heading font-bold text-slate-900">
                  OHSAS 18001 Occupational Health & Safety
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Certified safety protocols for high-bay rigging, confined space entry, and live facility shutdown work.
                </p>
              </div>
            </div>

            {/* ISHRAE & IAQA */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-5">
              <img
                src="/images/badges/ishrae.png"
                alt="ISHRAE Member"
                className="w-16 h-16 object-contain shrink-0"
              />
              <div>
                <h3 className="text-lg font-heading font-bold text-slate-900">
                  ISHRAE & IAQA Standards
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Active adherence to Indian Society of Heating Refrigerating and Air Conditioning Engineers guidelines.
                </p>
              </div>
            </div>
          </div>"""

cert_section_new = """          <div className="max-w-4xl mx-auto space-y-6">
            {/* ISO 9001 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-5 hover:border-rose-400 transition">
              <img
                src="/images/badges/iso_9001.png"
                alt="ISO 9001:2015"
                className="w-20 h-20 object-contain shrink-0"
              />
              <div>
                <h3 className="text-lg font-heading font-bold text-slate-900">
                  ISO 9001:2015 Quality Management Systems
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Certified Quality Management Systems ensuring consistent, reproducible engineering execution across all HVAC and kitchen exhaust maintenance projects.
                </p>
              </div>
            </div>

            {/* OHSAS 18001 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-5 hover:border-rose-400 transition">
              <img
                src="/images/badges/ohsas_18001.png"
                alt="OHSAS 18001"
                className="w-20 h-20 object-contain shrink-0"
              />
              <div>
                <h3 className="text-lg font-heading font-bold text-slate-900">
                  OHSAS 18001 / ISO 45001 Occupational Health & Safety
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Certified occupational safety protocols for confined-space duct entry, heavy industrial rigging, and hazardous kitchen grease remediation.
                </p>
              </div>
            </div>

            {/* ISHRAE */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-5 hover:border-rose-400 transition">
              <img
                src="/images/badges/ishrae.png"
                alt="ISHRAE Member"
                className="w-20 h-20 object-contain shrink-0"
              />
              <div>
                <h3 className="text-lg font-heading font-bold text-slate-900">
                  ISHRAE (Indian Society of Heating, Refrigerating & Air Conditioning Engineers)
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Corporate member implementing national Indian HVAC standards for commercial ventilation efficiency, AHU performance, and clean air balance.
                </p>
              </div>
            </div>

            {/* ISO 14001 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-5 hover:border-rose-400 transition">
              <img
                src="/images/badges/iso_14001.png"
                alt="ISO 14001"
                className="w-20 h-20 object-contain shrink-0"
              />
              <div>
                <h3 className="text-lg font-heading font-bold text-slate-900">
                  ISO 14001:2015 Environmental Management System
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Strict environmental stewardship utilizing 100% biodegradable, non-toxic, food-grade safe chemical agents that safeguard building occupants and wastewater.
                </p>
              </div>
            </div>

            {/* MSME */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-5 hover:border-rose-400 transition">
              <img
                src="/images/badges/msme.png"
                alt="MSME Govt of India"
                className="w-20 h-20 object-contain shrink-0"
              />
              <div>
                <h3 className="text-lg font-heading font-bold text-slate-900">
                  MSME Registered Enterprise (Government of India)
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Officially registered Micro, Small & Medium Enterprise with the Government of India, delivering certified contracting for PSUs and corporate enterprises.
                </p>
              </div>
            </div>

            {/* IAQA */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-5 hover:border-rose-400 transition">
              <img
                src="/images/badges/iaqa.png"
                alt="IAQA Member"
                className="w-20 h-20 object-contain shrink-0"
              />
              <div>
                <h3 className="text-lg font-heading font-bold text-slate-900">
                  IAQA (Indoor Air Quality Association)
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Adherence to global indoor air quality science for airborne particulate removal, fungal spore eradication, and hospital sterile environment protection.
                </p>
              </div>
            </div>
          </div>"""

if cert_section_old in content:
    content = content.replace(cert_section_old, cert_section_new)
    print("Updated AboutPage.jsx certifications successfully!")
else:
    print("Could not match cert_section_old")

with open(r'f:\college project\Roboticductcleaning\client\src\pages\AboutPage.jsx', 'w', encoding='utf-8') as f:
    f.write(content)
