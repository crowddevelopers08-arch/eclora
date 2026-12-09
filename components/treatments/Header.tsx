import { SITE } from '@/lib/site';
import AnimatedCta from './animated-cta';

export function Header() {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-[#E3CC9D] bg-white shadow-sm transition-all duration-300">
      <nav className="mx-auto flex w-full max-w-[1280px] items-center justify-between px-4 py-3 sm:px-6 md:px-[60px] md:py-4">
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

        <span className="hidden sm:inline-flex xl:hidden">
          <AnimatedCta href="#book" text="Book" showArrow={false} />
        </span>
        <span className="hidden xl:inline-flex">
          <AnimatedCta href="#book" text="Book Your Consultation" />
        </span>
      </nav>
    </header>
  );
}
