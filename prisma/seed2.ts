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
  console.log("Seeding Domtic categories and products...");

  const categoriesData = [
    {
      name: "Alarmes - Intrusions",
      slug: "alarmes-intrusions",
      description:
        "Centrales sans fil, détecteurs, sirènes et contrôle d'accès.",
      active: true,
    },
    {
      name: "Vidéosurveillance",
      slug: "videosurveillance",
      description:
        "Caméras IP PoE 4K, dômes anti-vandalisme et enregistreurs NVR.",
      active: true,
    },
    {
      name: "Détection d'incendie",
      slug: "detection-incendie",
      description:
        "Centrales SSI adressables EN54, détecteurs optiques et BAES.",
      active: true,
    },
    {
      name: "Sécurité à domicile",
      slug: "securite-domicile",
      description: "Serrures connectées, visiophones Wi-Fi et domotique.",
      active: true,
    },
    {
      name: "Informatique & Réseaux",
      slug: "informatique-reseaux",
      description:
        "Bornes Wi-Fi 7, switchs PoE, serveurs NAS et baies de brassage.",
      active: true,
    },
  ];

  // Upsert des catégories pour éviter les doublons
  const categoryMap = new Map<string, string>();
  for (const cat of categoriesData) {
    const record = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {
        name: cat.name,
        description: cat.description,
        active: cat.active,
      },
      create: cat,
    });
    categoryMap.set(cat.slug, record.id);
  }

  const productsData = [
    {
      sku: "DOM-ALM-001",
      name: "Kit Alarme Sans Fil Ajax Hub 2 Plus (4G / Wi-Fi)",
      brand: "Ajax Systems",
      priceDzd: 68500,
      stock: 14,
      inStock: true,
      badge: "Best-seller",
      specs: [
        "Centrale + Détecteur photo + Contact + Télécommande",
        "Portée radio 2000m",
      ],
      images: [
        "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=800&q=80",
      ],
      categorySlug: "alarmes-intrusions",
    },
    {
      sku: "DOM-CAM-014",
      name: "Caméra IP Dôme 4K ColorVu PoE Audio Intégré",
      brand: "Hikvision",
      priceDzd: 19800,
      stock: 32,
      inStock: true,
      badge: "4K Ultra HD",
      specs: ["Vision nocturne couleur 24/7", "Protection IP67 & IK10"],
      images: [
        "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=800&q=80",
      ],
      categorySlug: "videosurveillance",
    },
    {
      sku: "DOM-NVR-008",
      name: "Enregistreur NVR 16 Canaux PoE 4K SMD Plus",
      brand: "Dahua",
      priceDzd: 44000,
      stock: 9,
      inStock: true,
      badge: null,
      specs: ["16 ports PoE intégrés", "2 baies SATA jusqu'à 20 To"],
      images: [
        "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80",
      ],
      categorySlug: "videosurveillance",
    },
    {
      sku: "DOM-INC-022",
      name: "Centrale Détection Incendie Adressable 2 Boucles EN54",
      brand: "Honeywell",
      priceDzd: 145000,
      stock: 4,
      inStock: true,
      badge: "Certifié EN54",
      specs: ["Jusqu'à 250 points adressables", "Écran LCD rétroéclairé"],
      images: [
        "https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&w=800&q=80",
      ],
      categorySlug: "detection-incendie",
    },
    {
      sku: "DOM-DOM-011",
      name: "Serrure Connectée Biométrique Empreinte, Code & NFC",
      brand: "Aqara",
      priceDzd: 36900,
      stock: 18,
      inStock: true,
      badge: "Nouveau",
      specs: ["Déverrouillage 0,3s", "Compatible Apple Home, Matter & Zigbee"],
      images: [
        "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=80",
      ],
      categorySlug: "securite-domicile",
    },
    {
      sku: "DOM-NET-041",
      name: "Borne Wi-Fi 7 Tri-Bande Professionnelle UniFi U7 Pro",
      brand: "Ubiquiti",
      priceDzd: 41500,
      stock: 11,
      inStock: true,
      badge: "Wi-Fi 7",
      specs: ["Débit jusqu'à 9,3 Gbit/s", "Alimentation PoE+ 2.5GbE"],
      images: [
        "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80",
      ],
      categorySlug: "informatique-reseaux",
    },
    {
      sku: "DOM-ALM-002",
      name: "Sirène Extérieure Sans Fil Ajax StreetSiren DoubleDeck",
      brand: "Ajax Systems",
      priceDzd: 21500,
      stock: 20,
      inStock: true,
      badge: null,
      specs: ["Puissance sonore 85 à 113 dB", "Cadre LED flash & IP54"],
      images: [
        "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=80",
      ],
      categorySlug: "alarmes-intrusions",
    },
    {
      sku: "DOM-ACC-019",
      name: "Terminal Contrôle d'Accès Reconnaissance Faciale & RFID",
      brand: "Hikvision",
      priceDzd: 32500,
      stock: 12,
      inStock: true,
      badge: "Pro",
      specs: ["Écran tactile 4,3 pouces", "Capacité 3 000 visages & cartes"],
      images: [
        "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80",
      ],
      categorySlug: "alarmes-intrusions",
    },
    {
      sku: "DOM-ALM-003",
      name: "Détecteur de Mouvement Extérieur Double Rideau Ajax",
      brand: "Ajax Systems",
      priceDzd: 28900,
      stock: 7,
      inStock: true,
      badge: "Extérieur",
      specs: [
        "Double capteur IR anti-masquage",
        "Immunité animaux domestiques",
      ],
      images: [
        "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=80",
      ],
      categorySlug: "alarmes-intrusions",
    },
    {
      sku: "DOM-CAM-015",
      name: "Caméra Motorisée PTZ 4K Zoom Optique 25x DarkFighter",
      brand: "Hikvision",
      priceDzd: 89000,
      stock: 3,
      inStock: true,
      badge: "PTZ 25x",
      specs: ["Suivi automatique intelligent IA", "Portée infrarouge 150m"],
      images: [
        "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=800&q=80",
      ],
      categorySlug: "videosurveillance",
    },
    {
      sku: "DOM-CAM-016",
      name: "Caméra Solaire 4G Autonome 2K Vision Nocturne Couleur",
      brand: "Dahua",
      priceDzd: 34500,
      stock: 15,
      inStock: true,
      badge: "Autonome 4G",
      specs: ["Panneau solaire intégré", "Détection PIR sans câblage"],
      images: [
        "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=800&q=80",
      ],
      categorySlug: "videosurveillance",
    },
    {
      sku: "DOM-INC-035",
      name: "Détecteur Optique de Fumée Adressable avec Socle",
      brand: "Honeywell",
      priceDzd: 6400,
      stock: 60,
      inStock: true,
      badge: null,
      specs: ["Chambre optique haute sensibilité", "LED d'alarme 360°"],
      images: [
        "https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&w=800&q=80",
      ],
      categorySlug: "detection-incendie",
    },
    {
      sku: "DOM-INC-036",
      name: "Déclencheur Manuel Incendie Rouge Adressable EN54",
      brand: "Honeywell",
      priceDzd: 4800,
      stock: 45,
      inStock: true,
      badge: null,
      specs: ["Membrane réarmable avec clé", "Indice de protection IP42"],
      images: [
        "https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&w=800&q=80",
      ],
      categorySlug: "detection-incendie",
    },
    {
      sku: "DOM-INC-037",
      name: "Bloc Autonome d'Éclairage de Sécurité BAES LED 45lm",
      brand: "Honeywell",
      priceDzd: 7900,
      stock: 25,
      inStock: true,
      badge: "Évacuation",
      specs: ["Autonomie 1 heure certifiée", "Autotest automatique intégré"],
      images: [
        "https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&w=800&q=80",
      ],
      categorySlug: "detection-incendie",
    },
    {
      sku: "DOM-DOM-012",
      name: "Sonnette Vidéo Connectée Wi-Fi 2K avec Carillon",
      brand: "Aqara",
      priceDzd: 24900,
      stock: 16,
      inStock: true,
      badge: "Populaire",
      specs: [
        "Grand angle 162° & audio bidirectionnel",
        "Reconnaissance faciale locale",
      ],
      images: [
        "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=80",
      ],
      categorySlug: "securite-domicile",
    },
    {
      sku: "DOM-DOM-013",
      name: "Kit Caméra Intérieure Pan-Tilt 360° & Hub Zigbee",
      brand: "Aqara",
      priceDzd: 14500,
      stock: 22,
      inStock: true,
      badge: null,
      specs: [
        "Suivi de mouvement 360° Full HD",
        "Mode confidentialité motorisé",
      ],
      images: [
        "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=800&q=80",
      ],
      categorySlug: "securite-domicile",
    },
    {
      sku: "DOM-NET-052",
      name: "Switch Administrable 24 Ports Gigabit PoE+ Rackable",
      brand: "TP-Link Omada",
      priceDzd: 59000,
      stock: 0,
      inStock: false,
      badge: null,
      specs: ["Budget PoE 250W", "4 slots SFP Gigabit"],
      images: [
        "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80",
      ],
      categorySlug: "informatique-reseaux",
    },
    {
      sku: "DOM-NET-053",
      name: "Passerelle Routeur VPN Multi-WAN Professionnelle",
      brand: "Ubiquiti",
      priceDzd: 38000,
      stock: 8,
      inStock: true,
      badge: "Pro",
      specs: ["Double WAN Gigabit failover", "Pare-feu IDS/IPS intégré"],
      images: [
        "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80",
      ],
      categorySlug: "informatique-reseaux",
    },
  ];

  // Upsert des produits liés à leur catégorie
  for (const prod of productsData) {
    const categoryId = categoryMap.get(prod.categorySlug);
    if (!categoryId) continue;

    await prisma.product.upsert({
      where: { sku: prod.sku },
      update: {
        name: prod.name,
        brand: prod.brand,
        priceDzd: prod.priceDzd,
        stock: prod.stock,
        inStock: prod.inStock,
        badge: prod.badge,
        specs: prod.specs,
        images: prod.images,
        categoryId,
      },
      create: {
        sku: prod.sku,
        name: prod.name,
        brand: prod.brand,
        priceDzd: prod.priceDzd,
        stock: prod.stock,
        inStock: prod.inStock,
        badge: prod.badge,
        specs: prod.specs,
        images: prod.images,
        categoryId,
      },
    });
  }

  console.log("Seed completed successfully!");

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

/*
main()
  .catch((e) => {
    console.error("Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
*/
