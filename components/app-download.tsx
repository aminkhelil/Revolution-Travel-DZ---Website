export default function AppDownload() {
  return (
    <section className="relative py-16 md:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img src="/clouds-sky-background.jpg" alt="Background" className="w-full h-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-blue-100/80 to-blue-50/80"></div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center space-y-6 md:space-y-8">
          {/* Tagline */}
          <p className="text-sm md:text-base text-foreground/70 font-medium">✈️ Always connected wherever you go</p>

          {/* Headline */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            Your All in one Travel App
          </h2>

          {/* Description */}
          <p className="text-base md:text-lg text-foreground/70 max-w-2xl mx-auto">
            Discover the freedom of seamless travel with our smart booking platform designed Popular Destinations
          </p>

          {/* Download Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6 pt-4">
            <img src="/app-store-button.png" alt="Download on App Store" className="h-12 md:h-14 w-auto" />
            <div className="flex items-center gap-4">
              <img
                src="/qr-code.png"
                alt="QR Code"
                className="h-12 md:h-14 w-12 md:w-14 border-2 border-foreground/20 p-1 rounded"
              />
              <span className="text-sm text-muted-foreground">Scan QR</span>
            </div>
            <img src="/google-play-button.png" alt="Get it on Google Play" className="h-12 md:h-14 w-auto" />
          </div>
        </div>
      </div>
    </section>
  )
}
