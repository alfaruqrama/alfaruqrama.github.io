import GithubIcon from "@/components/ui/GithubIcon";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 py-8">
      <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-slate-500 dark:text-slate-400">
        <p>&copy; {new Date().getFullYear()} Rama Al Faruq M. Semua hak dilindungi.</p>
        <a
          href="https://github.com/alfaruqrama"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 hover:text-primary transition-colors"
        >
          <GithubIcon size={15} />
          github.com/alfaruqrama
        </a>
      </div>
    </footer>
  );
}
