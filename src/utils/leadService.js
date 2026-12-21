/**
 * MIRACLE IT CAREER ACADEMY — UNIFIED LEAD SERVICE
 * Target Google Sheet ID: 1S2NJv_zpO1Uo7iBf3kCotJigzz5zck6I3QVb5nwBpkA (Tab: Leads)
 */
import { SITE_CONFIG } from '@/config/siteConfig';

const GOOGLE_APPS_SCRIPT_URL = SITE_CONFIG.googleScriptUrl;
const ATTR_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'fbclid'];

function getCookie(name) {
  if (typeof document === 'undefined') return '';
  const match = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
  return match ? decodeURIComponent(match[1]) : '';
}

export function getAttributionData() {
  const data = {};
  if (typeof window === 'undefined') return data;

  try {
    const params = new URLSearchParams(window.location.search);
    ATTR_KEYS.forEach((key) => {
      const urlVal = params.get(key);
      if (urlVal) {
        sessionStorage.setItem('mi_' + key, urlVal);
        sessionStorage.setItem('miracle_' + key, urlVal);
      }
      data[key] = sessionStorage.getItem('mi_' + key) || sessionStorage.getItem('miracle_' + key) || urlVal || '';
    });

    if (!sessionStorage.getItem('mi_landing')) {
      sessionStorage.setItem('mi_landing', window.location.href);
    }
    data.landing_url = sessionStorage.getItem('mi_landing') || window.location.href;
    data.referrer = document.referrer || 'direct';
    data.fbp = getCookie('_fbp');
    data.fbc = getCookie('_fbc') || (data.fbclid ? `fb.1.${Date.now()}.${data.fbclid}` : '');
  } catch (_) {
    data.landing_url = window.location.href;
    data.referrer = typeof document !== 'undefined' ? (document.referrer || 'direct') : 'direct';
  }
  return data;
}

export function normalizePhoneNumber(raw) {
  if (!raw) return '';
  let digits = String(raw).replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
  return digits;
}

export async function submitLead(formData) {
  const attribution = getAttributionData();
  const cleanPhone = normalizePhoneNumber(formData.phone || formData.phoneNumber || '');
  const formattedPhone = cleanPhone.length === 10 ? `+91 ${cleanPhone}` : cleanPhone;
  const statusValue = (formData.status || formData.qualification || formData.educationBackground || '').trim();
  const submittedAt = new Date().toISOString();

  // Exact schema expected by Google Apps Script doPost() -> Leads tab
  const payload = {
    submitted_at: submittedAt,
    timestamp: submittedAt,
    source_url: typeof window !== 'undefined' ? window.location.href : '',
    name: (formData.name || '').trim(),
    phone: formattedPhone,
    raw_phone: cleanPhone,
    email: (formData.email || '').trim(),
    status: statusValue,
    qualification: statusValue,
    course: (formData.course || formData.program || 'Not Specified').trim(),
    preferred_slot: (formData.preferred_slot || formData.timeSlot || '').trim(),
    utm_source: attribution.utm_source || 'direct',
    utm_medium: attribution.utm_medium || 'none',
    utm_campaign: attribution.utm_campaign || 'organic',
    utm_term: attribution.utm_term || '',
    utm_content: attribution.utm_content || '',
    fbclid: attribution.fbclid || '',
    fbp: attribution.fbp || '',
    fbc: attribution.fbc || '',
    landing_url: attribution.landing_url || '',
    referrer: attribution.referrer || 'direct',
    sheet_id: SITE_CONFIG.spreadsheetId,
    sheet_name: SITE_CONFIG.sheetName
  };

  try {
    sessionStorage.setItem('mi_last_lead', JSON.stringify({
      name: payload.name,
      course: payload.course,
      phone: payload.phone
    }));
  } catch (_) {}

  // 1. Submit via Next.js server-side API route (proxies cleanly to Google Apps Script)
  try {
    const res = await fetch('/api/counselling/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const result = await res.json().catch(() => ({}));
    if (res.ok && result.success !== false) {
      return { success: true, payload, result };
    }
    console.warn('[LeadService] Internal API returned error, trying direct Apps Script:', res.status, result);
  } catch (err) {
    console.warn('[LeadService] Internal API fallback to Google Apps Script:', err);
  }

  // 2. Direct fallback to Google Apps Script Web App
  try {
    const response = await fetch(GOOGLE_APPS_SCRIPT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    });
    if (response.ok) {
      return { success: true, payload };
    }
    throw new Error(`Google Apps Script HTTP ${response.status}`);
  } catch (fallbackErr) {
    console.error('[LeadService] Submission error:', fallbackErr);
    return { success: false, error: fallbackErr.message };
  }
}
