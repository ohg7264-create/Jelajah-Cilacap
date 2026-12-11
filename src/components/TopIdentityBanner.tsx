export function TopIdentityBanner() {
  return (
    <div
      className="w-full bg-[#0F4C81] text-[#FAF8F5] border-b border-[#1CA39E]/35"
      data-testid="top-identity-banner"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <p className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-[#FAF8F5]">
          by <span className="text-[#F59E0B]">Gitin Arifysa Fadilah</span>
        </p>
        <p className="text-sm sm:text-base font-medium text-[#D8EEF0]">
          Kurasi Pesisir Selatan Jawa · Kabupaten Cilacap
        </p>
      </div>
    </div>
  );
}
