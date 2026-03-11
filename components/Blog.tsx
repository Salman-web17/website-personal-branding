const posts = [
  {
    title: "5 Strategi Personal Branding yang Relevan di Era Digital",
    excerpt: "Cara membangun citra diri yang kuat, kredibel, dan mudah diingat oleh audiens.",
  },
  {
    title: "Tips Konten untuk Meningkatkan Kepercayaan Calon Klien",
    excerpt: "Konten yang tepat bisa menjadi jembatan antara perhatian dan keputusan membeli.",
  },
  {
    title: "Kesalahan Umum Saat Membangun Bisnis Online",
    excerpt: "Kenali beberapa kesalahan yang sering terjadi agar proses berkembang jadi lebih efektif.",
  },
];

export default function Blog() {
  return (
    <section className="py-20">
      <div className="section-container">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-700">
          Blog / Artikel
        </p>
        <h2 className="section-title mt-3">Insight, edukasi, dan pengalaman</h2>
        <p className="section-subtitle">
          Bagian ini membantu meningkatkan kepercayaan audiens sekaligus membuat
          website lebih kuat untuk SEO.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {posts.map((post) => (
            <article key={post.title} className="card p-7">
              <h3 className="text-xl font-bold text-sky-900">{post.title}</h3>
              <p className="mt-3 text-slate-600">{post.excerpt}</p>
              <a href="/kontak" className="mt-5 inline-block font-semibold text-sky-700">
                Baca Selengkapnya →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}