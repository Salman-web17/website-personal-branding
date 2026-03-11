import PageHero from "../../components/PageHero";
import Contact from "../../components/Contact";

export default function KontakPage() {
  return (
    <main>
      <PageHero
        title="Booking / Kontak"
        subtitle="Hubungi saya untuk konsultasi, mentoring, atau kolaborasi."
      />

      <Contact />
    </main>
  );
}