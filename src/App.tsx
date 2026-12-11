import { useMemo, useState } from 'react';
import { Compass, RotateCcw, Store } from 'lucide-react';
import { DirectoryCard } from './components/DirectoryCard';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { InteractiveMapSection } from './components/InteractiveMapSection';
import { Navbar } from './components/Navbar';
import { PlaceDetailModal } from './components/PlaceDetailModal';
import { TopIdentityBanner } from './components/TopIdentityBanner';
import { ALL_DIRECTORY_ITEMS, UMKM_ITEMS, WISATA_ITEMS } from './data/cilacapData';
import type { CategoryFilter, DirectoryItem } from './types/cilacap';
import { filterDirectoryItems } from './utils/geo';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('Semua');
  const [routeIds, setRouteIds] = useState<string[]>([
    'benteng-pendem',
    'pantai-teluk-penyu',
    'brekecek-pathak-jahan',
  ]);
  const [activeDetailItem, setActiveDetailItem] = useState<DirectoryItem | null>(null);

  const filteredWisata = useMemo(
    () => filterDirectoryItems(WISATA_ITEMS, searchQuery, selectedCategory),
    [searchQuery, selectedCategory],
  );

  const filteredUmkm = useMemo(
    () => filterDirectoryItems(UMKM_ITEMS, searchQuery, selectedCategory),
    [searchQuery, selectedCategory],
  );

  const totalFilteredCount = filteredWisata.length + filteredUmkm.length;

  const handleToggleRoute = (id: string) => {
    setRouteIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const handleMoveStop = (index: number, direction: 'up' | 'down') => {
    setRouteIds((prev) => {
      const targetIndex = direction === 'up' ? index - 1 : index + 1;
      if (targetIndex < 0 || targetIndex >= prev.length) return prev;
      const next = [...prev];
      const [moved] = next.splice(index, 1);
      next.splice(targetIndex, 0, moved);
      return next;
    });
  };

  const handleJumpToPlanner = () => {
    const el = document.getElementById('peta-rute');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('Semua');
  };

  const showWisataSection =
    selectedCategory === 'Semua' ||
    selectedCategory === 'Wisata Pantai & Alam' ||
    selectedCategory === 'Wisata Sejarah';

  const showUmkmSection =
    selectedCategory === 'Semua' ||
    selectedCategory === 'Kuliner Khas' ||
    selectedCategory === 'Oleh-Oleh UMKM';

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#112438]">
      {/* Mandatory Prominent Top Identity Banner */}
      <TopIdentityBanner />

      {/* Clean 3-Zone Navigation */}
      <Navbar routeCount={routeIds.length} onJumpToPlanner={handleJumpToPlanner} />

      <main className="flex-1">
        {/* Hero & Quick Search / Filter */}
        <HeroSection
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          totalFilteredCount={totalFilteredCount}
          wisataCount={WISATA_ITEMS.length}
          umkmCount={UMKM_ITEMS.length}
        />

        {/* Empty state when filter/search returns zero matches */}
        {totalFilteredCount === 0 && (
          <section className="py-16">
            <div className="max-w-xl mx-auto px-4 text-center space-y-4">
              <h2 className="font-display text-2xl font-bold text-[#0F4C81]">
                Tidak ada lokasi yang cocok
              </h2>
              <p className="text-sm sm:text-base text-[#49637A]">
                Kata kunci <strong className="text-[#112438]">“{searchQuery}”</strong> pada kategori{' '}
                <strong className="text-[#112438]">{selectedCategory}</strong> belum ditemukan. Coba ubah kata kunci atau tampilkan seluruh direktori.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F4C81] hover:bg-[#0B3A63] rounded-lg transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Tampilkan Semua Lokasi</span>
              </button>
            </div>
          </section>
        )}

        {/* Section B: Direktori Wisata Pesisir Cilacap */}
        {showWisataSection && filteredWisata.length > 0 && (
          <section id="wisata" className="scroll-mt-20 py-12 sm:py-16" aria-labelledby="heading-wisata">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="space-y-1.5">
                  <p className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#1CA39E]">
                    <Compass className="w-4 h-4" aria-hidden="true" />
                    <span>Pesona Bahari &amp; Sejarah</span>
                  </p>
                  <h2
                    id="heading-wisata"
                    className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F4C81] tracking-tight"
                  >
                    Direktori Wisata Pesisir Cilacap
                  </h2>
                </div>
                <p className="text-sm text-[#49637A]">
                  Menampilkan <strong className="font-mono-num text-[#0F4C81]">{filteredWisata.length}</strong> destinasi unggulan
                </p>
              </div>

              <div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7"
                data-testid="wisata-grid"
              >
                {filteredWisata.map((item) => (
                  <DirectoryCard
                    key={item.id}
                    item={item}
                    isSelectedInRoute={routeIds.includes(item.id)}
                    onToggleRoute={handleToggleRoute}
                    onOpenDetail={setActiveDetailItem}
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Section C: Kurasi Kuliner Lokal & Direktori UMKM */}
        {showUmkmSection && filteredUmkm.length > 0 && (
          <section
            id="umkm"
            className="scroll-mt-20 py-12 sm:py-16 border-t border-[#0F4C81]/10 bg-[#F3EFE8]/60"
            aria-labelledby="heading-umkm"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="space-y-1.5">
                  <p className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#B45309]">
                    <Store className="w-4 h-4" aria-hidden="true" />
                    <span>Cita Rasa &amp; Karya Lokal</span>
                  </p>
                  <h2
                    id="heading-umkm"
                    className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F4C81] tracking-tight"
                  >
                    Kurasi Kuliner Lokal &amp; Direktori UMKM
                  </h2>
                </div>
                <p className="text-sm text-[#49637A]">
                  Menampilkan <strong className="font-mono-num text-[#0F4C81]">{filteredUmkm.length}</strong> kuliner &amp; pelaku UMKM
                </p>
              </div>

              <div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7"
                data-testid="umkm-grid"
              >
                {filteredUmkm.map((item) => (
                  <DirectoryCard
                    key={item.id}
                    item={item}
                    isSelectedInRoute={routeIds.includes(item.id)}
                    onToggleRoute={handleToggleRoute}
                    onOpenDetail={setActiveDetailItem}
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Section D: Peta Interaktif & Perencana Rute */}
        <InteractiveMapSection
          allItems={ALL_DIRECTORY_ITEMS}
          routeIds={routeIds}
          onToggleRoute={handleToggleRoute}
          onSetRouteIds={setRouteIds}
          onMoveStop={handleMoveStop}
          onOpenDetail={setActiveDetailItem}
        />
      </main>

      <Footer />

      {/* Detail Modal */}
      <PlaceDetailModal
        item={activeDetailItem}
        isSelectedInRoute={activeDetailItem ? routeIds.includes(activeDetailItem.id) : false}
        onToggleRoute={handleToggleRoute}
        onClose={() => setActiveDetailItem(null)}
      />
    </div>
  );
}
