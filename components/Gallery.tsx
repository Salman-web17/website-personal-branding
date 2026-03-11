import Image from "next/image";

const images = [
  "/images/gallery-1.jpg",
  "/images/gallery-2.jpg",
  "/images/gallery-3.jpg",
  "/images/gallery-4.jpg",
];

export default function Gallery() {
  return (
    <section className="py-20">
      <div className="section-container">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-700">
          Media / Galeri
        </p>
        <h2 className="section-title mt-3">Dokumentasi kegiatan dan media</h2>
        <p className="section-subtitle">
          Anda bisa menampilkan foto seminar, dokumentasi workshop, video
          YouTube, podcast, atau kegiatan profesional lainnya.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {images.map((src, index) => (
            <div key={src} className="card overflow-hidden p-3">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-sky-50">
                <Image
                  src={src}
                  alt={`Galeri ${index + 1}`}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}