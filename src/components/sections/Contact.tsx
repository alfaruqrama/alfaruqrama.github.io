import SectionWrapper from "@/components/ui/SectionWrapper";
import { CONTACT_DATA } from "@/lib/data";
import { Mail, Phone, MapPin, Building2 } from "lucide-react";

const ITEMS = [
  { icon: Mail, label: "Email", value: CONTACT_DATA.email, href: `mailto:${CONTACT_DATA.email}` },
  { icon: Phone, label: "Telepon", value: CONTACT_DATA.phone, href: `tel:${CONTACT_DATA.phone}` },
  { icon: Building2, label: "Instansi", value: CONTACT_DATA.workplace, href: undefined },
  { icon: MapPin, label: "Alamat", value: CONTACT_DATA.address, href: undefined },
];

export default function Contact() {
  return (
    <SectionWrapper id="contact">
      <div className="mb-16">
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white">
          Hubungi <span className="text-primary">Saya</span>
        </h2>
        <div className="w-16 h-1.5 bg-primary rounded-full mt-6" />
        <p className="text-lg text-slate-600 dark:text-slate-400 mt-6 max-w-2xl">
          Tertarik berdiskusi tentang inovasi laboratorium atau kolaborasi proyek? Jangan ragu untuk
          menghubungi saya.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
              className="flex items-start gap-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-navy-card p-6 hover:border-primary/40 hover:shadow-md transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <Icon size={20} className="text-primary" />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                  {item.label}
                </p>
                <p className="text-sm font-semibold text-slate-900 dark:text-white mt-1">
                  {item.value}
                </p>
              </div>
            </Wrapper>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
