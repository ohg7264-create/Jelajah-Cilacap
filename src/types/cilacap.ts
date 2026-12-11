export type CategoryFilter =
  | 'Semua'
  | 'Wisata Pantai & Alam'
  | 'Wisata Sejarah'
  | 'Kuliner Khas'
  | 'Oleh-Oleh UMKM';

export type PlaceKind = 'wisata' | 'umkm';

export type IllustrationKey =
  | 'nusakambangan-permisan'
  | 'jetis-cemara'
  | 'kerupuk-tengiri'
  | 'sale-lanting'
  | 'seafood-bakar';

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface DirectoryItem {
  id: string;
  kind: PlaceKind;
  name: string;
  tagline: string;
  category: Exclude<CategoryFilter, 'Semua'>;
  district: string;
  description: string;
  fullDescription: string;
  address: string;
  coordinates: Coordinates;
  imageUrl?: string;
  illustrationKey?: IllustrationKey;
  imageAlt: string;
  openHours: string;
  rating: number;
  reviewCount: number;
  // Wisata-specific fields
  ticketPrice?: string;
  facilities?: string[];
  // UMKM / Kuliner-specific fields
  priceRange?: string;
  businessName?: string;
  whatsappNumber?: string;
  highlights?: string[];
}
