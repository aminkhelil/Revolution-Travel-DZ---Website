import { Star } from "lucide-react"

interface Testimonial {
  id: number
  name: string
  location: string
  avatar: string
  quote: string
  date: string
  rating: number
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah M.",
    location: "New York, USA",
    avatar: "/diverse-woman-avatar.png",
    quote: "I booked my honeymoon trip through this agency and the experience was flawless! From flight arrangements",
    date: "24 December 2024",
    rating: 5,
  },
  {
    id: 2,
    name: "Maria L.",
    location: "London, UK",
    avatar: "/diverse-woman-avatar.png",
    quote:
      "Finding affordable flights used to be stressful until I found this agency. Their search tool is fast and easy",
    date: "24 December 2024",
    rating: 5,
  },
  {
    id: 3,
    name: "Eleanor nimbus",
    location: "From Unite States",
    avatar: "/diverse-woman-avatar.png",
    quote: "Their customer support is top-notch! I had to reschedule my flight last minute and they managed it quickly",
    date: "24 December 2024",
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            Loved by thousands of travelers
          </h2>
          <p className="text-base md:text-lg text-foreground/70 max-w-2xl mx-auto">
            We take pride in creating memorable travel experiences for our customers. Don't just take our word for it
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-card">
              {/* Avatar and Info */}
              <div className="flex items-center gap-3 mb-4">
                <img
                  src={testimonial.avatar || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                </div>
              </div>

              {/* Quote */}
              <p className="text-foreground/80 mb-4 leading-relaxed">"{testimonial.quote}"</p>

              {/* Rating and Date */}
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <div className="flex gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} size={16} className="fill-orange-400 text-orange-400" />
                  ))}
                </div>
                <p className="text-xs text-muted-foreground">{testimonial.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
