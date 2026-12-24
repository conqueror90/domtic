import "dotenv/config";
import { PrismaClient } from "../app/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { hashPassword } from "better-auth/crypto";
import { randomUUID } from "node:crypto";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

async function seedAdmin() {
  const name = process.env.ADMIN_NAME;
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  if (!name || !email || !password) {
    throw new Error("Missing admin environment variables.");
  }

  if (password.length < 12) {
    throw new Error("Admin password must be at least 12 characters.");
  }

  const normalizedEmail = email.toLowerCase().trim();

  // Create or retrieve the administrator
  const user = await prisma.user.upsert({
    where: { email: normalizedEmail },
    update: {},
    create: {
      id: randomUUID(),
      name,
      email: normalizedEmail,
      emailVerified: true,
    },
  });

  // Check whether a credential account already exists
  const existingAccount = await prisma.account.findFirst({
    where: {
      userId: user.id,
      providerId: "credential",
    },
  });

  if (!existingAccount) {
    const hashedPassword = await hashPassword(password);

    await prisma.account.create({
      data: {
        id: randomUUID(),
        accountId: user.id,
        providerId: "credential",
        userId: user.id,
        password: hashedPassword,
      },
    });
  }

  console.log("Admin account ready.");
  console.log("Admin ID:", user.id);
  console.log("Admin email:", user.email);
}

async function main() {
  console.log("Seeding Domtic categories, brands, and products...");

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

  const brandsData = [
    {
      name: "Ajax Systems",
      slug: "ajax-systems",
      description: "Systèmes d'alarme sans fil professionnels et domotique.",
      logoUrl: null,
      active: true,
    },
    {
      name: "Hikvision",
      slug: "hikvision",
      description: "Vidéosurveillance IP, caméras 4K et contrôle d'accès.",
      logoUrl: null,
      active: true,
    },
    {
      name: "Dahua",
      slug: "dahua",
      description: "Enregistreurs NVR, caméras solaires et solutions IA.",
      logoUrl: null,
      active: true,
    },
    {
      name: "Honeywell",
      slug: "honeywell",
      description: "Détection incendie adressable EN54 et éclairage BAES.",
      logoUrl: null,
      active: true,
    },
    {
      name: "Aqara",
      slug: "aqara",
      description:
        "Sécurité connectée, serrures biométriques et Zigbee/Matter.",
      logoUrl: null,
      active: true,
    },
    {
      name: "Ubiquiti",
      slug: "ubiquiti",
      description: "Bornes Wi-Fi 7 UniFi, passerelles VPN et réseaux pro.",
      logoUrl: null,
      active: true,
    },
    {
      name: "TP-Link Omada",
      slug: "tp-link-omada",
      description: "Switchs PoE+ administrables et infrastructure réseau.",
      logoUrl: null,
      active: true,
    },
  ];

  const brandMap = new Map<string, string>();
  for (const brand of brandsData) {
    const record = await prisma.brand.upsert({
      where: { slug: brand.slug },
      update: {
        name: brand.name,
        description: brand.description,
        logoUrl: brand.logoUrl,
        active: brand.active,
      },
      create: brand,
    });
    brandMap.set(brand.name, record.id);
  }

  const productsData = [
    {
      sku: "DOM-ALM-001",
      slug: "kit-alarme-sans-fil-ajax-hub-2-plus-4g-wi-fi-dom-alm-001",
      name: "Kit Alarme Sans Fil Ajax Hub 2 Plus (4G / Wi-Fi)",
      brandName: "Ajax Systems",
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
      slug: "camera-ip-dome-4k-colorvu-poe-audio-integre-dom-cam-014",
      name: "Caméra IP Dôme 4K ColorVu PoE Audio Intégré",
      brandName: "Hikvision",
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
      slug: "enregistreur-nvr-16-canaux-poe-4k-smd-plus-dom-nvr-008",
      name: "Enregistreur NVR 16 Canaux PoE 4K SMD Plus",
      brandName: "Dahua",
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
      slug: "centrale-detection-incendie-adressable-2-boucles-en54-dom-inc-022",
      name: "Centrale Détection Incendie Adressable 2 Boucles EN54",
      brandName: "Honeywell",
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
      slug: "serrure-connectee-biometrique-empreinte-code-nfc-dom-dom-011",
      name: "Serrure Connectée Biométrique Empreinte, Code & NFC",
      brandName: "Aqara",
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
      slug: "borne-wi-fi-7-tri-bande-professionnelle-unifi-u7-pro-dom-net-041",
      name: "Borne Wi-Fi 7 Tri-Bande Professionnelle UniFi U7 Pro",
      brandName: "Ubiquiti",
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
      slug: "sirene-exterieure-sans-fil-ajax-streetsiren-doubledeck-dom-alm-002",
      name: "Sirène Extérieure Sans Fil Ajax StreetSiren DoubleDeck",
      brandName: "Ajax Systems",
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
      slug: "terminal-controle-dacces-reconnaissance-faciale-rfid-dom-acc-019",
      name: "Terminal Contrôle d'Accès Reconnaissance Faciale & RFID",
      brandName: "Hikvision",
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
      slug: "detecteur-de-mouvement-exterieur-double-rideau-ajax-dom-alm-003",
      name: "Détecteur de Mouvement Extérieur Double Rideau Ajax",
      brandName: "Ajax Systems",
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
      slug: "camera-motorisee-ptz-4k-zoom-optique-25x-darkfighter-dom-cam-015",
      name: "Caméra Motorisée PTZ 4K Zoom Optique 25x DarkFighter",
      brandName: "Hikvision",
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
      slug: "camera-solaire-4g-autonome-2k-vision-nocturne-couleur-dom-cam-016",
      name: "Caméra Solaire 4G Autonome 2K Vision Nocturne Couleur",
      brandName: "Dahua",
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
      slug: "detecteur-optique-de-fumee-adressable-avec-socle-dom-inc-035",
      name: "Détecteur Optique de Fumée Adressable avec Socle",
      brandName: "Honeywell",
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
      slug: "declencheur-manuel-incendie-rouge-adressable-en54-dom-inc-036",
      name: "Déclencheur Manuel Incendie Rouge Adressable EN54",
      brandName: "Honeywell",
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
      slug: "bloc-autonome-declairage-de-securite-baes-led-45lm-dom-inc-037",
      name: "Bloc Autonome d'Éclairage de Sécurité BAES LED 45lm",
      brandName: "Honeywell",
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
      slug: "sonnette-video-connectee-wi-fi-2k-avec-carillon-dom-dom-012",
      name: "Sonnette Vidéo Connectée Wi-Fi 2K avec Carillon",
      brandName: "Aqara",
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
      slug: "kit-camera-interieure-pan-tilt-360-hub-zigbee-dom-dom-013",
      name: "Kit Caméra Intérieure Pan-Tilt 360° & Hub Zigbee",
      brandName: "Aqara",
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
      slug: "switch-administrable-24-ports-gigabit-poe-rackable-dom-net-052",
      name: "Switch Administrable 24 Ports Gigabit PoE+ Rackable",
      brandName: "TP-Link Omada",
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
      slug: "passerelle-routeur-vpn-multi-wan-professionnelle-dom-net-053",
      name: "Passerelle Routeur VPN Multi-WAN Professionnelle",
      brandName: "Ubiquiti",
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

  for (const prod of productsData) {
    const categoryId = categoryMap.get(prod.categorySlug);
    const brandId = brandMap.get(prod.brandName);
    if (!categoryId || !brandId) continue;

    await prisma.product.upsert({
      where: { sku: prod.sku },
      update: {
        name: prod.name,
        slug: prod.slug,
        brandId,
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
        slug: prod.slug,
        brandId,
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
