import SectionWrapper from "@/components/ui/SectionWrapper";
import AchievementCard from "@/components/ui/AchievementCard";
import { ACHIEVEMENTS_DATA } from "@/lib/data";

export default function Achievements() {
  return (
    <SectionWrapper id="achievements">
      <div className="mb-16">
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white">
          Prestasi & <span className="text-primary">Penghargaan</span>
        </h2>
        <div className="w-16 h-1.5 bg-primary rounded-full mt-6" />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {ACHIEVEMENTS_DATA.map((achievement, i) => (
          <AchievementCard key={i} achievement={achievement} />
        ))}
      </div>
    </SectionWrapper>
  );
}
