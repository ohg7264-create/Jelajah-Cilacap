export function Footer() {
  return (
    <footer className="bg-[#0F4C81] text-[#FAF8F5] border-t border-[#1CA39E]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <p className="font-display text-xl font-extrabold tracking-tight">
            Jelajah Cilacap — Direktori Wisata &amp; UMKM
          </p>
          <p className="text-sm text-[#D8EEF0]">
            Dikurasi oleh <strong className="text-[#F59E0B]">Gitin Arifysa Fadilah</strong> · Kabupaten Cilacap, Jawa Tengah
          </p>
        </div>

        <nav aria-label="Navigasi footer" className="flex flex-wrap items-center gap-6 text-sm text-[#D8EEF0]">
          <a href="#beranda" className="hover:text-white hover:underline underline-offset-4">
            Beranda
          </a>
          <a href="#wisata" className="hover:text-white hover:underline underline-offset-4">
            Wisata Pesisir
          </a>
          <a href="#umkm" className="hover:text-white hover:underline underline-offset-4">
            Kuliner &amp; UMKM
          </a>
          <a href="#peta-rute" className="hover:text-white hover:underline underline-offset-4">
            Peta &amp; Rute
          </a>
        </nav>
      </div>
    </footer>
  );
}
