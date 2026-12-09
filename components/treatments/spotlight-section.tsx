import Image from "next/image"

const BRAND = "#16270c"
const SAND = "#E3CC9D"
const INK = "#1E2115"

const spotlightCards = [
  {
    image: "/paid/micro-needling.jpg",
    title: "Micro Needling",
    desc: "Collagen-boosting treatment",
  },
  {
    image: "/paid/iv-drips.jpg",
    title: "IV Drip Therapy",
    desc: "Wellness from within",
  },
  {
    image: "/paid/q-switch.jpg",
    title: "Q-Switch Laser",
    desc: "Pigmentation correction",
  },
]

export default function SpotlightSection() {
  return (
    <section className="w-full bg-white px-4 py-10 md:py-14">
      <div className="mx-auto max-w-[1100px]">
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
            className="text-center text-[22px] font-bold uppercase tracking-[0.15em] md:text-[26px]"
            style={{ color: INK }}
          >
            Spotlight
          </h2>
        </div>

        {/* Cards grid */}
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {spotlightCards.map((card) => (
            <a
              key={card.title}
              href="#"
              className="group relative overflow-hidden rounded-xl shadow-md transition-shadow hover:shadow-lg"
              style={{ aspectRatio: "4 / 5" }}
            >
              <Image
                src={card.image}
                alt={card.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {/* Dark gradient overlay at bottom */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              {/* Green label at bottom */}
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <div
                  className="inline-block rounded-lg px-4 py-2"
                  style={{ backgroundColor: `${BRAND}dd` }}
                >
                  <h3 className="text-[15px] font-bold uppercase tracking-wider text-white md:text-[16px]">
                    {card.title}
                  </h3>
                </div>
                <p className="mt-2 text-[13px] text-white/80">{card.desc}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
