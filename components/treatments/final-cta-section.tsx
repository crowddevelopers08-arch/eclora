import AnimatedCta from "./animated-cta"

const BRAND = "#16270c"
const SAND = "#E3CC9D"

export default function FinalCtaSection() {
  return (
    <section className="bg-white px-4 py-12 md:py-16">
      <div className="mx-auto max-w-[1280px]">
        <div className="relative mx-auto max-w-[1140px] sm:pr-[210px] md:pr-[250px]">
          <div
            className="relative min-h-[310px] overflow-hidden rounded-[32px] px-7 py-10 sm:min-h-[260px] sm:px-10 md:px-14 md:py-12"
            style={{
              backgroundColor: BRAND,
              backgroundImage: `linear-gradient(rgba(22, 39, 12, 0.88), rgba(22, 39, 12, 0.88)), url('/treatment/final.webp')`,
              // backgroundImage: `linear-gradient(rgba(78, 84, 38, 0.88), rgba(78, 84, 38, 0.88)), url('/treatment/final.webp')`,
              backgroundPosition: "center",
              backgroundSize: "cover",
            }}
          >
            <div
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 12% 15%, rgba(255,255,255,.22) 0 1px, transparent 1.5px), radial-gradient(circle at 88% 82%, rgba(227,204,157,.36) 0 2px, transparent 2.5px), linear-gradient(125deg, transparent 20%, rgba(255,255,255,.08) 20% 21%, transparent 21% 57%, rgba(255,255,255,.06) 57% 58%, transparent 58%)",
                backgroundSize: "22px 22px, 34px 34px, 100% 100%",
              }}
            />
            <div className="relative z-10 max-w-[590px]">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E3CC9D]">Eclora Aesthetics</p>
              <h2 className="mt-4 max-w-[570px] text-3xl font-bold leading-tight text-white md:text-4xl">
                Ready to Break Free from Frequent Shaving &amp; Waxing?
              </h2>
              <p className="mt-4 max-w-[515px] text-[15px] leading-relaxed text-white/80 md:text-base">
                Move beyond temporary hair removal solutions with personalised Laser Hair Reduction at Eclora Aesthetics, Gurgaon.
              </p>
              <AnimatedCta href="#book" text="Schedule Your Visit" variant="white" className="mt-7" />
            </div>
          </div>

          <div className="absolute bottom-0 left-1/2 hidden h-[210px] w-[170px] -translate-x-1/2 overflow-hidden rounded-[30px] border-[6px] border-white sm:block sm:bottom-auto sm:left-auto sm:right-0 sm:top-1/2 sm:h-[250px] sm:w-[220px] sm:translate-x-0 sm:-translate-y-1/2 md:h-[280px] md:w-[245px]">
            <img
              src="/treatment/ban-1.webp"
              alt="Eclora Aesthetics specialist"
              className="h-full w-full object-cover object-center"
            />
          </div>

          <div className="absolute bottom-[218px] left-1/2 z-10 hidden h-[92px] w-[92px] -translate-x-1/2 items-center justify-center rounded-full border-[8px] border-white text-center text-[11px] font-bold leading-snug text-white shadow-lg sm:flex sm:bottom-auto sm:left-auto sm:right-[164px] sm:top-1/2 sm:h-[108px] sm:w-[108px] sm:translate-x-0 sm:-translate-y-1/2 md:right-[184px]" style={{ backgroundColor: "#4E5426" }}>
            <span>Laser Hair<br />Reduction</span>
          </div>
        </div>
      </div>
    </section>
  )
}
