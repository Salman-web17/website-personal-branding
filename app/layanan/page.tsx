import PageHero from "../../components/PageHero";
import Services from "../../components/Services";

export default function LayananPage() {
  return (
    <main>
      <PageHero
        title="Layanan / Program"
        subtitle="Berbagai layanan profesional untuk membantu branding dan bisnis Anda berkembang."
      />

      <Services />
    </main>
  );
}