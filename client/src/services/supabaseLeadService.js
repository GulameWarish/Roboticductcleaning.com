import { trackEvent } from '../utils/analytics';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || '';
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || '';
const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '';

/**
 * Dispatches enquiry / quotation lead simultaneously to:
 * 1. Supabase PostgreSQL (`enquiries` table)
 * 2. Web3Forms Email API (`sales@shuklaenterprises.in`)
 * 3. PHP JSON Archive (`/api/enquiries.php` on BigRock)
 */
export const submitLeadEverywhere = async (payload) => {
  const enquiryId = payload.enquiryId || `RDC-${Date.now()}`;
  const normalizedPayload = {
    ...payload,
    enquiryId,
    fullName: payload.fullName || 'Client',
    companyName: payload.companyName || '',
    mobileNumber: payload.mobileNumber || '',
    email: payload.email || '',
    city: payload.city || 'Pan-India',
    facilityType: payload.facilityType || 'Commercial / Industrial',
    serviceRequired: payload.serviceRequired || 'Site Assessment & Inspection',
    projectSize: payload.projectSize || '',
    preferredInspectionDate: payload.preferredInspectionDate || payload.preferredDate || '',
    projectDescription: payload.projectDescription || '',
    source: payload.source || 'Website Form',
  };

  const dispatchSupabase = async () => {
    if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
      console.warn('Supabase credentials missing in environment.');
      return false;
    }

    const cleanUrl = SUPABASE_URL.replace(/\/+$/, '');
    const supabaseRecord = {
      enquiry_id: normalizedPayload.enquiryId,
      full_name: normalizedPayload.fullName,
      company_name: normalizedPayload.companyName,
      mobile_number: normalizedPayload.mobileNumber,
      email: normalizedPayload.email,
      city: normalizedPayload.city,
      facility_type: normalizedPayload.facilityType,
      service_required: normalizedPayload.serviceRequired,
      project_size: normalizedPayload.projectSize,
      preferred_date: normalizedPayload.preferredInspectionDate,
      project_description: normalizedPayload.projectDescription,
      source: normalizedPayload.source,
    };

    const headers = {
      'Content-Type': 'application/json',
      apikey: SUPABASE_ANON_KEY,
      Prefer: 'return=minimal',
    };

    if (SUPABASE_ANON_KEY.startsWith('eyJ')) {
      headers.Authorization = `Bearer ${SUPABASE_ANON_KEY}`;
    }

    const res = await fetch(`${cleanUrl}/rest/v1/enquiries`, {
      method: 'POST',
      headers,
      body: JSON.stringify(supabaseRecord),
    });
    return res.ok;
  };

  const dispatchWeb3FormsEmail = async () => {
    if (!WEB3FORMS_ACCESS_KEY) {
      console.warn('Web3Forms access key missing in environment.');
      return false;
    }

    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: `[NEW ENQUIRY] ${normalizedPayload.serviceRequired} - ${normalizedPayload.companyName || normalizedPayload.fullName} [${normalizedPayload.enquiryId}]`,
        from_name: 'Robotic Duct Cleaning Desk',
        ...(normalizedPayload.email ? { replyto: normalizedPayload.email } : {}),
        Enquiry_ID: normalizedPayload.enquiryId,
        Full_Name: normalizedPayload.fullName,
        Company_Name: normalizedPayload.companyName,
        Mobile_Number: normalizedPayload.mobileNumber,
        Email: normalizedPayload.email,
        City: normalizedPayload.city,
        Facility_Type: normalizedPayload.facilityType,
        Service_Required: normalizedPayload.serviceRequired,
        Project_Size: normalizedPayload.projectSize,
        Preferred_Date: normalizedPayload.preferredInspectionDate,
        Project_Description: normalizedPayload.projectDescription,
        Source: normalizedPayload.source,
      }),
    });

    if (!res.ok) return false;
    const data = await res.json().catch(() => null);
    return Boolean(data?.success);
  };

  const dispatchPhpArchive = async () => {
    const res = await fetch('/api/enquiries.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(normalizedPayload),
    });
    if (!res.ok) return { ok: false, customerAutoReplySent: false };
    const data = await res.json().catch(() => null);
    return {
      ok: Boolean(data?.success ?? true),
      customerAutoReplySent: Boolean(data?.customerAutoReplySent),
    };
  };

  const [supabaseResult, emailResult, phpResult] = await Promise.allSettled([
    dispatchSupabase(),
    dispatchWeb3FormsEmail(),
    dispatchPhpArchive(),
  ]);

  const supabaseOk = supabaseResult.status === 'fulfilled' && Boolean(supabaseResult.value);
  const emailOk = emailResult.status === 'fulfilled' && Boolean(emailResult.value);
  const phpOk = phpResult.status === 'fulfilled' && Boolean(phpResult.value?.ok);
  const customerAutoReplySent =
    phpResult.status === 'fulfilled' && Boolean(phpResult.value?.customerAutoReplySent);

  if (!supabaseOk && supabaseResult.status === 'rejected') {
    console.error('Supabase lead submit error:', supabaseResult.reason);
  }
  if (!emailOk && emailResult.status === 'rejected') {
    console.warn('Email dispatch skipped/failed:', emailResult.reason);
  }

  trackEvent('lead_form_submit', {
    enquiry_id: normalizedPayload.enquiryId,
    service_required: normalizedPayload.serviceRequired,
    city: normalizedPayload.city,
    source: normalizedPayload.source,
  });

  return {
    success: supabaseOk || emailOk || phpOk,
    supabaseOk,
    emailOk: emailOk || phpOk,
    customerAutoReplySent,
    enquiryId: normalizedPayload.enquiryId,
  };
};
