import { ContactForm } from "@/components/contact-form";

export default function ContactPage() {
  return (
    <div className="pt-20 sm:pt-24 pb-12 sm:pb-16 px-4 sm:px-6 max-w-7xl mx-auto">
      <h1 className="font-display text-4xl sm:text-5xl md:text-7xl font-800 tracking-wider mb-4 animate-fade-in-up">
        C:\CONTACT
      </h1>
      <p
        className="font-mono text-xs sm:text-sm text-white/50 tracking-widest mb-8 sm:mb-16 animate-fade-in-up"
        style={{ animationDelay: "0.1s" }}
      >
        Get in touch.
      </p>
      <div className="animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
        <ContactForm />
      </div>
    </div>
  );
}
