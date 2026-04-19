import SectionWrapper from "@/components/ui/SectionWrapper";
import ProjectCard from "@/components/ui/ProjectCard";
import { INNOVATIONS_DATA } from "@/lib/data";

export default function Innovations() {
  const featured = INNOVATIONS_DATA.filter((p) => p.featured);
  const others = INNOVATIONS_DATA.filter((p) => !p.featured);

  return (
    <SectionWrapper id="innovations">
      <div className="mb-16">
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white">
          Proyek & <span className="text-primary">Inovasi</span>
        </h2>
        <div className="w-16 h-1.5 bg-primary rounded-full mt-6" />
        <p className="text-lg text-slate-600 dark:text-slate-400 mt-6 max-w-3xl">
          Inovasi digital yang saya kembangkan untuk meningkatkan efisiensi dan kualitas layanan
          laboratorium.
        </p>
      </div>

      {/* Featured project(s) */}
      {featured.length > 0 && (
        <div className="mb-10">
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}

      {/* Other projects */}
      <div className="grid md:grid-cols-2 gap-8">
        {others.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </SectionWrapper>
  );
}
