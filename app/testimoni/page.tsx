import PageHero from "../../components/PageHero";
import Testimonials from "../../components/Testimonials";

export default function TestimoniPage() {
  return (
    <main>
      <PageHero
        title="Testimoni"
        subtitle="Apa kata klien dan peserta yang pernah bekerja sama."
      />

      <Testimonials />
    </main>
  );
}