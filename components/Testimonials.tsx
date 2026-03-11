const testimonials = [
  {
    name: "Alya",
    role: "Owner Brand Fashion",
    text: "Materinya sangat mudah dipahami dan langsung bisa diterapkan ke bisnis saya. Penyampaiannya profesional dan jelas.",
  },
  {
    name: "Rizky",
    role: "Peserta Mentoring",
    text: "Saya jadi lebih paham bagaimana membangun personal branding yang kuat dan konsisten di media sosial.",
  },
  {
    name: "Dina",
    role: "UMKM Kuliner",
    text: "Setelah konsultasi, arah branding bisnis saya jauh lebih jelas. Sangat membantu dan insight-nya relevan.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20">
      <div className="section-container">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-700">
          Testimoni
        </p>
        <h2 className="section-title mt-3">Apa kata klien dan peserta</h2>
        <p className="section-subtitle">
          Social proof yang memperkuat kepercayaan dan membantu audiens melihat
          dampak nyata dari layanan Anda.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <div key={item.name} className="card p-7">
              <p className="text-slate-600">“{item.text}”</p>
              <div className="mt-6">
                <h3 className="font-bold text-sky-900">{item.name}</h3>
                <p className="text-sm text-slate-500">{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}