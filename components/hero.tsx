"use client"

import Image from "next/image"

export default function Hero() {
  const handleSmoothScroll = (
    e: React.MouseEvent<HTMLElement>,
    targetId: string
  ) => {
    e.preventDefault()
    const element = document.getElementById(targetId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }
  
  return (
    <section className="relative pb-20 text-white overflow-hidden min-h-screen flex items-center justify-center">
      {/* Background image - extends to top */}
      <div className="absolute inset-0 z-0">
        <Image src="/images/Image(9).png" alt="Background" fill className="object-cover" priority />
      </div>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/75 z-[1]"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-5xl sm:text-7xl font-bold mb-6  leading-tight">
          Where Every Elder Blooms with Purpose
        </h1>
        <p className="text-xl text-gray-100 mb-8 max-w-4xl mx-auto leading-relaxed">
          Nurturing hope, fostering connection, and celebrating the golden years with dignity and joy; At Elder Blossom
          Humanitarian Foundation, we believe aging is not about growing old it's about growing gold. We're dedicated to ensuring
          every elder in our community feels valued, connected, and empowered to live their fullest life.
        </p>
        <button onClick={(e) => handleSmoothScroll(e, "our-story")} className="px-8 py-3 bg-white text-primary rounded-md font-semibold hover:bg-primary hover:text-white transition cursor-pointer">
          Join Our Mission
        </button>
      </div>
    </section>
  )
}
