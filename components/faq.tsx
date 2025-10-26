"use client"

import { useState } from "react"
import { Plus, Minus } from "lucide-react"
import { Button } from "@/components/ui/button"

interface FAQItem {
  id: number
  question: string
  answer: string
}

const faqItems: FAQItem[] = [
  {
    id: 1,
    question: "Q. What is CloudPilot Flight?",
    answer:
      "CloudPilot Flight is a comprehensive travel booking platform that allows you to search, compare, and book flights from various airlines worldwide. We provide competitive prices and excellent customer service.",
  },
  {
    id: 2,
    question: "Q. Can I book international flights through your agency?",
    answer:
      "Yes, we offer both domestic and international flight bookings. Our platform covers flights to destinations across the globe with multiple airline options.",
  },
  {
    id: 3,
    question: "Q. How do I change or cancel my flight booking?",
    answer:
      "You can manage your bookings through your account dashboard. Depending on the airline and ticket type, you may be able to change or cancel your flight with applicable fees.",
  },
  {
    id: 4,
    question: "Q. Do you offer travel insurance?",
    answer:
      "Yes, we offer comprehensive travel insurance options that can be added to your booking to protect your trip against unforeseen circumstances.",
  },
  {
    id: 5,
    question: "Q. Can I reserve a seat or choose a meal when booking?",
    answer:
      "During the booking process, you can select your preferred seat and meal options based on airline availability.",
  },
  {
    id: 6,
    question: "Q. How will I receive my tickets after booking?",
    answer:
      "Your e-tickets will be sent to your registered email address immediately after booking confirmation. You can also access them through your account dashboard.",
  },
  {
    id: 7,
    question: "Q. Do you offer group or corporate travel deals?",
    answer:
      "Yes, we offer special rates for group bookings and corporate travel. Please contact our corporate team for customized packages.",
  },
]

export default function FAQ() {
  const [openId, setOpenId] = useState<number | null>(null)

  const toggleFAQ = (id: number) => {
    setOpenId(openId === id ? null : id)
  }

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            Frequently Asked Questions
          </h2>
          <p className="text-base md:text-lg text-foreground/70">
            Our Frequently Asked Questions (FAQs) section is here to make your travel planning smooth and stress-free.
            Whether you're booking
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-3 md:space-y-4 mb-12 md:mb-16">
          {faqItems.map((item) => (
            <div key={item.id} className="border border-border rounded-lg overflow-hidden">
              <button
                onClick={() => toggleFAQ(item.id)}
                className="w-full px-4 md:px-6 py-4 md:py-5 flex items-center justify-between bg-card hover:bg-muted/50 transition-colors text-left"
              >
                <span className="font-medium text-foreground text-sm md:text-base">{item.question}</span>
                {openId === item.id ? (
                  <Minus size={20} className="flex-shrink-0 text-muted-foreground" />
                ) : (
                  <Plus size={20} className="flex-shrink-0 text-muted-foreground" />
                )}
              </button>
              {openId === item.id && (
                <div className="px-4 md:px-6 py-4 md:py-5 bg-muted/30 border-t border-border">
                  <p className="text-foreground/70 text-sm md:text-base leading-relaxed">{item.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Still Have Questions Section */}
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-8 md:p-12 text-center space-y-4">
          <h3 className="text-2xl md:text-3xl font-bold text-foreground">Still have questions ?</h3>
          <p className="text-foreground/70">
            Discover the freedom of seamless travel with our smart booking platform designed Popular Destinations
          </p>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90 px-6 md:px-8 py-2 md:py-3">
            Let's Chat Now
          </Button>
        </div>
      </div>
    </section>
  )
}
