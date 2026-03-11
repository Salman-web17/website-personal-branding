import PageHero from "../../components/PageHero";
import About from "../../components/About";

export default function TentangPage() {
  return (
    <main>
      <PageHero
        title="Tentang Saya"
        subtitle="Mengenal lebih dekat perjalanan, pengalaman, visi, dan nilai yang saya bawa dalam setiap kolaborasi."
      />

      <About />
    </main>
  );
}