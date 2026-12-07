import Image from "next/image"

export default function HeroSection() {
  return (
    <section id="top" className="w-full scroll-mt-[92px]">
      {/* Mobile banner */}
      <div className="md:hidden">
        <Image
          src="/treatment/mobile.png"
          alt="Give Your Skin a Break from Frequent Shaving & Waxing — Laser Hair Reduction at Eclora Aesthetics, Gurgaon"
          width={750}
          height={1334}
          priority
          className="h-auto w-full"
        />
      </div>

      {/* Desktop banner */}
      <div className="hidden md:flex md:items-center md:justify-center" style={{ height: "calc(101vh - 0px)" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/treatment/large-bann.png"
          alt="Laser Hair Reduction at Eclora Aesthetics, Gurgaon"
          style={{ width: "100%", maxHeight: "100%", objectFit: "cover" }}
        />
      </div>
    </section>
  )
}
