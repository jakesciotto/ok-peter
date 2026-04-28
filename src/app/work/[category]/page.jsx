import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCategory, getProjects, driveImageUrl } from "@/lib/drive";
import { WorkGrid } from "@/components/work-grid";

async function CategoryContent({ params }) {
  const { category } = await params;
  const cat = await getCategory(category);

  if (!cat) {
    notFound();
  }

  const projects = await getProjects(cat.folderId);

  const gridProjects = projects.map((p) => ({
    slug: p.slug,
    title: p.title,
    coverUrl: p.coverImageId ? driveImageUrl(p.coverImageId) : "",
    href: `/work/${category}/${p.slug}`,
  }));

  return (
    <div className="pt-20 sm:pt-24 pb-12 sm:pb-16 px-4 sm:px-6 max-w-7xl mx-auto">
      <Link
        href="/work"
        className="inline-block font-mono text-xs sm:text-sm text-white/40 hover:text-white tracking-widest mb-4 sm:mb-6 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:tracking-[0.2em] animate-fade-in-up"
      >
        &lt;-- C:\WORK
      </Link>
      <h1 className="font-display text-4xl sm:text-5xl md:text-7xl font-800 tracking-wider mb-2 sm:mb-4 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
        C:\WORK\{cat.title.toUpperCase().replace(/\s+/g, "_")}
      </h1>
      <p
        className="font-mono text-xs sm:text-sm text-white/50 tracking-widest mb-8 sm:mb-16 animate-fade-in-up"
        style={{ animationDelay: "0.2s" }}
      >
        {projects.length} {projects.length === 1 ? "PROJECT" : "PROJECTS"}
      </p>
      <WorkGrid projects={gridProjects} category={category} />
    </div>
  );
}

export default function CategoryPage({ params }) {
  return (
    <Suspense
      fallback={
        <div className="pt-20 sm:pt-24 pb-12 sm:pb-16 px-4 sm:px-6 max-w-7xl mx-auto">
          <div className="font-display text-3xl sm:text-5xl md:text-7xl font-800 tracking-wider mb-4 text-white/20 animate-pulse">
            C:\LOADING...
          </div>
        </div>
      }
    >
      <CategoryContent params={params} />
    </Suspense>
  );
}
