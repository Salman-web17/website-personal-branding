import PageHero from "../../components/PageHero";
import Blog from "../../components/Blog";

export default function BlogPage() {
  return (
    <main>
      <PageHero
        title="Blog / Artikel"
        subtitle="Insight, pengalaman, dan edukasi seputar bisnis dan digital."
      />

      <Blog />
    </main>
  );
}