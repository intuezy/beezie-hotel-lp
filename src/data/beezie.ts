export type RoomId = "family" | "loft" | "deluxe" | "twin";

export interface RoomType {
  id: RoomId;
  label: string;
  shortMeta: string;
  badge: string;
  headline: string;
  summary: string;
  image: string;
  imageAlt: string;
  highlights: string[];
}

export const HOTEL_INFO = {
  name: "BeeZie Hotel Palembang",
  shortName: "BeeZie Hotel",
  tagline: "Stay Fun. Stay Easy. Stay Beezie",
  address: "Jl. Pangeran SW Subekti No. 440, 26 Ilir, Kec. Bukit Kecil, Kota Palembang 30135",
  landmark: "Dekat Palembang Indah Mall (PIM) & Kambang Iwak",
  waNumber: "6281218182033",
  waDisplay: "+62 812-1818-2033",
  email: "beeziehotels.plg@gmail.com",
  igHandle: "@beeziepalembang",
  igUrl: "https://www.instagram.com/beeziepalembang/",
  mapsUrl: "https://maps.app.goo.gl/e9SCGjti6xDYTyWS9",
  checkInTime: "14.00 WIB",
};

export const DIRECT_BENEFITS = [
  {
    number: "01",
    title: "Tarif Lebih Hemat dari Aplikasi",
    description:
      "Tanpa biaya perantara aplikasi, Anda bisa menanyakan tarif kamar langsung yang lebih bersahabat ke resepsionis.",
  },
  {
    number: "02",
    title: "Prioritas Request Kamar & Late Check-out",
    description:
      "Mudah atur kamar bersebelahan untuk rombongan keluarga atau ajukan late check-out sesuai ketersediaan hari menginap.",
  },
  {
    number: "03",
    title: "Kepastian Info Sebelum Transfer",
    description:
      "Cek langsung foto kamar asli, ukuran kasur, hingga jadwal sarapan bersama tim resepsionis 24 jam.",
  },
];

export const ROOMS: RoomType[] = [
  {
    id: "family",
    label: "Family Double",
    shortMeta: "King + Bunk Bed & Perosotan · 3–4 Orang",
    badge: "Favorit Staycation Keluarga",
    headline: "Kamar Keluarga dengan Bunk Bed & Perosotan Anak",
    summary:
      "Satu kamar untuk orang tua dan anak tanpa perlu sewa kamar terpisah. Tersedia kasur King serta tempat tidur tingkat kayu lengkap dengan perosotan dan beanbag.",
    image: "/images/03-family-loft-slide.webp",
    imageAlt: "Kamar Family Double BeeZie Hotel Palembang dengan kasur King dan perosotan anak",
    highlights: [
      "1 King Bed + tempat tidur tingkat anak dengan perosotan kayu",
      "Kamar mandi modern dengan pemisahan area shower & toilet",
      "Wi-Fi cepat, TV, brankas laptop, dan pembuat teh/kopi",
    ],
  },
  {
    id: "loft",
    label: "Loft Double (35 m²)",
    shortMeta: "Mezzanine 2 Tingkat · Ruang Tamu Terpisah",
    badge: "Konsep Mezzanine · 35 m²",
    headline: "Ruang Dua Tingkat dengan Area Santai & Kerja",
    summary:
      "Luas kamar 35 m² dengan dua lantai terpisah antara area tidur dan ruang duduk, pas untuk keluarga kecil atau tamu yang membawa pekerjaan.",
    image: "/images/04-loft-living.webp",
    imageAlt: "Ruang tamu mezzanine Loft Double BeeZie Hotel Palembang",
    highlights: [
      "Area duduk mezzanine dengan tangga kayu, sofa, dan meja kopi",
      "Kamar tidur utama terpisah di lantai atas yang tenang",
      "Meja kerja, minibar, serta brankas ukuran laptop",
    ],
  },
  {
    id: "deluxe",
    label: "Deluxe Double",
    shortMeta: "King Bed · Interior Kayu Hangat",
    badge: "Pasangan & Perjalanan Kerja",
    headline: "Kamar King Compact yang Bersih & Tenang",
    summary:
      "Pilihan praktis di pusat kota Palembang untuk pasangan atau tamu dinas yang mengutamakan kasur nyaman, pencahayaan hangat, dan akses cepat ke PIM.",
    image: "/images/05-master-bedroom.webp",
    imageAlt: "Kamar Deluxe Double BeeZie Hotel Palembang dengan panel kayu hangat",
    highlights: [
      "1 King Bed dengan seprai bersih & pencahayaan tidur hangat",
      "Pemisahan area shower dan toilet yang higienis",
      "Resepsionis 24 jam dan akses cepat area kafe hotel",
    ],
  },
  {
    id: "twin",
    label: "Twin Plus",
    shortMeta: "2 Single Bed · Rekan Kerja & Keluarga",
    badge: "2 Tempat Tidur Terpisah",
    headline: "Nyaman untuk Rekan Perjalanan atau Anak Remaja",
    summary:
      "Dua kasur single terpisah dengan meja kerja, Wi-Fi kencang, dan kamar mandi shower terpisah untuk tim kantor maupun keluarga.",
    image: "/images/08-twin-room.webp",
    imageAlt: "Kamar Twin Plus BeeZie Hotel Palembang dengan 2 kasur single",
    highlights: [
      "2 kasur single terpisah yang rapi untuk 2 tamu",
      "AC, TV, Wi-Fi kecepatan tinggi, dan ketel listrik",
      "Cocok untuk tim kantor atau kamar tambahan keluarga",
    ],
  },
];

export const FACILITIES = [
  {
    title: "Lobi & Kafe Industrial-Warm",
    description:
      "Ruang tunggu dan kafe berplafon tinggi untuk ngopi santai atau menunggu jadwal check-in tanpa harus keluar gedung.",
    image: "/images/06-lobby-cafe.webp",
    imageAlt: "Area lobi dan kafe BeeZie Hotel Palembang",
  },
  {
    title: "Area Sarapan & Resto Keluarga",
    description:
      "Menyajikan pilihan sarapan prasmanan halal dalam suasana terang dan nyaman untuk anak maupun orang tua.",
    image: "/images/07-dining-area.webp",
    imageAlt: "Area sarapan dan restoran keluarga BeeZie Hotel Palembang",
  },
];

export const FAQS = [
  {
    question: "Apakah pesan langsung lewat WhatsApp lebih hemat daripada aplikasi?",
    answer:
      "Ya, dengan memesan langsung ke resepsionis, Anda terhindar dari biaya tambahan/komisi aplikasi pihak ketiga serta lebih mudah menanyakan promo direct booking atau ketersediaan late check-out.",
  },
  {
    question: "Pukul berapa waktu check-in dan apakah ada resepsionis 24 jam?",
    answer:
      "Waktu check-in standar mulai pukul 14.00 WIB dengan layanan resepsionis 24 jam untuk membantu kedatangan malam maupun penitipan barang.",
  },
  {
    question: "Apakah kamar Family & Loft cocok untuk menginap bersama anak kecil?",
    answer:
      "Sangat cocok. Kamar Family memiliki tempat tidur tingkat dengan perosotan kayu, dan tersedia fasilitas kolam renang outdoor yang ramah anak.",
  },
  {
    question: "Di mana lokasi persisnya dan apakah tersedia area parkir?",
    answer:
      "Hotel berlokasi di Jl. Pangeran SW Subekti No. 440, 26 Ilir (dekat Palembang Indah Mall dan Kambang Iwak) serta menyediakan area parkir tamu.",
  },
];

export function buildHotelWaUrl(message: string): string {
  return `https://wa.me/${HOTEL_INFO.waNumber}?text=${encodeURIComponent(message)}`;
}
