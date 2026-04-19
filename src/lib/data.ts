import type { TimelineEntry, Project, Achievement, SkillGroup } from "@/types";

export const HERO_DATA = {
  name: "Rama Al Faruq M, A.Md.Kes.",
  title: "Ahli Teknologi Laboratorium Medis",
  workplace: "RS Petrokimia Gresik",
  tagline:
    "Menggabungkan ketelitian ilmu laboratorium dengan inovasi teknologi untuk layanan kesehatan yang lebih baik.",
  links: {
    email: "afaruqrama@gmail.com",
    phone: "089612993905",
  },
};

export const ABOUT_DATA = {
  bio: "Saya adalah Ahli Teknologi Laboratorium Medis (ATLM) di RS Petrokimia Gresik dengan pengalaman lebih dari 5 tahun di bidang pemeriksaan laboratorium klinik. Selain menjalankan tugas utama sebagai analis medis, saya aktif mengembangkan solusi digital untuk meningkatkan efisiensi dan kualitas layanan laboratorium.",
  bio2: "Passion saya berada di persimpangan antara ilmu laboratorium dan teknologi — saya percaya bahwa inovasi kecil dengan dampak nyata adalah kunci layanan kesehatan yang lebih baik.",
  dob: "Lamongan, 7 Januari 1998",
  address: "Banjarsari Asri AB/15, Cerme, Gresik",
  education: [
    {
      year: "2019",
      title: "D3 Teknologi Laboratorium Medis",
      subtitle: "Universitas Airlangga",
      description: "Lulus sebagai Ahli Madya Kesehatan (A.Md. Kes.)",
    },
    {
      year: "2016",
      title: "SMA",
      subtitle: "SMA Muhammadiyah 8 Gresik",
      description: "",
    },
    {
      year: "2013",
      title: "SMP",
      subtitle: "SMP Negeri 1 Manyar",
      description: "",
    },
    {
      year: "2010",
      title: "SD / MI",
      subtitle: "MI Baitussalam Betiring, Cerme",
      description: "",
    },
  ] as TimelineEntry[],
};

export const EXPERIENCE_DATA: TimelineEntry[] = [
  {
    year: "2020 – Sekarang",
    title: "ATLM Pelaksana",
    subtitle: "RS Petrokimia Gresik",
    description:
      "Menjalankan pemeriksaan hematologi, kimia klinik, dan urinalisis. Mengoperasikan dan memelihara LIMS (Laboratory Information Management System). Mengembangkan inovasi SCANDALS yang memenangkan Juara 1 di 3 jenjang konvensi inovasi.",
  },
  {
    year: "2019 – 2020",
    title: "ATLM Pelaksana",
    subtitle: "Cahaya Diagnostic Centre",
    description:
      "Melaksanakan pemeriksaan laboratorium rutin, quality control harian, dan pengelolaan reagen laboratorium.",
  },
];

export const INNOVATIONS_DATA: Project[] = [
  {
    id: "scandals",
    title: "SCANDALS",
    subtitle: "Juara 1 — Konvensi Inovasi RS Petrokimia Gresik, PT Petro Graha Medika, & KIPG PT Petrokimia Gresik 2025",
    description:
      "Scan Result and LIMS Integration for Laboratory Service — Juara 1 Kategori SS di tiga jenjang konvensi inovasi (KIRSPG, KIPGM, KIPG XXXIX). Memangkas waktu pemeriksaan 180 → 120 menit, kepuasan pasien 82% → 98%.",
    tags: ["LIMS", "QR Code", "Digitalisasi", "Google Apps Script"],
    featured: true,
    videoUrl: "https://youtu.be/MqGQDd0PpOU",
    images: ["/images/projects/scandals-2025.jpg"],
    metrics: [
      { label: "Waktu pemeriksaan", value: "180 → 120 mnt" },
      { label: "Kesalahan distribusi", value: "0%" },
      { label: "Biaya kertas", value: "Rp 0/bln" },
      { label: "Kepuasan pasien", value: "82% → 98%" },
    ],
    status: "Produksi",
  },
  {
    id: "scandals-hati",
    title: "SCANDALS Lebih Dekat Di Hati",
    subtitle: "Integrasi Survei Kepuasan dalam Sistem QR SCANDALS",
    description:
      "Pengembangan SCANDALS dengan fitur survei kepuasan pelanggan digital. QR Code pada struk hasil mengarahkan pasien ke form survei digital — data masuk sistem secara otomatis.",
    tags: ["Survei Digital", "QR Code", "SCANDALS", "Customer Satisfaction"],
    images: ["/images/projects/scandals-lebih-dekat-di-hati.jpeg"],
    metrics: [
      { label: "Metode survei", value: "100% Digital" },
      { label: "Rekapitulasi", value: "Otomatis" },
    ],
    status: "Produksi",
  },
  {
    id: "dashboard-kunjungan",
    title: "Dashboard Kunjungan Laboratorium",
    subtitle: "Monitoring Real-Time berbasis Google Sheets",
    description:
      "Dashboard interaktif untuk monitoring kunjungan harian, bulanan, dan omset laboratorium secara real-time menggunakan Google Apps Script dan Google Sheets sebagai backend.",
    tags: ["Google Apps Script", "Google Sheets", "Dashboard", "Looker Studio"],
    images: ["/images/projects/kunjungan-1.png", "/images/projects/kunjungan-2.png"],
    metrics: [
      { label: "Data monitoring", value: "Real-time" },
      { label: "Status", value: "Siap deploy" },
    ],
    status: "Siap Deploy",
  },
  {
    id: "qc-ocr",
    title: "Sistem Pencatatan QC dengan OCR AI",
    subtitle: "Otomasi Quality Control berbasis Computer Vision",
    description:
      "Foto struk hasil alat → AI membaca hasil (OCR) → data terekam ke Spreadsheet → grafik kontrol QC terbentuk otomatis. Menghilangkan input manual dan risiko kesalahan pencatatan QC.",
    tags: ["OCR", "AI", "Quality Control", "Google Sheets", "Otomasi"],
    images: ["/images/projects/qc-01.png", "/images/projects/qc-02.png"],
    metrics: [
      { label: "Input manual", value: "0%" },
      { label: "Status", value: "Siap deploy" },
    ],
    status: "Siap Deploy",
  },
  {
    id: "suhulab",
    title: "SuhuLab RS",
    subtitle: "Monitoring Suhu Laboratorium dengan Alert WhatsApp",
    description:
      "Sistem pencatatan suhu digital laboratorium yang terhubung dengan Fonnte (WhatsApp API). Alert otomatis dikirim via WhatsApp jika suhu menyimpang dari batas normal.",
    tags: ["Google Sheets", "Webhook", "WhatsApp API", "Fonnte", "IoT"],
    images: ["/images/projects/suhu.png"],
    metrics: [
      { label: "Alert sistem", value: "Otomatis" },
      { label: "Channel", value: "WhatsApp" },
    ],
    status: "Produksi",
  },
];

export const ACHIEVEMENTS_DATA: Achievement[] = [
  {
    title: "Juara 1 Kategori SS",
    event: "Konvensi Inovasi KIPG PT Petrokimia Gresik 2025",
    year: "2025",
    position: "1",
    description: "Inovasi SCANDALS — memangkas waktu pemeriksaan 180 → 120 menit.",
    certificate: "/images/certificates/kipg-scandals-2025.jpg",
  },
  {
    title: "Best Performance",
    event: "Konvensi Inovasi RS Petrokimia Gresik ke-4 2026",
    year: "2026",
    position: "1",
    description:
      "Inovasi SCANDALS Lebih Dekat Di Hati — Integrasi Survei Kepuasan dalam Sistem QR SCANDALS.",
    certificate: "/images/certificates/kirspg-2026-partisipan.jpg",
  },
  {
    title: "Juara 1 Kategori SS",
    event: "Konvensi Inovasi PT Petro Graha Medika 2025",
    year: "2025",
    position: "1",
    description: "Inovasi SCANDALS — tingkat konvensi PT Petro Graha Medika.",
  },
  {
    title: "Juara 1 Kategori SS",
    event: "Konvensi Inovasi RS Petrokimia Gresik 2025",
    year: "2025",
    position: "1",
    description: "Inovasi SCANDALS — tingkat rumah sakit.",
    certificate: "/images/certificates/kirspg-2025-juara1-ss.jpeg",
  },
  {
    title: "Juara Harapan 2 Kategori Putra",
    event: "Fun Run Challenge 150 km PT Petro Graha Medika",
    year: "2025",
    position: "harapan",
    description: "",
  },
];

export const SKILLS_DATA: SkillGroup[] = [
  {
    label: "Kompetensi Laboratorium Medis",
    skills: [
      "Hematologi",
      "Kimia Klinik",
      "Urinalisis",
      "Serologi & Imunologi",
      "Mikrobiologi",
      "Parasitologi",
      "Operasional LIMS",
      "Quality Control (QC)",
      "Pengelolaan Reagen",
      "K3 Laboratorium",
    ],
  },
  {
    label: "Kompetensi Digital & Teknologi",
    skills: [
      "Google Apps Script",
      "Google Sheets",
      "Google Looker Studio",
      "Microsoft Excel",
      "HTML / CSS / JavaScript",
      "OCR & Computer Vision (AI)",
      "QR Code System",
      "Webhook & API Integration",
      "Vercel",
      "GitHub",
    ],
  },
];

export const CONTACT_DATA = {
  email: "afaruqrama@gmail.com",
  phone: "089612993905",
  address: "Banjarsari Asri AB/15, Cerme, Gresik, Jawa Timur",
  workplace: "RS Petrokimia Gresik, Gresik",
};
