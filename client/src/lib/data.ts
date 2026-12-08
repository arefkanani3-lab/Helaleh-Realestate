import type { Property, Community } from "@shared/schema";

export const properties: Property[] = [
  {
    id: "1",
    title: "The Royal Palm Villa",
    slug: "royal-palm-villa",
    description: "An extraordinary waterfront villa on Palm Jumeirah's prestigious Frond N, this 6-bedroom masterpiece redefines coastal luxury living. With 14,500 sq ft of meticulously designed living space, the residence features a private infinity pool cascading toward the Arabian Gulf, a home cinema, wine cellar, and staff quarters. Every detail has been curated with Italian marble, champagne gold fixtures, and bespoke joinery throughout.",
    price: 45000000,
    currency: "AED",
    bedrooms: 6,
    bathrooms: 8,
    sqft: 14500,
    handoverDate: "Ready",
    type: "Villa",
    status: "Available",
    community: "Palm Jumeirah",
    communitySlug: "palm-jumeirah",
    address: "Frond N, Palm Jumeirah, Dubai",
    images: ["/images/property-1.png", "/images/property-1-interior.png"],
    amenities: ["Private Beach", "Infinity Pool", "Home Cinema", "Wine Cellar", "Smart Home", "Staff Quarters", "Private Garage", "Gym", "Spa", "Garden"],
    featured: true,
  },
  {
    id: "2",
    title: "Sky Penthouse at Address",
    slug: "sky-penthouse-address",
    description: "Perched on the 65th floor of Address Sky View, this full-floor penthouse commands unobstructed views of Burj Khalifa and the Downtown skyline. The 9,800 sq ft residence features 4 bedrooms, a private rooftop terrace with plunge pool, floor-to-ceiling windows wrapping the entire floor, and interiors by a world-renowned Italian design house. A monument to contemporary luxury.",
    price: 32000000,
    currency: "AED",
    bedrooms: 4,
    bathrooms: 6,
    sqft: 9800,
    handoverDate: "Q2 2026",
    type: "Penthouse",
    status: "Off-Plan",
    community: "Downtown Dubai",
    communitySlug: "downtown-dubai",
    address: "Address Sky View, Downtown Dubai",
    images: ["/images/property-2.png", "/images/property-2-terrace.png"],
    amenities: ["Rooftop Pool", "Private Elevator", "Concierge", "Valet Parking", "Observation Deck", "Smart Home", "Wine Room", "Private Cinema"],
    featured: true,
  },
  {
    id: "3",
    title: "Azure Beachfront Estate",
    slug: "azure-beachfront-estate",
    description: "A breathtaking beachfront estate spanning 18,000 sq ft on the tip of Palm Jumeirah. This 7-bedroom sanctuary features panoramic views of the Arabian Gulf, a 25-meter private lap pool, lush tropical gardens, and a private pier for yacht mooring. The interiors blend contemporary design with Arabian-inspired elements, featuring hand-carved stone details and custom crystal chandeliers.",
    price: 68000000,
    currency: "AED",
    bedrooms: 7,
    bathrooms: 10,
    sqft: 18000,
    handoverDate: "Ready",
    type: "Villa",
    status: "Available",
    community: "Palm Jumeirah",
    communitySlug: "palm-jumeirah",
    address: "The Tip, Palm Jumeirah, Dubai",
    images: ["/images/property-3.png", "/images/property-3-bath.png"],
    amenities: ["Private Beach", "Yacht Pier", "Lap Pool", "Tennis Court", "Home Gym", "Staff Quarters", "Wine Cellar", "Smart Home", "Tropical Garden", "BBQ Area"],
    featured: true,
  },
];

export const communities: Community[] = [
  {
    id: "1",
    name: "Palm Jumeirah",
    slug: "palm-jumeirah",
    description: "The world's most iconic man-made island, Palm Jumeirah represents the pinnacle of Dubai's luxury real estate. Home to some of the most exclusive villas, penthouses, and residences in the world, this palm-shaped archipelago offers unmatched waterfront living with private beaches, world-class dining, and breathtaking views of the Arabian Gulf.",
    heroImage: "/images/community-palm.png",
    highlights: ["Private Beaches", "World-Class Dining", "5-Star Hotels", "Marina & Yacht Clubs", "Nakheel Mall"],
    avgPrice: 38000000,
    totalProperties: 24,
    roi: 7.2,
    nearbyAmenities: [
      { name: "Dubai International Airport", type: "Airport", distance: "35 min" },
      { name: "Al Maktoum International", type: "Airport", distance: "45 min" },
      { name: "Atlantis The Royal", type: "Hotel & Dining", distance: "5 min" },
      { name: "Nakheel Mall", type: "Shopping", distance: "10 min" },
      { name: "Dubai Marina Yacht Club", type: "Leisure", distance: "15 min" },
    ],
    marketTrends: [
      { year: "2020", avgPrice: 22000000, roi: 4.1 },
      { year: "2021", avgPrice: 26000000, roi: 5.3 },
      { year: "2022", avgPrice: 31000000, roi: 6.1 },
      { year: "2023", avgPrice: 35000000, roi: 6.8 },
      { year: "2024", avgPrice: 38000000, roi: 7.2 },
      { year: "2025", avgPrice: 42000000, roi: 7.8 },
    ],
  },
  {
    id: "2",
    name: "Dubai Hills Estate",
    slug: "dubai-hills-estate",
    description: "A master-planned community by Emaar, Dubai Hills Estate is a verdant oasis in the heart of the city. Featuring an 18-hole championship golf course, 1.45 million sq ft of parks and open spaces, and proximity to both Downtown Dubai and Dubai Marina, it represents the perfect blend of urban convenience and suburban tranquility.",
    heroImage: "/images/community-hills.png",
    highlights: ["Championship Golf Course", "Dubai Hills Mall", "Central Park", "International Schools", "Medical Center"],
    avgPrice: 15000000,
    totalProperties: 42,
    roi: 8,
    nearbyAmenities: [
      { name: "Dubai International Airport", type: "Airport", distance: "25 min" },
      { name: "Dubai Hills Mall", type: "Shopping", distance: "5 min" },
      { name: "Dubai Hills Golf Club", type: "Golf", distance: "2 min" },
      { name: "King's College Hospital", type: "Medical", distance: "8 min" },
      { name: "GEMS Wellington Academy", type: "Education", distance: "10 min" },
    ],
    marketTrends: [
      { year: "2020", avgPrice: 8000000, roi: 5.2 },
      { year: "2021", avgPrice: 9500000, roi: 6.0 },
      { year: "2022", avgPrice: 11000000, roi: 7.1 },
      { year: "2023", avgPrice: 13000000, roi: 7.8 },
      { year: "2024", avgPrice: 15000000, roi: 8.5 },
      { year: "2025", avgPrice: 17000000, roi: 9.1 },
    ],
  },
];

export function formatPrice(price: number, currency: string = "AED"): string {
  if (price >= 1000000) {
    return `${currency} ${(price / 1000000).toFixed(1)}M`;
  }
  return `${currency} ${price.toLocaleString()}`;
}

export function formatPriceShort(price: number): string {
  if (price >= 1000000) {
    return `${(price / 1000000).toFixed(1)}M`;
  }
  return price.toLocaleString();
}
