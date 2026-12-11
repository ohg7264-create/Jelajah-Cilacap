import type { CategoryFilter, Coordinates, DirectoryItem } from '../types/cilacap';

const EARTH_RADIUS_KM = 6371;
const AVERAGE_COASTAL_SPEED_KMH = 34;

function toRadians(degrees: number): number {
  return (degrees * Math.PI) / 180;
}

/**
 * Calculates great-circle Haversine distance in kilometers between two coordinates.
 */
export function calculateHaversineDistanceKm(a: Coordinates, b: Coordinates): number {
  const dLat = toRadians(b.lat - a.lat);
  const dLng = toRadians(b.lng - a.lng);
  const lat1 = toRadians(a.lat);
  const lat2 = toRadians(b.lat);

  const sinLat = Math.sin(dLat / 2);
  const sinLng = Math.sin(dLng / 2);
  const h = sinLat * sinLat + Math.cos(lat1) * Math.cos(lat2) * sinLng * sinLng;
  const c = 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));

  return Number((EARTH_RADIUS_KM * c).toFixed(2));
}

export interface ItineraryStats {
  totalDistanceKm: number;
  estimatedMinutes: number;
  legDistancesKm: number[];
}

/**
 * Computes sequential leg distances, total distance (with slight road-winding factor),
 * and estimated driving/riding time in minutes for a list of itinerary stops.
 */
export function calculateItineraryStats(stops: Coordinates[]): ItineraryStats {
  if (stops.length < 2) {
    return {
      totalDistanceKm: 0,
      estimatedMinutes: 0,
      legDistancesKm: [],
    };
  }

  const legDistancesKm: number[] = [];
  let sumKm = 0;

  for (let i = 0; i < stops.length - 1; i++) {
    const straightKm = calculateHaversineDistanceKm(stops[i], stops[i + 1]);
    // Coastal road factor (1.22x straight-line distance for realistic road estimate)
    const roadKm = Number((straightKm * 1.22).toFixed(1));
    legDistancesKm.push(roadKm);
    sumKm += roadKm;
  }

  const totalDistanceKm = Number(sumKm.toFixed(1));
  const estimatedMinutes = Math.max(
    5,
    Math.round((totalDistanceKm / AVERAGE_COASTAL_SPEED_KMH) * 60),
  );

  return {
    totalDistanceKm,
    estimatedMinutes,
    legDistancesKm,
  };
}

/**
 * Generates an official Google Maps search URL for a single coordinate point.
 */
export function buildGoogleMapsSearchUrl(lat: number, lng: number): string {
  const query = `${lat.toFixed(6)},${lng.toFixed(6)}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

/**
 * Generates an official Google Maps Directions URL supporting 1 to many stops.
 */
export function buildGoogleMapsDirectionsUrl(stops: Coordinates[]): string {
  if (stops.length === 0) {
    return 'https://www.google.com/maps/search/?api=1&query=Cilacap';
  }
  if (stops.length === 1) {
    return buildGoogleMapsSearchUrl(stops[0].lat, stops[0].lng);
  }

  const origin = `${stops[0].lat.toFixed(6)},${stops[0].lng.toFixed(6)}`;
  const destination = `${stops[stops.length - 1].lat.toFixed(6)},${stops[stops.length - 1].lng.toFixed(6)}`;
  const middle = stops
    .slice(1, -1)
    .map((s) => `${s.lat.toFixed(6)},${s.lng.toFixed(6)}`)
    .join('|');

  const params = new URLSearchParams({
    api: '1',
    origin,
    destination,
    travelmode: 'driving',
  });

  if (middle) {
    params.set('waypoints', middle);
  }

  return `https://www.google.com/maps/dir/?${params.toString()}`;
}

/**
 * Generates a pre-filled WhatsApp click-to-chat URL for UMKM orders.
 */
export function buildWhatsAppOrderUrl(
  phone: string,
  itemName: string,
  businessName?: string,
): string {
  const digits = phone.replace(/[^\d]/g, '');
  const normalized = digits.startsWith('0') ? `62${digits.slice(1)}` : digits;
  const vendor = businessName ? ` (${businessName})` : '';
  const text = `Halo${vendor}, saya tertarik memesan "${itemName}" yang saya temukan di Jelajah Cilacap. Apakah tersedia hari ini?`;
  return `https://wa.me/${normalized}?text=${encodeURIComponent(text)}`;
}

/**
 * Filters directory items by free-text search query and selected category.
 */
export function filterDirectoryItems(
  items: DirectoryItem[],
  query: string,
  category: CategoryFilter,
): DirectoryItem[] {
  const trimmed = query.trim().toLowerCase();

  return items.filter((item) => {
    const matchesCategory = category === 'Semua' || item.category === category;
    if (!matchesCategory) {
      return false;
    }

    if (!trimmed) {
      return true;
    }

    const searchable = [
      item.name,
      item.tagline,
      item.category,
      item.district,
      item.description,
      item.address,
      item.businessName ?? '',
      ...(item.facilities ?? []),
      ...(item.highlights ?? []),
    ]
      .join(' ')
      .toLowerCase();

    return searchable.includes(trimmed);
  });
}

export function formatTravelDuration(minutes: number): string {
  if (minutes <= 0) return '0 mnt';
  if (minutes < 60) return `${minutes} mnt`;
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins === 0 ? `${hours} jam` : `${hours} jam ${mins} mnt`;
}
