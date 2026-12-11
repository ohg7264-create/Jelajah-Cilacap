import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildGoogleMapsDirectionsUrl,
  buildGoogleMapsSearchUrl,
  buildWhatsAppOrderUrl,
  calculateHaversineDistanceKm,
  calculateItineraryStats,
  filterDirectoryItems,
  formatTravelDuration,
} from './geo';
import type { DirectoryItem } from '../types/cilacap';

const SAMPLE_ITEMS: DirectoryItem[] = [
  {
    id: 'teluk-penyu',
    kind: 'wisata',
    name: 'Pantai Teluk Penyu',
    tagline: 'Wisata Pantai & Panorama Nusakambangan',
    category: 'Wisata Pantai & Alam',
    district: 'Cilacap Selatan',
    description: 'Pantai ikonik dengan panorama Pulau Nusakambangan.',
    fullDescription: 'Deskripsi lengkap.',
    address: 'Jl. Laut, Cilacap Selatan',
    coordinates: { lat: -7.7429, lng: 109.0226 },
    imageAlt: 'Pantai Teluk Penyu',
    openHours: '06.00 – 18.00 WIB',
    rating: 4.7,
    reviewCount: 1200,
    ticketPrice: 'Rp 7.500',
    facilities: ['Area Parkir', 'Gazebo'],
  },
  {
    id: 'benteng-pendem',
    kind: 'wisata',
    name: 'Benteng Pendem Cilacap',
    tagline: 'Wisata Sejarah Pesisir',
    category: 'Wisata Sejarah',
    district: 'Cilacap Selatan',
    description: 'Benteng pertahanan peninggalan abad ke-19.',
    fullDescription: 'Deskripsi lengkap.',
    address: 'Jl. Benteng, Cilacap Selatan',
    coordinates: { lat: -7.7475, lng: 109.0195 },
    imageAlt: 'Benteng Pendem',
    openHours: '08.00 – 17.00 WIB',
    rating: 4.6,
    reviewCount: 950,
    ticketPrice: 'Rp 7.500',
    facilities: ['Pemandu Wisata'],
  },
  {
    id: 'brekecek',
    kind: 'umkm',
    name: 'Brekecek Pathak Jahan',
    tagline: 'Kuliner Khas Kepala Ikan Jahan Pedas Gurih',
    category: 'Kuliner Khas',
    district: 'Cilacap Tengah',
    description: 'Hidangan khas kepala ikan jahan berbumbu kuning pedas.',
    fullDescription: 'Deskripsi lengkap.',
    address: 'Jl. Slamet Riyadi No. 18',
    coordinates: { lat: -7.7347, lng: 109.0114 },
    imageAlt: 'Brekecek Pathak Jahan',
    openHours: '09.00 – 21.00 WIB',
    rating: 4.8,
    reviewCount: 640,
    priceRange: 'Rp 30.000 – Rp 55.000',
    businessName: 'Warung Brekecek Bu Wati',
    whatsappNumber: '081228801122',
  },
];

test('calculateHaversineDistanceKm returns ~0.6 km between Teluk Penyu and Benteng Pendem', () => {
  const dist = calculateHaversineDistanceKm(
    { lat: -7.7429, lng: 109.0226 },
    { lat: -7.7475, lng: 109.0195 },
  );
  assert.ok(dist > 0.4 && dist < 0.8, `Expected ~0.6km, got ${dist}`);
});

test('calculateItineraryStats returns zero for single stop and positive totals for 3 stops', () => {
  const single = calculateItineraryStats([{ lat: -7.7429, lng: 109.0226 }]);
  assert.equal(single.totalDistanceKm, 0);
  assert.equal(single.estimatedMinutes, 0);
  assert.deepEqual(single.legDistancesKm, []);

  const multi = calculateItineraryStats([
    { lat: -7.7475, lng: 109.0195 },
    { lat: -7.7429, lng: 109.0226 },
    { lat: -7.7347, lng: 109.0114 },
  ]);
  assert.equal(multi.legDistancesKm.length, 2);
  assert.ok(multi.totalDistanceKm > 1);
  assert.ok(multi.estimatedMinutes >= 5);
});

test('buildGoogleMapsSearchUrl & buildGoogleMapsDirectionsUrl construct valid official Google Maps URLs', () => {
  const searchUrl = buildGoogleMapsSearchUrl(-7.7429, 109.0226);
  assert.ok(searchUrl.startsWith('https://www.google.com/maps/search/?api=1&query='));
  assert.ok(searchUrl.includes('-7.742900'));

  const dirUrl = buildGoogleMapsDirectionsUrl([
    { lat: -7.7475, lng: 109.0195 },
    { lat: -7.7429, lng: 109.0226 },
    { lat: -7.7347, lng: 109.0114 },
  ]);
  assert.ok(dirUrl.startsWith('https://www.google.com/maps/dir/?'));
  assert.ok(dirUrl.includes('origin=-7.747500%2C109.019500'));
  assert.ok(dirUrl.includes('destination=-7.734700%2C109.011400'));
  assert.ok(dirUrl.includes('waypoints=-7.742900%2C109.022600'));
});

test('buildWhatsAppOrderUrl normalizes Indonesian 08xx phone numbers to 628xx', () => {
  const url = buildWhatsAppOrderUrl('0812-2880-1122', 'Brekecek Pathak Jahan', 'Warung Bu Wati');
  assert.ok(url.startsWith('https://wa.me/6281228801122?text='));
  assert.ok(url.includes('Brekecek'));
});

test('filterDirectoryItems filters accurately by category and search query', () => {
  assert.equal(filterDirectoryItems(SAMPLE_ITEMS, '', 'Semua').length, 3);
  assert.equal(filterDirectoryItems(SAMPLE_ITEMS, '', 'Wisata Sejarah').length, 1);
  assert.equal(filterDirectoryItems(SAMPLE_ITEMS, 'jahan', 'Semua').length, 1);
  assert.equal(filterDirectoryItems(SAMPLE_ITEMS, 'benteng', 'Kuliner Khas').length, 0);
});

test('formatTravelDuration formats minutes and hours clearly in Indonesian', () => {
  assert.equal(formatTravelDuration(25), '25 mnt');
  assert.equal(formatTravelDuration(60), '1 jam');
  assert.equal(formatTravelDuration(85), '1 jam 25 mnt');
});
