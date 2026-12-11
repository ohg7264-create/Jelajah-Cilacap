import { useEffect, useState } from 'react';
import {
  Check,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Plus,
  Star,
  Store,
  Ticket,
  X,
} from 'lucide-react';
import type { DirectoryItem } from '../types/cilacap';
import { buildGoogleMapsSearchUrl, buildWhatsAppOrderUrl } from '../utils/geo';
import { CoastalIllustration } from './CoastalIllustration';

interface PlaceDetailModalProps {
  item: DirectoryItem | null;
  isSelectedInRoute: boolean;
  onToggleRoute: (id: string) => void;
  onClose: () => void;
}

export function PlaceDetailModal({
  item,
  isSelectedInRoute,
  onToggleRoute,
  onClose,
}: PlaceDetailModalProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [item?.id]);

  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const mapsUrl = buildGoogleMapsSearchUrl(item.coordinates.lat, item.coordinates.lng);
  const waUrl =
    item.kind === 'umkm' && item.whatsappNumber
      ? buildWhatsAppOrderUrl(item.whatsappNumber, item.name, item.businessName)
      : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#081F35]/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-place-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#FAF8F5] rounded-2xl border border-[#0F4C81]/20 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Media */}
        <div className="relative aspect-[16/9] w-full bg-[#E6F0F7]">
          {item.imageUrl && !imgFailed ? (
            <img
              src={item.imageUrl}
              alt={item.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <CoastalIllustration variant={item.illustrationKey} title={item.imageAlt} />
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup jendela detail"
            className="absolute top-3 right-3 p-2 bg-[#081F35]/75 hover:bg-[#081F35] text-white rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#49637A]">
              <span className="font-semibold text-[#1CA39E]">{item.category}</span>
              <span aria-hidden="true">·</span>
              <span>Kecamatan {item.district}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 font-mono-num text-[#112438]">
                <Star className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]" aria-hidden="true" />
                {item.rating.toFixed(1)} ({item.reviewCount.toLocaleString('id-ID')} ulasan)
              </span>
            </div>

            <h2 id="modal-place-title" className="font-display text-2xl font-extrabold text-[#0F4C81]">
              {item.name}
            </h2>
            <p className="text-sm font-medium text-[#2A4259]">{item.tagline}</p>
          </div>

          <p className="text-sm sm:text-base text-[#2A4259] leading-relaxed">
            {item.fullDescription}
          </p>

          {/* Details grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-white rounded-xl border border-[#0F4C81]/12 text-sm">
            <div className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-[#1CA39E] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-xs text-[#49637A]">Jam Operasional</p>
                <p className="font-semibold text-[#112438]">{item.openHours}</p>
              </div>
            </div>

            {item.ticketPrice ? (
              <div className="flex items-start gap-2.5">
                <Ticket className="w-4 h-4 text-[#F59E0B] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#49637A]">Harga Tiket Masuk (HTM)</p>
                  <p className="font-mono-num font-semibold text-[#0F4C81]">{item.ticketPrice}</p>
                </div>
              </div>
            ) : (
              <div className="flex items-start gap-2.5">
                <Store className="w-4 h-4 text-[#F59E0B] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#49637A]">UMKM &amp; Kisaran Harga</p>
                  <p className="font-semibold text-[#112438]">{item.businessName}</p>
                  <p className="font-mono-num text-xs font-semibold text-[#B45309]">{item.priceRange}</p>
                </div>
              </div>
            )}

            <div className="sm:col-span-2 flex items-start gap-2.5 pt-2 border-t border-[#0F4C81]/8">
              <MapPin className="w-4 h-4 text-[#0F4C81] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-xs text-[#49637A]">Alamat &amp; Koordinat</p>
                <p className="text-[#112438] font-medium">{item.address}</p>
                <p className="font-mono-num text-xs text-[#49637A] mt-0.5">
                  {item.coordinates.lat.toFixed(4)}, {item.coordinates.lng.toFixed(4)}
                </p>
              </div>
            </div>
          </div>

          {/* Facilities or Highlights */}
          {(item.facilities?.length || item.highlights?.length) && (
            <div>
              <h3 className="text-xs font-semibold text-[#49637A] mb-2">
                {item.kind === 'wisata' ? 'Fasilitas Tersedia' : 'Keunggulan Produk & Layanan'}
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-sm text-[#2A4259]">
                {(item.facilities ?? item.highlights ?? []).map((entry) => (
                  <li key={entry} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#1CA39E] shrink-0" aria-hidden="true" />
                    <span>{entry}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Action Bar */}
          <div className="pt-4 border-t border-[#0F4C81]/12 flex flex-wrap items-center gap-3">
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#FAF8F5] bg-[#0F4C81] hover:bg-[#0B3A63] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <MapPin className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
              <span>Buka di Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
            </a>

            {waUrl && (
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Pesan via WhatsApp</span>
              </a>
            )}

            <button
              type="button"
              onClick={() => onToggleRoute(item.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isSelectedInRoute
                  ? 'bg-[#1CA39E] text-white'
                  : 'bg-white text-[#0F4C81] border border-[#0F4C81]/20 hover:border-[#1CA39E]'
              }`}
            >
              {isSelectedInRoute ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Terpilih di Rute</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>Tambah ke Rute</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
