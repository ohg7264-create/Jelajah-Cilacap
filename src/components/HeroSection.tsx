import { Compass, MapPin, Search, X } from 'lucide-react';
import { CATEGORY_FILTERS, HERO_IMAGE_URL } from '../data/cilacapData';
import type { CategoryFilter } from '../types/cilacap';

interface HeroSectionProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedCategory: CategoryFilter;
  onCategoryChange: (category: CategoryFilter) => void;
  totalFilteredCount: number;
  wisataCount: number;
  umkmCount: number;
}

export function HeroSection({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  totalFilteredCount,
  wisataCount,
  umkmCount,
}: HeroSectionProps) {
  return (
    <section id="beranda" className="scroll-mt-20 pt-8 sm:pt-12 pb-10 border-b border-[#0F4C81]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Two-column editorial hero split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <p className="text-sm font-semibold text-[#1CA39E] tracking-wide">
                Panduan Pesisir Selatan Jawa · Kabupaten Cilacap
              </p>
              <h1 className="font-display text-[clamp(2rem,3.6vw,3.25rem)] font-extrabold tracking-tight leading-[1.12] text-[#0F4C81] text-balance">
                Jelajah Cilacap — Direktori Wisata &amp; UMKM
              </h1>
              <p className="text-base sm:text-lg text-[#364F66] leading-relaxed max-w-xl">
                Temukan panorama pantai selatan yang tenang, jejak sejarah benteng pesisir, cita rasa brekecek dan mendoan hangat, hingga sentra oleh-oleh UMKM lokal dalam satu peta perjalanan yang terhubung langsung dengan Google Maps.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#wisata"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#FAF8F5] bg-[#0F4C81] hover:bg-[#0B3A63] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <Compass className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
                <span>Jelajahi Destinasi</span>
              </a>
              <a
                href="#peta-rute"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0F4C81] bg-white border border-[#0F4C81]/20 hover:border-[#0F4C81]/45 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <MapPin className="w-4 h-4 text-[#1CA39E]" aria-hidden="true" />
                <span>Buka Peta Interaktif</span>
              </a>
            </div>

            {/* Clean unboxed summary metrics */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-4 border-t border-[#0F4C81]/10 text-sm text-[#49637A]">
              <span className="whitespace-nowrap">
                <strong className="font-mono-num font-bold text-[#0F4C81]">{wisataCount}</strong> Destinasi Wisata
              </span>
              <span aria-hidden="true" className="text-[#0F4C81]/30">·</span>
              <span className="whitespace-nowrap">
                <strong className="font-mono-num font-bold text-[#0F4C81]">{umkmCount}</strong> Kuliner &amp; UMKM
              </span>
              <span aria-hidden="true" className="hidden sm:inline text-[#0F4C81]/30">·</span>
              <span className="whitespace-nowrap">Rute Langsung Google Maps</span>
            </div>
          </div>

          {/* 16:9 Coastal Hero Showcase */}
          <div className="lg:col-span-6">
            <div className="relative w-full h-full min-h-[240px] sm:min-h-[320px] rounded-2xl overflow-hidden bg-[#0F4C81]/10 border border-[#0F4C81]/12">
              <img
                src={HERO_IMAGE_URL}
                alt="Pantai Teluk Penyu Cilacap dengan perahu nelayan tradisional dan Pulau Nusakambangan saat senja"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 bg-gradient-to-t from-[#092845]/85 via-[#092845]/40 to-transparent text-[#FAF8F5]">
                <p className="text-xs font-medium text-[#F59E0B]">Sorotan Pesisir Cilacap</p>
                <p className="font-display text-base sm:text-lg font-bold">
                  Pantai Teluk Penyu &amp; Selat Nusakambangan
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Search Bar & Quick Category Filter */}
        <div
          id="pencarian"
          className="mt-8 sm:mt-10 p-4 sm:p-5 bg-white rounded-2xl border border-[#0F4C81]/12 shadow-sm space-y-4"
        >
          <div className="flex flex-col md:flex-row md:items-center gap-3">
            <div className="relative flex-1">
              <label htmlFor="cari-direktori" className="sr-only">
                Cari destinasi wisata, kuliner, atau produk UMKM Cilacap
              </label>
              <Search
                className="w-5 h-5 text-[#49637A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="cari-direktori"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Cari pantai, benteng, brekecek, mendoan, kerupuk tengiri, atau kecamatan..."
                className="w-full pl-11 pr-10 py-3 text-sm sm:text-base bg-[#FAF8F5] text-[#112438] placeholder:text-[#6B8296] border border-[#0F4C81]/15 rounded-xl focus:outline-none focus:border-[#1CA39E] focus:ring-2 focus:ring-[#1CA39E]/25"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Hapus kata kunci pencarian"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-[#49637A] hover:text-[#0F4C81] rounded-md cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
            <p className="text-xs sm:text-sm text-[#49637A] font-medium whitespace-nowrap shrink-0 md:px-2">
              Menampilkan <strong className="font-mono-num text-[#0F4C81]">{totalFilteredCount}</strong> lokasi
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter kategori cepat"
            className="flex flex-wrap items-center gap-2"
          >
            {CATEGORY_FILTERS.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onCategoryChange(cat)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C81] ${
                    isActive
                      ? 'bg-[#0F4C81] text-[#FAF8F5]'
                      : 'bg-[#FAF8F5] text-[#2A4259] border border-[#0F4C81]/15 hover:border-[#1CA39E] hover:text-[#0F4C81]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
