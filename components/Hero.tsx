import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      <div className="section-container grid items-center gap-12 md:grid-cols-2">
        <div>
          <span className="inline-block rounded-full border border-sky-200 bg-sky-50 px-4 py-2 text-sm font-semibold text-sky-800">
            Personal Branding Website
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-tight text-sky-950 md:text-6xl">
            Trainer Digital Marketing <br />
            <span className="text-sky-700">& Mentor Bisnis Online</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg text-slate-600">
            Saya membantu individu, UMKM, dan pebisnis membangun strategi
            digital yang efektif melalui konsultasi, mentoring, workshop, dan
            program pengembangan bisnis online.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/kontak" className="btn-primary">
              Booking Konsultasi
            </Link>
            <Link href="/portfolio" className="btn-secondary">
              Lihat Portfolio
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4">
            <div className="card p-4 text-center">
              <h3 className="text-2xl font-bold text-sky-800">100+</h3>
              <p className="text-sm text-slate-600">Klien & Peserta</p>
            </div>
            <div className="card p-4 text-center">
              <h3 className="text-2xl font-bold text-sky-800">50+</h3>
              <p className="text-sm text-slate-600">Workshop</p>
            </div>
            <div className="card p-4 text-center">
              <h3 className="text-2xl font-bold text-sky-800">5+</h3>
              <p className="text-sm text-slate-600">Tahun Pengalaman</p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 -z-10 rounded-[40px] bg-gradient-to-br from-sky-200 to-blue-50 blur-3xl" />
          <div className="card overflow-hidden p-4">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-sky-50">
              <Image
                src="/images/profile.jpg"
                alt="Foto profesional"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}