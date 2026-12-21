import { NextResponse } from 'next/server';
import { SITE_CONFIG } from '@/config/siteConfig';

const GOOGLE_APPS_SCRIPT_URL = SITE_CONFIG.googleScriptUrl;

export async function POST(request) {
  try {
    const data = await request.json();

    if (!data.name || !data.phone) {
      return NextResponse.json(
        { success: false, error: 'Name and Phone number are required.' },
        { status: 400 }
      );
    }

    // Match exact Google Apps Script column schema (Leads sheet)
    const sheetPayload = {
      submitted_at: data.submitted_at || data.timestamp || new Date().toISOString(),
      name: String(data.name || '').trim(),
      phone: String(data.phone || '').trim(),
      status: String(data.status || data.qualification || '').trim(),
      course: String(data.course || 'Not Specified').trim(),
      utm_source: String(data.utm_source || '').trim(),
      utm_medium: String(data.utm_medium || '').trim(),
      utm_campaign: String(data.utm_campaign || '').trim(),
      utm_content: String(data.utm_content || '').trim(),
      utm_term: String(data.utm_term || '').trim(),
      fbclid: String(data.fbclid || '').trim(),
      landing_url: String(data.landing_url || data.source_url || '').trim(),
      email: String(data.email || '').trim(),
      preferred_slot: String(data.preferred_slot || data.batch || '').trim(),
      sheet_id: SITE_CONFIG.spreadsheetId,
      sheet_name: SITE_CONFIG.sheetName
    };

    const sheetRes = await fetch(GOOGLE_APPS_SCRIPT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8'
      },
      body: JSON.stringify(sheetPayload),
      redirect: 'follow'
    });

    const responseText = (await sheetRes.text()).trim();
    if (!sheetRes.ok || (responseText && responseText.toLowerCase() !== 'ok')) {
      console.error('[API counselling] Apps Script unexpected response:', sheetRes.status, responseText.slice(0, 300));
      return NextResponse.json(
        { success: false, error: 'Could not save lead to Google Sheet.', status: sheetRes.status },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Counselling request registered successfully.'
    });
  } catch (error) {
    console.error('[API counselling] Server error:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Internal Server Error' },
      { status: 500 }
    );
  }
}
