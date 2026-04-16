import SectionWrapper from "@/components/ui/SectionWrapper";
import TimelineItem from "@/components/ui/TimelineItem";
import { ABOUT_DATA } from "@/lib/data";
import { MapPin, Calendar } from "lucide-react";

export default function About() {
  return (
    <SectionWrapper id="about">
      <div className="mb-10">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
          Tentang <span className="text-primary">Saya</span>
        </h2>
        <div className="w-12 h-1 bg-primary rounded-full mt-3" />
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Bio */}
        <div className="flex flex-col gap-5">
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            {ABOUT_DATA.bio}
          </p>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            {ABOUT_DATA.bio2}
          </p>

          <div className="flex flex-col gap-3 mt-2">
            <div className="flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400">
              <Calendar size={16} className="text-primary shrink-0" />
              <span>{ABOUT_DATA.dob}</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400">
              <MapPin size={16} className="text-primary shrink-0" />
              <span>{ABOUT_DATA.address}</span>
            </div>
          </div>
        </div>

        {/* Education timeline */}
        <div>
          <h3 className="font-semibold text-slate-900 dark:text-white mb-6">Pendidikan</h3>
          <div className="flex flex-col">
            {ABOUT_DATA.education.map((edu, i) => (
              <TimelineItem
                key={i}
                year={edu.year}
                title={edu.title}
                subtitle={edu.subtitle}
                description={edu.description}
                isLast={i === ABOUT_DATA.education.length - 1}
              />
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
