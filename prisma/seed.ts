import "dotenv/config";
import { PrismaClient } from "../app/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { auth } from "../lib/auth";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

async function seedAdmin() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  const name = process.env.ADMIN_NAME ?? "Domtic Admin";

  if (!email || !password) {
    throw new Error("ADMIN_EMAIL and ADMIN_PASSWORD are required.");
  }

  // Check whether the admin already exists
  let user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    // Create user through Better Auth
    await auth.api.signUpEmail({
      body: {
        name,
        email,
        password,
      },
    });

    user = await prisma.user.findUnique({
      where: { email },
    });
  }

  if (!user) {
    throw new Error("Failed to create admin user.");
  }

  console.log(`Admin account ready: ${email}`);
}

async function main() {
  console.log("Seeding Domtic database...");

  const categories = [
    {
      name: "Alarmes & Intrusion",
      slug: "alarmes-intrusion",
      description: "Systèmes d'alarme et solutions anti-intrusion.",
      order: 1,
    },
    {
      name: "Détection incendie",
      slug: "detection-incendie",
      description: "Équipements de détection et de prévention incendie.",
      order: 2,
    },
    {
      name: "Vidéosurveillance",
      slug: "videosurveillance",
      description: "Caméras de surveillance et systèmes d'enregistrement.",
      order: 3,
    },
    {
      name: "Sécurité à domicile",
      slug: "securite-domicile",
      description: "Solutions connectées pour protéger votre habitation.",
      order: 4,
    },
    {
      name: "Domotique",
      slug: "domotique",
      description: "Automatisation et contrôle intelligent de votre habitat.",
      order: 5,
    },
    {
      name: "Réseaux informatiques",
      slug: "reseaux-informatiques",
      description: "Équipements et solutions pour les infrastructures réseau.",
      order: 6,
    },
  ];

  const categoryIds = new Map<string, string>();

  for (const category of categories) {
    const result = await prisma.category.upsert({
      where: { slug: category.slug },
      update: category,
      create: category,
    });

    categoryIds.set(category.slug, result.id);
  }

  const products = [
    {
      name: "Centrale d'alarme",
      slug: "centrale-alarme",
      shortDescription: "Centrale de sécurité anti-intrusion.",
      description:
        "Solution de gestion et de contrôle de votre système d'alarme.",
      price: "0.00",
      stock: 0,
      images: ["/images/products/centrale-alarme.webp"],
      categorySlug: "alarmes-intrusion",
      featured: true,
    },
    {
      name: "Détecteur de mouvement",
      slug: "detecteur-mouvement",
      shortDescription: "Détecteur de mouvement pour système d'alarme.",
      description:
        "Détecteur destiné à la surveillance des espaces intérieurs.",
      price: "0.00",
      stock: 0,
      images: ["/images/products/detecteur-mouvement.webp"],
      categorySlug: "alarmes-intrusion",
      featured: true,
    },
    {
      name: "Détecteur de fumée",
      slug: "detecteur-fumee",
      shortDescription: "Détecteur de fumée pour la sécurité incendie.",
      description: "Équipement de détection de fumée.",
      price: "0.00",
      stock: 0,
      images: ["/images/products/detecteur-fumee.webp"],
      categorySlug: "detection-incendie",
      featured: false,
    },
    {
      name: "Caméra IP extérieure",
      slug: "camera-ip-exterieure",
      shortDescription: "Caméra IP pour surveillance extérieure.",
      description: "Solution de vidéosurveillance pour les espaces extérieurs.",
      price: "0.00",
      stock: 0,
      images: ["/images/products/camera-ip.webp"],
      categorySlug: "videosurveillance",
      featured: true,
    },
    {
      name: "Visiophone connecté",
      slug: "visiophone-connecte",
      shortDescription: "Visiophone pour contrôler les accès.",
      description: "Solution de contrôle d'accès et de communication vidéo.",
      price: "0.00",
      stock: 0,
      images: ["/images/products/visiophone.webp"],
      categorySlug: "securite-domicile",
      featured: false,
    },
    {
      name: "Interrupteur intelligent",
      slug: "interrupteur-intelligent",
      shortDescription: "Interrupteur connecté pour votre habitat.",
      description: "Équipement pour automatiser le contrôle de l'éclairage.",
      price: "0.00",
      stock: 0,
      images: ["/images/products/interrupteur-connecte.webp"],
      categorySlug: "domotique",
      featured: false,
    },
    {
      name: "Switch Ethernet",
      slug: "switch-ethernet",
      shortDescription: "Équipement de connexion réseau.",
      description: "Switch pour infrastructures informatiques.",
      price: "0.00",
      stock: 0,
      images: ["/images/products/switch-ethernet.webp"],
      categorySlug: "reseaux-informatiques",
      featured: false,
    },
  ];

  for (const product of products) {
    const { categorySlug, ...data } = product;
    const categoryId = categoryIds.get(categorySlug);

    if (!categoryId) {
      throw new Error(`Category not found: ${categorySlug}`);
    }

    await prisma.product.upsert({
      where: { slug: product.slug },
      update: { ...data, categoryId },
      create: { ...data, categoryId },
    });
  }

  console.log("Categories and products seeded successfully!");

  await seedAdmin();
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
