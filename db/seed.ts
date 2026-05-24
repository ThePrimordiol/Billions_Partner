import { getDb } from "../api/queries/connection";
import { serviceCategories } from "./schema";

const categories = [
  {
    name: "Electrical Services",
    slug: "electrical",
    description:
      "Expert electrical repairs, installations, and maintenance for homes and businesses across Nigeria. From wiring to troubleshooting, our certified electricians handle it all.",
    image: "/images/electrical.jpg",
    icon: "Zap",
    basePrice: "5000.00",
  },
  {
    name: "Plumbing Services",
    slug: "plumbing",
    description:
      "Professional plumbing solutions including pipe repairs, leak detection, bathroom installations, and drainage services. Available nationwide across Nigeria.",
    image: "/images/plumbing.jpg",
    icon: "Droplets",
    basePrice: "4000.00",
  },
  {
    name: "AC Repairs",
    slug: "ac-repairs",
    description:
      "Air conditioning installation, servicing, and repairs. Keep your space cool and comfortable with our expert HVAC technicians available throughout Nigeria.",
    image: "/images/ac-repair.jpg",
    icon: "Wind",
    basePrice: "6000.00",
  },
  {
    name: "Painting Services",
    slug: "painting",
    description:
      "Interior and exterior painting services for residential and commercial properties. Transform your space with our skilled painters using premium quality paints.",
    image: "/images/painting.jpg",
    icon: "Paintbrush",
    basePrice: "15000.00",
  },
  {
    name: "Cleaning Services",
    slug: "cleaning",
    description:
      "Deep cleaning, regular maintenance cleaning, post-construction cleaning, and specialized cleaning services. Making homes and offices spotless across Nigeria.",
    image: "/images/cleaning.jpg",
    icon: "Sparkles",
    basePrice: "8000.00",
  },
];

async function seed() {
  const db = getDb();
  console.log("Seeding service categories...");

  for (const cat of categories) {
    await db
      .insert(serviceCategories)
      .values(cat)
      .onDuplicateKeyUpdate({
        set: {
          name: cat.name,
          description: cat.description,
          image: cat.image,
          icon: cat.icon,
          basePrice: cat.basePrice,
        },
      });
  }

  console.log("Seeded successfully!");
}

seed().catch(console.error);
