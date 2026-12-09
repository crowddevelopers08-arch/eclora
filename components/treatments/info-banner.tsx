import AnimatedCta from "./animated-cta"

const BRAND = "#16270c"
const SAND = "#E3CC9D"

export default function InfoBanner() {
  return (
    <section className="w-full" style={{ backgroundColor: BRAND }}>
      <div className="mx-auto flex max-w-[1300px] flex-col items-center gap-4 px-6 py-8 text-center md:flex-row md:justify-between md:py-6 md:text-left">
        <div className="flex items-center gap-3">
          <span
            className="material-symbols-outlined text-[28px]"
            style={{ color: SAND }}
          >
            info
          </span>
          <p className="text-[14px] leading-relaxed text-white/90 md:text-[15px]">
            <span className="font-bold text-white">Laser Hair Reduction consultation available</span><span className="sr-only">
            {" · "}Get personalised treatment plans from our expert dermatologists.
            </span>{" · "}Get a personalised plan based on your skin type, hair growth and treatment goals.
          </p>
        </div>
        <AnimatedCta href="#book" text="Book LHR Consultation" variant="light" />
      </div>
    </section>
  )
}
