import PageHero from "@/components/PageHero";
import Portfolio from "@/components/Portfolio";

export default function PortfolioPage() {
  return (
    <main>
      <PageHero
        title="Portfolio / Karya"
        subtitle="Kumpulan proyek, pengalaman, kolaborasi, dan pencapaian profesional."
      />

      <Portfolio />
    </main>
  );
}