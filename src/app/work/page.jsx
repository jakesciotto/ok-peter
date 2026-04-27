import { getProjects, driveImageUrl } from "@/lib/drive";
import { WorkGrid } from "@/components/work-grid";

export default async function WorkPage() {
  const projects = await getProjects();

  return (
    <div className="pt-24 pb-16 px-6 max-w-7xl mx-auto">
      <h1 className="font-display text-5xl sm:text-7xl font-800 tracking-wider mb-16">
        C:\ARCHIVE
      </h1>
      <WorkGrid
        projects={projects.map((p) => ({
          slug: p.slug,
          title: p.title,
          coverUrl: p.coverImageId ? driveImageUrl(p.coverImageId) : "",
        }))}
      />
    </div>
  );
}
