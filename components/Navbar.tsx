"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navItems = [
  { name: "Home", href: "/" },
  { name: "Tentang", href: "/tentang" },
  { name: "Layanan", href: "/layanan" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Testimoni", href: "/testimoni" },
  { name: "Blog", href: "/blog" },
  { name: "Galeri", href: "/galeri" },
  { name: "Kontak", href: "/kontak" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href;
  };

  return (
    <header className="sticky top-0 z-50 border-b border-sky-100 bg-white/85 backdrop-blur-md">
      <div className="section-container">
        <div className="flex min-h-[76px] items-center justify-between gap-4">
          <Link href="/" className="text-lg font-extrabold text-sky-900">
            Nama<span className="text-sky-600">Brand</span>
          </Link>

          <nav className="hidden items-center gap-2 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  isActive(item.href)
                    ? "bg-sky-700 text-white shadow-md"
                    : "text-slate-700 hover:bg-sky-50 hover:text-sky-700"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/kontak" className="btn-primary hidden sm:inline-flex text-sm">
              Konsultasi
            </Link>

            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-sky-200 bg-white text-sky-900 shadow-sm transition hover:bg-sky-50 md:hidden"
              aria-label="Toggle Menu"
            >
              <span className="text-xl leading-none">{isOpen ? "✕" : "☰"}</span>
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="pb-4 md:hidden">
            <div className="card p-3">
              <nav className="flex flex-col gap-2">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`rounded-2xl px-4 py-3 text-sm font-medium transition ${
                      isActive(item.href)
                        ? "bg-sky-700 text-white"
                        : "text-slate-700 hover:bg-sky-50 hover:text-sky-700"
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}

                <Link
                  href="/kontak"
                  onClick={() => setIsOpen(false)}
                  className="btn-primary mt-2 w-full"
                >
                  Konsultasi
                </Link>
              </nav>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}