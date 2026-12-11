"use client"

import type React from "react"
import Link from "next/link"
import { Facebook, Youtube, Linkedin, Instagram } from "lucide-react"

export default function Footer() {
  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    const element = document.getElementById(targetId)
    if (element) {
      e.preventDefault()
      element.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  return (
    <footer className="bg-primary text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-12 lg:flex-row lg:justify-between lg:items-start">
          {/* Copyright Column */}
          <div>
            <h4 className="font-bold text-xl">Copyright © 2026 Elder Blossom</h4>
            <h4 className="font-bold text-xl mb-4">Humanitarian Foundation</h4>
            <p className="text-sm text-gray-200 mb-2">All rights reserved.</p>
            <p className="text-sm text-gray-200 mb-8">Charity ID / Registration Number: 8666198</p>

            {/* Social Media Icons */}
            <div className="flex gap-4">
              <a href="#" target="_blank" className="hover:text-gray-200 transition" aria-label="Facebook">
                <Facebook className="w-8 h-8" />
              </a>
              {/* <a href="#" target="_blank" className="hover:text-gray-200 transition" aria-label="YouTube">
                <Youtube className="w-8 h-8" />
              </a> */}
              {/* <a href="#" target="_blank" className="hover:text-gray-200 transition" aria-label="LinkedIn">
                <Linkedin className="w-8 h-8" />
              </a> */}
              <a href="https://www.instagram.com/elderblossomfoundation" target="_blank" className="hover:text-gray-200 transition" aria-label="Instagram">
                <Instagram className="w-8 h-8" />
              </a>
            </div>
          </div>

          {/* Pages + Contact */}
          <div className="flex flex-col gap-12 sm:flex-row sm:gap-24">
            {/* Pages Column */}
            <div>
              <h4 className="font-bold text-xl mb-4">Pages</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/about#our-story"
                    className="hover:text-gray-200 transition cursor-pointer"
                  >
                    Our Story
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#recent-event"
                    onClick={(e) => handleSmoothScroll(e, "recent-event")}
                    className="hover:text-gray-200 transition cursor-pointer"
                  >
                    Recent Event
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#gallery"
                    onClick={(e) => handleSmoothScroll(e, "gallery")}
                    className="hover:text-gray-200 transition cursor-pointer"
                  >
                    Gallery
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#objective"
                    onClick={(e) => handleSmoothScroll(e, "objective")}
                    className="hover:text-gray-200 transition cursor-pointer"
                  >
                    Aims and Objectives
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#become-a-partner"
                    onClick={(e) => handleSmoothScroll(e, "become-a-partner")}
                    className="hover:text-gray-200 transition cursor-pointer"
                  >
                    Become a Partner
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Us Column */}
            <div id="contact-us">
              <h4 className="font-bold text-xl mb-4">Contact Us</h4>
              <ul className="space-y-2">
                <li>
                  <a href="mailto:info@elderblossom.org" className="hover:text-gray-200 transition">
                    Info@elderblossom.org
                  </a>
                </li>
                <li>
                  <a href="tel:+2348059016845" className="hover:text-gray-200 transition">
                    +2348059016845
                  </a>
                </li>
                <li>
                  <address className="not-italic">
                    8 Harrison Sholaja Street,
                    <br />
                    Ago Palace Way, Okota,
                    <br />
                    Lagos, Nigeria
                  </address>
                </li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </footer>
  )
}
