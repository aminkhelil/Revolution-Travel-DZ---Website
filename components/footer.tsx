import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-foreground text-primary-foreground py-12 md:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-12 md:mb-16">
          {/* Brand Section */}
          <div className="space-y-4">
            <h3 className="text-xl md:text-2xl font-bold">CloudPilot</h3>
            <p className="text-primary-foreground/70 text-sm md:text-base leading-relaxed">
              Discover the freedom of seamless travel with our smart booking platform designed Popular Destinations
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
                  href="#"
                  className="p-2 bg-primary-foreground/10 rounded hover:bg-primary-foreground/20 transition-colors"
                >
                  <Facebook size={18} />
                </a>
                <a
                  href="#"
                  className="p-2 bg-primary-foreground/10 rounded hover:bg-primary-foreground/20 transition-colors"
                >
                  <Instagram size={18} />
                </a>
                <a
                  href="#"
                  className="p-2 bg-primary-foreground/10 rounded hover:bg-primary-foreground/20 transition-colors"
                >
                  <Linkedin size={18} />
                </a>
                <a
                  href="#"
                  className="p-2 bg-primary-foreground/10 rounded hover:bg-primary-foreground/20 transition-colors"
                >
                  <Twitter size={18} />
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
                  Plans
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  Destinations
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  About us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  Download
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
                  Singapore
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  Qatar
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  Malasiya
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  Italy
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
                  Customer Services
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  Deliver Devices
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  Faq's
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  Refund Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  Website Terms of use
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-primary-foreground/20 pt-8 md:pt-12 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-primary-foreground/70">
          <p>@2025 Singularity internet provider company</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary-foreground transition-colors">
              Terms & Condition
            </a>
            <a href="#" className="hover:text-primary-foreground transition-colors">
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
