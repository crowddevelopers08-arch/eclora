'use client';
import { useState } from 'react';
import { SITE } from '@/lib/site';
import AnimatedCta from './animated-cta';
import { treatmentNavLinks } from './navigation';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-[#E3CC9D] bg-white shadow-sm transition-all duration-300">
      <nav className="mx-auto flex w-full max-w-[1280px] items-center justify-between px-4 py-3 sm:px-6 md:px-[60px] md:py-4">

        {/* Logo */}
        <a href="#top" className="flex-shrink-0">
          {SITE.logo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={SITE.logo} alt={SITE.name} className="h-10 w-auto object-contain md:h-12" />
          ) : (
            <span className="font-heading text-[19px] font-bold uppercase tracking-[0.18em] text-[#16270c] md:text-[22px]">
              Eclora
            </span>
          )}
        </a>

        {/* Desktop nav */}
        <div className="hidden items-center lg:flex lg:gap-5 xl:gap-7">
          {treatmentNavLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-body relative whitespace-nowrap py-1 text-[15px] font-semibold tracking-[0.04em] text-[#5F6352] transition-colors duration-200 hover:text-[#16270c] xl:text-[16px]"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA + hamburger */}
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-flex xl:hidden">
            <AnimatedCta href="#book" text="Book" showArrow={false} />
          </span>
          <span className="hidden xl:inline-flex">
            <AnimatedCta href="#book" text="Book Your Consultation" />
          </span>

          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-md bg-[#16270c] text-white transition-colors hover:bg-[#3F451F] lg:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span className="material-symbols-outlined text-[26px]">
              {menuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="border-t border-[#E3CC9D] bg-white px-4 pb-5 pt-3 sm:px-6 lg:hidden">
          <div className="flex flex-col gap-1">
            {treatmentNavLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-body block rounded-lg px-3 py-2.5 text-[16px] font-semibold text-[#1E2115] transition-colors hover:bg-[#E3CC9D]/20 hover:text-[#16270c]"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <AnimatedCta
              href="#book"
              text="Book Your Consultation"
              className="mt-3 w-full"
              onClick={() => setMenuOpen(false)}
            />
          </div>
        </div>
      )}
    </header>
  );
}
