type PageHeroProps = {
  title: string;
  subtitle: string;
};

export default function PageHero({ title, subtitle }: PageHeroProps) {
  return (
    <section className="py-16 md:py-24">
      <div className="section-container">
        <div className="card px-6 py-12 text-center md:px-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-700">
            Personal Branding Website
          </p>
          <h1 className="mt-4 text-4xl font-extrabold text-sky-950 md:text-5xl">
            {title}
          </h1>
          <p className="mx-auto mt-4 max-w-3xl text-slate-600">{subtitle}</p>
        </div>
      </div>
    </section>
  );
}