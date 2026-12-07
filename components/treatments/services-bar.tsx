"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import "./services-bar.css"

const BRAND = "#4E5426"
const SAND = "#E3CC9D"

const concerns = [
  "Laser Hair Reduction",
  "Pigmentation Treatment",
  "HIFU Skin Tightening",
  "IV Drip Therapy",
  "Micro Needling",
  "CO₂ Fractional Laser",
  "Q-Switch Laser",
  "Exosome Hair Therapy",
  "Glutathione IV Brightening",
  "Other",
]

export default function ServicesBar() {
  const router = useRouter()
  const [form, setForm] = useState({ name: "", phone: "", concern: "" })
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.name || !form.phone || !form.concern) return
    setLoading(true)
    try {
      const response = await fetch("/api/submit-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          healthGoal: form.concern,
          funnel: "lhr-treatments",
          pageUrl: window.location.href,
        }),
      })
      if (!response.ok) {
        const data = await response.json().catch(() => ({}))
        throw new Error(data.error || "Unable to submit your details.")
      }
      router.push("/treatment/thank-you")
    } catch (error) {
      alert(error instanceof Error ? error.message : "Something went wrong. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <section
      id="book"
      className="w-full scroll-mt-[92px] border-b border-t"
      style={{ borderColor: `${SAND}66`, background: `${SAND}18` }}
    >
      <div className="mx-auto max-w-[1100px] px-4 py-6 md:py-8">
        <div className="mb-4 text-center">
          <h2 className="text-2xl font-semibold text-[#1E2115] md:text-3xl">
            Find the Right Treatment for You
          </h2>
          <p className="mt-1 text-base text-[#5E624C] md:text-[17px]">
            Share your concern and our specialists will guide you to the best treatment.
          </p>
        </div>
        <div>
          {submitted ? (
            <div className="flex items-center justify-center gap-2 rounded-xl py-4" style={{ backgroundColor: `${BRAND}10` }}>
              <span className="material-symbols-outlined text-[24px]" style={{ color: BRAND }}>check_circle</span>
              <span className="text-[16px] font-semibold" style={{ color: BRAND }}>Thank you! Our treatment specialist will contact you shortly.</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-3 md:flex-row md:items-center md:gap-3">
              <input
                type="text"
                placeholder="Your Name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-lg border bg-white px-5 py-3.5 text-[15px] outline-none transition-colors focus:border-[#4E5426] md:flex-1"
                style={{ borderColor: `${SAND}` }}
              />
              <input
                type="tel"
                placeholder="Phone Number"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full rounded-lg border bg-white px-5 py-3.5 text-[15px] outline-none transition-colors focus:border-[#4E5426] md:flex-1"
                style={{ borderColor: `${SAND}` }}
              />
              <div className="relative w-full md:flex-1">
                <select
                  required
                  value={form.concern}
                  onChange={(e) => setForm({ ...form, concern: e.target.value })}
                  className="w-full appearance-none rounded-lg border bg-white px-5 py-3.5 pr-12 text-[15px] outline-none transition-colors focus:border-[#4E5426]"
                  style={{ borderColor: `${SAND}`, color: form.concern ? "#1E2115" : "#9ca3af" }}
                >
                  <option value="" disabled>Select Concern</option>
                  {concerns.map((c) => (
                    <option key={c} value={c} style={{ color: "#1E2115" }}>{c}</option>
                  ))}
                </select>
                <span
                  className="material-symbols-outlined pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[20px] text-[#4E5426]"
                  aria-hidden="true"
                >
                  keyboard_arrow_down
                </span>
              </div>
              <button type="submit" disabled={loading} className="services-submit w-full md:w-auto">
                <span className="services-submit__outline" aria-hidden="true" />
                <span className="services-submit__state">
                  <span className="services-submit__icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none">
                      <path d="M14.22 21.63c-1.18 0-2.85-.83-4.17-4.8l-.72-2.16-2.16-.72c-3.96-1.32-4.79-2.99-4.79-4.17 0-1.17.83-2.85 4.79-4.18l8.49-2.83c2.12-.71 3.89-.5 4.98.58 1.09 1.08 1.3 2.86.59 4.98l-2.83 8.49c-1.33 3.98-3 4.81-4.18 4.81ZM7.64 7.03c-2.78.93-3.77 2.03-3.77 2.75 0 .72.99 1.82 3.77 2.74l2.52.84c.22.07.4.25.47.47l.84 2.52c.92 2.78 2.03 3.77 2.75 3.77.72 0 1.82-.99 2.75-3.77l2.83-8.49c.51-1.54.42-2.8-.23-3.45-.65-.65-1.91-.73-3.44-.22L7.64 7.03Z" fill="currentColor" />
                      <path d="M10.11 14.4a.75.75 0 0 1-.53-1.28l3.58-3.59a.75.75 0 1 1 1.06 1.06l-3.58 3.59a.75.75 0 0 1-.53.22Z" fill="currentColor" />
                    </svg>
                  </span>
                  <span className="services-submit__label">
                    {(loading ? "Submitting..." : "Talk to Our Experts").split("").map((letter, index) => (
                      <span
                        key={`${letter}-${index}`}
                        className="services-submit__letter"
                        style={{ animationDelay: `${index * 0.03}s` }}
                      >
                        {letter === " " ? "\u00a0" : letter}
                      </span>
                    ))}
                  </span>
                </span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
