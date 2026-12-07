import AnimatedCta from "./animated-cta"

const BRAND = "#4E5426"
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
    <section id="treatments" className="w-full scroll-mt-[92px] bg-white px-4 py-12 md:py-16">
      <div className="mx-auto max-w-[1300px]">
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

        {/* All six cards form one row on large screens. */}
        <div className="mx-auto grid max-w-[1280px] grid-cols-2 gap-6 sm:grid-cols-3 md:gap-8 lg:grid-cols-6">
          {reasons.map((r, index) => (
            <div
              key={r.text}
              className="flex min-h-[210px] flex-col items-center justify-center gap-5 px-3 py-4 text-center"
            >
              <div
                className="flex h-24 w-24 items-center justify-center"
              >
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

        {/* CTA */}
        <div className="mt-8 flex justify-center md:mt-10">
          <AnimatedCta href="#book" text="Talk to Our Experts" />
        </div>
      </div>
    </section>
  )
}
