import { cld } from "@/lib/site"
import AnimatedCta from "./animated-cta"

const BRAND = "#4E5426"
const SAND = "#E3CC9D"
const INK = "#1E2115"

const transformations = [
  {
    treatment: "Laser Hair Reduction",
    image: cld("Before-After_2", 640, "jpg"),
  },
  {
    treatment: "Underarm Hair Reduction",
    image: cld("Before-After_3", 640, "jpg"),
  },
]

export default function BeforeAfterSection() {
  return (
    <section id="results" className="scroll-mt-[92px] overflow-hidden bg-[#FBFAF7] px-4 py-10 md:py-14">
      <div className="mx-auto max-w-[1280px]">
        <div className="mx-auto mb-8 max-w-2xl text-center md:mb-10">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em]" style={{ color: BRAND }}>
            Before &amp; After
          </p>
          <h2 className="text-3xl font-bold leading-tight md:text-4xl" style={{ color: INK }}>
            See the Results of Personalised Laser Hair Reduction
          </h2>
        </div>

        <div className="mx-auto grid max-w-[900px] gap-5 sm:grid-cols-2 md:gap-6">
          {transformations.map((item) => (
            <article key={item.treatment}>
              <div className="overflow-hidden rounded-[24px] border bg-white p-2 shadow-sm" style={{ borderColor: `${SAND}B3` }}>
                <img
                  src={item.image}
                  alt={`${item.treatment} before and after result`}
                  className="aspect-square w-full rounded-[18px] object-cover"
                />
              </div>
              <h3 className="mt-3 text-center text-lg font-bold" style={{ color: INK }}>{item.treatment}</h3>
            </article>
          ))}
        </div>
        <div className="mt-6 flex justify-center">
          <AnimatedCta href="#book" text="Take the First Step Towards Smoother Skin" showArrow={false} />
        </div>
      </div>
    </section>
  )
}
