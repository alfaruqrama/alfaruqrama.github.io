import SectionWrapper from "@/components/ui/SectionWrapper";
import Badge from "@/components/ui/Badge";
import { SKILLS_DATA } from "@/lib/data";
import { FlaskConical, Monitor } from "lucide-react";

const GROUP_ICONS = [FlaskConical, Monitor];

export default function Skills() {
  return (
    <SectionWrapper id="skills">
      <div className="mb-16">
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white">
          Kompetensi & <span className="text-primary">Skill</span>
        </h2>
        <div className="w-16 h-1.5 bg-primary rounded-full mt-6" />
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {SKILLS_DATA.map((group, gi) => {
          const Icon = GROUP_ICONS[gi] ?? Monitor;
          const variant = gi === 0 ? "lab" : "digital";
          return (
            <div
              key={group.label}
              className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-navy-card p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Icon size={24} className="text-primary" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">{group.label}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <Badge key={skill} label={skill} variant={variant} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
