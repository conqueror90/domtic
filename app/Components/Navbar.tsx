"use client";

import React, { Suspense, useState, useEffect, useRef } from "react";
import {
  Layers,
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  type LucideIcon,
  Computer,
  Camera,
  ShieldAlert,
  Laptop,
  Monitor,
  Server,
  HardDrive,
  Printer,
  Wifi,
  Router,
  Network,
  Keyboard,
  Mouse,
  Cpu,
  BellRing,
  Radio,
  Siren,
  KeyRound,
  Fingerprint,
  ScanFace,
  DoorClosed,
  Flame,
  Eye,
  Video,
  Disc,
  Smartphone,
  Cctv,
  ShieldCheck,
  Aperture,
  Home,
  Lightbulb,
  Thermometer,
  Lock,
  AlertTriangle,
  Wind,
  Zap,
  Volume2,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";
import Container from "./Container";

// ============================================================================
// INTERFACES TYPESCRIPT
// ============================================================================

export interface MegaMenuLinkItem {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
}

export interface MegaMenuColumn {
  heading: string;
  items: MegaMenuLinkItem[];
}

export interface MegaMenuTab {
  id: string;
  label: string;
  sublabel: string;
  icon: LucideIcon;
  columns: MegaMenuColumn[];
}

export interface MegaMenuFooterLink {
  label: string;
  href: string;
  icon: LucideIcon;
}

export interface NavItem {
  id: string;
  label: string;
  href?: string;
  tabs?: MegaMenuTab[];
  footerLinks?: MegaMenuFooterLink[];
}

export interface NavbarProps {
  brandName?: string;
  navItems?: NavItem[];
  onNavigate?: (label: string, href?: string) => void;
}

// ============================================================================
// DONNÉES PAR DÉFAUT (Grille à 3 colonnes par onglet, #008BBB, Mode Clair)
// ============================================================================

const DEFAULT_NAV_ITEMS: NavItem[] = [
  {
    id: "accueil",
    label: "Accueil",
    href: "/",
  },
  {
    id: "produits",
    label: "Produits",
    href: "/produits",
    tabs: [
      {
        id: "alarms",
        label: "Alarmes - Intrusions",
        sublabel: "Détection, sirènes et contrôle d'accès",
        icon: ShieldAlert,
        columns: [
          {
            heading: "Centrales & Kits d'Alarme",
            items: [
              {
                title: "Kits Alarme Sans Fil",
                description: "Packs complets connectés pour maisons et locaux",
                href: "#kits-alarme",
                icon: ShieldCheck,
                badge: "Best-seller",
              },
              {
                title: "Centrales Hybrides & Filaire",
                description: "Systèmes multi-zones haute sécurité GSM/IP",
                href: "#centrales",
                icon: Radio,
              },
              {
                title: "Claviers & Télécommandes",
                description:
                  "Claviers tactiles, lecteurs de badges et télécommandes",
                href: "#claviers-alarme",
                icon: KeyRound,
              },
            ],
          },
          {
            heading: "Détecteurs & Sirènes",
            items: [
              {
                title: "Détecteurs de Mouvement",
                description:
                  "Capteurs infrarouges intérieurs/extérieurs immunité animaux",
                href: "#detecteurs-mouvement",
                icon: Eye,
              },
              {
                title: "Contacts d'Ouverture",
                description:
                  "Capteurs magnétiques et détecteurs de bris de glace",
                href: "#contacts-ouverture",
                icon: DoorClosed,
              },
              {
                title: "Sirènes Intérieures & Extérieures",
                description: "Alarmes sonores haute puissance avec flash LED",
                href: "#sirenes",
                icon: Siren,
              },
              {
                title: "Détecteurs Fumée & Gaz",
                description:
                  "Prévention incendie, monoxyde de carbone et inondation",
                href: "#detecteurs-fumee",
                icon: Flame,
              },
            ],
          },
          {
            heading: "Contrôle d'Accès",
            items: [
              {
                title: "Pointeuses & Biométrie",
                description:
                  "Terminaux d'empreintes digitales et reconnaissance faciale",
                href: "#biometrie",
                icon: Fingerprint,
                badge: "Pro",
              },
              {
                title: "Lecteurs RFID & Badges",
                description:
                  "Contrôle de portes par cartes et badges sans contact",
                href: "#rfid",
                icon: ScanFace,
              },
              {
                title: "Interphones & Visiophones",
                description:
                  "Platines de rue IP et moniteurs d'ouverture à distance",
                href: "#visiophones",
                icon: BellRing,
              },
            ],
          },
        ],
      },
      {
        id: "fire-detection",
        label: "Détection d'incendie",
        sublabel: "Centrales SSI, détecteurs et alarmes feu",
        icon: Flame,
        columns: [
          {
            heading: "Centrales & Équipements SSI",
            items: [
              {
                title: "Centrales Incendie Adressables",
                description:
                  "Supervision précise par zone et localisation exacte des alertes",
                href: "#centrales-adressables",
                icon: Server,
                badge: "Certifié EN54",
              },
              {
                title: "Centrales Conventionnelles",
                description:
                  "Solutions fiables pour commerces, bureaux et petits bâtiments",
                href: "#centrales-conventionnelles",
                icon: Radio,
              },
              {
                title: "Tableaux de Report & Alimentations",
                description:
                  "Répétiteurs d'exploitation et blocs d'alimentation secourus AES",
                href: "#tableaux-report",
                icon: Zap,
              },
            ],
          },
          {
            heading: "Détecteurs & Déclencheurs",
            items: [
              {
                title: "Détecteurs Optiques de Fumée",
                description:
                  "Détection précoce des fumées lentes et combustion couvante",
                href: "#detecteurs-optiques",
                icon: Wind,
              },
              {
                title: "Détecteurs Thermiques & Multicritères",
                description:
                  "Capteurs de hausse de température et fumée pour milieux exigeants",
                href: "#detecteurs-thermiques",
                icon: Thermometer,
              },
              {
                title: "Déclencheurs Manuels (DM)",
                description:
                  "Boîtiers bris de glace rouges pour évacuation immédiate",
                href: "#declencheurs-manuels",
                icon: AlertTriangle,
              },
            ],
          },
          {
            heading: "Signalisation & Évacuation",
            items: [
              {
                title: "Diffuseurs Sonores & Flashs",
                description:
                  "Sirènes incendie haute puissance avec flash lumineux intégré",
                href: "#diffuseurs-sonores",
                icon: Volume2,
              },
              {
                title: "Blocs Autonomes (BAES)",
                description:
                  "Éclairage de sécurité et balisage des issues de secours",
                href: "#baes",
                icon: Lightbulb,
              },
              {
                title: "Câbles Résistants au Feu",
                description:
                  "Câbles CR1-C1 sans halogène pour liaisons de sécurité incendie",
                href: "#cables-feu",
                icon: HardDrive,
              },
            ],
          },
        ],
      },
      {
        id: "home-security",
        label: "Sécurité à domicile",
        sublabel: "Maison connectée, serrures et domotique",
        icon: Home,
        columns: [
          {
            heading: "Accès & Entrée Connectée",
            items: [
              {
                title: "Serrures Connectées Intelligentes",
                description:
                  "Ouverture par empreinte, code PIN, badge ou smartphone",
                href: "#serrures-connectees",
                icon: Lock,
                badge: "Nouveau",
              },
              {
                title: "Sonnettes Vidéo Wi-Fi",
                description:
                  "Visiophones connectés avec détection de colis et audio bidirectionnel",
                href: "#sonnettes-video",
                icon: BellRing,
              },
              {
                title: "Motorisation & Contrôle Portail",
                description:
                  "Modules connectés pour portails battants, coulissants et garages",
                href: "#controle-portail",
                icon: KeyRound,
              },
            ],
          },
          {
            heading: "Surveillance & Prévention Habitat",
            items: [
              {
                title: "Caméras Intérieures & Babyphone",
                description:
                  "Caméras Wi-Fi discrètes avec mode vie privée et suivi intelligent",
                href: "#cameras-interieures",
                icon: Camera,
              },
              {
                title: "Capteurs Fuite d'Eau & CO",
                description:
                  "Alertes instantanées sur mobile en cas d'inondation ou gaz",
                href: "#capteurs-domestiques",
                icon: ShieldCheck,
              },
              {
                title: "Kits Alarme Appartement & Villa",
                description:
                  "Packs prêts à poser pilotables à distance sans abonnement",
                href: "#kits-villa",
                icon: ShieldAlert,
              },
            ],
          },
          {
            heading: "Domotique & Simulation de Présence",
            items: [
              {
                title: "Éclairage & Prises Intelligentes",
                description:
                  "Programmation horaire et simulation de présence pendant vos absences",
                href: "#eclairage-connecte",
                icon: Lightbulb,
              },
              {
                title: "Volets Roulants Connectés",
                description:
                  "Fermeture centralisée automatique à la tombée de la nuit",
                href: "#volets-connectes",
                icon: DoorClosed,
              },
              {
                title: "Box Domotique & Passerelles",
                description:
                  "Hub central Zigbee, Matter et Wi-Fi pour piloter toute la maison",
                href: "#box-domotique",
                icon: Wifi,
              },
            ],
          },
        ],
      },
      {
        id: "cs",
        label: "Informatique",
        sublabel: "Ordinateurs, réseaux et périphériques",
        icon: Computer,
        columns: [
          {
            heading: "Ordinateurs & Postes",
            items: [
              {
                title: "PC Portables",
                description:
                  "Ultrabooks professionnels, stations mobiles et gaming",
                href: "#pc-portables",
                icon: Laptop,
                badge: "Populaire",
              },
              {
                title: "PC de Bureau & All-in-One",
                description:
                  "Tours bureautiques, stations de travail et mini-PC",
                href: "#pc-bureau",
                icon: Computer,
              },
              {
                title: "Écrans & Moniteurs",
                description: "Écrans FHD, QHD, 4K et moniteurs incurvés",
                href: "#ecrans",
                icon: Monitor,
              },
              {
                title: "Composants & Stockage",
                description: "SSD NVMe, disques durs, RAM et cartes mères",
                href: "#composants",
                icon: Cpu,
              },
            ],
          },
          {
            heading: "Réseaux & Serveurs",
            items: [
              {
                title: "Routeurs & Bornes Wi-Fi",
                description: "Wi-Fi 6/7 Mesh, points d'accès et répéteurs",
                href: "#wifi",
                icon: Wifi,
                badge: "Wi-Fi 7",
              },
              {
                title: "Switchs & Baies Brassage",
                description: "Switchs PoE administrables, câbles et armoires",
                href: "#switchs",
                icon: Network,
              },
              {
                title: "Serveurs & Stockage NAS",
                description: "Serveurs rack, tours et solutions de sauvegarde",
                href: "#serveurs-nas",
                icon: Server,
              },
              {
                title: "Pare-feu & Sécurité Réseau",
                description: "Passerelles VPN et protection périmétrique",
                href: "#pare-feu",
                icon: Router,
              },
            ],
          },
          {
            heading: "Impression & Périphériques",
            items: [
              {
                title: "Imprimantes & Scanners",
                description:
                  "Laser monochrome/couleur, jet d'encre et multifonctions",
                href: "#imprimantes",
                icon: Printer,
              },
              {
                title: "Claviers, Souris & Audio",
                description: "Ensembles sans fil, casques et webcams HD",
                href: "#peripheriques",
                icon: Keyboard,
              },
              {
                title: "Disques Externes & Clés USB",
                description: "Stockage nomade haute vitesse et sauvegardes",
                href: "#stockage-externe",
                icon: HardDrive,
              },
              {
                title: "Onduleurs & Alimentation",
                description:
                  "Protection électrique UPS pour postes et serveurs",
                href: "#onduleurs",
                icon: Mouse,
              },
            ],
          },
        ],
      },
      {
        id: "vidSurveillance",
        label: "Vidéosurveillance",
        sublabel: "Caméras IP, enregistreurs NVR et supervision",
        icon: Camera,
        columns: [
          {
            heading: "Caméras de Surveillance",
            items: [
              {
                title: "Caméras IP PoE",
                description:
                  "Haute définition 4K, vision nocturne couleur et IA",
                href: "#cameras-ip",
                icon: Cctv,
                badge: "4K Ultra HD",
              },
              {
                title: "Caméras Dômes & Tourelles",
                description: "Anti-vandalisme IK10 pour intérieur et extérieur",
                href: "#cameras-domes",
                icon: Aperture,
              },
              {
                title: "Caméras Motorisées PTZ",
                description:
                  "Zoom optique puissant et suivi automatique à 360°",
                href: "#cameras-ptz",
                icon: Video,
              },
              {
                title: "Caméras Wi-Fi & Solaires",
                description: "Installation autonome sans câblage réseau",
                href: "#cameras-wifi",
                icon: Camera,
              },
            ],
          },
          {
            heading: "Enregistrement & Stockage",
            items: [
              {
                title: "Enregistreurs NVR & DVR",
                description:
                  "Enregistreurs 4, 8, 16 et 32 canaux avec PoE intégré",
                href: "#enregistreurs-nvr",
                icon: Server,
              },
              {
                title: "Disques Durs Surveillance",
                description: "Disques dédiés à l'enregistrement continu 24h/24",
                href: "#hdd-surveillance",
                icon: Disc,
              },
              {
                title: "Kits Vidéosurveillance Complets",
                description: "Packs prêts à installer caméras + NVR + câbles",
                href: "#kits-videosurveillance",
                icon: ShieldCheck,
              },
            ],
          },
          {
            heading: "Accessoires & Supervision",
            items: [
              {
                title: "Switchs PoE & Injecteurs",
                description:
                  "Alimentation longue portée jusqu'à 250m pour caméras",
                href: "#switchs-poe",
                icon: Network,
              },
              {
                title: "Câbles Coaxiaux, RJ45 & Boîtiers",
                description:
                  "Câblage extérieur, baluns et boîtes de jonction étanches",
                href: "#accessoires-video",
                icon: HardDrive,
              },
              {
                title: "Logiciels & Supervision Mobile",
                description: "Visualisation temps réel sur PC, iOS et Android",
                href: "#supervision-mobile",
                icon: Smartphone,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "services",
    label: "Services",
    href: "/services",
  },
  {
    id: "apropos",
    label: "À Propos",
    href: "/a-propos",
  },
  {
    id: "contact",
    label: "Contact",
    href: "/contact",
  },
];

// ============================================================================
// COMPOSANT PRINCIPAL : Navbar
// ============================================================================

function NavbarContent({
  brandName = "Domtic",
  navItems = DEFAULT_NAV_ITEMS,
  onNavigate,
}: NavbarProps) {
  const [activeNavId, setActiveNavId] = useState<string | null>(null);
  const [activeTabId, setActiveTabId] = useState<string | null>(null);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [expandedMobileNavId, setExpandedMobileNavId] = useState<string | null>(
    "produits",
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const headerRef = useRef<HTMLElement>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const pathname = usePathname();

  const isActive = (item: NavItem) => {
    if (item.id === "produits") {
      return pathname === "/produits" || pathname.startsWith("/produits/");
    }

    if (!item.href || item.href.startsWith("#")) return false;

    return pathname === item.href || pathname.startsWith(`${item.href}/`);
  };

  const activeNavItem =
    navItems.find((item) => item.id === activeNavId) || null;
  const activeTab =
    activeNavItem?.tabs?.find((tab) => tab.id === activeTabId) ||
    activeNavItem?.tabs?.[0] ||
    null;

  // Retour visuel lors de la navigation
  const handleSelectLink = (label: string, href?: string) => {
    setActiveNavId(null);
    setMobileDrawerOpen(false);
    if (onNavigate) {
      onNavigate(label, href);
    }
    setToastMessage(`Navigation vers ${label}`);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMessage(null), 2600);
  };

  // Click-only desktop trigger handler
  const handleDesktopTriggerClick = (item: NavItem) => {
    if (!item.tabs || item.tabs.length === 0) {
      handleSelectLink(item.label, item.href);
      return;
    }

    if (activeNavId === item.id) {
      setActiveNavId(null);
    } else {
      setActiveNavId(item.id);
      setActiveTabId(item.tabs[0].id);
    }
  };

  // Close menu on Escape key or click outside header
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveNavId(null);
        setMobileDrawerOpen(false);
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setActiveNavId(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="bg-white text-forbg-foreground flex flex-col">
      {/* =================================================================== */}
      {/* STICKY TOP NAVIGATION BAR (Light Mode Only, #008BBB Accent)         */}
      {/* =================================================================== */}
      <header
        ref={headerRef}
        className="fixed top-0 left-0 z-50 w-full bg-white/95 backdrop-blur-md shadow border-b border-slate-200"
      >
        <Container>
          <div className="flex items-center justify-between h-16">
            {/* Brand + Desktop Primary Nav */}
            <div className="flex items-center gap-8">
              <Link href={"/"}>
                <Image
                  src={"/assets/logo-domtic.png"}
                  alt={"Logo Domtic"}
                  width={474}
                  height={237}
                  className="h-16 w-auto"
                />
              </Link>

              {/* Déclencheurs de navigation bureau (Clic uniquement) */}
              <nav
                aria-label="Navigation principale"
                className="hidden lg:flex items-center gap-1"
              >
                {navItems.map((item) => {
                  const hasDropdown = Boolean(item.tabs?.length);
                  const isOpen = activeNavId === item.id;
                  const isCurrentPage = isActive(item);

                  const className = `px-3.5 py-2 rounded text-sm font-bold inline-flex items-center gap-1.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer ${
                    isOpen || isCurrentPage
                      ? "bg-primary/10 text-primary"
                      : "text-slate-700 hover:text-slate-950 hover:bg-slate-100"
                  }`;

                  return hasDropdown ? (
                    <button
                      key={item.id}
                      type="button"
                      aria-expanded={isOpen}
                      aria-haspopup="true"
                      onClick={() => handleDesktopTriggerClick(item)}
                      className={className}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          isOpen ? "rotate-180 text-primary" : "text-slate-400"
                        }`}
                      />
                    </button>
                  ) : (
                    <Link
                      key={item.id}
                      href={item.href ?? "/"}
                      onClick={() => setActiveNavId(null)}
                      aria-current={isCurrentPage ? "page" : undefined}
                      className={className}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Boutons d'action à droite (Bureau) */}
            <div className="hidden lg:flex items-center gap-3">
              <Link
                href="/produits"
                className={cn(
                  buttonVariants({ size: "lg", variant: "default" }),
                  "w-44",
                )}
                onClick={() => {
                  setActiveNavId(null);
                  setActiveTabId(null);
                }}
              >
                Catalogue Produits
              </Link>
              <button
                type="button"
                className="w-44 py-2.5 px-4 rounded border border-slate-300 bg-white font-semibold text-sm text-slate-800 hover:bg-slate-100 cursor-pointer"
              >
                Faire un devis
              </button>
            </div>

            {/* Bouton ouverture menu mobile */}
            <div className="flex lg:hidden items-center">
              <button
                type="button"
                aria-label="Ouvrir le menu de navigation"
                aria-expanded={mobileDrawerOpen}
                onClick={() => setMobileDrawerOpen(true)}
                className="p-2.5 rounded text-slate-700 hover:bg-slate-100 transition-colors"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </Container>

        {/* ================================================================= */}
        {/* PANNEAU MÉGA MENU À ONGLETS (BUREAU)                              */}
        {/* ================================================================= */}
        {activeNavItem && activeTab && (
          <div
            role="region"
            aria-label={`Méga menu ${activeNavItem.label}`}
            className="hidden lg:block absolute left-0 right-0 top-full bg-white border-b border-slate-200 shadow z-40"
          >
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-12 min-h-[400px]">
                {/* 1. RAIL D'ONGLETS VERTICAL À GAUCHE (3 Colonnes) */}
                <div
                  role="tablist"
                  aria-orientation="vertical"
                  className="col-span-3 bg-slate-50 border-r border-slate-200 p-4 flex flex-col justify-between"
                >
                  <div className="space-y-1">
                    <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Choisir une catégorie
                    </div>
                    {activeNavItem.tabs!.map((tab) => {
                      const TabIcon = tab.icon;
                      const isTabActive = tab.id === activeTab.id;

                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={isTabActive}
                          onClick={() => setActiveTabId(tab.id)}
                          className={`w-full text-left px-3.5 py-3 rounded flex items-center justify-between transition-all group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer ${
                            isTabActive
                              ? "bg-white shadow-sm ring-1 ring-primary/40 text-primary"
                              : "text-slate-700 hover:bg-white/70 hover:text-slate-950"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className={`p-2 rounded transition-colors ${
                                isTabActive
                                  ? "bg-primary text-white"
                                  : "bg-slate-200/70 text-slate-600 group-hover:text-forbg-foreground"
                              }`}
                            >
                              <TabIcon className="w-4 h-4" />
                            </div>
                            <div>
                              <div className="text-sm font-bold leading-tight">
                                {tab.label}
                              </div>
                              <div className="text-[11px] text-slate-500 mt-0.5">
                                {tab.sublabel}
                              </div>
                            </div>
                          </div>
                          <ChevronRight
                            className={`w-4 h-4 transition-transform ${
                              isTabActive
                                ? "translate-x-0.5 text-primary"
                                : "opacity-0 group-hover:opacity-100 text-slate-400"
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>

                  {/* 👇 ADDED HERE: Bouton "Voir tous les produits" */}
                  <div className="pt-4 mt-4 border-t border-slate-200">
                    <Link
                      href="/produits"
                      className="w-full py-2.5 px-4 rounded bg-[#008BBB] hover:bg-[#00739B] text-white text-xs font-bold inline-flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
                      onClick={() => {
                        setActiveNavId(null);
                        setActiveTabId(null);
                      }}
                    >
                      <span>Voir tous les produits</span>
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                {/* 2. CENTER 3-COLUMN ITEMS GRID (9 Columns, No Right Spotlight) */}
                <div
                  role="tabpanel"
                  className="col-span-9 grid grid-cols-3 gap-6 bg-white p-6"
                >
                  {activeTab.columns.map((column) => (
                    <div key={column.heading}>
                      <h4 className="text-xs font-bold uppercase tracking-wide text-slate-500 mb-3 px-2">
                        {column.heading}
                      </h4>
                      <div className="space-y-1">
                        {column.items.map((item) => {
                          const ItemIcon = item.icon;
                          return (
                            <a
                              key={item.title}
                              href={item.href}
                              onClick={(e) => {
                                e.preventDefault();
                                handleSelectLink(
                                  `${activeTab.label} → ${item.title}`,
                                  item.href,
                                );
                              }}
                              className="flex items-start gap-3 p-2.5 rounded hover:bg-slate-50 transition-colors group"
                            >
                              <div className="p-2 rounded bg-slate-100 text-slate-700 group-hover:bg-primary group-hover:text-white transition-colors mt-0.5 shrink-0">
                                <ItemIcon className="w-4 h-4" />
                              </div>
                              <div>
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span className="text-sm font-bold text-forbg-foreground group-hover:text-primary transition-colors">
                                    {item.title}
                                  </span>
                                  {/*item.badge && (
                                    <span className="px-1.5 py-0.5 text-[10px] font-bold rounded bg-primary/10 text-primary border border-primary/25">
                                      {item.badge}
                                    </span>
                                  )*/}
                                </div>
                                <p className="text-xs text-slate-500 mt-0.5 leading-snug">
                                  {item.description}
                                </p>
                              </div>
                            </a>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Backdrop Overlay when Mega Menu is open */}
      {activeNavItem && (
        <div
          aria-hidden="true"
          onClick={() => setActiveNavId(null)}
          className="hidden lg:block fixed inset-0 top-16 bg-foreground/15 backdrop-blur-[1px] z-30"
        />
      )}

      {/* =================================================================== */}
      {/* RESPONSIVE MOBILE DRAWER (Nested Accordions)                        */}
      {/* =================================================================== */}
      {mobileDrawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            aria-hidden="true"
            onClick={() => setMobileDrawerOpen(false)}
            className="fixed inset-0 bg-foreground/50 backdrop-blur-sm"
          />

          <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-white shadow-2xl flex flex-col border-l border-slate-200">
            <div className="flex items-center justify-between px-5 h-16 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <Link href={"/"}>
                  <Image
                    src={"/assets/logo-domtic.png"}
                    alt={"Logo Domtic"}
                    width={474}
                    height={237}
                    className="h-16 w-auto"
                    preload
                  />
                </Link>
              </div>
              <button
                type="button"
                aria-label="Fermer le menu mobile"
                onClick={() => setMobileDrawerOpen(false)}
                className="p-2 rounded text-slate-500 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-2">
              {navItems.map((item) => {
                const hasTabs = Boolean(item.tabs && item.tabs.length > 0);
                const isExpanded = expandedMobileNavId === item.id;

                if (!hasTabs) {
                  const currentPage = isActive(item);

                  return (
                    <Link
                      key={item.id}
                      href={item.href ?? "/"}
                      onClick={() => setMobileDrawerOpen(false)}
                      aria-current={currentPage ? "page" : undefined}
                      className={`block w-full text-left px-4 py-3 rounded font-bold text-sm transition-colors ${
                        currentPage
                          ? "bg-primary/10 text-primary"
                          : "text-slate-800 hover:bg-slate-100"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                }

                return (
                  <div
                    key={item.id}
                    className="border border-slate-200 rounded overflow-hidden bg-slate-50"
                  >
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setExpandedMobileNavId(isExpanded ? null : item.id)
                      }
                      className="w-full px-4 py-3.5 flex items-center justify-between font-bold text-sm text-forbg-foreground"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-500 transition-transform ${
                          isExpanded ? "rotate-180 text-primary" : ""
                        }`}
                      />
                    </button>

                    {isExpanded && (
                      <div className="px-3 pb-3 pt-2 space-y-3 border-t border-slate-200 bg-white">
                        {item.tabs!.map((tab) => (
                          <div
                            key={tab.id}
                            className="rounded border border-slate-200 p-3 bg-slate-50/60"
                          >
                            <div className="text-xs font-bold uppercase tracking-wider text-primary mb-2">
                              {tab.label}
                            </div>
                            <div className="space-y-1">
                              {tab.columns
                                .flatMap((col) => col.items)
                                .map((link) => (
                                  <button
                                    key={link.title}
                                    type="button"
                                    onClick={() =>
                                      handleSelectLink(
                                        `${tab.label} → ${link.title}`,
                                        link.href,
                                      )
                                    }
                                    className="block w-full text-left py-1.5 px-2 rounded text-xs font-bold text-slate-800 hover:bg-white hover:text-primary"
                                  >
                                    {link.title}
                                  </button>
                                ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="p-4 border-t border-slate-200 bg-slate-50 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleSelectLink("Connexion", "#signin")}
                className="w-full py-2.5 px-4 rounded border border-slate-300 bg-white font-semibold text-sm text-slate-800 hover:bg-slate-100"
              >
                Faire un devis
              </button>
              {/* <button
                type="button"
                onClick={() => handleSelectLink("Commencer", "#signup")}
                className="w-full py-2.5 px-4 rounded bg-primary hover:bg-primary font-bold text-sm text-white shadow-sm"
              >
                Commencer
              </button>*/}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function Navbar(props: NavbarProps) {
  return (
    <Suspense fallback={<div className="h-16" />}>
      <NavbarContent {...props} />
    </Suspense>
  );
}

export default Navbar;
