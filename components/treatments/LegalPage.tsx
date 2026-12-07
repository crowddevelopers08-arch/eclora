import Link from 'next/link';
import { SITE } from '@/lib/site';
import { BlobButton } from '@/components/BlobButton';

/** Footer links to the clinic's legal pages, shared by every footer. */
export const LEGAL_LINKS = [
  { label: 'Privacy Policy', href: '/treatment/privacy-policy' },
  { label: 'Terms & Conditions', href: '/treatment/terms-and-conditions' },
  { label: 'Cancellation & Refund Policy', href: '/treatment/cancellation-and-refund-policy' },
] as const;

const lastUpdated = () =>
  new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', dateStyle: 'long' }).format(new Date());

/** Page shell for legal pages: header, olive title band, content column, footer. */
export function LegalPage({
  title,
  intro,
  children,
}: {
  title: string;
  intro: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <main className="flex min-h-screen flex-col overflow-x-hidden bg-white">
      <header className="sticky top-0 z-50 w-full border-b border-[#E3CC9D] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between px-4 py-3 sm:px-6 sm:py-4 md:px-[60px]">
          <Link href="/treatment">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt={SITE.name} className="h-10 w-auto object-contain sm:h-11 md:h-12" src={SITE.logo} />
          </Link>
          <BlobButton
            href={`tel:${SITE.phone}`}
            className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 font-body text-[14px] font-semibold sm:gap-2 sm:px-5 sm:py-2.5 sm:text-[16px]"
          >
            <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: '"FILL" 1' }}>call</span>
            Call Now
          </BlobButton>
        </div>
      </header>

      <div className="bg-[#4E5426] px-4 py-8 sm:px-6 sm:py-10 md:px-[60px] md:py-14">
        <div className="mx-auto max-w-[800px]">
          <p className="mb-2 font-label text-[13px] font-semibold uppercase tracking-[0.2em] text-[#E3CC9D] sm:text-[14px]">
            Legal
          </p>
          <h1 className="font-heading text-[28px] font-bold leading-[1.2] tracking-[-0.01em] text-white sm:text-[34px] md:text-[44px]">
            {title}
          </h1>
          <p className="mt-2 font-body text-[15px] leading-[1.6] text-white/55 sm:text-[16px]">
            Last updated: {lastUpdated()}
          </p>
        </div>
      </div>

      <section className="flex-1 px-3 py-8 sm:px-6 sm:py-10 md:px-[60px] md:py-12">
        <div className="mx-auto w-full max-w-[800px]">
          <div className="mb-8 rounded-xl border border-[#E3CC9D] bg-white p-4 shadow-sm sm:p-6 md:mb-10 md:p-8">
            <p className="font-body text-[16px] leading-[1.85] text-[#5F6352]">{intro}</p>
          </div>

          <div className="space-y-6 sm:space-y-8 md:space-y-10">{children}</div>

          <div className="mt-10 flex justify-center border-t border-[#E3CC9D] pt-7 sm:mt-12 md:mt-14">
            <LegalLinks className="text-[#4E5426]/70 hover:text-[#4E5426]" />
          </div>
        </div>
      </section>

      <footer className="border-t border-[#E3CC9D] bg-white px-4 py-5 text-center sm:px-6 md:px-[60px]">
        <p className="font-body text-[14px] text-[#8A8D80] sm:text-[15px]">
          © {new Date().getFullYear()} {SITE.name}. All rights reserved.
        </p>
      </footer>
    </main>
  );
}

/** Inline row of legal links; `className` sets each link's colour/hover. */
export function LegalLinks({ className = '' }: { className?: string }) {
  return (
    <nav aria-label="Legal" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
      {LEGAL_LINKS.map((link) => (
        <a
          key={link.href}
          href={link.href}
          className={`font-label text-[13px] font-semibold uppercase tracking-[0.14em] transition-colors ${className}`}
        >
          {link.label}
        </a>
      ))}
    </nav>
  );
}

export function PolicySection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="w-full overflow-hidden rounded-xl border border-[#E3CC9D] bg-white p-4 shadow-sm sm:p-5 md:p-6">
      <h2 className="mb-3 font-heading text-[16px] font-bold leading-[1.3] text-[#4E5426] sm:text-[17px] md:mb-4 md:text-[19px]">
        {title}
      </h2>
      <div className="space-y-2.5 break-words font-body text-[15px] leading-[1.85] text-[#5F6352] sm:text-[16px] [&_a]:break-all [&_a]:font-semibold [&_a]:text-[#4E5426] [&_a]:hover:underline [&_strong]:font-semibold [&_strong]:text-[#1E2115] [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-4 [&_ul]:marker:text-[#4E5426]/70 sm:[&_ul]:space-y-2 sm:[&_ul]:pl-5">
        {children}
      </div>
    </div>
  );
}

/** Clinic contact card used as the last section of each legal page. */
export function ContactCard() {
  return (
    <div className="mt-3 overflow-hidden rounded-xl bg-white">
      <p className="mb-1 font-body text-[16px] font-bold text-[#4E5426]">{SITE.name}</p>
      <p className="font-body text-[15px] text-[#5F6352] sm:text-[16px]">{SITE.address}</p>
      <div className="mt-2 flex flex-col gap-1.5">
        <a href={`tel:${SITE.phone}`}>{SITE.phoneDisplay}</a>
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
      </div>
    </div>
  );
}
