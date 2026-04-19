import SectionWrapper from "@/components/ui/SectionWrapper";
import TimelineItem from "@/components/ui/TimelineItem";
import { EXPERIENCE_DATA } from "@/lib/data";
import { Briefcase } from "lucide-react";

export default function Experience() {
  return (
    <SectionWrapper id="experience">
      <div className="mb-16">
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white">
          Pengalaman <span className="text-primary">Kerja</span>
        </h2>
        <div className="w-16 h-1.5 bg-primary rounded-full mt-6" />
      </div>

      <div className="max-w-3xl">
        <div className="flex items-center gap-3 mb-8">
          <Briefcase size={24} className="text-primary" />
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Riwayat Karir</h3>
        </div>
        <div className="flex flex-col">
          {EXPERIENCE_DATA.map((exp, i) => (
            <TimelineItem
              key={i}
              year={exp.year}
              title={exp.title}
              subtitle={exp.subtitle}
              description={exp.description}
              isLast={i === EXPERIENCE_DATA.length - 1}
            />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
