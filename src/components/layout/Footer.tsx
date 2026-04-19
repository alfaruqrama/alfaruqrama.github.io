export default function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 py-8">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-center text-sm text-slate-500 dark:text-slate-400">
        <p>&copy; {new Date().getFullYear()} Rama Al Faruq M, A.Md.Kes. Semua hak dilindungi.</p>
      </div>
    </footer>
  );
}
