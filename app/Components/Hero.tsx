"use client";

import { motion } from "motion/react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";
import { ShieldCheck, ArrowRight, Flame, Wind, Tv } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

// ============================================================================
// VARIANTS D'ANIMATION (FADE-IN EN CASCADE)
// ============================================================================

const leftColumnVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.05,
    },
  },
};

const fadeUpVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

// ============================================================================
// ICÔNES SVG PERSONNALISÉES (CURRENTCOLOR POUR COULEURS & HOVER)
// ============================================================================

function CameraSvg({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 160 100"
      fill="none"
      className={className}
    >
      <rect x="4" y="42" width="8" height="54" rx="4" fill="currentColor" />
      <rect x="10" y="68" width="16" height="10" rx="2" fill="currentColor" />
      <path
        d="M10 48C22 48 20 18 38 18H44"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="32" cy="73" r="11" fill="currentColor" />
      <path d="M31 66L44 48L53 54L40 72Z" fill="currentColor" />
      <path
        d="M40 21L136 53L123 80L35 50C32 49 30 45 31 41L36 25C37 22 38 20 40 21Z"
        fill="currentColor"
      />
      <path
        d="M45 4L154 41C156 42 156 44 155 46L151 54L41 17L45 4Z"
        fill="currentColor"
      />
      <path d="M134 55L148 60L140 82L126 77Z" fill="currentColor" />
    </svg>
  );
}

function AlarmSvg({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 128 112"
      fill="none"
      className={className}
    >
      <line
        x1="64"
        y1="8"
        x2="64"
        y2="30"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <line
        x1="25"
        y1="26"
        x2="40"
        y2="41"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <line
        x1="103"
        y1="26"
        x2="88"
        y2="41"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <line
        x1="10"
        y1="66"
        x2="29"
        y2="66"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <line
        x1="99"
        y1="66"
        x2="118"
        y2="66"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        fill="currentColor"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M36 90V64C36 48.536 48.536 36 64 36C79.464 36 92 48.536 92 64V90H36ZM59 49C51.5 51.5 46 58.2 46 66V81C46 82.6569 47.3431 84 49 84C50.6569 84 52 82.6569 52 81V66C52 60.8 55.6 56.3 60.8 54.6C62.37 54.08 63.22 52.38 62.7 50.81C62.18 49.24 60.57 48.48 59 49Z"
      />
      <rect x="29" y="92" width="70" height="16" rx="4" fill="currentColor" />
    </svg>
  );
}

function AccessSvg({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 96 128"
      fill="none"
      className={className}
    >
      <path
        fill="currentColor"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M54 2H96V128H69V34L54 19V2ZM71 10H90V21H71V10Z"
      />
      <rect x="2" y="21" width="52" height="9" rx="4.5" fill="currentColor" />
      <rect x="52" y="34" width="9" height="50" rx="4.5" fill="currentColor" />
      <circle cx="56.5" cy="25.5" r="10.5" fill="currentColor" />
    </svg>
  );
}

function NetworkSvg({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 128 112"
      fill="none"
      className={className}
    >
      <rect
        x="42"
        y="8"
        width="44"
        height="28"
        rx="2"
        stroke="currentColor"
        strokeWidth="5"
      />
      <rect x="58" y="36" width="12" height="6" fill="currentColor" />
      <line
        x1="50"
        y1="42"
        x2="78"
        y2="42"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <line
        x1="64"
        y1="42"
        x2="64"
        y2="54"
        stroke="currentColor"
        strokeWidth="4"
      />
      <line
        x1="12"
        y1="54"
        x2="116"
        y2="54"
        stroke="currentColor"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <rect x="26" y="48" width="18" height="12" rx="1.5" fill="currentColor" />
      <rect x="84" y="48" width="18" height="12" rx="1.5" fill="currentColor" />
      <line
        x1="35"
        y1="60"
        x2="35"
        y2="70"
        stroke="currentColor"
        strokeWidth="4"
      />
      <line
        x1="93"
        y1="60"
        x2="93"
        y2="70"
        stroke="currentColor"
        strokeWidth="4"
      />
      <rect
        x="10"
        y="72"
        width="44"
        height="28"
        rx="2"
        stroke="currentColor"
        strokeWidth="5"
      />
      <rect x="26" y="100" width="12" height="6" fill="currentColor" />
      <line
        x1="18"
        y1="106"
        x2="46"
        y2="106"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <rect
        x="74"
        y="72"
        width="44"
        height="28"
        rx="2"
        stroke="currentColor"
        strokeWidth="5"
      />
      <rect x="90" y="100" width="12" height="6" fill="currentColor" />
      <line
        x1="82"
        y1="106"
        x2="110"
        y2="106"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function FingerprintSvg({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 128 128"
      fill="none"
      className={className}
    >
      <path
        d="M12 30V18C12 14.6863 14.6863 12 18 12H30"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M98 12H110C113.314 12 116 14.6863 116 18V30"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 98V110C12 113.314 14.6863 116 18 116H30"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M98 116H110C113.314 116 116 113.314 116 110V98"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line
        x1="8"
        y1="74"
        x2="120"
        y2="74"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M35 34C42 26 52 21 64 21C69 21 74 22 78 24"
        stroke="currentColor"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <path
        d="M27 52C28 38 43 32 64 32C85 32 99 45 100 62"
        stroke="currentColor"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <path
        d="M36 62C37 47 49 41 64 41C79 41 90 50 91 63"
        stroke="currentColor"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <path
        d="M46 63C47 54 54 49 64 49C74 49 81 55 82 63"
        stroke="currentColor"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <path
        d="M55 63C56 59 59 57 64 57C69 57 72 59 73 63"
        stroke="currentColor"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <path
        d="M32 85C35 97 48 106 64 106C70 106 76 105 81 102"
        stroke="currentColor"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <path
        d="M44 85C47 93 55 97 64 97C73 97 82 92 86 85"
        stroke="currentColor"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <path
        d="M56 85C58 88 61 89 65 89C70 89 74 87 76 85"
        stroke="currentColor"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

// ============================================================================
// LISTE DES 8 SERVICES (ICÔNES SVG + LUCIDE + COULEUR DÉDIÉE + HOVER)
// ============================================================================

const SIMPLE_SERVICES = [
  {
    id: "cctv",
    icon: CameraSvg,
    slug: "video-surveillance",
    label: "Vidéosurveillance",
    colorClass: "text-sky-600 hover:bg-sky-600",
  },
  {
    id: "intrusion",
    icon: AlarmSvg,
    slug: "systemes-anti-intrusion",
    label: "Anti-Intrusion",
    colorClass: "text-sky-600 hover:bg-sky-600",
  },
  {
    id: "fire",
    icon: Flame,
    slug: "detection-incendie",
    label: "Détection Incendie",
    colorClass: "text-rose-600 hover:bg-rose-600",
  },
  {
    id: "smoke",
    icon: Wind,
    slug: "desenfumage-et-asservissement",
    label: "Désenfumage",
    colorClass: "text-sky-600 hover:bg-sky-600",
  },
  {
    id: "access",
    icon: AccessSvg,
    slug: "controle-dacces",
    label: "Contrôle d'Accès",
    colorClass: "text-sky-600 hover:bg-sky-600",
  },
  {
    id: "network",
    icon: NetworkSvg,
    slug: "reseaux-informatiques",
    label: "Réseaux & Wi-Fi",
    colorClass: "text-sky-600 hover:bg-sky-600",
  },
  {
    id: "time",
    icon: FingerprintSvg,
    slug: "pointage-et-gestion-du-temps",
    label: "Empreinte Digitale",
    colorClass: "text-sky-600 hover:bg-sky-600",
  },
  {
    id: "tv",
    icon: Tv,
    slug: "distribution-tv-collective",
    label: "Distribution TV",
    colorClass: "text-sky-600 hover:bg-sky-600",
  },
];

// ============================================================================
// COMPOSANT HERO DOMTIC (THÈME SOMBRE + ICÔNES SIMPLES)
// ============================================================================

export function DomticHero() {
  return (
    <div className="bg-slate-900 text-white flex flex-col">
      {/* =================================================================== */}
      {/* HERO : FULL-BLEED BUILDINGS + OVERLAY NOIR DÉGRADÉ                  */}
      {/* =================================================================== */}
      <section className="relative min-h-[82vh] flex items-center overflow-hidden border-b border-white/10">
        {/* Image de fond : Immeubles modernes */}
        <Image
          src="/assets/hero4.jpg"
          alt="Immeubles modernes et infrastructures sécurisées par Domtic"
          className="absolute inset-0 w-full h-full object-cover object-center scale-105"
          width={1920}
          height={1080}
          preload
        />

        {/* Overlay noir dégradé */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/80 to-slate-950/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/40"
        />

        {/* Contenu principal */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Colonne Gauche : Texte & CTA (fade-in en cascade) */}
            <motion.div
              variants={leftColumnVariants}
              initial="hidden"
              animate="visible"
              className="lg:col-span-7 max-w-2xl space-y-6"
            >
              {/* Badge */}
              <motion.div
                variants={fadeUpVariants}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-slate-200 text-xs font-bold"
              >
                <ShieldCheck className="w-4 h-4 text-[#38bdf8]" />
                <span>Sécurité Électronique, Courant Faible &amp; Réseaux</span>
              </motion.div>

              {/* Titre principal */}
              <motion.h1
                variants={fadeUpVariants}
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1]"
              >
                Protégez et connectez vos espaces en{" "}
                <span className="text-primary">toute sérénité.</span>
              </motion.h1>

              {/* Description */}
              <motion.p
                variants={fadeUpVariants}
                className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl"
              >
                Vente, installation et maintenance de systèmes de
                vidéosurveillance, détection d’incendie, anti-intrusion,
                contrôle d’accès et infrastructures réseaux pour entreprises et
                particuliers.
              </motion.p>

              {/* Boutons d'action */}
              <motion.div
                variants={fadeUpVariants}
                className="flex flex-wrap items-center gap-3 pt-2"
              >
                <button
                  type="button"
                  className="px-6 py-3.5 rounded bg-primary hover:bg-[#00739B] text-white text-sm font-bold inline-flex items-center gap-2 shadow-lg transition-colors cursor-pointer"
                >
                  <span>Demander un devis gratuit</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <Link
                  href="/produits"
                  className={cn(
                    buttonVariants({ size: "xl", variant: "outline" }),
                    "px-6 py-3.5 rounded bg-white/10 hover:bg-white/20 text-white border border-white/20 backdrop-blur-md text-sm font-bold inline-flex items-center gap-2 transition-colors cursor-pointer",
                  )}
                >
                  <span>Voir nos Équipements</span>
                </Link>
              </motion.div>
            </motion.div>

            {/* Colonne Droite : Grille d'icônes des 8 services (bg blanc + couleur dédiée + titre au hover) */}
            <div className="lg:col-span-5 flex lg:justify-end">
              <div className="w-full max-w-md rounded-2xl bg-white/5 backdrop-blur-md border border-white/15 p-5 sm:p-6 shadow-2xl">
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                  {SIMPLE_SERVICES.map((service) => {
                    const Icon = service.icon;
                    return (
                      <Link
                        href={`/services/${service.slug}`}
                        prefetch={false}
                        key={service.id}
                        className={`group relative flex items-center justify-center aspect-square p-4 rounded-xl bg-white ${service.colorClass} hover:text-white shadow-md hover:shadow-xl transition-all duration-200 cursor-pointer`}
                      >
                        <Icon className="w-11 h-11 transition-transform duration-200 group-hover:scale-[109%]" />
                        <span className="pointer-events-none opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-200 absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-1 rounded-md bg-slate-900 text-white text-[11px] font-bold shadow-lg border border-white/15 z-20">
                          {service.label}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default DomticHero;
