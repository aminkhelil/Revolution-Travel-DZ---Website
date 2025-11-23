import { MapPin, Calendar, Star } from "lucide-react"

interface UmrahPackage {
  id: number
  name: string
  duration: string
  price: string
  rating: number
  reviews: number
  image: string
  highlights: string[]
  departure: string
}

const packages: UmrahPackage[] = [
  {
    id: 1,
    name: "Premium Umrah Experience",
    duration: "10 Days",
    price: "$1,299",
    rating: 4.8,
    reviews: 324,
    image: "/umrah-mecca-kaaba.jpg",
    highlights: ["5-Star Hotel", "Guided Tours", "Meals Included"],
    departure: "Jan 15, 2025",
  },
  {
    id: 2,
    name: "Luxury Umrah Package",
    duration: "14 Days",
    price: "$1,899",
    rating: 4.9,
    reviews: 512,
    image: "/umrah-medina-mosque.jpg",
    highlights: ["Luxury Hotel", "Private Guide", "All Meals"],
    departure: "Jan 20, 2025",
  },
  {
    id: 3,
    name: "Budget Umrah Tour",
    duration: "8 Days",
    price: "$799",
    rating: 4.6,
    reviews: 218,
    image: "/umrah-hajj-pilgrimage.jpg",
    highlights: ["3-Star Hotel", "Group Tours", "Breakfast"],
    departure: "Jan 25, 2025",
  },
]

export default function UmrahPackages() {
  return (
    <section
      id="umrah-packages"
      className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-background"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            Latest Umrah Packages
          </h2>
          <p className="text-base md:text-lg text-foreground/70 max-w-2xl mx-auto">
            Experience peace of mind with our certified Umrah programs. From visa and flights to hotels in Makkah and Madinah — we handle every detail so you can focus on your spiritual journey.
          </p>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className="group rounded-lg overflow-hidden bg-white border border-border hover:shadow-lg transition-shadow duration-300"
            >
              {/* Image */}
              <div className="relative h-48 md:h-56 overflow-hidden bg-muted">
                <img
                  src={pkg.image || "/placeholder.svg"}
                  alt={pkg.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Content */}
              <div className="p-5 md:p-6 space-y-4">
                {/* Title and Price */}
                <div className="space-y-2">
                  <h3 className="text-lg md:text-xl font-bold text-foreground line-clamp-2">{pkg.name}</h3>
                  <p className="text-2xl md:text-3xl font-bold text-orange-500">{pkg.price}</p>
                </div>

                {/* Duration and Departure */}
                <div className="space-y-2 text-sm text-foreground/70">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} className="text-orange-500" />
                    <span>{pkg.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={16} className="text-orange-500" />
                    <span>Departs: {pkg.departure}</span>
                  </div>
                </div>

                {/* Highlights */}
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-foreground/60 uppercase tracking-wide">Includes</p>
                  <div className="flex flex-wrap gap-2">
                    {pkg.highlights.map((highlight, idx) => (
                      <span key={idx} className="text-xs bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full">
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-2 pt-2 border-t border-border">
                  <div className="flex items-center gap-1">
                    <Star size={16} className="fill-orange-400 text-orange-400" />
                    <span className="font-semibold text-foreground">{pkg.rating}</span>
                  </div>
                  <span className="text-sm text-foreground/60">({pkg.reviews} reviews)</span>
                </div>

                {/* CTA Button */}
                <button className="w-full mt-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2.5 px-4 rounded-lg transition-colors duration-200">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
