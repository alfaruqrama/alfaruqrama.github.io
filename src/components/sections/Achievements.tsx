import SectionWrapper from "@/components/ui/SectionWrapper";
import AchievementCard from "@/components/ui/AchievementCard";
import { ACHIEVEMENTS_DATA } from "@/lib/data";

export default function Achievements() {
  return (
    <SectionWrapper id="achievements">
      <div className="mb-10">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
          Prestasi & <span className="text-primary">Penghargaan</span>
        </h2>
        <div className="w-12 h-1 bg-primary rounded-full mt-3" />
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {ACHIEVEMENTS_DATA.map((achievement, i) => (
          <AchievementCard key={i} achievement={achievement} />
        ))}
      </div>
    </SectionWrapper>
  );
}
