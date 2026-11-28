export interface ProductFormat {
  id: "paperback" | "hardcover" | "signed";
  name: string;
  price: number;
  description: string;
}

export interface Product {
  id: string;
  asin: string;
  title: string;
  subtitle: string;
  volume: string;
  ageRange: string;
  pages: number;
  coverImage: string;
  badge: string;
  formats: ProductFormat[];
  includesGift: boolean;
  giftText: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "farmer-cindy-finds-a-farm",
    asin: "B0HL5F734J",
    title: "FarmerCindy Finds a Farm",
    subtitle: "A Journey of Heirloom Seeds & Apartment Magic",
    volume: "Volume 1",
    ageRange: "Ages 5–12",
    pages: 76,
    coverImage: "/images/book1_cover.jpg",
    badge: "Series Debut",
    includesGift: true,
    giftText: "Includes 1 FREE Baker Creek Heirloom Seed Packet with website order",
    formats: [
      {
        id: "paperback",
        name: "Paperback Edition (Amazon Price)",
        price: 16.52,
        description: "8.5\" × 11\" Full Color, Glossy Softcover",
      },
      {
        id: "hardcover",
        name: "Collector's Hardcover (Amazon Price)",
        price: 23.69,
        description: "Case-Laminate Premium Hardcover, Archival Quality",
      },
    ],
  },
  {
    id: "whats-happening-to-our-farming-community",
    asin: "B0HL53WTS8",
    title: "What's Happening to Our Farming Community?",
    subtitle: "Soil Health, Pollinators & Teamwork",
    volume: "Volume 2",
    ageRange: "Ages 5–12",
    pages: 76,
    coverImage: "/images/book2_cover.jpg",
    badge: "Series Sequel",
    includesGift: true,
    giftText: "Includes 1 FREE Baker Creek Heirloom Seed Packet with website order",
    formats: [
      {
        id: "paperback",
        name: "Paperback Edition (Amazon Price)",
        price: 16.76,
        description: "8.5\" × 11\" Full Color, Glossy Softcover",
      },
      {
        id: "hardcover",
        name: "Collector's Hardcover (Amazon Price)",
        price: 23.69,
        description: "Case-Laminate Premium Hardcover, Archival Quality",
      },
    ],
  },
  {
    id: "adventure-bundle-both-books",
    asin: "BUNDLE-1-2",
    title: "The Complete 2-Book Adventure Bundle",
    subtitle: "Volumes 1 & 2 + Heirloom Seed Pack + Activity Kit",
    volume: "Complete Series Box Set",
    ageRange: "Ages 5–12",
    pages: 152,
    coverImage: "/images/book1_cover.jpg",
    badge: "Complete 2-Book Set",
    includesGift: true,
    giftText: "Includes 2 Books, Heirloom Seeds & 12-Page Activity Booklet",
    formats: [
      {
        id: "paperback",
        name: "2-Book Paperback Set",
        price: 33.28,
        description: "Both Volumes in Softcover (Listed Amazon Price)",
      },
      {
        id: "hardcover",
        name: "2-Book Hardcover Box Set",
        price: 47.38,
        description: "Both Volumes in Archival Hardcover (Listed Amazon Price)",
      },
    ],
  },
  {
    id: "classroom-library-10-pack",
    asin: "CLASS-10PK",
    title: "Elementary Classroom 10-Book Reading Set",
    subtitle: "5 of each title + Classroom Seed Kit + Teacher Guide",
    volume: "School & Library Edition",
    ageRange: "Grades K–6 (Ages 5–12)",
    pages: 760,
    coverImage: "/images/book2_cover.jpg",
    badge: "Educator Pack",
    includesGift: true,
    giftText: "Includes 25 Student Seed Packets & Curriculum Lesson Plan",
    formats: [
      {
        id: "paperback",
        name: "10-Book Paperback Classroom Set",
        price: 166.4,
        description: "5x Volume 1 + 5x Volume 2 at Listed Amazon Price",
      },
      {
        id: "hardcover",
        name: "10-Book Hardcover Library Set",
        price: 236.9,
        description: "Reinforced library bindings at Listed Amazon Price",
      },
    ],
  },
];
