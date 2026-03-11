import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { portfolioItems } from "@/data/portfolio";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return portfolioItems.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = portfolioItems.find((item) => item.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
      description: "Project yang Anda cari tidak ditemukan.",
    };
  }

  return {
    title: `${project.title} | Portfolio`,
    description: project.shortDescription,
    openGraph: {
      title: `${project.title} | Portfolio`,
      description: project.shortDescription,
      images: [
        {
          url: project.image,
          width: 1200,
          height: 630,
          alt: project.title,
        },
      ],
    },
  };
}

export default async function PortfolioDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = portfolioItems.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main>
      <section className="py-16">
        <div className="container mx-auto max-w-5xl px-4">
          <Link
            href="/portfolio"
            className="mb-8 inline-block text-sm font-medium text-blue-600 hover:underline"
          >
            ← Kembali ke Portfolio
          </Link>

          <div className="grid gap-10 lg:grid-cols-2">
            <div className="relative h-[320px] w-full overflow-hidden rounded-2xl">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover"
                priority
              />
            </div>

            <div>
              <p className="text-sm font-medium text-blue-600">
                {project.category}
              </p>

              <h1 className="mt-2 text-3xl font-bold text-gray-900">
                {project.title}
              </h1>

              <p className="mt-4 leading-7 text-gray-600">
                {project.fullDescription}
              </p>

              <div className="mt-8 space-y-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                {project.client && (
                  <div>
                    <p className="text-sm text-gray-500">Client</p>
                    <p className="font-medium text-gray-900">{project.client}</p>
                  </div>
                )}

                <div>
                  <p className="text-sm text-gray-500">Tahun</p>
                  <p className="font-medium text-gray-900">{project.year}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-500">Tech Stack</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl bg-black px-5 py-3 text-sm font-medium text-white transition hover:opacity-90"
                  >
                    Live Preview
                  </a>
                )}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl border border-gray-300 px-5 py-3 text-sm font-medium text-gray-900 transition hover:bg-gray-50"
                  >
                    GitHub
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}