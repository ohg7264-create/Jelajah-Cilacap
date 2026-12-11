import { useState } from 'react';
import { Check, Clock, ExternalLink, MapPin, MessageCircle, Plus, Star } from 'lucide-react';
import type { DirectoryItem } from '../types/cilacap';
import { buildGoogleMapsSearchUrl, buildWhatsAppOrderUrl } from '../utils/geo';
import { CoastalIllustration } from './CoastalIllustration';

interface DirectoryCardProps {
  item: DirectoryItem;
  isSelectedInRoute: boolean;
  onToggleRoute: (id: string) => void;
  onOpenDetail: (item: DirectoryItem) => void;
}

export function DirectoryCard({
  item,
  isSelectedInRoute,
  onToggleRoute,
  onOpenDetail,
}: DirectoryCardProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const mapsUrl = buildGoogleMapsSearchUrl(item.coordinates.lat, item.coordinates.lng);
  const waUrl =
    item.kind === 'umkm' && item.whatsappNumber
      ? buildWhatsAppOrderUrl(item.whatsappNumber, item.name, item.businessName)
      : null;

  const isWisata = item.kind === 'wisata';

  return (
    <article
      className="flex flex-col bg-white rounded-2xl border border-[#0F4C81]/12 overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
      data-testid={`card-${item.id}`}
    >
      {/* 4:3 Media Header */}
      <div className="relative aspect-[4/3] w-full bg-[#E6F0F7] overflow-hidden">
        {item.imageUrl && !imgFailed ? (
          <img
            src={item.imageUrl}
            alt={item.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
          />
        ) : (
          <CoastalIllustration variant={item.illustrationKey} title={item.imageAlt} />
        )}
      </div>

      {/* Card Body */}
      <div className="flex-1 flex flex-col justify-between p-5 gap-4">
        <div className="space-y-2.5">
          {/* Unboxed Metadata Line (Zero-Pill Rule) */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#49637A]">
            <span className={isWisata ? 'text-[#0F4C81] font-semibold' : 'text-[#B45309] font-semibold'}>
              {item.category}
            </span>
            <span aria-hidden="true">·</span>
            <span>{item.district}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 text-[#112438] font-mono-num">
              <Star className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]" aria-hidden="true" />
              {item.rating.toFixed(1)}
            </span>
          </div>

          <div>
            <h3 className="font-display text-lg font-bold text-[#0F4C81] leading-snug">
              {item.name}
            </h3>
            <p className="text-xs font-medium text-[#1CA39E] mt-0.5">{item.tagline}</p>
          </div>

          <p className="text-sm text-[#364F66] leading-relaxed line-clamp-3">
            {item.description}
          </p>

          {/* Key operational & pricing details */}
          <div className="pt-2 border-t border-[#0F4C81]/8 space-y-1.5 text-xs text-[#364F66]">
            {isWisata ? (
              <>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[#49637A]">
                    <Clock className="w-3.5 h-3.5 text-[#1CA39E]" aria-hidden="true" />
                    <span>{item.openHours}</span>
                  </span>
                  <span className="font-mono-num font-semibold text-[#0F4C81]">
                    HTM {item.ticketPrice}
                  </span>
                </div>
                {item.facilities && item.facilities.length > 0 && (
                  <p className="text-[#49637A] truncate">
                    Fasilitas: {item.facilities.slice(0, 3).join(', ')}
                  </p>
                )}
              </>
            ) : (
              <>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-[#112438] truncate">
                    {item.businessName}
                  </span>
                  <span className="font-mono-num font-semibold text-[#B45309] whitespace-nowrap">
                    {item.priceRange}
                  </span>
                </div>
                <p className="text-[#49637A] truncate">{item.address}</p>
              </>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-3 border-t border-[#0F4C81]/10 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenDetail(item)}
            className="flex-1 min-w-[110px] px-3 py-2 text-xs font-semibold text-[#0F4C81] bg-[#FAF8F5] hover:bg-[#EAF3F8] border border-[#0F4C81]/18 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Lihat Detail
          </button>

          <button
            type="button"
            onClick={() => onToggleRoute(item.id)}
            aria-pressed={isSelectedInRoute}
            aria-label={
              isSelectedInRoute
                ? `Hapus ${item.name} dari rute perjalanan`
                : `Tambah ${item.name} ke rute perjalanan`
            }
            className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isSelectedInRoute
                ? 'bg-[#1CA39E] text-white'
                : 'bg-[#FAF8F5] text-[#2A4259] border border-[#0F4C81]/18 hover:border-[#1CA39E] hover:text-[#0F4C81]'
            }`}
          >
            {isSelectedInRoute ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Di Rute</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Rute</span>
              </>
            )}
          </button>

          {waUrl && (
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Pesan via WhatsApp</span>
            </a>
          )}

          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#FAF8F5] bg-[#0F4C81] hover:bg-[#0B3A63] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <MapPin className="w-3.5 h-3.5 text-[#F59E0B]" aria-hidden="true" />
            <span>{isWisata ? 'Buka di Google Maps' : 'Lihat Lokasi (Google Maps)'}</span>
            <ExternalLink className="w-3 h-3 opacity-80" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
