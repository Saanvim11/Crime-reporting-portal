"use client"

import Link from "next/link"
import { Shield, Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function Footer() {
  return (
    <footer className="bg-charcoal-900 text-white pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <Shield className="h-8 w-8 text-crimson-500" />
              <span className="text-2xl font-bold">CrimeWatch</span>
            </div>
            <p className="text-gray-400 mb-6">
              A unified platform for crime reporting and prevention across India. Empowering citizens with technology to
              create safer communities.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-crimson-500 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-crimson-500 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-crimson-500 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-crimson-500 transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-4">
              {["Home", "Report Crime", "Crime Map", "Statistics", "Resources", "About Us", "Contact", "FAQs"].map(
                (item) => (
                  <li key={item}>
                    <Link
                      href={`/${item.toLowerCase().replace(" ", "-")}`}
                      className="text-gray-400 hover:text-crimson-500 transition-colors"
                    >
                      {item}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 text-crimson-500 mr-3 mt-0.5" />
                <span className="text-gray-400">
                  National Crime Records Bureau
                  <br />
                  NH-8, Mahipalpur
                  <br />
                  New Delhi - 110037
                </span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 text-crimson-500 mr-3" />
                <span className="text-gray-400">+91 1800-123-4567</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 text-crimson-500 mr-3" />
                <span className="text-gray-400">info@crimewatch.gov.in</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-6">Stay Updated</h3>
            <p className="text-gray-400 mb-4">Subscribe to our newsletter for safety tips and updates.</p>
            <div className="flex space-x-2">
              <Input
                placeholder="Your email"
                className="bg-charcoal-800 border-charcoal-700 text-white placeholder:text-gray-500"
              />
              <Button className="bg-crimson-600 hover:bg-crimson-700 text-white">Subscribe</Button>
            </div>
            <p className="text-xs text-gray-500 mt-4">
              By subscribing, you agree to our Privacy Policy and Terms of Service.
            </p>
          </div>
        </div>

        <div className="border-t border-charcoal-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm mb-4 md:mb-0">© 2023 CrimeWatch. All rights reserved.</p>
            <div className="flex space-x-6">
              <Link href="/privacy-policy" className="text-gray-500 hover:text-crimson-500 text-sm transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms-of-service" className="text-gray-500 hover:text-crimson-500 text-sm transition-colors">
                Terms of Service
              </Link>
              <Link href="/accessibility" className="text-gray-500 hover:text-crimson-500 text-sm transition-colors">
                Accessibility
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

