import Image from "next/image";
import { SITE } from "@/lib/site";

/* Treatments shown in the scrolling chip row. */
const POINTS = [
  "Long-Term Hair Reduction",
  "Smoother-Looking Skin",
  "Personalised Sessions",
  "Advanced Laser Technology",
  "Suitable for Indian Skin",
  "Reduced Razor Bumps",
  "Comfort-Focused Care",
].map((title) => ({ title, icon: Sparkles }));

function Sparkles({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="m12 3-1.4 5.6L5 10l5.6 1.4L12 17l1.4-5.6L19 10l-5.6-1.4L12 3Zm6.5 12.5-.6 2.4-2.4.6 2.4.6.6 2.4.6-2.4 2.4-.6-2.4-.6-.6-2.4ZM5 15l-.6 2.4-2.4.6 2.4.6L5 21l.6-2.4 2.4-.6-2.4-.6L5 15Z" />
    </svg>
  );
}

/**
 * Opening banner.
 *
 * Desktop (lg+): copy on the left, treatment photo on the right.
 * Phones/tablets: one column in this order — label, title, photo, USPs,
 * call button (centred), paragraph, main button (centred). The copy column
 * and the button row use `max-lg:contents`, so their children become items of
 * the outer grid and `order-*` can interleave them with the photo.
 */
export default function CareHero() {
  return (
    <section className="relative w-full overflow-hidden bg-[#FBFAF7] font-[family-name:var(--font-lato)]">
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#E3CC9D]/[0.20]" />
      <div aria-hidden className="pointer-events-none absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-[#16270c]/[0.06]" />

      <div className="relative mx-auto grid max-w-[1440px] grid-cols-[minmax(0,1fr)] items-center gap-x-10 gap-y-5 px-4 py-8 sm:px-8 sm:py-14 lg:grid-cols-2 lg:gap-x-12 lg:gap-y-7 lg:px-[7%] lg:py-12">
        <div className="min-w-0 max-lg:contents">
          <div className="order-1 justify-self-start inline-flex w-full max-w-[680px] items-center gap-3 rounded-2xl bg-[#16270c] px-4 py-3 text-white sm:gap-4 sm:px-5">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#E3CC9D] text-[#16270c] shadow-sm">
              <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden>
                <path d="M9.5 3h5v6.5H21v5h-6.5V21h-5v-6.5H3v-5h6.5V3Z" />
              </svg>
            </span>
            <span className="min-w-0">
              <span className="block text-[12px] font-extrabold tracking-[0.16em] text-[#E3CC9D] uppercase sm:text-[13px]">Laser Hair Reduction</span>
              <span className="mt-0.5 block text-[17px] leading-tight font-bold sm:text-[20px] lg:text-[21px]">Advanced care at Eclora Aesthetics, Gurgaon</span>
            </span>
          </div>

          <h1 className="order-2 mt-5 max-lg:mt-0 text-[30px] font-black min-[400px]:text-[32px] leading-[1.12] tracking-[-0.02em] text-[#1E2115] sm:text-[44px] lg:text-[clamp(40px,3.4vw,54px)]">
            Give Your Skin a Break from Frequent <span className="relative inline-block pb-2 text-[#16270c]">Shaving &amp; Waxing<svg aria-hidden="true" viewBox="0 0 100 8" preserveAspectRatio="none" className="absolute bottom-0 left-0 h-2 w-full overflow-visible"><path d="M1 4c12-4 20 4 32 0s20-4 32 0 20 4 34 0" fill="none" stroke="#E3CC9D" strokeWidth="3" strokeLinecap="round" /></svg></span>
          </h1>
          <p className="order-6 mt-4 max-w-[560px] max-lg:mt-0 text-[16px] font-bold leading-[1.65] text-[#1E2115] sm:text-[18px] lg:mt-3 lg:text-[16px]">
            Experience smoother skin and long-term hair reduction with precision Diode 4-wavelength laser technology at Eclora Aesthetics, Gurgaon.
          </p>
          <p className="order-6 mt-3 max-w-[560px] max-lg:-mt-2 text-[16px] leading-[1.65] text-[#5F6352] sm:text-[18px] lg:mt-2 lg:text-[16px]">
            Discover a personalised approach designed for lasting smoothness and comfort.
          </p>

          <div className="order-4 mt-6 min-w-0 overflow-hidden max-lg:mt-0 lg:mt-5">
            <div className="hero-chip-track">
              {[0, 1].map((copy) => (
                <ul key={copy} aria-hidden={copy === 1 ? true : undefined} className="hero-chip-group">
                  {POINTS.map(({ title, icon: Icon }) => (
                    <li key={title} className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full border border-[#16270c]/10 bg-white px-4 py-2.5 text-[14px] font-bold text-[#1E2115] sm:text-[15px]">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#16270c]/[0.07] text-[#16270c]">
                        <Icon className="h-[19px] w-[19px]" />
                      </span>
                      {title}
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 max-lg:contents lg:mt-5">
            <a
              href="#book"
              className="order-7 justify-self-center lg:order-none flex h-[54px] max-w-full items-center justify-between gap-3 rounded-full bg-[#16270c] pl-5 pr-[7px] text-[14px] min-[380px]:gap-5 min-[380px]:pl-7 min-[380px]:text-[15px] font-bold text-white transition hover:bg-[#3F451F] lg:h-12"
            >
              <span className="min-[380px]:whitespace-nowrap">Schedule Your Visit</span>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#E3CC9D] text-[#16270c]">
                <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </a>
            <a href={`tel:${SITE.phone}`} className="order-5 justify-self-center lg:order-none flex h-[54px] items-center gap-2 rounded-full border-2 border-[#16270c]/25 bg-white px-6 text-[15px] font-bold text-[#16270c] transition hover:border-[#16270c] lg:h-12">
              <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden>
                <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.6 21 3 13.4 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.3.2 2.5.57 3.6a1 1 0 0 1-.25 1l-2.2 2.2Z" />
              </svg>
              {SITE.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="relative order-3 mx-auto grid aspect-[4/3] w-full max-w-[640px] grid-cols-[.94fr_1.06fr] grid-rows-2 gap-1.5 overflow-hidden rounded-[22px] border border-[#16270c]/10 bg-white p-1.5 lg:order-none lg:aspect-[5/4] lg:justify-self-end lg:rounded-[28px] lg:max-w-[590px]">
          <div className="relative row-span-2 overflow-hidden rounded-[16px]">
            <Image
              src="/treatment/doctor-1.jpeg"
              alt="Laser hair reduction care at Eclora Aesthetics, Gurgaon"
              fill
              priority
              quality={90}
              sizes="(min-width:1024px) 30vw, 50vw"
              className="object-cover object-top"
            />
          </div>
          <div className="relative overflow-hidden rounded-[16px]">
            <Image src="/treatment/DSC06752.JPG" alt="Eclora Aesthetics clinic in Gurgaon" fill priority unoptimized sizes="(min-width:1024px) 30vw, 50vw" className="object-cover" />
          </div>
          <div className="relative overflow-hidden rounded-[16px]">
            <Image src="/treatment/DSC06954.JPG" alt="Laser hair reduction treatment at Eclora Aesthetics" fill priority unoptimized sizes="(min-width:1024px) 30vw, 50vw" className="object-cover" />
          </div>
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1.5 bg-gradient-to-r from-[#16270c] via-[#7A7F49] to-[#E3CC9D]" />
        </div>
      </div>
      <style>{`
        .hero-chip-track {
          display: flex;
          width: max-content;
          animation: treatment-chip-marquee 42s linear infinite;
          will-change: transform;
        }

        .hero-chip-group {
          display: flex;
          gap: 0.75rem;
          padding-right: 0.75rem;
        }

        .hero-chip-track:hover {
          animation-play-state: paused;
        }

        @keyframes treatment-chip-marquee {
          to { transform: translateX(-50%); }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-chip-track { animation: none; }
        }

      `}</style>
    </section>
  );
}
