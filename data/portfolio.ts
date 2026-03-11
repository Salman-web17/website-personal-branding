export type PortfolioItem = {
  slug: string;
  title: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  techStack: string[];
  client?: string;
  year: string;
  liveUrl?: string;
  githubUrl?: string;
};

export const portfolioItems: PortfolioItem[] = [
  {
    slug: "website-company-profile",
    title: "Website Company Profile",
    category: "Web Development",
    shortDescription:
      "Website company profile modern untuk meningkatkan kredibilitas brand.",
    fullDescription:
      "Project ini dibuat untuk membantu perusahaan membangun citra profesional secara online. Fokus utama pada desain modern, performa cepat, dan tampilan responsif di semua perangkat.",
    image: "/images/portfolio/company-profile.jpg",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    client: "PT Maju Jaya",
    year: "2025",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/username/project-company-profile",
  },
  {
    slug: "dashboard-analytics",
    title: "Dashboard Analytics",
    category: "Dashboard",
    shortDescription:
      "Dashboard interaktif untuk monitoring data bisnis secara real-time.",
    fullDescription:
      "Dashboard ini dirancang untuk menampilkan insight penting bisnis dalam bentuk chart dan ringkasan data. UI dibuat clean dan mudah digunakan oleh tim internal.",
    image: "/images/portfolio/dashboard-analytics.jpg",
    techStack: ["Next.js", "Chart.js", "Tailwind CSS"],
    client: "Startup XYZ",
    year: "2025",
    liveUrl: "https://example.com",
  },
  {
    slug: "landing-page-product",
    title: "Landing Page Product",
    category: "Landing Page",
    shortDescription:
      "Landing page conversion-oriented untuk campaign produk digital.",
    fullDescription:
      "Landing page ini dibuat dengan pendekatan marketing-focused, menonjolkan CTA yang jelas, struktur konten yang kuat, dan optimasi SEO dasar.",
    image: "/images/portfolio/landing-page-product.jpg",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    year: "2024",
    githubUrl: "https://github.com/username/project-landing-page",
  },
];