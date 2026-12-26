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
  name: "Beezie Hotels Palembang",
  shortName: "Beezie Hotels",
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
    title: "Harga Tanpa Potongan Aplikasi",
    description:
      "Pesan ke resepsionis hotel tanpa perantara aplikasi, jadi harga kamar dan promo langsung jelas dari awal.",
  },
  {
    title: "Gampang Atur Kamar Bersebelahan",
    description:
      "Untuk rombongan keluarga atau tim kerja, lebih mudah minta kamar bersebelahan atau ajukan late check-out.",
  },
  {
    title: "Bisa Minta Foto Terbaru Sebelum Transfer",
    description:
      "Cek kondisi kamar terbaru, ukuran kasur, dan jam sarapan ke resepsionis 24 jam sebelum bayar.",
  },
];

export const ROOMS: RoomType[] = [
  {
    id: "family",
    label: "Family Double",
    shortMeta: "1 King + Bunk Bed & Perosotan · 3–4 Tamu · Sarapan & Wi-Fi",
    badge: "Untuk Keluarga + Anak",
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
    shortMeta: "2 Lantai Mezzanine · 35 m² · Sofa & Meja Kerja",
    badge: "Ruang Lega · 35 m²",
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
    shortMeta: "1 King Bed · Ukuran Ringkas · Meja Kerja & Sarapan",
    badge: "Pasangan & Tamu Dinas",
    headline: "Kamar King yang Rapi & Tenang",
    summary:
      "Kamar King ringkas yang rapi, bersih, dan tenang di pusat kota Palembang, dilengkapi meja kerja dengan akses cepat ke PIM.",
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
    shortMeta: "2 Single Bed · Meja Kerja · Shower Terpisah",
    badge: "Rekan Kerja / Anak",
    headline: "Dua Kasur Single untuk Rekan Kerja atau Anak",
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
    title: "Lobi & Kafe di Lantai Dasar",
    description:
      "Tempat duduk santai untuk ngopi atau menunggu jadwal check-in tanpa harus keluar hotel.",
    image: "/images/06-lobby-cafe.webp",
    imageAlt: "Area lobi dan kafe Beezie Hotels Palembang",
  },
  {
    title: "Area Sarapan & Resto",
    description:
      "Area makan terang untuk menikmati sarapan pagi bersama keluarga sebelum beraktivitas di Palembang.",
    image: "/images/07-dining-area.webp",
    imageAlt: "Area sarapan dan restoran Beezie Hotels Palembang",
  },
];

export const FAQS = [
  {
    question: "Apakah nomor WhatsApp di website ini pasti dibalas?",
    answer:
      "Ya. Website ini hanya memakai 1 nomor resmi resepsionis 24 jam (+62 812-1818-2033) supaya pertanyaan ketersediaan kamar langsung ditangani tanpa nyasar.",
  },
  {
    question: "Bagaimana akses parkir mobil di hotel?",
    answer:
      "Tersedia area parkir tamu di lingkungan hotel. Karena berlokasi di pusat kota dengan lahan terbatas, staf resepsionis 24 jam siap membantu pengaturan parkir saat Anda tiba.",
  },
  {
    question: "Kapan jam check-in dan apakah harus langsung DP saat tanya?",
    answer:
      "Check-in mulai pukul 14.00 WIB. Bertanya tanggal kosong, tarif, maupun foto kamar terbaru via WhatsApp tidak memerlukan DP.",
  },
  {
    question: "Kamar mana yang paling lega jika butuh ruang sholat atau kerja?",
    answer:
      "Untuk ruang gerak lebih luas, pilih Loft Double (35 m²) yang memiliki area duduk terpisah di lantai bawah, sedangkan Deluxe Double lebih ringkas untuk istirahat praktis.",
  },
];

export function buildHotelWaUrl(message: string): string {
  return `https://wa.me/${HOTEL_INFO.waNumber}?text=${encodeURIComponent(message)}`;
}
