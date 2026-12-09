"use client"

import { useEffect, useState } from "react"

const tours = [
  {
    title: "Full Body Laser Hair Removal",
    image: "https://kyaraskinclinic.com/assets/images/treatments/treatment-laser.png",
    position: "object-center",
    description: "Advanced laser care for smooth, long-lasting full-body results.",
    height: "h-[270px]",
    offset: "translate-y-5",
  },
  {
    title: "Under Arm Laser Hair Removal",
    image: "https://dramnaclinic.com/wp-content/uploads/2023/06/laser-hair-removal.jpg",
    position: "object-center",
    description: "Targeted underarm treatment for smoother-looking skin.",
    height: "h-[305px]",
    offset: "translate-y-1",
  },
  {
    title: "Hands Laser Hair Removal",
    image: "https://cdn.prod.website-files.com/676875940377f0fa26e6f368/681ccec623a230b5af340501_laser%20hand.webp",
    position: "object-center",
    description: "Precision laser treatment designed for hands and fingers.",
    height: "h-[345px]",
    offset: "-translate-y-3",
  },
  {
    title: "Legs Laser Hair Removal",
    image: "https://southwilliamclinic.com/cdn/shop/files/2771_122.jpg?v=1756075353",
    position: "object-center",
    description: "Comfort-focused laser sessions for beautifully smooth legs.",
    height: "h-[305px]",
    offset: "translate-y-1",
  },
  {
    title: "Full Face Laser Hair Removal",
    image: "https://cdn.prod.website-files.com/6864fc4c08ad0a273db3573f/68dbccb948665dcd010e1c3f_Laser%20Hair%20Removal%20Services%20in%20Chennai.jpg",
    position: "object-center",
    description: "Gentle, personalised laser hair reduction for the full face.",
    height: "h-[270px]",
    offset: "translate-y-5",
  },
]

export default function PopularToursSection() {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % tours.length)
    }, 3500)

    return () => window.clearInterval(timer)
  }, [])

  return (
    <section className="w-full overflow-hidden bg-white px-4 py-12 sm:py-16">
      <div className="mx-auto max-w-[1180px]">
        <h2 className="font-heading text-center text-3xl font-bold leading-tight text-[#1E2115] md:text-4xl">
          Find Your Perfect Laser Hair Treatment
        </h2>

        <div className="mt-8 overflow-hidden sm:hidden">
          <div className="treatment-mobile-track">
            {[0, 1].map((copy) => (
              <div key={copy} aria-hidden={copy === 1 ? true : undefined} className="treatment-mobile-group">
                {tours.map((treatment) => (
                  <article key={`${copy}-${treatment.title}`} className="relative h-[265px] w-[220px] shrink-0 overflow-hidden rounded-[15px] border border-white/70 bg-[#172238] shadow-[0_14px_25px_rgba(12,20,34,0.20)]">
                    <img src={treatment.image} alt={treatment.title} className={`absolute inset-0 h-full w-full object-cover ${treatment.position}`} />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0C1423] via-[#0C1423]/35 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-4 text-right">
                      <h3 className="line-clamp-2 text-[14px] font-bold leading-[1.15] text-white">{treatment.title}</h3>
                    </div>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="relative mt-10 hidden h-[370px] sm:mt-12 sm:block sm:h-[420px]">
          <div className="absolute left-1/2 flex w-max -translate-x-1/2 items-end">
            {tours.map((slot, index) => {
              const treatment = tours[(index + activeIndex) % tours.length]

              return (
              <article
                key={slot.title}
                className={`relative w-[220px] shrink-0 overflow-hidden rounded-[15px] border border-white/70 bg-[#172238] shadow-[0_14px_25px_rgba(12,20,34,0.20)] sm:w-[295px] ${slot.height} ${slot.offset}`}
                style={{ marginLeft: index === 0 ? 0 : "-34px", zIndex: index === 2 ? 5 : index < 2 ? index + 1 : 5 - index }}
              >
                <div key={`${index}-${activeIndex}`} className="treatment-slot-content absolute inset-0">
                  <img src={treatment.image} alt={treatment.title} className={`absolute inset-0 h-full w-full object-cover ${treatment.position}`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C1423] via-[#0C1423]/35 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex flex-col items-end p-3 pr-10 text-right sm:p-4 sm:pr-12">
                    <h3 className="max-w-full line-clamp-2 text-[13px] font-bold leading-[1.15] text-white sm:text-[17px]">{treatment.title}</h3>
                  </div>
                </div>
              </article>
              )
            })}
          </div>
        </div>

      </div>
      <style>{`
        .treatment-slot-content {
          animation: treatment-slot-change 600ms ease-out;
        }

        @keyframes treatment-slot-change {
          from { opacity: 0; transform: translateX(18px); }
          to { opacity: 1; transform: translateX(0); }
        }

        .treatment-mobile-track {
          display: flex;
          width: max-content;
          animation: treatment-mobile-scroll 34s linear infinite;
          will-change: transform;
        }

        .treatment-mobile-group {
          display: flex;
          gap: 1rem;
          padding-right: 1rem;
        }

        @keyframes treatment-mobile-scroll {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }

        @media (prefers-reduced-motion: reduce) {
          .treatment-mobile-track { animation: none; }
        }
      `}</style>
    </section>
  )
}
