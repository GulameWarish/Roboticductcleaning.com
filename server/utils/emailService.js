import nodemailer from 'nodemailer';

// Create reusable transporter
const createTransporter = () => {
  const host = process.env.SMTP_HOST || 'smtp.gmail.com';
  const port = parseInt(process.env.SMTP_PORT || '587', 10);
  const user = process.env.SMTP_USER || process.env.NOTIFICATION_EMAIL || '';
  const pass = process.env.SMTP_PASS || '';

  if (user && pass) {
    return nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: {
        user,
        pass,
      },
    });
  }

  // Fallback to direct sendmail or test transport if no SMTP password provided
  return null;
};

/**
 * Send simultaneous email notification for new site assessment or inspection enquiry
 * @param {Object} data - Enquiry information
 */
export const sendEnquiryNotificationEmail = async (data) => {
  try {
    const transporter = createTransporter();

    const recipients = [
      process.env.ADMIN_EMAIL || 'admin@roboticductcleaning.com',
      'sales@shuklaenterprises.in',
      'shuklaenter@gmail.com',
      'info@roboticductcleaning.com',
    ].filter(Boolean).join(', ');

    const subject = `[NEW ENQUIRY] ${data.serviceRequired || 'Site Inspection'} - ${data.companyName || data.fullName} [${data.enquiryId}]`;

    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 650px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
        <div style="background-color: #0f172a; padding: 24px; color: #ffffff; text-align: center;">
          <h2 style="margin: 0; font-size: 20px; color: #f43f5e; letter-spacing: 1px; text-transform: uppercase;">Robotic Duct Cleaning</h2>
          <p style="margin: 6px 0 0; font-size: 13px; color: #94a3b8;">New Free Site Inspection & Assessment Enquiry</p>
        </div>

        <div style="padding: 24px; background-color: #ffffff;">
          <div style="background-color: #f8fafc; border-left: 4px solid #f43f5e; padding: 12px 16px; margin-bottom: 20px;">
            <p style="margin: 0; font-size: 12px; color: #64748b; font-weight: bold;">ENQUIRY REFERENCE ID</p>
            <p style="margin: 4px 0 0; font-size: 18px; color: #0f172a; font-weight: bold; font-family: monospace;">${data.enquiryId}</p>
          </div>

          <table style="width: 100%; border-collapse: collapse; font-size: 14px; color: #334155;">
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; font-weight: bold; width: 35%;">Client Name:</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9;">${data.fullName}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; font-weight: bold;">Organization:</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9;">${data.companyName || 'Not specified'}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; font-weight: bold;">Phone Number:</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9;"><a href="tel:${data.mobileNumber}" style="color: #f43f5e; font-weight: bold; text-decoration: none;">${data.mobileNumber}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; font-weight: bold;">Email:</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9;"><a href="mailto:${data.email}" style="color: #0284c7; text-decoration: none;">${data.email}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; font-weight: bold;">City / Location:</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9;">${data.city || 'Pan-India'}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; font-weight: bold;">Facility Type:</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9;">${data.facilityType || 'Commercial'}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; font-weight: bold;">Service Division:</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; color: #f43f5e; font-weight: bold;">${data.serviceRequired}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; font-weight: bold;">Project Size / Scope:</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9;">${data.projectSize || 'Standard'}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; font-weight: bold;">Preferred Date:</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9;">${data.preferredInspectionDate || 'Earliest available'}</td>
            </tr>
          </table>

          <div style="margin-top: 20px; background-color: #f8fafc; padding: 16px; border-radius: 8px;">
            <p style="margin: 0 0 6px; font-size: 12px; font-weight: bold; color: #64748b; text-transform: uppercase;">Project Description & Notes:</p>
            <p style="margin: 0; font-size: 14px; color: #1e293b; line-height: 1.5;">${data.projectDescription || 'No additional notes.'}</p>
          </div>

          <div style="margin-top: 24px; text-align: center;">
            <a href="https://wa.me/${(data.mobileNumber || '').replace(/[^0-9]/g, '')}" style="display: inline-block; background-color: #25d366; color: #ffffff; padding: 10px 20px; border-radius: 6px; font-weight: bold; text-decoration: none; font-size: 13px; margin-right: 10px;">Reply to Client on WhatsApp</a>
            <a href="mailto:${data.email}?subject=Regarding your site inspection request [${data.enquiryId}]" style="display: inline-block; background-color: #0f172a; color: #ffffff; padding: 10px 20px; border-radius: 6px; font-weight: bold; text-decoration: none; font-size: 13px;">Reply via Email</a>
          </div>
        </div>

        <div style="background-color: #f1f5f9; padding: 14px; text-align: center; font-size: 11px; color: #64748b;">
          Submitted via RoboticDuctCleaning.com • Pan-India Mechanical Remediation Service Desk • Shukla Enterprises Est. 1995
        </div>
      </div>
    `;

    if (transporter) {
      await transporter.sendMail({
        from: `"Robotic Duct Cleaning Desk" <${process.env.SMTP_USER || 'info@roboticductcleaning.com'}>`,
        to: recipients,
        subject,
        html: htmlContent,
      });

      // Also send confirmation copy to client
      if (data.email) {
        await transporter.sendMail({
          from: `"Robotic Duct Cleaning" <${process.env.SMTP_USER || 'info@roboticductcleaning.com'}>`,
          to: data.email,
          subject: `Site Inspection Request Received - [Ref ID: ${data.enquiryId}]`,
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px;">
              <h2 style="color: #0f172a; margin-top: 0;">Thank You for Contacting Robotic Duct Cleaning</h2>
              <p style="color: #475569; font-size: 14px;">Dear <strong>${data.fullName}</strong>,</p>
              <p style="color: #475569; font-size: 14px; line-height: 1.6;">
                We have received your site assessment / inspection request for <strong>${data.companyName || 'your facility'}</strong>.
                Our senior mechanical operations engineer will review your project requirements and connect with you shortly.
              </p>
              <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; padding: 16px; border-radius: 8px; margin: 20px 0;">
                <p style="margin: 0 0 6px; font-size: 12px; color: #64748b; font-weight: bold;">YOUR REFERENCE ID:</p>
                <p style="margin: 0; font-size: 20px; font-weight: bold; color: #f43f5e; font-family: monospace;">${data.enquiryId}</p>
              </div>
              <p style="color: #475569; font-size: 13px;">
                For immediate assistance, you can reach our 24x7 engineering helpline at <strong>+91 88969 21318</strong> or chat directly with us on WhatsApp.
              </p>
              <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 20px 0;" />
              <p style="color: #94a3b8; font-size: 11px; margin: 0;">
                Robotic Duct Cleaning Private Limited (Shukla Enterprises • Since 1995)<br/>
                Official Hotline: +91 88969 21318 • Website: https://www.roboticductcleaning.com
              </p>
            </div>
          `,
        });
      }
      console.log(`[Email Notification] Successfully dispatched for enquiry ${data.enquiryId} to ${recipients}`);
    } else {
      console.log(`[Email Notification] SMTP credentials not set. Simulated email dispatch for ${data.enquiryId} to ${recipients}`);
    }
  } catch (error) {
    console.error(`[Email Notification Error] Failed to send email for ${data.enquiryId}:`, error.message);
  }
};
