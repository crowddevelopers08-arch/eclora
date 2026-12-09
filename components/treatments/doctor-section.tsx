import AnimatedCta from "./animated-cta"

const BRAND = "#16270c"
const SAND = "#E3CC9D"
const INK = "#1E2115"

export default function DoctorSection() {
  return (
    <section id="doctor" className="relative scroll-mt-[92px] overflow-hidden bg-[#FBFAF7] px-4 py-12 md:py-16">
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 -top-40 h-[31rem] w-[31rem] rounded-full border-[36px] border-[#E3CC9D]/35" />
      <div aria-hidden="true" className="pointer-events-none absolute left-[9%] top-20 h-24 w-24 rotate-45 rounded-[24px] border border-[#16270c]/15" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -right-32 h-[32rem] w-[32rem] rounded-full bg-[#16270c]" />
      <div aria-hidden="true" className="pointer-events-none absolute bottom-14 right-[10%] h-32 w-32 rounded-full border-[22px] border-[#E3CC9D]/50" />

      <div className="relative mx-auto grid max-w-[1180px] items-center gap-y-7 lg:grid-cols-[0.82fr_1.18fr] lg:gap-x-16 lg:gap-y-0">
        <div className="relative order-3 mx-auto mt-2 h-[430px] w-full max-w-[430px] sm:h-[520px] lg:order-none lg:mt-0 lg:h-[570px] lg:max-w-none">
          <div className="absolute inset-x-[3%] bottom-0 top-[3%] rounded-t-[999px] border-2" style={{ borderColor: SAND }} />
          <div className="absolute inset-x-[8%] bottom-0 top-[8%] overflow-hidden rounded-t-[999px] bg-[#E3CC9D]/30">
            <img src="/treatment/doctor-1.jpeg" alt="Eclora Aesthetics specialist" className="h-full w-full object-cover object-top" />
          </div>
        </div>

        <div className="min-w-0 max-lg:contents lg:flex lg:flex-col lg:items-start">
          <div className="order-1 inline-flex w-fit items-center gap-2 justify-self-start rounded-full border bg-white py-1.5 pl-1.5 pr-4 text-[11px] font-bold uppercase leading-none tracking-[0.1em] lg:order-none" style={{ borderColor: `${SAND}99`, color: BRAND }}>
            <span className="grid h-6 w-6 place-items-center rounded-full text-white" style={{ backgroundColor: BRAND }}>
              <svg viewBox="0 0 24 24" className="h-3 w-3" fill="currentColor" aria-hidden="true"><path d="M9.5 3h5v6.5H21v5h-6.5V21h-5v-6.5H3v-5h6.5V3Z" /></svg>
            </span>
            About the Doctor
          </div>

          <h2 className="order-2 mt-0 max-w-[680px] text-[28px] font-bold leading-[1.2] tracking-[-0.015em] sm:text-[34px] lg:order-none lg:mt-5 lg:text-4xl" style={{ color: INK }}>
            Expert Care for Your Skin, Every Step of the Way
          </h2>

          <div className="order-4 mt-0 w-full max-w-[680px] rounded-[22px] border bg-[#FBFAF7] p-5 sm:p-7 lg:order-none lg:mt-7" style={{ borderColor: `${SAND}B3` }}>
            <div className="mb-5 h-1.5 w-14 rounded-full" style={{ background: `linear-gradient(to right, ${BRAND}, ${SAND})` }} />
            <div className="space-y-4 text-[15px] leading-[1.8] text-[#5F6352] md:text-base">
              <p>At Eclora Aesthetics, Gurgaon, <strong className="font-bold text-[#1E2115]">Dr. [Doctor&apos;s Name], [Medical Qualifications]</strong>, specialises in dermatology and aesthetic treatments with <strong className="font-bold text-[#1E2115]">[10]</strong> years of clinical experience.</p>
              <p>With a patient-centric approach to Laser Hair Reduction, the doctor focuses on understanding individual skin types, hair growth patterns and treatment concerns before recommending a personalised treatment plan.</p>
              <p>By combining clinical expertise with advanced laser technology, the focus remains on patient safety, treatment comfort and effective, long-term hair reduction.</p>
            </div>
            <AnimatedCta href="#book" text="Meet Our Specialist" className="mt-8" />
          </div>
        </div>
      </div>
    </section>
  )
}
