"use client"

interface Destination {
  id: number
  name: string
  image: string
}

const destinations: Destination[] = [
  {
    id: 1,
    name: "Paris",
    image: "/paris-eiffel-tower.jpg",
  },
  {
    id: 2,
    name: "Dubai",
    image: "/dubai-skyline.jpg",
  },
  {
    id: 3,
    name: "Istanbul",
    image: "/istanbul-blue-mosque.jpg",
  },
  {
    id: 4,
    name: "Doha",
    image: "/doha-corniche.jpg",
  },
  {
    id: 5,
    name: "Beijing",
    image: "/beijing-great-wall.jpg",
  },
  {
    id: 6,
    name: "Jeddah",
    image: "/jeddah-corniche.jpg",
  },
]

export default function PopularDestinations() {
  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            Popular Destinations
          </h2>
          <p className="text-base md:text-lg text-foreground/70 max-w-2xl mx-auto">
            Experience the world’s most inspiring cities with a travel partner. Whether you’re exploring Paris, relaxing in Dubai, or unwinding in Istanbul — we’ll make every moment effortless.
          </p>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {destinations.map((destination) => (
            <div key={destination.id} className="destination-card">
              <img src={destination.image || "/placeholder.svg"} alt={destination.name} />
              <div className="destination-card-overlay">
                <h3 className="destination-card-title">{destination.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
