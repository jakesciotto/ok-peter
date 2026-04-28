import { getProjects, driveImageUrl } from "@/lib/drive";
import { WorkGrid } from "@/components/work-grid";

const PLACEHOLDER_PROJECTS = [
  { slug: "cronos", title: "Cronos", coverUrl: "" },
  { slug: "shell", title: "Shell", coverUrl: "" },
  { slug: "crown", title: "Crown", coverUrl: "" },
  { slug: "velvet", title: "Velvet", coverUrl: "" },
  { slug: "drift", title: "Drift", coverUrl: "" },
  { slug: "ember", title: "Ember", coverUrl: "" },
];

export default async function WorkPage() {
  const projects = await getProjects();

  const gridProjects =
    projects.length > 0
      ? projects.map((p) => ({
          slug: p.slug,
          title: p.title,
          coverUrl: p.coverImageId ? driveImageUrl(p.coverImageId) : "",
        }))
      : PLACEHOLDER_PROJECTS;

  return (
    <div className="pt-20 sm:pt-24 pb-12 sm:pb-16 px-4 sm:px-6 max-w-7xl mx-auto">
      <h1 className="font-display text-4xl sm:text-5xl md:text-7xl font-800 tracking-wider mb-8 sm:mb-16 animate-fade-in-up">
        C:\ARCHIVE
      </h1>
      <WorkGrid projects={gridProjects} />
    </div>
  );
}
