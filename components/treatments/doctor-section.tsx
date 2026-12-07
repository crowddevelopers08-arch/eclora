import AnimatedCta from "./animated-cta"

const BRAND = "#4E5426"
const SAND = "#E3CC9D"
const INK = "#1E2115"

export default function DoctorSection() {
  return (
    <section id="doctor" className="scroll-mt-[92px] bg-white px-4 py-12 md:py-16">
      <div className="mx-auto grid max-w-[1180px] items-center gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
        {/* Mobile only: keep the introduction above the doctor's image. */}
        <div className="order-1 md:hidden">
          <p className="text-xs font-bold uppercase tracking-[0.22em]" style={{ color: BRAND }}>
            About the Doctor
          </p>
          <h2 className="mt-3 text-3xl font-bold leading-tight" style={{ color: INK }}>
            Expert Care for Your Skin, Every Step of the Way
          </h2>
        </div>

        <div className="relative order-2 mx-auto w-full max-w-[420px] md:order-none">
          <div className="relative z-10 aspect-[4/5] overflow-hidden rounded-[28px]" style={{ backgroundColor: `${SAND}45` }}>
            <img
              src="/treatment/founder.webp"
              alt="Eclora Aesthetics specialist"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-4 -right-4 z-0 h-full w-full rounded-[28px] border" style={{ borderColor: SAND }} />
        </div>

        <div className="relative z-10 order-3 md:order-none">
          <p className="hidden text-xs font-bold uppercase tracking-[0.22em] md:block" style={{ color: BRAND }}>
            About the Doctor
          </p>
          <h2 className="mt-3 hidden max-w-[680px] text-3xl font-bold leading-tight md:block md:text-4xl" style={{ color: INK }}>
            Expert Care for Your Skin, Every Step of the Way
          </h2>
          <div className="mt-6 space-y-4 text-[15px] leading-[1.8] text-[#5F6352] md:text-base">
            <p>
              At Eclora Aesthetics, Gurgaon, <strong className="font-bold text-[#1E2115]">Dr. [Doctor&apos;s Name], [Medical Qualifications]</strong>, specialises in dermatology and aesthetic treatments with <strong className="font-bold text-[#1E2115]">[10]</strong> years of clinical experience.
            </p>
            <p>
              With a patient-centric approach to Laser Hair Reduction, the doctor focuses on understanding individual skin types, hair growth patterns and treatment concerns before recommending a personalised treatment plan.
            </p>
            <p>
              By combining clinical expertise with advanced laser technology, the focus remains on patient safety, treatment comfort and effective, long-term hair reduction.
            </p>
          </div>
          <AnimatedCta href="#book" text="Meet Our Specialist" className="mt-8" />
        </div>
      </div>
    </section>
  )
}
