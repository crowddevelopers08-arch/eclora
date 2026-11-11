'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { BlobButton } from '@/components/BlobButton';
import { SITE } from '@/lib/site';
import { clearScanResult, loadScanResult, type ScanResultData } from '@/lib/hairScanResult';
import { ScanResult } from './ScanResult';

/** Standalone thank-you page shown after a hair scan is submitted. */
export function HairScanThankYou() {
  const router = useRouter();
  const [data, setData] = useState<ScanResultData | null | undefined>(undefined);

  useEffect(() => {
    setData(loadScanResult());
  }, []);

  const backHome = () => {
    clearScanResult();
    router.push('/hair-scan');
  };
  const restart = () => {
    clearScanResult();
    router.push('/hair-scan#start-scan');
  };

  return (
    <div className="min-h-screen bg-[#FBF8F1]">
      <header className="sticky top-0 z-20 border-b border-[#E3CC9D]/70 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1000px] items-center justify-between px-4 py-3 sm:px-6">
          <Link href="/hair-scan" onClick={clearScanResult}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={SITE.logo} alt={SITE.name} className="h-9 w-auto object-contain" />
          </Link>
          <span className="inline-flex items-center gap-1.5 font-label text-[12px] font-semibold uppercase tracking-[0.2em] text-[#4E5426]">
            <span className="h-2 w-2 rounded-full bg-[#4E5426]" />
            Thank You
          </span>
        </div>
      </header>

      {data === undefined ? null : data ? (
        <ScanResult answers={data.answers} photos={data.photos} onRestart={restart} onClose={backHome} />
      ) : (
        <main className="mx-auto flex max-w-[560px] flex-col items-center px-4 py-20 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#E3CC9D] text-[#4E5426]">
            <span className="material-symbols-outlined text-[34px]">task_alt</span>
          </span>
          <h1 className="mt-6 font-heading text-[30px] font-bold text-[#1E2115]">Thank you!</h1>
          <p className="mt-3 font-body text-[16px] leading-[1.75] text-[#5F6352]">
            If you&apos;ve completed the hair scan, the Eclora Aesthetics team will call you shortly to guide you on
            the next steps.
          </p>
          <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row">
            <BlobButton href="/hair-scan#start-scan" className="rounded-full px-7 py-3 font-body text-[15px] font-semibold">
              Take the Hair Scan
            </BlobButton>
            <a href={`tel:${SITE.phone}`} className="font-body text-[15px] font-semibold text-[#4E5426] hover:underline">
              Call {SITE.phoneDisplay}
            </a>
          </div>
        </main>
      )}
    </div>
  );
}
