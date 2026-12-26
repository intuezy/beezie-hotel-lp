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
  landmark: "5 minutes from Palembang Indah Mall (PIM) & Kambang Iwak",
  waNumber: "6281218182033",
  waDisplay: "+62 812-1818-2033",
  email: "beeziehotels.plg@gmail.com",
  igHandle: "@beeziepalembang",
  igUrl: "https://www.instagram.com/beeziepalembang/",
  mapsUrl: "https://maps.app.goo.gl/e9SCGjti6xDYTyWS9",
  checkInTime: "2:00 PM",
};

export const DIRECT_BENEFITS = [
  {
    title: "Direct Rates Without App Fees",
    description:
      "Book directly with our front desk with no third-party commission, so room rates and promos stay clear from the start.",
  },
  {
    title: "Easy Connecting & Group Requests",
    description:
      "Need rooms next to each other for family or colleagues, or a late check-out? Just ask our team directly.",
  },
  {
    title: "Ask for Room Photos Before You Pay",
    description:
      "Message our 24-hour front desk for fresh room photos, bed sizes, or breakfast hours before transferring.",
  },
];

export const ROOMS: RoomType[] = [
  {
    id: "family",
    label: "Family Double",
    shortMeta: "1 King + Bunk Bed & Slide · 3–4 Guests · Breakfast & Wi-Fi",
    badge: "Best for Families & Kids",
    headline: "Family Room with Bunk Bed & Wooden Slide",
    summary:
      "One shared room for parents and kids without booking two separate rooms. Includes a King bed, wooden bunk bed with slide, and beanbag.",
    image: "/images/03-family-loft-slide.webp",
    imageAlt: "Family Double room at Beezie Hotels Palembang with King bed and wooden slide",
    highlights: [
      "1 King Bed + kids bunk bed with wooden slide",
      "Modern bathroom with separate shower and toilet",
      "Fast Wi-Fi, TV, laptop safe, and coffee/tea maker",
    ],
  },
  {
    id: "loft",
    label: "Loft Double (35 m²)",
    shortMeta: "Two-Level Mezzanine · 35 m² · Sofa & Work Desk",
    badge: "Extra Space · 35 m²",
    headline: "Two-Level Loft with Living & Work Area",
    summary:
      "A 35 m² two-story layout separating the upstairs bedroom from the downstairs lounge, built for small families or longer work stays.",
    image: "/images/04-loft-living.webp",
    imageAlt: "Mezzanine living area in Loft Double at Beezie Hotels Palembang",
    highlights: [
      "Mezzanine lounge with wooden stairs, sofa, and coffee table",
      "Quiet upstairs master bedroom",
      "Work desk, minibar, and laptop-size safe",
    ],
  },
  {
    id: "deluxe",
    label: "Deluxe Double",
    shortMeta: "1 King Bed · Compact Layout · Work Desk & Breakfast",
    badge: "Couples & Business Trips",
    headline: "Clean, Quiet King Room",
    summary:
      "A neat, compact King room in central Palembang with warm lighting, a work desk, and quick access to Palembang Indah Mall.",
    image: "/images/05-master-bedroom.webp",
    imageAlt: "Deluxe Double room at Beezie Hotels Palembang with warm wood panels",
    highlights: [
      "1 King Bed with crisp linens and warm bedside lighting",
      "Hygienic separate shower and toilet area",
      "24-hour front desk and quick café access",
    ],
  },
  {
    id: "twin",
    label: "Twin Plus",
    shortMeta: "2 Single Beds · Work Desk · Separate Shower",
    badge: "Colleagues & Older Kids",
    headline: "Two Single Beds for Colleagues or Kids",
    summary:
      "Two separate single beds with a work desk, fast Wi-Fi, and a separate shower bathroom for workmates or family stays.",
    image: "/images/08-twin-room.webp",
    imageAlt: "Twin Plus room at Beezie Hotels Palembang with 2 single beds",
    highlights: [
      "2 separate single beds for 2 guests",
      "AC, TV, high-speed Wi-Fi, and electric kettle",
      "Ideal for work teams or extra family room",
    ],
  },
];

export const FACILITIES = [
  {
    title: "Ground-Floor Lobby & Café",
    description:
      "A bright lounge and café for coffee or waiting comfortably before check-in without stepping outside.",
    image: "/images/06-lobby-cafe.webp",
    imageAlt: "Lobby and café area at Beezie Hotels Palembang",
  },
  {
    title: "Breakfast & Dining Area",
    description:
      "A sunlit dining space to enjoy your morning breakfast with family before heading out into Palembang.",
    image: "/images/07-dining-area.webp",
    imageAlt: "Breakfast and dining area at Beezie Hotels Palembang",
  },
];

export const FAQS = [
  {
    question: "Will someone actually reply on WhatsApp here?",
    answer:
      "Yes. This website connects directly to our single active 24-hour front desk number (+62 812-1818-2033) so availability questions never get lost.",
  },
  {
    question: "Is car parking available at the hotel?",
    answer:
      "Yes, guest parking is available on-site. Because we are located in the city center with limited space, our 24-hour front desk team will help guide parking when you arrive.",
  },
  {
    question: "What time is check-in, and do I need a deposit just to ask?",
    answer:
      "Check-in starts at 2:00 PM. Asking for open dates, direct rates, or fresh room photos on WhatsApp requires no deposit.",
  },
  {
    question: "Which room has the most space for prayer or remote work?",
    answer:
      "Choose the Loft Double (35 m²) if you want an extra downstairs living area, while the Deluxe Double offers a compact setup for restful overnight stays.",
  },
];

export function buildHotelWaUrl(message: string): string {
  return `https://wa.me/${HOTEL_INFO.waNumber}?text=${encodeURIComponent(message)}`;
}
