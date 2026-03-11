import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://domainanda.com"),
  title: {
    default: "Personal Branding | Nama Anda",
    template: "%s | Nama Anda",
  },
  description:
    "Website personal branding profesional untuk menampilkan profil, layanan, portfolio, testimoni, blog, galeri, dan kontak.",
  keywords: [
    "personal branding",
    "web developer",
    "portfolio",
    "jasa website",
    "next.js",
    "frontend developer",
  ],
  authors: [{ name: "Nama Anda" }],
  creator: "Nama Anda",
  publisher: "Nama Anda",
  applicationName: "Personal Branding Website",
  openGraph: {
    title: "Personal Branding | Nama Anda",
    description:
      "Website personal branding profesional untuk menampilkan profil, layanan, portfolio, testimoni, blog, galeri, dan kontak.",
    url: "https://domainanda.com",
    siteName: "Nama Anda",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Personal Branding | Nama Anda",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Personal Branding | Nama Anda",
    description:
      "Website personal branding profesional untuk menampilkan profil, layanan, portfolio, testimoni, blog, galeri, dan kontak.",
    images: ["/images/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}