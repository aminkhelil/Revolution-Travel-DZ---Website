import { Button } from "@/components/ui/button"

export default function Partner() {
  return (
    <section className="bg-gradient-to-r from-blue-100 to-blue-50 py-12 md:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12">
          <div className="flex-1 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">
              Your Journey, Our Mission
            </h2>
            <p className="text-base md:text-lg text-foreground/70">
              Discover travel packages crafted with care — for pilgrims, families, and explorers seeking more than just a ticket.
            </p>
          </div>
          <div className="flex-shrink-0">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 px-6 md:px-8 py-2 md:py-3 text-base md:text-lg">
              Explore Packages
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
