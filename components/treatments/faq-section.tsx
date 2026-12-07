"use client"

import { useState } from "react"
import AnimatedCta from "./animated-cta"

const BRAND = "#4E5426"
const SAND = "#E3CC9D"
const INK = "#1E2115"

const faqs = [
  { question: "Is Laser Hair Reduction permanent?", answer: "It offers long-term hair reduction. Maintenance sessions may be required depending on individual hair growth and hormonal factors." },
  { question: "Is Laser Hair Reduction painful?", answer: "You may experience mild warmth or tingling, depending on your skin sensitivity and treatment area." },
  { question: "How many Laser Hair Reduction sessions will I need?", answer: "Most individuals require multiple sessions, typically around 6–8. However, the exact number depends on your skin type, hair thickness, treatment area and individual response." },
  { question: "Is Laser Hair Reduction suitable for Indian skin types?", answer: "Yes. It can help minimise ingrown hair and razor bumps by reducing hair growth and the need for frequent shaving." },
  { question: "Can Laser Hair Reduction help with ingrown hair and razor bumps?", answer: "Yes. It can help minimise ingrown hair and razor bumps by reducing hair growth and the need for frequent shaving." },
  { question: "How much does Laser Hair Reduction cost at Eclora Aesthetics, Gurgaon?", answer: "The cost varies depending on the treatment area, number of sessions and individual requirements. Our team can guide you on suitable treatment options and pricing following an assessment." },
]

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="scroll-mt-[92px] bg-[#FBFAF7] px-4 py-12 md:py-16">
      <div className="mx-auto max-w-[1180px]">
        <div className="mx-auto mb-9 max-w-2xl text-center md:mb-11">
          <p className="text-xs font-bold uppercase tracking-[0.22em]" style={{ color: BRAND }}>FAQ&apos;s</p>
          <h2 className="mt-3 text-3xl font-bold leading-tight md:text-4xl" style={{ color: INK }}>
            Your Laser Hair Reduction Questions, Answered
          </h2>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="order-2 space-y-3 md:order-none">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index
              return (
                <div key={faq.question} className="overflow-hidden rounded-2xl border bg-white" style={{ borderColor: `${SAND}B3` }}>
                  <button type="button" onClick={() => setOpenIndex(isOpen ? null : index)} className="flex w-full items-center justify-between gap-5 px-5 py-4 text-left text-[15px] font-bold leading-snug md:px-6" style={{ color: INK }} aria-expanded={isOpen}>
                    <span>{index + 1}. {faq.question}</span>
                    <span className="material-symbols-outlined shrink-0 text-[21px]" style={{ color: BRAND }}>{isOpen ? "remove" : "add"}</span>
                  </button>
                  {isOpen && <div className="px-5 pb-5 text-sm leading-relaxed text-[#5F6352] md:px-6 md:pb-6">{faq.answer}</div>}
                </div>
              )
            })}
          </div>

          <div className="order-1 mx-auto grid w-full max-w-[440px] grid-cols-[0.78fr_1.22fr] gap-3 md:order-none">
            <div className="space-y-3 pt-7">
              <img src="/treatment/faq-1.webp" alt="Eclora Aesthetics specialist" className="aspect-square w-full rounded-[22px] object-cover" />
              <img src="/treatment/faq-2.webp" alt="Laser hair reduction treatment" className="aspect-square w-full rounded-[22px] object-cover object-right" />
            </div>
            <img src="/treatment/faq-3.webp" alt="Laser hair reduction at Eclora Aesthetics" className="h-full min-h-[310px] w-full rounded-[24px] object-cover object-[68%_center]" />
          </div>
        </div>

        <div className="mt-9 flex justify-center">
          <AnimatedCta href="#book" text="Talk to Our Experts" />
        </div>
      </div>
    </section>
  )
}
