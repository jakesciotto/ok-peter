export default function AboutPage() {
  return (
    <div className="pt-20 sm:pt-24 pb-12 sm:pb-16 px-4 sm:px-6 max-w-7xl mx-auto">
      <h1 className="font-display text-4xl sm:text-5xl md:text-7xl font-800 tracking-wider mb-8 sm:mb-16 animate-fade-in-up">
        C:\ABOUT
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
        <div className="animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
          <img
            src="/img/DSC08808.JPG"
            alt="Peter"
            className="w-full aspect-3/4 object-cover rounded-sm"
          />
        </div>

        <div
          className="space-y-12 animate-fade-in-up"
          style={{ animationDelay: "0.2s" }}
        >
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-800 tracking-wider mb-4">
              BIO
            </h2>
            <p className="font-mono text-sm leading-relaxed text-white/70">
              Peter is an Atlanta-based photographer and creative director
              specializing in conceptual portraiture, editorial photography, and
              visual storytelling for musicians, artists, and brands.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-800 tracking-wider mb-4">
              LOCATION
            </h2>
            <p className="font-mono text-sm text-white/70">Atlanta, GA</p>
          </div>

          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-800 tracking-wider mb-4">
              SERVICES
            </h2>
            <ul className="font-mono text-sm text-white/70 space-y-2">
              <li>Portrait & Editorial Photography</li>
              <li>Creative Direction</li>
              <li>Concept Design</li>
              <li>Music Video & Live Performance Photography</li>
              <li>Conceptual Series Photography</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
