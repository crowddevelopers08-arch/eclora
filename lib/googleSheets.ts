/**
 * Posts one JSON payload to the Google Apps Script web app
 * (google-apps-script/Code.gs). The script picks the tab from `type`.
 */
export async function postToGoogleSheet(payload: Record<string, unknown>) {
  const endpoint = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (!endpoint) throw new Error('GOOGLE_SHEETS_WEBHOOK_URL is not set');

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    cache: 'no-store',
  });

  const text = await res.text();
  if (!res.ok) throw new Error(text || `Google Sheets responded with ${res.status}`);

  let parsed: Record<string, unknown> = { success: true };
  try {
    if (text) parsed = JSON.parse(text);
  } catch {
    // Apps Script sometimes answers with HTML on redirects; treat as success.
  }
  if (parsed && typeof parsed.error === 'string') throw new Error(parsed.error);
  return parsed;
}

export const sheetTimestamp = () => new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

/** Last 10 digits, so "+91 98765 43210", "919876543210" and "9876543210" all match. */
export const tenDigitPhone = (raw: string) => raw.replace(/\D/g, '').slice(-10);
