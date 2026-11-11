import type { ScanAnswers, ScanPhotos } from '@/lib/hairScan';

/**
 * Hands a finished scan from the overlay flow to /hair-scan/thank-you.
 *
 * Kept in memory (survives client-side navigation) and mirrored to
 * sessionStorage so a refresh still shows the summary. Photos can be a few MB,
 * so if storage is full we keep just the answers there.
 */
export type ScanResultData = { answers: ScanAnswers; photos: ScanPhotos };

const KEY = 'eclora-hair-scan-result';
let memory: ScanResultData | null = null;

export function saveScanResult(data: ScanResultData) {
  memory = data;
  try {
    sessionStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    try {
      sessionStorage.setItem(KEY, JSON.stringify({ answers: data.answers, photos: {} }));
    } catch {
      /* storage unavailable: in-memory copy still works for this navigation */
    }
  }
}

export function loadScanResult(): ScanResultData | null {
  if (memory) return memory;
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ScanResultData;
    return parsed?.answers ? { answers: parsed.answers, photos: parsed.photos ?? {} } : null;
  } catch {
    return null;
  }
}

export function clearScanResult() {
  memory = null;
  try {
    sessionStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
}
