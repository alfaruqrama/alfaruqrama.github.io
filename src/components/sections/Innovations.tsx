import SectionWrapper from "@/components/ui/SectionWrapper";
import ProjectCard from "@/components/ui/ProjectCard";
import { INNOVATIONS_DATA } from "@/lib/data";

export default function Innovations() {
  const featured = INNOVATIONS_DATA.filter((p) => p.featured);
  const others = INNOVATIONS_DATA.filter((p) => !p.featured);

  return (
    <SectionWrapper id="innovations">
      <div className="mb-10">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
          Proyek & <span className="text-primary">Inovasi</span>
        </h2>
        <div className="w-12 h-1 bg-primary rounded-full mt-3" />
        <p className="text-slate-600 dark:text-slate-400 mt-3 max-w-2xl">
          Inovasi digital yang saya kembangkan untuk meningkatkan efisiensi dan kualitas layanan
          laboratorium.
        </p>
      </div>

      {/* Featured project(s) */}
      {featured.length > 0 && (
        <div className="mb-8">
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}

      {/* Other projects */}
      <div className="grid md:grid-cols-2 gap-6">
        {others.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </SectionWrapper>
  );
}
