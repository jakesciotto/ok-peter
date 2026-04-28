import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getCategory,
  getProject,
  getProjectImages,
  driveImageUrl,
} from "@/lib/drive";
import { ProjectGallery } from "@/components/project-gallery";

async function ProjectContent({ params }) {
  const { category, slug } = await params;
  const cat = await getCategory(category);

  if (!cat) {
    notFound();
  }

  const project = await getProject(cat.folderId, slug);

  if (!project) {
    notFound();
  }

  const images = await getProjectImages(project.folderId);

  return (
    <div className="pt-20 sm:pt-24 pb-12 sm:pb-16 px-4 sm:px-6 max-w-7xl mx-auto">
      <Link
        href={`/work/${category}`}
        className="inline-block font-mono text-xs sm:text-sm text-white/40 hover:text-white tracking-widest mb-4 sm:mb-6 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:tracking-[0.2em] animate-fade-in-up"
      >
        &lt;-- C:\WORK\{cat.title.toUpperCase().replace(/\s+/g, "_")}
      </Link>
      <h1
        className="font-display text-3xl sm:text-5xl md:text-7xl font-800 tracking-wider mb-2 sm:mb-4 break-all sm:break-normal animate-fade-in-up"
        style={{ animationDelay: "0.1s" }}
      >
        C:\WORK\{cat.title.toUpperCase().replace(/\s+/g, "_")}\
        {project.title.toUpperCase().replace(/\s+/g, "_")}
      </h1>
      <p
        className="font-mono text-xs sm:text-sm text-white/50 tracking-widest mb-8 sm:mb-16 animate-fade-in-up"
        style={{ animationDelay: "0.2s" }}
      >
        {images.length} FILES
      </p>
      <ProjectGallery
        images={images.map((img) => ({
          id: img.id,
          url: driveImageUrl(img.id),
          alt: img.name,
        }))}
      />
    </div>
  );
}

export default function ProjectPage({ params }) {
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
      <ProjectContent params={params} />
    </Suspense>
  );
}
