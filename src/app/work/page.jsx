import Link from "next/link";
import { getCategories } from "@/lib/drive";

const PLACEHOLDER_CATEGORIES = [
  { slug: "gallery", title: "Gallery" },
  { slug: "live-music", title: "Live Music" },
  { slug: "collaborations", title: "Collaborations" },
  { slug: "moments", title: "Moments" },
];

export default async function WorkPage() {
  const driveCategories = await getCategories();
  const categories =
    driveCategories.length > 0 ? driveCategories : PLACEHOLDER_CATEGORIES;

  return (
    <div className="pt-20 sm:pt-24 pb-12 sm:pb-16 px-4 sm:px-6 max-w-7xl mx-auto">
      <h1 className="font-display text-4xl sm:text-5xl md:text-7xl font-800 tracking-wider mb-8 sm:mb-16 animate-fade-in-up">
        C:\WORK
      </h1>
      <div className="space-y-4 sm:space-y-5">
        <p
          className="font-mono text-sm sm:text-base text-white/30 tracking-wider mb-2 animate-fade-in-up"
          style={{ animationDelay: "0.1s" }}
        >
          Directory of C:\WORK
        </p>
        {categories.map((cat, i) => (
          <Link
            key={cat.slug}
            href={`/work/${cat.slug}`}
            className="group block animate-fade-in-up"
            style={{ animationDelay: `${0.15 + i * 0.05}s` }}
          >
            <span className="font-display text-2xl sm:text-4xl md:text-5xl font-800 tracking-wider text-white/70 group-hover:text-white transition-colors duration-300">
              {cat.title.toUpperCase().replace(/\s+/g, "_")}
              <span className="text-white/20 group-hover:text-white/40 transition-colors duration-300">
                \
              </span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
