const destinations = [
  {
    id: 1,
    slug: "cape-town",
    name: "Cape Town",
    country: "South Africa",
    region: "Africa",
    category: "Adventure",
    price: "$850",
    rating: "4.9",
    duration: "5–7 days",
    bestTime: "November – March",
    image: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85"
    ],
    description: "Discover the beauty of Cape Town, a remarkable destination surrounded by mountains, beaches and breathtaking scenery. Experience its vibrant culture, beautiful coastline and unforgettable adventures.",
    attractions: ["Table Mountain", "V&A Waterfront", "Cape Point", "Boulders Beach"],
    tips: ["Carry comfortable walking shoes.", "Book popular attractions in advance.", "Check the weather before outdoor activities."]
  },
  {
    id: 2,
    slug: "lagos",
    name: "Lagos",
    country: "Nigeria",
    region: "Africa",
    category: "City Escape",
    price: "$350",
    rating: "4.8",
    duration: "3–5 days",
    bestTime: "November – March",
    image: "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=85"
    ],
    description: "Experience Lagos, Nigeria's energetic coastal city. Enjoy beautiful beaches, exciting nightlife, art, entertainment and a rich cultural atmosphere.",
    attractions: ["Lekki Conservation Centre", "Nike Art Gallery", "Tarkwa Bay", "Elegushi Beach"],
    tips: ["Plan your journeys around traffic conditions.", "Use trusted transport services.", "Explore local food and cultural experiences."]
  },
  {
    id: 3,
    slug: "santorini",
    name: "Santorini",
    country: "Greece",
    region: "Europe",
    category: "Romantic",
    price: "$1,200",
    rating: "5.0",
    duration: "4–6 days",
    bestTime: "April – October",
    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85"
    ],
    description: "Santorini is famous for its whitewashed buildings, blue-domed churches, spectacular sunsets and beautiful views of the Aegean Sea.",
    attractions: ["Oia Village", "Red Beach", "Fira", "Akrotiri Archaeological Site"],
    tips: ["Reserve sunset restaurants early.", "Bring comfortable shoes for walking.", "Visit popular villages early in the day."]
  },
  {
    id: 4,
    slug: "dubai",
    name: "Dubai",
    country: "United Arab Emirates",
    region: "Asia",
    category: "Luxury",
    price: "$950",
    rating: "4.9",
    duration: "4–7 days",
    bestTime: "November – March",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1512632578888-169bbbc64f33?auto=format&fit=crop&w=1200&q=85"
    ],
    description: "Explore Dubai, a destination where modern architecture, desert adventures, luxury shopping and cultural experiences come together.",
    attractions: ["Burj Khalifa", "Dubai Marina", "Palm Jumeirah", "Dubai Desert Safari"],
    tips: ["Dress appropriately when visiting cultural sites.", "Book major attractions ahead of time.", "Stay hydrated during outdoor activities."]
  },
  {
    id: 5,
    slug: "obudu-mountain-resort",
    name: "Obudu Mountain Resort",
    country: "Nigeria",
    region: "Africa",
    category: "Nature",
    price: "$250",
    rating: "4.8",
    duration: "3–5 days",
    bestTime: "October – February",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=85"
    ],
    description: "Discover the mountain scenery and cool atmosphere of Obudu in Cross River State. It is a wonderful destination for nature lovers and travellers looking for a peaceful escape.",
    attractions: ["Mountain landscapes", "Nature trails", "Local villages", "Scenic viewpoints"],
    tips: ["Pack warm clothing.", "Check road and resort conditions before travelling.", "Arrange transport in advance."]
  },
  {
    id: 6,
    slug: "paris",
    name: "Paris",
    country: "France",
    region: "Europe",
    category: "Culture",
    price: "$1,400",
    rating: "4.9",
    duration: "4–7 days",
    bestTime: "April – June",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1508057198894-247b23fe5ade?auto=format&fit=crop&w=1200&q=85"
    ],
    description: "Discover the romance, art, fashion and history of Paris. Explore beautiful streets, world-famous museums and impressive architecture.",
    attractions: ["Eiffel Tower", "Louvre Museum", "Notre-Dame Cathedral", "Arc de Triomphe"],
    tips: ["Learn a few basic French phrases.", "Use public transport to explore the city.", "Reserve museum tickets in advance."]
  },
  {
    id: 7,
    slug: "zanzibar",
    name: "Zanzibar",
    country: "Tanzania",
    region: "Africa",
    category: "Beach",
    price: "$780",
    rating: "4.9",
    duration: "5–7 days",
    bestTime: "June – October",
    image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=85"
    ],
    description: "Escape to Zanzibar for beautiful beaches, turquoise waters, historic Stone Town and unforgettable island experiences.",
    attractions: ["Stone Town", "Nungwi Beach", "Prison Island", "Jozani Forest"],
    tips: ["Respect local customs and traditions.", "Carry sun protection.", "Check boat excursion conditions before departure."]
  },
  {
    id: 8,
    slug: "tokyo",
    name: "Tokyo",
    country: "Japan",
    region: "Asia",
    category: "City Adventure",
    price: "$1,500",
    rating: "4.9",
    duration: "5–8 days",
    bestTime: "March – May",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1513407030348-c983a97b98d8?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=85"
    ],
    description: "Experience Tokyo, where traditional Japanese culture meets futuristic technology, exciting food, shopping and extraordinary city life.",
    attractions: ["Shibuya Crossing", "Tokyo Tower", "Senso-ji Temple", "Shinjuku"],
    tips: ["Get a suitable public transport card.", "Carry some cash for smaller businesses.", "Respect local etiquette."]
  }
];

export default destinations;
