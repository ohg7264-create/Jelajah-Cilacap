import { Route } from 'lucide-react';

interface NavbarProps {
  routeCount: number;
  onJumpToPlanner: () => void;
}

export function Navbar({ routeCount, onJumpToPlanner }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#0F4C81]/12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#beranda"
          className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-[#0F4C81] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C81]"
        >
          Jelajah Cilacap
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#2A4259]"
        >
          <a
            href="#beranda"
            className="hover:text-[#0F4C81] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Beranda
          </a>
          <a
            href="#wisata"
            className="hover:text-[#0F4C81] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Wisata
          </a>
          <a
            href="#umkm"
            className="hover:text-[#0F4C81] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Kuliner &amp; UMKM
          </a>
          <a
            href="#peta-rute"
            className="hover:text-[#0F4C81] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Peta &amp; Rute
          </a>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onJumpToPlanner}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-[#FAF8F5] bg-[#0F4C81] hover:bg-[#0B3A63] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
          >
            <Route className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
            <span>Susun Rute</span>
            {routeCount > 0 && (
              <span className="font-mono-num text-xs font-bold text-[#F59E0B]" aria-label={`${routeCount} titik dipilih`}>
                ({routeCount})
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
