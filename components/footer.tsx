import Link from "next/link"
import { Facebook, Instagram } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-foreground text-primary-foreground py-12 md:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-12 md:mb-16">
          {/* Brand Section */}
          <div className="space-y-4">
            <h3 className="text-xl md:text-2xl font-bold">Revolution Travel</h3>
            <p className="text-primary-foreground/70 text-sm md:text-base leading-relaxed">
              Your IATA & Amadeus Certified Travel Agency in Algeria.
            </p>

            {/* Newsletter */}
            <div className="space-y-3 pt-4">
              <p className="text-sm font-medium">Enter your email address</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 px-3 py-2 rounded bg-primary-foreground/10 text-primary-foreground placeholder:text-primary-foreground/50 text-sm outline-none focus:ring-2 focus:ring-primary-foreground/30"
                />
                <button className="px-3 py-2 bg-primary-foreground text-foreground rounded hover:bg-primary-foreground/90 transition-colors">
                  →
                </button>
              </div>
            </div>

            {/* Social Media */}
            <div className="space-y-3 pt-4">
              <p className="text-sm font-medium">Follow us on</p>
              <div className="flex gap-3">
                <a
                  href="https://www.facebook.com/revolution.travel31/"
                  className="p-2 bg-primary-foreground/10 rounded hover:bg-primary-foreground/20 transition-colors"
                >
                  <Facebook size={18} />
                </a>
                <a
                  href="https://www.instagram.com/revolution.travel31/"
                  className="p-2 bg-primary-foreground/10 rounded hover:bg-primary-foreground/20 transition-colors"
                >
                  <Instagram size={18} />
                </a>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="space-y-4">
            <h4 className="font-semibold text-base md:text-lg">Navigation</h4>
            <ul className="space-y-2 text-sm md:text-base text-primary-foreground/70">
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  Umrah
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  Destinations
                </a>
              </li>
            </ul>
          </div>

          {/* Top Destinations */}
          <div className="space-y-4">
            <h4 className="font-semibold text-base md:text-lg">Top Destinations</h4>
            <ul className="space-y-2 text-sm md:text-base text-primary-foreground/70">
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  Qatar
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  Turkey
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  Saudi Arabia
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  UAE
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  United States
                </a>
              </li>
            </ul>
          </div>

          {/* Help & Services */}
          <div className="space-y-4">
            <h4 className="font-semibold text-base md:text-lg">Help & Services</h4>
            <ul className="space-y-2 text-sm md:text-base text-primary-foreground/70">
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  Customer Support
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  Signup
                </a>
              </li>
              <li>
                <Link href="/terms" className="hover:text-primary-foreground transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-primary-foreground transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-primary-foreground/20 pt-8 md:pt-12 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-primary-foreground/70">
          <p>©2025 Revolution Travel</p>
          <div className="flex gap-6">
            <Link href="/terms" className="hover:text-primary-foreground transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link href="/privacy" className="hover:text-primary-foreground transition-colors">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
