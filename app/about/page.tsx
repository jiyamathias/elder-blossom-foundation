import type { Metadata } from "next"
import Image from "next/image"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"

export const metadata: Metadata = {
  title: "About Us | Elder Blossom Humanitarian Foundation",
}

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navigation />

      <section className="pt-40 pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-bold mb-12 text-primary">About Us</h1>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div id="our-story" className="scroll-mt-40">
              <h2 className="text-2xl font-bold text-primary mb-4">Our Story</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Elder Blossom Humanitarian Foundation began with a simple vision: to create a community where aging is
                celebrated. Our founders recognized the growing need for meaningful engagement and support for elderly
                individuals.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Since our inception, we have been discovering flowers in our elders' gardens and helping them continue
                to flourish when given proper care. Like life-discovering flowers, our elders continue to flourish when
                given proper care.
              </p>
            </div>

            <Image
              src="/images/image-281-29.png"
              alt="Community members with colorful cards"
              width={400}
              height={500}
              className="rounded-2xl object-cover w-full max-w-md mx-auto"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-8 mt-20">
            <div className="rounded-2xl border-2 border-primary p-8">
              <h2 className="text-2xl font-bold text-primary mb-4">Our Vision</h2>
              <p className="text-gray-700 leading-relaxed">
                A society where every elder feels valued, connected, celebrated, achieves their goals regardless of
                age, background, or ability through safe, engaging, and compassionate community spaces.
              </p>
            </div>

            <div className="rounded-2xl border-2 border-primary p-8">
              <h2 className="text-2xl font-bold text-primary mb-4">Our Mission</h2>
              <p className="text-gray-700 leading-relaxed">
                To enhance the quality of life for the elderly through joyful recreational activities, inclusive
                community programs, and accessible wellness support, ensuring they age with dignity, laughter, and
                love.
              </p>
            </div>
          </div>

          <div className="mt-20 rounded-2xl bg-primary text-white p-8">
            <h2 className="text-2xl font-bold mb-4">Our Registration</h2>
            <p className="leading-relaxed mb-4">
              Elder Blossom Foundation is the operating name of Elder Blossom Humanitarian Foundation, which owns and
              operates www.elderblossomfoundation.org.
            </p>
            <p className="leading-relaxed">Charity ID / Registration Number: 8666198</p>
            <p className="leading-relaxed">Address: 8 Harrison Sholaja Street, Ago Palace Way, Okota, Lagos, Nigeria</p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
