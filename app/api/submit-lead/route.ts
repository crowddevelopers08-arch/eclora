export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

import { NextRequest, NextResponse } from 'next/server';
import { sendToTeleCRM } from '@/lib/telecrm';
import { postToGoogleSheet, sheetTimestamp, tenDigitPhone } from '@/lib/googleSheets';

interface LeadInput {
  name: string;
  phone: string;
  email?: string;
  location?: string;
  healthGoal?: string;
  source?: string;
  pageUrl?: string;
  sheetTab?: string;
  telecrmPageName?: string;
  treatmentType?: string;
}

type LeadRouteConfig = {
  source: string;
  sheetTab: string;
  telecrmPageName: string;
  treatmentType: string;
};

const DEFAULT_ROUTE: LeadRouteConfig = {
  source: 'Eclora Aesthetics LP',
  sheetTab: 'Eclora Leads',
  telecrmPageName: 'eclora-aesthetics-website',
  treatmentType: 'Aesthetic Treatments',
};

/**
 * Paid funnel (/skin-hair-consultation/checkout): TeleCRM plus its own sheet
 * tab. The row starts as "Pending" and the Razorpay webhook marks it Paid/Failed.
 */
const PAID_LP_ROUTE: LeadRouteConfig = {
  source: 'Eclora Paid LP – Skin & Hair Consultation',
  sheetTab: 'Skin & Hair Consultation Leads',
  telecrmPageName: DEFAULT_ROUTE.telecrmPageName,
  treatmentType: 'Skin & Hair Consultation',
};

function isValidIndianPhone(raw: string) {
  const cleaned = raw.replace(/[\s\-()]/g, '').replace(/^\+91/, '');
  return /^[6-9]\d{9}$/.test(cleaned);
}

function isValidName(raw: string) {
  return raw.trim().length >= 2 && /^[a-zA-Z\s'.-]+$/.test(raw.trim());
}

function isValidEmail(raw: string) {
  if (!raw.trim()) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw.trim());
}

function appendToGoogleSheet(data: LeadInput, isPaidFunnel: boolean) {
  return postToGoogleSheet({
    // 'paidlead' -> "Skin & Hair Consultation Leads" tab; no type -> "Eclora Leads".
    ...(isPaidFunnel ? { type: 'paidlead' } : {}),
    timestamp: sheetTimestamp(),
    name: data.name.trim(),
    email: data.email?.trim() || '',
    phone: tenDigitPhone(data.phone),
    location: data.location?.trim() || 'Not specified',
    treatment: data.healthGoal?.trim() || 'Not specified',
    source: data.pageUrl || data.source || DEFAULT_ROUTE.source,
    sheetTab: data.sheetTab || DEFAULT_ROUTE.sheetTab,
  });
}

function sendLeadToTeleCRM(data: LeadInput) {
  const concern = data.healthGoal?.trim() || '';
  const pageUrl = data.pageUrl || data.source || DEFAULT_ROUTE.source;

  return sendToTeleCRM({
    name: data.name,
    phone: data.phone,
    email: data.email,
    message: `Consultation enquiry - ${concern || 'Aesthetic treatment'} at Eclora Aesthetics`,
    requestType: 'consultation',
    pageName: data.telecrmPageName || DEFAULT_ROUTE.telecrmPageName,
    notes: [
      `Lead Source: ${data.source || DEFAULT_ROUTE.source}`,
      `Live URL: ${pageUrl}`,
      `Treatment Type: ${data.treatmentType || DEFAULT_ROUTE.treatmentType}`,
      `Treatment Concern: ${concern || 'Not specified'}`,
      `Email: ${data.email?.trim() || 'Not provided'}`,
    ],
  });
}

export async function POST(req: NextRequest) {
  let body: Record<string, string>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const {
    name = '',
    phone = '',
    email = '',
    location = '',
    healthGoal = '',
    pageUrl = '',
    funnel = '',
  } = body;

  const isPaidFunnel = funnel === 'paid-lp';

  if (!name.trim()) {
    return NextResponse.json({ error: 'Please enter your name.' }, { status: 400 });
  }

  if (!isValidName(name)) {
    return NextResponse.json({ error: 'Name should contain letters only.' }, { status: 400 });
  }

  if (!phone.trim()) {
    return NextResponse.json({ error: 'Please enter your phone number.' }, { status: 400 });
  }

  if (!isValidIndianPhone(phone)) {
    return NextResponse.json(
      { error: 'Please enter a valid 10-digit Indian mobile number.' },
      { status: 400 }
    );
  }

  if (!isValidEmail(email)) {
    return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
  }

  const routeConfig: LeadRouteConfig = isPaidFunnel ? PAID_LP_ROUTE : DEFAULT_ROUTE;

  const leadData: LeadInput = {
    name,
    phone,
    email,
    location,
    healthGoal,
    source: routeConfig.source,
    pageUrl: pageUrl.trim() || routeConfig.source,
    sheetTab: routeConfig.sheetTab,
    telecrmPageName: routeConfig.telecrmPageName,
    treatmentType: routeConfig.treatmentType,
  };

  const [sheetResult, crmResult] = await Promise.allSettled([
    appendToGoogleSheet(leadData, isPaidFunnel),
    sendLeadToTeleCRM(leadData),
  ]);

  if (sheetResult.status === 'rejected') {
    console.error('[Google Sheets] Error:', sheetResult.reason?.message);
  }
  if (crmResult.status === 'rejected') {
    console.error('[TeleCRM] Error:', crmResult.reason?.message);
  }

  return NextResponse.json(
    {
      success: true,
      sheet: sheetResult.status === 'fulfilled' ? 'ok' : 'failed',
      crm: crmResult.status === 'fulfilled' ? 'ok' : 'failed',
      route: routeConfig.sheetTab,
      timestamp: new Date().toISOString(),
    },
    { status: 201 }
  );
}
