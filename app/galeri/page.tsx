import PageHero from "../../components/PageHero";
import Gallery from "../../components/Gallery";

export default function GaleriPage() {
  return (
    <main>
      <PageHero
        title="Media / Galeri"
        subtitle="Dokumentasi kegiatan, seminar, workshop, dan aktivitas profesional."
      />

      <Gallery />
    </main>
  );
}