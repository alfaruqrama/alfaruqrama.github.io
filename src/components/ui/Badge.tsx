import { clsx } from "clsx";

interface Props {
  label: string;
  variant?: "lab" | "digital" | "default" | "featured";
}

export default function Badge({ label, variant = "default" }: Props) {
  return (
    <span
      className={clsx(
        "inline-block rounded-full px-3 py-1 text-xs font-medium",
        variant === "lab" && "bg-teal-100 text-teal-800 dark:bg-teal-900/40 dark:text-teal-300",
        variant === "digital" && "bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-300",
        variant === "featured" && "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
        variant === "default" && "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
      )}
    >
      {label}
    </span>
  );
}
