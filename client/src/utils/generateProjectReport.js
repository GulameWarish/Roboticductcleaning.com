/**
 * Official Shukla Enterprises Project Handover & Inspection Report Generator
 * Generates an official, printable A4 PDF handover document with Before/After photos and Certificate.
 */
export const printProjectReport = (project) => {
  if (!project) return;

  const printWindow = window.open('', '_blank', 'width=950,height=1100');
  if (!printWindow) {
    alert('Please allow popups to view and download the official Project PDF report.');
    return;
  }

  const auditId = 'SE-RDC-' + (project.id ? String(project.id).replace(/[^0-9]/g, '').slice(-6) : Math.floor(100000 + Math.random() * 900000));
  const completionDate = project.completionDate || new Date().toISOString().split('T')[0];

  const htmlContent = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>Project Inspection & Handover Report - ${project.name || 'Commercial Facility'}</title>
      <style>
        @page {
          size: A4;
          margin: 15mm 15mm 15mm 15mm;
        }
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
        }
        body {
          color: #0f172a;
          background: #ffffff;
          padding: 20px;
          line-height: 1.4;
          font-size: 12px;
        }
        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 3px solid #e11d48;
          padding-bottom: 12px;
          margin-bottom: 16px;
        }
        .logo-box {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .logo-img {
          height: 60px;
          width: auto;
          object-contain: contain;
        }
        .company-title {
          font-size: 18px;
          font-weight: 900;
          color: #0f172a;
          text-transform: uppercase;
          letter-spacing: -0.5px;
        }
        .company-sub {
          font-size: 10px;
          color: #64748b;
          font-weight: 600;
        }
        .header-meta {
          text-align: right;
          font-size: 10px;
          color: #475569;
        }
        .report-title-badge {
          background: #0f172a;
          color: #ffffff;
          display: inline-block;
          padding: 4px 12px;
          border-radius: 4px;
          font-size: 11px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 14px;
        }
        .info-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          padding: 12px;
          margin-bottom: 18px;
        }
        .info-item {
          font-size: 11px;
        }
        .info-label {
          font-weight: 700;
          color: #64748b;
          text-transform: uppercase;
          font-size: 9px;
          display: block;
        }
        .info-value {
          font-weight: 800;
          color: #0f172a;
          font-size: 12px;
        }
        .section-heading {
          font-size: 13px;
          font-weight: 800;
          color: #0f172a;
          text-transform: uppercase;
          border-left: 4px solid #e11d48;
          padding-left: 8px;
          margin: 16px 0 10px 0;
        }
        .photo-comparison {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
          margin-bottom: 16px;
        }
        .photo-card {
          border: 1px solid #cbd5e1;
          border-radius: 8px;
          overflow: hidden;
          background: #ffffff;
        }
        .photo-label {
          padding: 6px 10px;
          font-weight: 800;
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .photo-label.before {
          background: #fee2e2;
          color: #991b1b;
          border-bottom: 1px solid #fecaca;
        }
        .photo-label.after {
          background: #dcfce7;
          color: #166534;
          border-bottom: 1px solid #bbf7d0;
        }
        .photo-img {
          width: 100%;
          height: 190px;
          object-fit: cover;
          display: block;
        }
        .photo-desc {
          padding: 6px 10px;
          font-size: 10px;
          color: #475569;
          background: #f8fafc;
        }
        .scope-box {
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          padding: 10px 14px;
          font-size: 11px;
          color: #334155;
          margin-bottom: 16px;
        }
        .certificate-section {
          border: 2px dashed #0284c7;
          border-radius: 8px;
          padding: 12px;
          background: #f0f9ff;
          margin-bottom: 16px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .cert-stamp {
          border: 2px solid #0284c7;
          color: #0284c7;
          font-weight: 900;
          padding: 6px 12px;
          border-radius: 6px;
          text-transform: uppercase;
          font-size: 11px;
          letter-spacing: 0.5px;
          transform: rotate(-3deg);
        }
        .footer-signatures {
          margin-top: 24px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          border-top: 1px solid #cbd5e1;
          padding-top: 14px;
        }
        .sign-box {
          font-size: 10px;
          color: #64748b;
        }
        .sign-space {
          height: 40px;
        }
        .sign-name {
          font-weight: 800;
          color: #0f172a;
          font-size: 11px;
        }
        .no-print-bar {
          background: #0f172a;
          color: white;
          padding: 10px 16px;
          border-radius: 8px;
          margin-bottom: 16px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .print-btn {
          background: #e11d48;
          color: white;
          border: none;
          padding: 8px 16px;
          border-radius: 6px;
          font-weight: 800;
          cursor: pointer;
          font-size: 11px;
          text-transform: uppercase;
        }
        @media print {
          .no-print-bar {
            display: none !important;
          }
          body {
            padding: 0;
          }
        }
      </style>
    </head>
    <body>
      <div class="no-print-bar">
        <span>Official Shukla Enterprises Client Handover & Compliance Document</span>
        <button class="print-btn" onclick="window.print()">Print / Save as PDF</button>
      </div>

      <!-- Header -->
      <div class="header">
        <div class="logo-box">
          <img src="/images/robotic_duct_cleaning_logo.webp" alt="Logo" class="logo-img" onerror="this.src='/images/robotic_duct_cleaning_logo.webp'">
          <div>
            <div class="company-title">SHUKLA ENTERPRISES</div>
            <div class="company-sub">Industrial & Commercial Robotic Duct Cleaning | Est. 1995</div>
            <div class="company-sub">ISO 9001:2015 • ISO 14001 • OHSAS 18001 • ISHRAE Corporate Member</div>
          </div>
        </div>
        <div class="header-meta">
          <div><strong>Audit Ref:</strong> ${auditId}</div>
          <div><strong>Date:</strong> ${completionDate}</div>
          <div><strong>Helpline:</strong> +91 88969 21318</div>
          <div><strong>Web:</strong> roboticductcleaning.com</div>
        </div>
      </div>

      <div class="report-title-badge">Certified Clean-to-Bare-Metal Inspection & Handover Report</div>

      <!-- Facility Information -->
      <div class="info-grid">
        <div class="info-item">
          <span class="info-label">Project / Facility</span>
          <span class="info-value">${project.name || 'Commercial Establishment'}</span>
        </div>
        <div class="info-item">
          <span class="info-label">Client Organization</span>
          <span class="info-value">${project.clientName || project.shortName || project.name}</span>
        </div>
        <div class="info-item">
          <span class="info-label">Facility Location</span>
          <span class="info-value">${project.location || 'Pan-India'}</span>
        </div>
        <div class="info-item">
          <span class="info-label">Service Executed</span>
          <span class="info-value">${project.serviceType || 'Robotic HVAC & Kitchen Exhaust Degreasing'}</span>
        </div>
      </div>

      <!-- Photographic Verification Evidence -->
      <div class="section-heading">Photographic Before & After Verification</div>
      <div class="photo-comparison">
        <div class="photo-card">
          <div class="photo-label before">BEFORE CLEANING — AS RECEIVED</div>
          <img src="${project.beforeImage || '/images/hero-robotic.png'}" alt="Before Cleaning" class="photo-img">
          <div class="photo-desc">Pre-cleaning internal duct status showing heavy combustible grease / microbial particulate deposit.</div>
        </div>
        <div class="photo-card">
          <div class="photo-label after">AFTER CLEANING — BARE METAL RESTORED</div>
          <img src="${project.afterImage || '/images/services_real/hvac_duct_round_before_after.png'}" alt="After Cleaning" class="photo-img">
          <div class="photo-desc">Post-remediation bare metal inspection verifying 100% deposit removal, airflow restored, and sanitized.</div>
        </div>
      </div>

      <!-- Scope of Remediation -->
      <div class="section-heading">Remediation Methodology & Scope of Work</div>
      <div class="scope-box">
        <p><strong>Work Executed:</strong> ${project.scope || 'Comprehensive robotic rotary scrubbing, negative air H14 HEPA extraction, and food-safe chemical degreasing down to bare metal.'}</p>
        <p style="margin-top: 6px;"><strong>Certified Result:</strong> ${project.keyResult || '100% of grease and particulate matter cleared; NFPA 96 and ISHRAE compliance certified.'}</p>
      </div>

      <!-- Certificate & Compliance Seal -->
      <div class="certificate-section">
        <div>
          <div style="font-weight: 800; font-size: 12px; color: #0369a1;">OFFICIAL COMPLETION & FIRE SAFETY CLEARANCE</div>
          <div style="font-size: 10px; color: #475569; margin-top: 2px;">
            ${project.certificateUrl ? 'Shukla Enterprises verified compliance certificate attached with this project portfolio.' : 'Certified under Shukla Enterprises Standard Operating Procedures for HVAC and Kitchen Duct Safety.'}
          </div>
          <div style="font-size: 9px; color: #64748b; margin-top: 4px;">Certificate Ref: CERT-${auditId} | Verification: www.roboticductcleaning.com</div>
        </div>
        <div class="cert-stamp">CERTIFIED BARE METAL</div>
      </div>

      <!-- Signatures -->
      <div class="footer-signatures">
        <div class="sign-box">
          <div class="sign-name">For Shukla Enterprises</div>
          <div class="sign-space"></div>
          <div>Authorized Lead Engineering Inspector</div>
          <div>Chief Technical Operations • Pan-India Hub</div>
        </div>
        <div class="sign-box" style="text-align: right;">
          <div class="sign-name">Client Acceptance & Handover</div>
          <div class="sign-space"></div>
          <div>Chief Engineer / Facility Manager</div>
          <div>${project.clientName || project.shortName || project.name}</div>
        </div>
      </div>
    </body>
    </html>
  `;

  printWindow.document.open();
  printWindow.document.write(htmlContent);
  printWindow.document.close();
};

export default printProjectReport;
