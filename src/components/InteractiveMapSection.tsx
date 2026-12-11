import { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import {
  ArrowDown,
  ArrowUp,
  Check,
  Compass,
  ExternalLink,
  MapPin,
  Navigation,
  RotateCcw,
  Route,
  Trash2,
} from 'lucide-react';
import { ROUTE_PRESETS } from '../data/cilacapData';
import type { DirectoryItem } from '../types/cilacap';
import {
  buildGoogleMapsDirectionsUrl,
  buildGoogleMapsSearchUrl,
  calculateItineraryStats,
  formatTravelDuration,
} from '../utils/geo';

interface InteractiveMapSectionProps {
  allItems: DirectoryItem[];
  routeIds: string[];
  onToggleRoute: (id: string) => void;
  onSetRouteIds: (ids: string[]) => void;
  onMoveStop: (index: number, direction: 'up' | 'down') => void;
  onOpenDetail: (item: DirectoryItem) => void;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function createPinIcon(kind: 'wisata' | 'umkm', orderNumber: number | null): L.DivIcon {
  const fill = kind === 'wisata' ? '#0F4C81' : '#F59E0B';
  const stroke = '#FAF8F5';
  const badge =
    orderNumber !== null
      ? `<span style="position:absolute;top:-7px;right:-7px;min-width:20px;height:20px;padding:0 4px;border-radius:9999px;background:#1CA39E;color:#fff;font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center;border:2px solid #FAF8F5;box-shadow:0 2px 4px rgba(0,0,0,0.25);font-family:'JetBrains Mono',monospace;">${orderNumber}</span>`
      : '';

  const html = `
    <div style="position:relative;width:30px;height:38px;display:flex;align-items:center;justify-content:center;">
      <svg width="30" height="38" viewBox="0 0 30 38" fill="none" xmlns="http://www.w3.org/2000/svg" style="filter:drop-shadow(0 3px 5px rgba(15,76,129,0.32));">
        <path d="M15 1C7.268 1 1 7.268 1 15C1 24.75 15 37 15 37C15 37 29 24.75 29 15C29 7.268 22.732 1 15 1Z" fill="${fill}" stroke="${stroke}" stroke-width="2.2"/>
        <circle cx="15" cy="14.5" r="5" fill="${stroke}"/>
      </svg>
      ${badge}
    </div>
  `;

  return L.divIcon({
    className: 'cilacap-pin-wrapper',
    html,
    iconSize: [30, 38],
    iconAnchor: [15, 37],
    popupAnchor: [0, -34],
  });
}

export function InteractiveMapSection({
  allItems,
  routeIds,
  onToggleRoute,
  onSetRouteIds,
  onMoveStop,
  onOpenDetail,
}: InteractiveMapSectionProps) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const routeLineRef = useRef<L.Polyline | null>(null);
  const [mapFilterKind, setMapFilterKind] = useState<'semua' | 'wisata' | 'umkm'>('semua');

  // Latest callbacks in refs so Leaflet popup event listeners never use stale closures
  const callbacksRef = useRef({ onToggleRoute, onOpenDetail, allItems });
  callbacksRef.current = { onToggleRoute, onOpenDetail, allItems };

  const routeItems = useMemo(() => {
    const byId = new Map(allItems.map((item) => [item.id, item]));
    return routeIds.map((id) => byId.get(id)).filter((item): item is DirectoryItem => Boolean(item));
  }, [allItems, routeIds]);

  const routeStats = useMemo(
    () => calculateItineraryStats(routeItems.map((item) => item.coordinates)),
    [routeItems],
  );

  const googleDirectionsUrl = useMemo(
    () => buildGoogleMapsDirectionsUrl(routeItems.map((item) => item.coordinates)),
    [routeItems],
  );

  // Initialize Leaflet map once
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [-7.728, 109.08],
      zoom: 11,
      scrollWheelZoom: false,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(map);

    const markersLayer = L.layerGroup().addTo(map);
    mapInstanceRef.current = map;
    markersLayerRef.current = markersLayer;

    // Fit all Cilacap points comfortably on initial mount
    const allBounds = allItems.map(
      (item) => [item.coordinates.lat, item.coordinates.lng] as [number, number],
    );
    if (allBounds.length > 0) {
      map.fitBounds(L.latLngBounds(allBounds), { padding: [36, 36], maxZoom: 13 });
    }

    map.on('popupopen', (e) => {
      const popupEl = e.popup.getElement();
      if (!popupEl) return;

      const detailBtn = popupEl.querySelector<HTMLButtonElement>('[data-popup-detail]');
      if (detailBtn) {
        detailBtn.onclick = () => {
          const id = detailBtn.dataset.popupDetail;
          const found = callbacksRef.current.allItems.find((i) => i.id === id);
          if (found) callbacksRef.current.onOpenDetail(found);
        };
      }

      const routeBtn = popupEl.querySelector<HTMLButtonElement>('[data-popup-route]');
      if (routeBtn) {
        routeBtn.onclick = () => {
          const id = routeBtn.dataset.popupRoute;
          if (id) {
            callbacksRef.current.onToggleRoute(id);
            map.closePopup();
          }
        };
      }
    });

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      markersLayerRef.current = null;
      routeLineRef.current = null;
    };
  }, []);

  // Update markers and polyline whenever items, routeIds, or mapFilterKind change
  useEffect(() => {
    const map = mapInstanceRef.current;
    const layer = markersLayerRef.current;
    if (!map || !layer) return;

    layer.clearLayers();
    if (routeLineRef.current) {
      routeLineRef.current.remove();
      routeLineRef.current = null;
    }

    const visibleItems = allItems.filter((item) => {
      if (mapFilterKind === 'semua') return true;
      return item.kind === mapFilterKind;
    });

    visibleItems.forEach((item) => {
      const routeIdx = routeIds.indexOf(item.id);
      const isSelected = routeIdx !== -1;
      const icon = createPinIcon(item.kind, isSelected ? routeIdx + 1 : null);
      const mapsSearchUrl = buildGoogleMapsSearchUrl(item.coordinates.lat, item.coordinates.lng);

      const popupHtml = `
        <div style="min-width:220px;max-width:260px;font-family:'DM Sans',sans-serif;color:#112438;">
          <p style="margin:0 0 3px;font-size:11px;font-weight:700;color:${
            item.kind === 'wisata' ? '#0F4C81' : '#B45309'
          };">${escapeHtml(item.category)} · ${escapeHtml(item.district)}</p>
          <h4 style="margin:0 0 4px;font-size:14px;font-weight:800;color:#0F4C81;line-height:1.25;">${escapeHtml(
            item.name,
          )}</h4>
          <p style="margin:0 0 8px;font-size:12px;color:#49637A;line-height:1.35;">${escapeHtml(
            item.tagline,
          )}</p>
          <p style="margin:0 0 10px;font-size:11px;color:#364F66;">
            <strong>${item.kind === 'wisata' ? 'HTM:' : 'Harga:'}</strong> ${escapeHtml(
              item.ticketPrice ?? item.priceRange ?? '-',
            )}
          </p>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            <button type="button" data-popup-detail="${escapeHtml(
              item.id,
            )}" style="flex:1;padding:6px 8px;border-radius:6px;border:1px solid rgba(15,76,129,0.22);background:#FAF8F5;color:#0F4C81;font-size:11px;font-weight:700;cursor:pointer;">
              Lihat Detail
            </button>
            <button type="button" data-popup-route="${escapeHtml(
              item.id,
            )}" style="flex:1;padding:6px 8px;border-radius:6px;border:none;background:${
              isSelected ? '#1CA39E' : '#0F4C81'
            };color:#fff;font-size:11px;font-weight:700;cursor:pointer;">
              ${isSelected ? 'Hapus Rute' : '+ Tambah Rute'}
            </button>
            <a href="${escapeHtml(
              mapsSearchUrl,
            )}" target="_blank" rel="noopener noreferrer" style="width:100%;text-align:center;padding:6px 8px;border-radius:6px;background:#F59E0B;color:#112438;font-size:11px;font-weight:700;text-decoration:none;">
              Buka di Google Maps ↗
            </a>
          </div>
        </div>
      `;

      L.marker([item.coordinates.lat, item.coordinates.lng], { icon })
        .bindPopup(popupHtml)
        .addTo(layer);
    });

    if (routeItems.length >= 2) {
      const latlngs = routeItems.map(
        (item) => [item.coordinates.lat, item.coordinates.lng] as [number, number],
      );
      routeLineRef.current = L.polyline(latlngs, {
        color: '#1CA39E',
        weight: 4,
        opacity: 0.9,
        dashArray: '8 6',
      }).addTo(map);
    }
  }, [allItems, routeIds, routeItems, mapFilterKind]);

  const fitToCoordinates = (coords: Array<[number, number]>, maxZoom = 14) => {
    const map = mapInstanceRef.current;
    if (!map || coords.length === 0) return;
    map.fitBounds(L.latLngBounds(coords), { padding: [40, 40], maxZoom });
  };

  const handleFocusAll = () => {
    const points =
      routeItems.length >= 2
        ? routeItems.map((item) => [item.coordinates.lat, item.coordinates.lng] as [number, number])
        : allItems.map((item) => [item.coordinates.lat, item.coordinates.lng] as [number, number]);
    fitToCoordinates(points, routeItems.length >= 2 ? 14 : 12);
  };

  const handleSelectPreset = (stopIds: string[]) => {
    onSetRouteIds(stopIds);
    const byId = new Map(allItems.map((i) => [i.id, i]));
    const pts = stopIds
      .map((id) => byId.get(id))
      .filter((i): i is DirectoryItem => Boolean(i))
      .map((i) => [i.coordinates.lat, i.coordinates.lng] as [number, number]);
    fitToCoordinates(pts, 14);
  };

  return (
    <section
      id="peta-rute"
      className="scroll-mt-20 py-12 sm:py-16 bg-white border-t border-[#0F4C81]/10"
      aria-labelledby="heading-peta-rute"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#1CA39E]">
              Peta Interaktif &amp; Perencana Perjalanan
            </p>
            <h2
              id="heading-peta-rute"
              className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F4C81] tracking-tight"
            >
              Peta Wisata, UMKM &amp; Penyusun Rute Cilacap
            </h2>
            <p className="text-sm sm:text-base text-[#364F66]">
              Klik pin di peta untuk melihat info singkat, atau centang beberapa destinasi dan kuliner sekaligus untuk melihat estimasi jarak dan memulai navigasi di Google Maps.
            </p>
          </div>

          {/* Map Legend & Filter */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-3 text-xs font-medium text-[#364F66] pr-2">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-[#0F4C81] inline-block" aria-hidden="true" />
                Wisata
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-[#F59E0B] inline-block" aria-hidden="true" />
                Kuliner &amp; UMKM
              </span>
            </div>

            <div className="inline-flex items-center p-1 bg-[#FAF8F5] border border-[#0F4C81]/15 rounded-lg">
              {(
                [
                  { key: 'semua', label: 'Semua Pin' },
                  { key: 'wisata', label: 'Wisata' },
                  { key: 'umkm', label: 'UMKM' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setMapFilterKind(opt.key)}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    mapFilterKind === opt.key
                      ? 'bg-[#0F4C81] text-white'
                      : 'text-[#364F66] hover:text-[#0F4C81]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main Map + Route Planner Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Leaflet Interactive Map */}
          <div className="lg:col-span-7 flex flex-col gap-3">
            <div className="relative w-full h-[420px] sm:h-[520px] lg:h-full min-h-[420px] rounded-2xl overflow-hidden border border-[#0F4C81]/18 bg-[#E6F0F7]">
              <div
                ref={mapContainerRef}
                data-testid="cilacap-leaflet-map"
                className="w-full h-full z-10"
              />
              <button
                type="button"
                onClick={handleFocusAll}
                className="absolute bottom-3 left-3 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0F4C81] bg-white/95 hover:bg-white border border-[#0F4C81]/20 rounded-lg shadow-sm cursor-pointer"
              >
                <Compass className="w-3.5 h-3.5 text-[#1CA39E]" aria-hidden="true" />
                <span>Sesuaikan Tampilan Peta</span>
              </button>
            </div>
          </div>

          {/* Right: Itinerary Route Planner */}
          <div className="lg:col-span-5 flex flex-col bg-[#FAF8F5] rounded-2xl border border-[#0F4C81]/15 p-5 gap-4">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#0F4C81]/12">
              <div className="flex items-center gap-2">
                <Route className="w-5 h-5 text-[#1CA39E]" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold text-[#0F4C81]">
                  Perencana Rute Perjalanan
                </h3>
              </div>
              {routeItems.length > 0 && (
                <button
                  type="button"
                  onClick={() => onSetRouteIds([])}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#49637A] hover:text-[#B91C1C] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Kosongkan</span>
                </button>
              )}
            </div>

            {/* Quick Route Presets */}
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#49637A]">Rute Rekomendasi Cepat:</p>
              <div className="flex flex-wrap gap-1.5">
                {ROUTE_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleSelectPreset(preset.stopIds)}
                    className="px-2.5 py-1.5 text-xs font-medium text-[#0F4C81] bg-white hover:bg-[#EAF3F8] border border-[#0F4C81]/15 rounded-lg transition-colors text-left cursor-pointer"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Checklist selector for all places */}
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#49637A]">
                Pilih Destinasi &amp; Kuliner ({routeIds.length} terpilih):
              </p>
              <div className="max-h-36 overflow-y-auto pr-1 space-y-1">
                {allItems.map((item) => {
                  const checked = routeIds.includes(item.id);
                  return (
                    <label
                      key={item.id}
                      className={`flex items-center justify-between gap-2 px-3 py-2 rounded-lg border text-xs cursor-pointer transition-colors ${
                        checked
                          ? 'bg-white border-[#1CA39E] text-[#0F4C81] font-semibold'
                          : 'bg-white/60 border-[#0F4C81]/10 text-[#2A4259] hover:bg-white'
                      }`}
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => onToggleRoute(item.id)}
                          className="w-4 h-4 accent-[#0F4C81] rounded shrink-0"
                        />
                        <span className="truncate">{item.name}</span>
                      </span>
                      <span
                        className={`text-[11px] whitespace-nowrap shrink-0 ${
                          item.kind === 'wisata' ? 'text-[#0F4C81]' : 'text-[#B45309]'
                        }`}
                      >
                        {item.kind === 'wisata' ? 'Wisata' : 'UMKM'}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Ordered Itinerary & Distances */}
            <div className="flex-1 space-y-2 pt-2 border-t border-[#0F4C81]/12">
              <p className="text-xs font-semibold text-[#49637A]">Urutan Perjalanan Anda:</p>

              {routeItems.length === 0 ? (
                <div className="p-4 bg-white rounded-xl border border-dashed border-[#0F4C81]/25 text-center text-xs text-[#49637A]">
                  Belum ada titik rute dipilih. Centang lokasi di atas atau klik pin pada peta untuk menyusun rute.
                </div>
              ) : (
                <ol className="space-y-1.5 max-h-44 overflow-y-auto pr-1" data-testid="itinerary-stop-list">
                  {routeItems.map((stop, idx) => (
                    <li key={stop.id} className="space-y-1">
                      <div className="flex items-center justify-between gap-2 px-3 py-2 bg-white rounded-lg border border-[#0F4C81]/12">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="w-5 h-5 rounded-full bg-[#1CA39E] text-white font-mono-num text-[11px] font-bold flex items-center justify-center shrink-0">
                            {idx + 1}
                          </span>
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-[#0F4C81] truncate">{stop.name}</p>
                            <p className="text-[11px] text-[#49637A] truncate">{stop.district}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() => onMoveStop(idx, 'up')}
                            aria-label={`Naikkan urutan ${stop.name}`}
                            className="p-1 text-[#49637A] hover:text-[#0F4C81] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                          >
                            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            disabled={idx === routeItems.length - 1}
                            onClick={() => onMoveStop(idx, 'down')}
                            aria-label={`Turunkan urutan ${stop.name}`}
                            className="p-1 text-[#49637A] hover:text-[#0F4C81] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                          >
                            <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onToggleRoute(stop.id)}
                            aria-label={`Hapus ${stop.name} dari rute`}
                            className="p-1 text-[#49637A] hover:text-[#B91C1C] cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>

                      {idx < routeStats.legDistancesKm.length && (
                        <p className="pl-8 text-[11px] font-mono-num text-[#1CA39E] font-medium">
                          ↓ sekitar {routeStats.legDistancesKm[idx]} km ke titik berikutnya
                        </p>
                      )}
                    </li>
                  ))}
                </ol>
              )}
            </div>

            {/* Route Totals & Primary Google Maps Navigation CTA */}
            <div className="pt-3 border-t border-[#0F4C81]/12 space-y-3">
              <div className="grid grid-cols-2 gap-3 p-3 bg-white rounded-xl border border-[#0F4C81]/12">
                <div>
                  <p className="text-[11px] text-[#49637A]">Estimasi Total Jarak</p>
                  <p className="font-mono-num text-lg font-extrabold text-[#0F4C81]" data-testid="route-total-distance">
                    {routeStats.totalDistanceKm} km
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-[#49637A]">Estimasi Waktu Berkendara</p>
                  <p className="font-mono-num text-lg font-extrabold text-[#1CA39E]" data-testid="route-total-duration">
                    {formatTravelDuration(routeStats.estimatedMinutes)}
                  </p>
                </div>
              </div>

              {routeItems.length > 0 ? (
                <a
                  href={googleDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="google-maps-navigation-link"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-bold text-[#112438] bg-[#F59E0B] hover:bg-[#D97706] hover:text-white rounded-xl transition-colors whitespace-nowrap"
                >
                  <Navigation className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {routeItems.length === 1
                      ? 'Buka Titik di Google Maps'
                      : `Mulai Navigasi (${routeItems.length} Titik)`}
                  </span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              ) : (
                <div className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#6B8296] bg-[#E8EEF3] rounded-xl">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  <span>Pilih minimal 1 lokasi untuk navigasi</span>
                </div>
              )}

              <p className="flex items-center gap-1.5 text-[11px] text-[#49637A]">
                <Check className="w-3.5 h-3.5 text-[#1CA39E] shrink-0" aria-hidden="true" />
                <span>Koordinat lintang &amp; bujur asli Kabupaten Cilacap siap dibuka di Google Maps.</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
