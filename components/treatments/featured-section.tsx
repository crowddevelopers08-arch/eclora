import AnimatedCta from "./animated-cta"

const BRAND = "#16270c"
const SAND = "#E3CC9D"
const INK = "#1E2115"
const MUTED = "#5F6352"

const reasons = [
  { icon: "workspace_premium", text: "10+ Years of Experience" },
  { icon: "star", text: "5★ Google Ratings" },
  { icon: "precision_manufacturing", text: "Advanced 4-Wavelength Laser Technology" },
  { icon: "assignment_ind", text: "Personalised Treatment Planning" },
  { icon: "favorite", text: "Comfort-Focused Treatment" },
  { icon: "groups", text: "Experienced Clinical Team" },
]

// Add these files under public/treatment/icons/ when your final icons are ready.
const iconPaths = [
  "/treatment/icon-1.png",
  "/treatment/icon-2.png",
  "/treatment/icon-3.png",
  "/treatment/icon-4.png",
  "/treatment/icon-5.png",
  "/treatment/icon-6.png",
]

export default function FeaturedSection() {
  return (
    <section
      id="treatments"
      className="relative w-full scroll-mt-[92px] overflow-hidden bg-[#FBFAF7] px-4 py-12 md:py-16"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 -top-40 h-[31rem] w-[31rem] rounded-full border-[36px] border-[#E3CC9D]/35" />
      <div aria-hidden="true" className="pointer-events-none absolute left-[9%] top-20 h-24 w-24 rotate-45 rounded-[24px] border border-[#16270c]/15" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -right-32 h-[32rem] w-[32rem] rounded-full bg-[#16270c]" />
      <div aria-hidden="true" className="pointer-events-none absolute bottom-14 right-[10%] h-32 w-32 rounded-full border-[22px] border-[#E3CC9D]/50" />

      <div className="relative mx-auto max-w-[1300px]">
        {/* Section heading */}
        <div className="mb-8 flex flex-col items-center gap-2 md:mb-10">
          <div className="flex items-center gap-3">
            <span className="h-px w-10" style={{ backgroundColor: SAND }} />
            <span
              className="h-2 w-2 rotate-45"
              style={{ backgroundColor: BRAND }}
            />
            <span className="h-px w-10" style={{ backgroundColor: SAND }} />
          </div>
          <h2
            className="text-center text-[22px] font-bold leading-snug md:text-[28px]"
            style={{ color: INK }}
          >
            Why Choose Eclora Aesthetics
            <br />
            for Laser Hair Reduction?
          </h2>
        </div>

        <div className="mx-auto max-w-[1280px] overflow-hidden py-2">
          <div className="featured-card-track">
            {[0, 1].map((copy) => (
              <div key={copy} aria-hidden={copy === 1 ? true : undefined} className="featured-card-group">
                {reasons.map((r, index) => (
                  <div
                    key={`${copy}-${r.text}`}
                    className="flex min-h-[210px] w-[205px] shrink-0 flex-col items-center justify-center gap-5 rounded-[22px] border border-[#E3CC9D]/70 bg-white/90 px-4 py-5 text-center shadow-[0_14px_35px_-25px_rgba(78,84,38,0.55)] backdrop-blur-sm"
                    style={{ animation: "featured-card-float 4.8s ease-in-out infinite", animationDelay: `${index * 180}ms` }}
                  >
                    <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#E3CC9D]/20">
                      <img
                        src={iconPaths[index]}
                        alt=""
                        className="h-16 w-16 object-contain"
                      />
                    </div>
                    <span
                      className="text-[15px] font-bold leading-snug md:text-[16px]"
                      style={{ color: INK }}
                    >
                      {r.text}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-8 flex justify-center md:mt-10">
          <AnimatedCta href="#book" text="Talk to Our Experts" />
        </div>
      </div>
      <style>{`
        @keyframes featured-card-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-9px); }
        }

        .featured-card-track {
          display: flex;
          width: max-content;
          animation: featured-card-scroll 38s linear infinite;
          will-change: transform;
        }

        .featured-card-group {
          display: flex;
          gap: 1.5rem;
          padding-right: 1.5rem;
        }

        .featured-card-track:hover {
          animation-play-state: paused;
        }

        @keyframes featured-card-scroll {
          to { transform: translateX(-50%); }
        }

        @media (prefers-reduced-motion: reduce) {
          [style*="featured-card-float"], .featured-card-track { animation: none !important; }
        }
      `}</style>
    </section>
  )
}
