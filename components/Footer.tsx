export default function Footer() {
  return (
    <footer className="border-t border-sky-100 bg-white py-8">
      <div className="section-container flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
        <p className="text-sm text-slate-500">
          © 2026 Nama Anda. All rights reserved.
        </p>

        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
          <a href="https://instagram.com" target="_blank" rel="noreferrer">
            Instagram
          </a>
          <a href="https://youtube.com" target="_blank" rel="noreferrer">
            YouTube
          </a>
          <a href="https://tiktok.com" target="_blank" rel="noreferrer">
            TikTok
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}