interface Props {
  year: string;
  title: string;
  subtitle: string;
  description?: string;
  isLast?: boolean;
}

export default function TimelineItem({ year, title, subtitle, description, isLast }: Props) {
  return (
    <div className="flex gap-4">
      <div className="flex flex-col items-center">
        <div className="w-3 h-3 rounded-full bg-primary mt-1.5 shrink-0" />
        {!isLast && <div className="w-0.5 flex-1 bg-slate-200 dark:bg-slate-700 mt-1" />}
      </div>
      <div className={`pb-8 ${isLast ? "" : ""}`}>
        <span className="text-xs font-semibold text-primary uppercase tracking-wide">{year}</span>
        <h4 className="font-semibold text-slate-900 dark:text-slate-100 mt-0.5">{title}</h4>
        <p className="text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>
        {description && (
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{description}</p>
        )}
      </div>
    </div>
  );
}
