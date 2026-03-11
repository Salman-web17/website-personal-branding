const services = [
  {
    title: "Konsultasi",
    desc: "Sesi privat untuk membahas strategi branding, marketing, dan pengembangan bisnis digital.",
  },
  {
    title: "Mentoring",
    desc: "Pendampingan terarah untuk individu atau bisnis yang ingin berkembang lebih cepat dan terukur.",
  },
  {
    title: "Kelas Online",
    desc: "Program edukasi praktis yang membahas digital marketing, content strategy, dan personal branding.",
  },
  {
    title: "Workshop",
    desc: "Pelatihan interaktif untuk komunitas, tim, instansi, atau perusahaan dengan materi yang aplikatif.",
  },
  {
    title: "Jasa Profesional",
    desc: "Layanan eksekusi untuk kebutuhan branding, strategi konten, dan optimalisasi digital presence.",
  },
  {
    title: "Program Eksklusif",
    desc: "Program intensif dengan pendekatan premium untuk kebutuhan transformasi brand dan bisnis.",
  },
];

export default function Services() {
  return (
    <section className="py-20">
      <div className="section-container">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-700">
          Layanan / Program
        </p>
        <h2 className="section-title mt-3">Layanan yang saya tawarkan</h2>
        <p className="section-subtitle">
          Seluruh layanan dirancang untuk membantu Anda tampil lebih kredibel,
          lebih profesional, dan lebih mudah dipercaya audiens maupun klien.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((item) => (
            <div key={item.title} className="card p-7">
              <h3 className="text-xl font-bold text-sky-900">{item.title}</h3>
              <p className="mt-3 text-slate-600">{item.desc}</p>
              <a href="/kontak" className="mt-6 inline-block font-semibold text-sky-700">
                Daftar Sekarang →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}