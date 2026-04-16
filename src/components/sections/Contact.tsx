import SectionWrapper from "@/components/ui/SectionWrapper";
import { CONTACT_DATA } from "@/lib/data";
import { Mail, Phone, MapPin, Building2 } from "lucide-react";
import GithubIcon from "@/components/ui/GithubIcon";

const ITEMS = [
  { icon: Mail, label: "Email", value: CONTACT_DATA.email, href: `mailto:${CONTACT_DATA.email}` },
  { icon: Phone, label: "Telepon", value: CONTACT_DATA.phone, href: `tel:${CONTACT_DATA.phone}` },
  { icon: Building2, label: "Instansi", value: CONTACT_DATA.workplace, href: undefined },
  { icon: MapPin, label: "Alamat", value: CONTACT_DATA.address, href: undefined },
];

export default function Contact() {
  return (
    <SectionWrapper id="contact">
      <div className="mb-10">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
          Hubungi <span className="text-primary">Saya</span>
        </h2>
        <div className="w-12 h-1 bg-primary rounded-full mt-3" />
        <p className="text-slate-600 dark:text-slate-400 mt-3 max-w-xl">
          Tertarik berdiskusi tentang inovasi laboratorium atau kolaborasi proyek? Jangan ragu untuk
          menghubungi saya.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {ITEMS.map((item) => {
          const Icon = item.icon;
          const Wrapper = item.href ? "a" : "div";
          const linkProps = item.href
            ? {
                href: item.href,
                target: item.href.startsWith("http") ? ("_blank" as const) : undefined,
                rel: item.href.startsWith("http") ? "noopener noreferrer" : undefined,
              }
            : {};

          return (
            <Wrapper
              key={item.label}
              {...linkProps}
              className="flex items-start gap-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-navy-card p-5 hover:border-primary/40 hover:shadow-sm transition-all"
            >
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <Icon size={18} className="text-primary" />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                  {item.label}
                </p>
                <p className="text-sm font-semibold text-slate-900 dark:text-white mt-0.5">
                  {item.value}
                </p>
              </div>
            </Wrapper>
          );
        })}

        {/* GitHub card */}
        <a
          href={CONTACT_DATA.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-start gap-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-navy-card p-5 hover:border-primary/40 hover:shadow-sm transition-all"
        >
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
            <GithubIcon size={18} className="text-primary" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide">
              GitHub
            </p>
            <p className="text-sm font-semibold text-slate-900 dark:text-white mt-0.5">
              {CONTACT_DATA.githubHandle}
            </p>
          </div>
        </a>
      </div>
    </SectionWrapper>
  );
}
