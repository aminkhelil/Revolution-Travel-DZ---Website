"use client"

import { useState } from "react"
import Link from "next/link"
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
    question: "Q. What is Revolution Travel?",
    answer:
      "We’re an IATA-certified travel agency based in Oran and Algiers, trusted by thousands of travelers for flights, Umrah, and vacation packages worldwide.",
  },
  {
    id: 2,
    question: "Q. Can I book international flights through your agency?",
    answer:
      "Yes — we specialize in global routes through our strategic partnership with Turkish Airlines and other major carriers.",
  },
  {
    id: 3,
    question: "Q. Do you offer Umrah services?",
    answer:
      "Absolutely. We’re a certified Umrah operator offering customized packages that include flights, hotels, and transfers in Saudi Arabia.",
  },
  {
    id: 4,
    question: "Q. How do I make changes to a booking?",
    answer:
      "Simply contact our support team in Oran or Algiers — we’ll assist you with date changes, refunds, or flight updates.",
  },
  {
    id: 5,
    question: "Q. Do you offer travel insurance or group deals?",
    answer:
      "Yes, we partner with reliable insurance and corporate providers to keep you and your team protected worldwide.",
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
            Your questions, answered — because smooth travel begins with clarity.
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
          <h3 className="text-2xl md:text-3xl font-bold text-foreground">Still Have Questions ?</h3>
          <p className="text-foreground/70">
            Talk to our travel experts in Oran or Algiers today — and discover why frequent travelers trust Revolution Travel as their long-term partner in comfort and reliability.
          </p>
          <Button
            asChild
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-6 md:px-8 py-2 md:py-3"
          >
            <Link href="mailto:res@revolutionstraveldz.com">Email Us</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
