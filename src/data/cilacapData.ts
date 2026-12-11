import type { CategoryFilter, DirectoryItem } from '../types/cilacap';

export const HERO_IMAGE_URL = '/src/assets/images/hero_teluk_penyu_1796969404440.jpg';

export const CATEGORY_FILTERS: CategoryFilter[] = [
  'Semua',
  'Wisata Pantai & Alam',
  'Wisata Sejarah',
  'Kuliner Khas',
  'Oleh-Oleh UMKM',
];

export const WISATA_ITEMS: DirectoryItem[] = [
  {
    id: 'pantai-teluk-penyu',
    kind: 'wisata',
    name: 'Pantai Teluk Penyu',
    tagline: 'Wisata Pantai & Panorama Nusakambangan',
    category: 'Wisata Pantai & Alam',
    district: 'Cilacap Selatan',
    description:
      'Pantai ikonik dengan hamparan pasir coklat keemasan, perahu nelayan tradisional, dan siluet Pulau Nusakambangan di seberang selat.',
    fullDescription:
      'Pantai Teluk Penyu merupakan ikon wisata bahari Kabupaten Cilacap yang berjarak hanya sekitar 2 km dari pusat kota. Pengunjung dapat menikmati suasana matahari terbit dan senja, menyewa perahu wisata menuju Pulau Nusakambangan, mencicipi hidangan laut segar di tepi pantai, serta bersantai di area pemecah ombak.',
    address: 'Jl. Laut, Kel. Cilacap, Kec. Cilacap Selatan, Kab. Cilacap',
    coordinates: { lat: -7.7429, lng: 109.0226 },
    imageUrl: '/src/assets/images/hero_teluk_penyu_1796969404440.jpg',
    imageAlt: 'Panorama Pantai Teluk Penyu Cilacap dengan perahu nelayan dan Pulau Nusakambangan saat senja',
    openHours: '06.00 – 18.00 WIB',
    rating: 4.7,
    reviewCount: 4820,
    ticketPrice: 'Rp 7.500',
    facilities: ['Area Parkir Luas', 'Perahu Wisata', 'Gazebo Pantai', 'Mushola', 'Sentra Kuliner Laut'],
  },
  {
    id: 'benteng-pendem',
    kind: 'wisata',
    name: 'Benteng Pendem Cilacap',
    tagline: 'Wisata Sejarah Pesisir',
    category: 'Wisata Sejarah',
    district: 'Cilacap Selatan',
    description:
      'Kompleks benteng pertahanan pesisir abad ke-19 berarsitektur bata kolonial dengan terowongan bawah tanah dan pepohonan beringin rindang.',
    fullDescription:
      'Dibangun secara bertahap pada 1861–1879 di kawasan pesisir Teluk Penyu, Benteng Pendem (Kustbatterij op de Landtong te Tjilatjap) menyimpan ruang barak, klinik, gudang amunisi, parit pertahanan, serta terowongan yang kini menjadi destinasi wisata sejarah dan edukasi unggulan di Cilacap.',
    address: 'Jl. Benteng, Kel. Cilacap, Kec. Cilacap Selatan, Kab. Cilacap',
    coordinates: { lat: -7.7475, lng: 109.0195 },
    imageUrl: '/src/assets/images/wisata_benteng_pendem_1796969405133.jpg',
    imageAlt: 'Lengkungan bata bersejarah Benteng Pendem Cilacap dikelilingi pepohonan tropis rindang',
    openHours: '08.00 – 17.00 WIB',
    rating: 4.6,
    reviewCount: 3610,
    ticketPrice: 'Rp 7.500',
    facilities: ['Pemandu Sejarah', 'Taman Bermain', 'Area Parkir', 'Spot Foto', 'Toilet Umum'],
  },
  {
    id: 'pulau-nusakambangan-permisan',
    kind: 'wisata',
    name: 'Pulau Nusakambangan & Pantai Permisan',
    tagline: 'Wisata Alam & Bahari',
    category: 'Wisata Pantai & Alam',
    district: 'Nusakambangan',
    description:
      'Pantai berkarang putih tersembunyi di sisi selatan Pulau Nusakambangan dengan deburan ombak Samudra Hindia dan cagar alam asri.',
    fullDescription:
      'Diakses menggunakan perahu penyeberangan dari Pantai Teluk Penyu maupun Pelabuhan Wijaya Pura, kawasan timur Pulau Nusakambangan menawarkan pesona Pantai Permisan, Pantai Pasir Putih, dan benteng tua Karang Bolong dengan ekosistem hutan tropis yang terjaga.',
    address: 'Sisi Selatan Pulau Nusakambangan, Kec. Cilacap Selatan, Kab. Cilacap',
    coordinates: { lat: -7.7568, lng: 109.0352 },
    imageUrl: '/src/assets/images/wisata_nusakambangan_permisan_1796970130625.jpg',
    illustrationKey: 'nusakambangan-permisan',
    imageAlt: 'Foto tebing kapur putih dan ombak Samudra Hindia di Pantai Permisan Pulau Nusakambangan',
    openHours: '07.00 – 16.00 WIB',
    rating: 4.8,
    reviewCount: 1940,
    ticketPrice: 'Rp 25.000 (PP Perahu)',
    facilities: ['Dermaga Penyeberangan', 'Pos Pemandu Lokal', 'Warung Pesisir', 'Jalur Trekking'],
  },
  {
    id: 'pantai-widarapayung',
    kind: 'wisata',
    name: 'Pantai Widarapayung',
    tagline: 'Wisata Pantai & Selancar',
    category: 'Wisata Pantai & Alam',
    district: 'Binangun',
    description:
      'Garis pantai berpasir hitam keemasan yang luas dengan ombak ideal bagi peselancar pemula maupun wisata keluarga di bawah deretan pohon kelapa.',
    fullDescription:
      'Terletak di Kecamatan Binangun di sisi timur Cilacap, Pantai Widarapayung terkenal dengan kontur pantai landai sepanjang beberapa kilometer, ombak selatan yang stabil untuk selancar, serta deretan warung tradisional penyedia pecel dan kelapa muda segar.',
    address: 'Desa Widarapayung Wetan, Kec. Binangun, Kab. Cilacap',
    coordinates: { lat: -7.6946, lng: 109.2571 },
    imageUrl: '/src/assets/images/wisata_widarapayung_beach_1796969407371.jpg',
    imageAlt: 'Hamparan Pantai Widarapayung Cilacap dengan ombak biru tosca dan jajaran pohon kelapa',
    openHours: '06.00 – 18.30 WIB',
    rating: 4.5,
    reviewCount: 2870,
    ticketPrice: 'Rp 10.000',
    facilities: ['Sewa Papan Selancar', 'Kolam Renang Anak', 'Area Parkir', 'Mushola', 'Gazebo'],
  },
  {
    id: 'hutan-mangrove-kutawaru',
    kind: 'wisata',
    name: 'Hutan Mangrove & Kampung Laut Kutawaru',
    tagline: 'Ekowisata Pesisir',
    category: 'Wisata Pantai & Alam',
    district: 'Cilacap Tengah',
    description:
      'Jembatan kayu membelah rimbunnya hutan bakau di Laguna Segara Anakan lengkap dengan wisata perahu menuju Kampung Laut.',
    fullDescription:
      'Ekowisata Mangrove Kutawaru menghadirkan trek jembatan kayu sepanjang ratusan meter di tengah ekosistem bakau yang tenang. Pengunjung dapat menyusuri muara dengan perahu nelayan, mengenal budidaya kepiting bakau, sekaligus berinteraksi dengan masyarakat Kampung Laut.',
    address: 'Kel. Kutawaru, Kec. Cilacap Tengah, Kab. Cilacap',
    coordinates: { lat: -7.7022, lng: 108.9535 },
    imageUrl: '/src/assets/images/wisata_mangrove_kutawaru_1796969405816.jpg',
    imageAlt: 'Jembatan kayu ekowisata Hutan Mangrove Kutawaru di atas laguna tenang Cilacap',
    openHours: '07.00 – 17.30 WIB',
    rating: 4.7,
    reviewCount: 1490,
    ticketPrice: 'Rp 10.000',
    facilities: ['Jembatan Tracking Kayu', 'Menara Pandang', 'Perahu Wisata Laguna', 'Saung Edukasi'],
  },
  {
    id: 'pantai-jetis-cemara-sewu',
    kind: 'wisata',
    name: 'Pantai Jetis & Cemara Sewu',
    tagline: 'Wisata Keluarga & Kuliner Laut',
    category: 'Wisata Pantai & Alam',
    district: 'Nusawungu',
    description:
      'Pantai teduh di perbatasan timur Cilacap yang dinaungi ribuan pohon cemara laut dan berdekatan dengan Tempat Pelelangan Ikan Jetis.',
    fullDescription:
      'Pantai Jetis dan kawasan Cemara Sewu memadukan kesejukan hutan cemara laut dengan panorama perbukitan kapur di ufuk timur. Pengunjung dapat berbelanja ikan segar langsung di TPI Jetis lalu menikmatinya dalam olahan bakar hangat bersama keluarga.',
    address: 'Desa Jetis, Kec. Nusawungu, Kab. Cilacap',
    coordinates: { lat: -7.7219, lng: 109.3924 },
    imageUrl: '/src/assets/images/wisata_jetis_cemara_sewu_1796970129626.jpg',
    illustrationKey: 'jetis-cemara',
    imageAlt: 'Foto deretan cemara laut rindang dan perahu nelayan di Pantai Jetis Cemara Sewu Cilacap',
    openHours: '06.00 – 18.00 WIB',
    rating: 4.6,
    reviewCount: 2350,
    ticketPrice: 'Rp 7.500',
    facilities: ['Hutan Cemara Teduh', 'Dekat TPI Jetis', 'Warung Ikan Bakar', 'Area Parkir & Toilet'],
  },
];

export const UMKM_ITEMS: DirectoryItem[] = [
  {
    id: 'brekecek-pathak-jahan',
    kind: 'umkm',
    name: 'Brekecek Pathak Jahan',
    tagline: 'Kuliner Khas Kepala Ikan Jahan Pedas Gurih',
    category: 'Kuliner Khas',
    district: 'Cilacap Tengah',
    description:
      'Ikon kuliner Cilacap berupa olahan kepala ikan jahan laut dengan kuah bumbu kuning pedas gurih, daun jeruk, dan rempah pesisir.',
    fullDescription:
      'Brekecek Pathak Jahan dimasak perlahan menggunakan rempah segar khas Banyumasan dan pesisir selatan sehingga daging lembut di sela tulang kepala ikan jahan meresap sempurna. Tersedia pula varian daging ikan utuh dan tingkat kepedasan sesuai selera.',
    address: 'Jl. Slamet Riyadi No. 18, Tambakreja, Cilacap Selatan',
    coordinates: { lat: -7.7347, lng: 109.0114 },
    imageUrl: '/src/assets/images/kuliner_brekecek_jahan_1796969406981.jpg',
    imageAlt: 'Sajian Brekecek Pathak Jahan hangat dalam mangkuk gerabah dengan nasi putih dan jeruk nipis',
    openHours: '09.00 – 21.00 WIB',
    rating: 4.9,
    reviewCount: 1120,
    priceRange: 'Rp 30.000 – Rp 55.000 / porsi',
    businessName: 'Warung Brekecek Bu Wati',
    whatsappNumber: '6281228801122',
    highlights: ['Resep Asli Pesisir Sejak 2004', 'Ikan Jahan Segar Harian', 'Bisa Bungkus Vakum'],
  },
  {
    id: 'tempe-mendoan-cilacap',
    kind: 'umkm',
    name: 'Tempe Mendoan Hangat Cilacap',
    tagline: 'Kuliner Tradisional',
    category: 'Kuliner Khas',
    district: 'Cilacap Tengah',
    description:
      'Tempe tipis berbalut adonan tepung berbumbu ketumbar dan daun bawang yang digoreng setengah matang hangat dengan sambal kecap rawit.',
    fullDescription:
      'Disajikan langsung dari wajan agar tetap lembut dan gurih di setiap gigitan. UMKM Dapur Mendoan Pesisir menggunakan tempe kedelai lokal berbungkus daun pisang serta kecap manis racikan cabai rawit dan bawang merah segar.',
    address: 'Jl. Ahmad Yani No. 64, Sidakaya, Cilacap Selatan',
    coordinates: { lat: -7.7265, lng: 109.0078 },
    imageUrl: '/src/assets/images/kuliner_mendoan_cilacap_1796969406703.jpg',
    imageAlt: 'Tempe Mendoan hangat di atas tampah daun pisang dengan mangkuk sambal kecap cabai rawit',
    openHours: '07.00 – 21.30 WIB',
    rating: 4.8,
    reviewCount: 980,
    priceRange: 'Rp 15.000 – Rp 25.000 / porsi',
    businessName: 'Mendoan Eco Pesisir',
    whatsappNumber: '6281327745510',
    highlights: ['Goreng Dadakan Selalu Hangat', 'Sambal Kecap Rawit Segar', 'Paket Oleh-Oleh Mentah'],
  },
  {
    id: 'kerupuk-tengiri-hasil-laut',
    kind: 'umkm',
    name: 'Kerupuk Tengiri & Olahan Hasil Laut',
    tagline: 'UMKM Oleh-Oleh Pesisir',
    category: 'Oleh-Oleh UMKM',
    district: 'Cilacap Selatan',
    description:
      'Sentra oleh-oleh renyah berbahan ikan tengiri segar tangkapan nelayan Cilacap, tersedia kerupuk, amplang, dan abon ikan.',
    fullDescription:
      'Diproduksi langsung oleh pengrajin UMKM pesisir dekat sentra Teluk Penyu tanpa pengawet buatan. Tekstur renyah dengan aroma ikan tengiri asli menjadikannya buah tangan favorit wisatawan yang berkunjung ke Cilacap.',
    address: 'Jl. Pasir Emas No. 12, Sentra Oleh-Oleh Teluk Penyu',
    coordinates: { lat: -7.7381, lng: 109.0203 },
    imageUrl: '/src/assets/images/umkm_kerupuk_tengiri_1796970131070.jpg',
    illustrationKey: 'kerupuk-tengiri',
    imageAlt: 'Foto kerupuk tengiri renyah dalam keranjang anyaman bambu dan kemasan oleh-oleh UMKM Cilacap',
    openHours: '08.00 – 20.00 WIB',
    rating: 4.8,
    reviewCount: 760,
    priceRange: 'Rp 18.000 – Rp 65.000 / kemasan',
    businessName: 'UMKM Mina Jaya Lestari',
    whatsappNumber: '6285741129088',
    highlights: ['100% Ikan Tengiri Segar', 'Kemasan Kedap Udara', 'Siap Kirim Luar Kota'],
  },
  {
    id: 'sale-pisang-lanting-cilacap',
    kind: 'umkm',
    name: 'Sale Pisang & Lanting Khas Cilacap',
    tagline: 'UMKM Camilan Tradisional',
    category: 'Oleh-Oleh UMKM',
    district: 'Kesugihan',
    description:
      'Perpaduan camilan manis legit sale pisang raja asap dan gurih renyahnya lanting singkong angka delapan aneka rasa.',
    fullDescription:
      'Diolah oleh kelompok perajin kuliner tradisional di jalur wisata Cilacap utara-selatan. Sale pisang dijemur dan diasapi perlahan hingga manis alami keluar, sementara lanting singkong tersedia dalam rasa bawang gurih, keju, hingga pedas manis.',
    address: 'Jl. Raya Jeruklegi – Kesugihan Km 4, Kab. Cilacap',
    coordinates: { lat: -7.6805, lng: 109.0432 },
    imageUrl: '/src/assets/images/umkm_sale_lanting_1796970131999.jpg',
    illustrationKey: 'sale-lanting',
    imageAlt: 'Foto sale pisang manis dan lanting singkong renyah di atas tampah daun pisang UMKM Cilacap',
    openHours: '08.00 – 19.30 WIB',
    rating: 4.7,
    reviewCount: 615,
    priceRange: 'Rp 12.000 – Rp 40.000 / pak',
    businessName: 'Sentra Camilan Sekar Tanjung',
    whatsappNumber: '6285600238841',
    highlights: ['Pisang Raja Pilihan', 'Lanting Renyah Tanpa Pengawet', 'Paket Hampers Wisata'],
  },
  {
    id: 'seafood-bakar-teluk-penyu',
    kind: 'umkm',
    name: 'Seafood Bakar Teluk Penyu',
    tagline: 'Kuliner Pesisir',
    category: 'Kuliner Khas',
    district: 'Cilacap Selatan',
    description:
      'Sajian kakap merah, cumi, udang, dan kerang segar hasil tangkapan harian yang dibakar dengan olesan bumbu kecap manis pedas.',
    fullDescription:
      'Menikmati hembusan angin laut Teluk Penyu sambil menyantap ikan bakar segar pilihan langsung dari bakaran arang batok kelapa. Cocok untuk makan siang rombongan maupun makan malam keluarga dengan pemandangan kapal nelayan.',
    address: 'Kawasan Kuliner Pesisir Teluk Penyu Blok B-04, Cilacap Selatan',
    coordinates: { lat: -7.7418, lng: 109.0235 },
    imageUrl: '/src/assets/images/kuliner_seafood_bakar_1796970133201.jpg',
    illustrationKey: 'seafood-bakar',
    imageAlt: 'Foto ikan kakap, cumi, dan udang bakar pesisir Teluk Penyu dengan sambal terasi segar',
    openHours: '10.00 – 22.00 WIB',
    rating: 4.8,
    reviewCount: 1540,
    priceRange: 'Rp 45.000 – Rp 120.000 / paket',
    businessName: 'Lesehan Bahari Pak Slamet',
    whatsappNumber: '6281215593022',
    highlights: ['Ikan Segar Pilihan Sendiri', 'Bumbu Arang Batok Kelapa', 'Kapasitas Rombongan'],
  },
];

export const ALL_DIRECTORY_ITEMS: DirectoryItem[] = [...WISATA_ITEMS, ...UMKM_ITEMS];

export interface RoutePreset {
  id: string;
  label: string;
  stopIds: string[];
}

export const ROUTE_PRESETS: RoutePreset[] = [
  {
    id: 'klasik-kota-pantai',
    label: 'Benteng Pendem → Teluk Penyu → Brekecek',
    stopIds: ['benteng-pendem', 'pantai-teluk-penyu', 'brekecek-pathak-jahan'],
  },
  {
    id: 'ekowisata-kuliner',
    label: 'Mangrove Kutawaru → Mendoan → Oleh-Oleh Tengiri',
    stopIds: ['hutan-mangrove-kutawaru', 'tempe-mendoan-cilacap', 'kerupuk-tengiri-hasil-laut'],
  },
  {
    id: 'pesisir-timur',
    label: 'Widarapayung → Pantai Jetis & Cemara Sewu',
    stopIds: ['pantai-widarapayung', 'pantai-jetis-cemara-sewu'],
  },
];
