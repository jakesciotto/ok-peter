import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getProject, getProjectImages, driveImageUrl } from "@/lib/drive";
import { ProjectGallery } from "@/components/project-gallery";

async function ProjectContent({ params }) {
  const { slug } = await params;
  const project = await getProject(slug);

  if (!project) {
    notFound();
  }

  const images = await getProjectImages(project.folderId);

  return (
    <div className="pt-20 sm:pt-24 pb-12 sm:pb-16 px-4 sm:px-6 max-w-7xl mx-auto">
      <h1 className="font-display text-3xl sm:text-5xl md:text-7xl font-800 tracking-wider mb-2 sm:mb-4 break-all sm:break-normal">
        C:\ARCHIVE\{project.title.toUpperCase().replace(/\s+/g, "_")}
      </h1>
      <p className="font-mono text-xs sm:text-sm text-white/50 tracking-widest mb-8 sm:mb-16">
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
          <div className="font-display text-3xl sm:text-5xl md:text-7xl font-800 tracking-wider mb-4 text-white/20">
            C:\LOADING...
          </div>
        </div>
      }
    >
      <ProjectContent params={params} />
    </Suspense>
  );
}
