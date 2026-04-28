export default function AboutPage() {
  return (
    <div className="pt-20 sm:pt-24 pb-12 sm:pb-16 px-4 sm:px-6 max-w-7xl mx-auto">
      <h1 className="font-display text-4xl sm:text-5xl md:text-7xl font-800 tracking-wider mb-8 sm:mb-16 animate-fade-in-up">
        C:\ABOUT
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
        <div
          className="animate-fade-in-up"
          style={{ animationDelay: "0.1s" }}
        >
          <h2 className="font-display text-2xl sm:text-3xl font-800 tracking-wider mb-4">
            BIO
          </h2>
          <p className="font-mono text-sm leading-relaxed text-white/70">
            [Placeholder -- bio copy goes here. A few sentences about Peter,
            his background, what drives his creative work, and how he
            approaches photography and design.]
          </p>
        </div>

        <div
          className="space-y-12 animate-fade-in-up"
          style={{ animationDelay: "0.2s" }}
        >
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-800 tracking-wider mb-4">
              LOCATION
            </h2>
            <p className="font-mono text-sm text-white/70">
              Atlanta, GA
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-800 tracking-wider mb-4">
              SERVICES
            </h2>
            <ul className="font-mono text-sm text-white/70 space-y-2">
              <li>[Placeholder -- service description]</li>
              <li>[Placeholder -- service description]</li>
              <li>[Placeholder -- service description]</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
