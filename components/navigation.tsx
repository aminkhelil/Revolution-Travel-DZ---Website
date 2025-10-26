"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <span className="text-xl md:text-2xl font-bold text-primary">CloudPilot</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-foreground/70 hover:text-foreground transition-colors">
              Home
            </a>
            <a href="#" className="text-foreground/70 hover:text-foreground transition-colors">
              Flights
            </a>
            <a href="#" className="text-foreground/70 hover:text-foreground transition-colors">
              Destinations
            </a>
            <a href="#" className="text-foreground/70 hover:text-foreground transition-colors">
              Deals
            </a>
            <a href="#" className="text-foreground/70 hover:text-foreground transition-colors">
              About Us
            </a>
            <a href="#" className="text-foreground/70 hover:text-foreground transition-colors">
              Support
            </a>
          </div>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <Button variant="ghost" className="text-foreground">
              Sign In
            </Button>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Register</Button>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-3">
            <a href="#" className="block text-foreground/70 hover:text-foreground py-2">
              Home
            </a>
            <a href="#" className="block text-foreground/70 hover:text-foreground py-2">
              Flights
            </a>
            <a href="#" className="block text-foreground/70 hover:text-foreground py-2">
              Destinations
            </a>
            <a href="#" className="block text-foreground/70 hover:text-foreground py-2">
              Deals
            </a>
            <a href="#" className="block text-foreground/70 hover:text-foreground py-2">
              About Us
            </a>
            <a href="#" className="block text-foreground/70 hover:text-foreground py-2">
              Support
            </a>
            <div className="flex gap-2 pt-2">
              <Button variant="ghost" className="flex-1">
                Sign In
              </Button>
              <Button className="flex-1 bg-primary text-primary-foreground">Register</Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
