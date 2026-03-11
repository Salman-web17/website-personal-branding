export default function About() {
  return (
    <section className="py-20">
      <div className="section-container grid gap-8 md:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-700">
            Tentang Saya
          </p>
          <h2 className="section-title mt-3">
            Membangun kepercayaan lewat pengalaman dan nilai
          </h2>
          <p className="section-subtitle">
            Saya adalah profesional yang berfokus pada pengembangan branding,
            pemasaran digital, dan edukasi bisnis online secara praktis dan
            relevan dengan kebutuhan pasar saat ini.
          </p>
        </div>

        <div className="card p-8">
          <p className="text-slate-700">
            Perjalanan karier saya dimulai dari ketertarikan pada dunia digital,
            strategi konten, dan pertumbuhan bisnis. Dari situ, saya aktif
            membantu brand, bisnis, serta personal brand untuk tampil lebih
            profesional dan memiliki sistem pemasaran yang lebih terarah.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-sky-50 p-4">
              <h3 className="font-bold text-sky-900">Visi</h3>
              <p className="mt-2 text-sm text-slate-600">
                Membantu lebih banyak orang tumbuh secara digital dengan cara
                yang elegan, strategis, dan berkelanjutan.
              </p>
            </div>

            <div className="rounded-2xl bg-sky-50 p-4">
              <h3 className="font-bold text-sky-900">Nilai</h3>
              <p className="mt-2 text-sm text-slate-600">
                Profesional, jujur, berdampak, berorientasi hasil, dan tetap
                mengutamakan kualitas layanan.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}