export function ContactFooter() {
  return (
    <footer id="contact" className="border-t border-white/10 bg-black">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="font-display text-4xl font-800 tracking-wider mb-8">
          C:\CONTACT
        </h2>
        <div className="flex flex-col sm:flex-row gap-8 font-mono text-sm tracking-wider">
          <a
            href="https://instagram.com/ok_peter"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:opacity-70 transition-opacity"
          >
            @OK_PETER
          </a>
          <a
            href="mailto:hello@okpeter.com"
            className="hover:opacity-70 transition-opacity"
          >
            hello@okpeter.com
          </a>
        </div>
        <div className="mt-12 text-xs text-white/30 font-mono">
          OK_PETER / PHOTOGRAPHY &amp; BRAND DESIGN
        </div>
      </div>
    </footer>
  );
}
