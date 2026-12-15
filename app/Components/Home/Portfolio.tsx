"use client";

import React, { useState } from "react";
import {
  Camera,
  ShieldAlert,
  Flame,
  Home,
  Computer,
  MapPin,
  ArrowUpRight,
  X,
  CheckCircle2,
  type LucideIcon,
} from "lucide-react";

// ============================================================================
// INTERFACES & DONNÉES DES RÉALISATIONS DOMTIC
// ============================================================================

export type PortfolioCategory =
  | "all"
  | "cctv"
  | "alarms"
  | "fire"
  | "smarthome"
  | "it";

export interface DomticProject {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, "all">;
  categoryLabel: string;
  location: string;
  clientType: string;
  summary: string;
  specs: string[];
  image: string;
}

const CATEGORIES: {
  id: PortfolioCategory;
  label: string;
  icon?: LucideIcon;
}[] = [
  { id: "all", label: "Toutes les réalisations" },
  { id: "cctv", label: "Vidéosurveillance", icon: Camera },
  { id: "alarms", label: "Alarmes & Accès", icon: ShieldAlert },
  { id: "fire", label: "Détection Incendie", icon: Flame },
  { id: "smarthome", label: "Domotique", icon: Home },
  { id: "it", label: "Informatique & Réseaux", icon: Computer },
];

const DOMTIC_PROJECTS: DomticProject[] = [
  {
    id: "entrepot-logistique-oran",
    title: "Vidéosurveillance 4K & Périmétrie Entrepôt",
    category: "cctv",
    categoryLabel: "Vidéosurveillance",
    location: "Zone Industrielle, Oran",
    clientType: "Entrepôt Logistique",
    summary:
      "Déploiement de 24 caméras IP PoE 4K avec vision nocturne couleur, 2 dômes PTZ motorisés et enregistreur NVR 32 canaux.",
    specs: [
      "24 caméras IP 4K anti-vandalisme IK10",
      "Enregistrement continu 60 jours sur NVR",
      "Supervision mobile temps réel pour la direction",
    ],
    image:
      "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "villa-connectee-canastel",
    title: "Villa Intelligente & Sécurité Complète",
    category: "smarthome",
    categoryLabel: "Domotique",
    location: "Canastel, Oran",
    clientType: "Résidence Privée",
    summary:
      "Automatisation complète des volets roulants, éclairage, portail motorisé, serrure biométrique et alarme connectée.",
    specs: [
      "Serrure connectée empreinte & code PIN",
      "Pilotage centralisé volets, portail et lumières",
      "Scénarios de simulation de présence",
    ],
    image:
      "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "clinique-ssi-en54",
    title: "Système de Sécurité Incendie Adressable",
    category: "fire",
    categoryLabel: "Détection Incendie",
    location: "Bir El Djir, Oran",
    clientType: "Établissement Médical",
    summary:
      "Installation d'une centrale incendie adressable certifiée EN54 avec 85 détecteurs optiques, déclencheurs manuels et BAES.",
    specs: [
      "Centrale SSI adressable multi-boucles",
      "85 détecteurs optiques de fumée & thermiques",
      "Signalisation sonore/flash et balisage BAES",
    ],
    image:
      "https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "siege-entreprise-acces",
    title: "Contrôle d'Accès Biométrique & Alarme",
    category: "alarms",
    categoryLabel: "Alarmes & Accès",
    location: "Centre-Ville, Oran",
    clientType: "Siège Social",
    summary:
      "Sécurisation des accès employés par pointeuses biométriques RFID, visiophones IP et centrale d'alarme hybride.",
    specs: [
      "6 terminaux biométriques & badges RFID",
      "Alarme anti-intrusion avec levée de doute",
      "Historique des accès centralisé sur PC",
    ],
    image:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "infrastructure-reseau-bureaux",
    title: "Architecture Réseau Wi-Fi 7 & Baie Serveur",
    category: "it",
    categoryLabel: "Informatique & Réseaux",
    location: "Es-Sénia, Oran",
    clientType: "Plateau de Bureaux",
    summary:
      "Câblage structuré Cat6A, baie de brassage 42U, switchs PoE administrables, bornes Wi-Fi 7 et serveur NAS sécurisé.",
    specs: [
      "Baie de brassage 42U & onduleur UPS",
      "Couverture Wi-Fi 7 haute densité sur 3 étages",
      "Pare-feu matériel VPN et sauvegarde NAS",
    ],
    image:
      "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "showroom-commercial-surveillance",
    title: "Pack Alarme & Vidéo Showroom Commercial",
    category: "cctv",
    categoryLabel: "Vidéosurveillance",
    location: "Akid Lotfi, Oran",
    clientType: "Commerce & Showroom",
    summary:
      "Protection de surface de vente avec caméras dômes discrètes, détecteurs bris de glace et sirène extérieure flash.",
    specs: [
      "12 caméras dômes HD grand angle",
      "Détecteurs d'ouverture et bris de vitrine",
      "Alertes instantanées sur smartphone",
    ],
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1000&q=80",
  },
];

// ============================================================================
// COMPOSANT PRINCIPAL : SECTION PORTFOLIO DOMTIC
// ============================================================================

export function PortfolioSection({
  onRequestSimilar,
}: {
  onRequestSimilar?: (projectTitle: string) => void;
}) {
  const [selectedCategory, setSelectedCategory] =
    useState<PortfolioCategory>("all");
  const [activeProject, setActiveProject] = useState<DomticProject | null>(
    null,
  );
  const [toast, setToast] = useState<string | null>(null);

  const filteredProjects =
    selectedCategory === "all"
      ? DOMTIC_PROJECTS
      : DOMTIC_PROJECTS.filter((p) => p.category === selectedCategory);

  const notify = (msg: string) => {
    if (onRequestSimilar) onRequestSimilar(msg);
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  return (
    <section
      id="realisations"
      className="py-16 lg:py-24 bg-white border-b border-slate-200 text-slate-900"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête de section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-2">
            <span className="inline-block px-3 py-1 rounded bg-[#008BBB]/10 text-[#008BBB] text-[11px] font-bold uppercase tracking-wider">
              Nos Réalisations
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Des installations concrètes sur le{" "}
              <span className="text-[#008BBB]">terrain</span>
            </h2>
          </div>

          <p className="text-xs text-slate-600 max-w-md">
            Découvrez quelques-uns de nos projets réalisés auprès des
            entreprises, commerces et particuliers.
          </p>
        </div>

        {/* Filtres par catégorie */}
        <div
          role="tablist"
          aria-label="Filtrer les réalisations"
          className="flex flex-wrap gap-2 mb-8"
        >
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#008BBB] text-white shadow-sm"
                    : "bg-slate-50 text-slate-700 border border-slate-200 hover:border-[#008BBB] hover:text-[#008BBB]"
                }`}
              >
                {Icon && <Icon className="w-4 h-4" />}
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Grille des projets */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              onClick={() => setActiveProject(project)}
              className="bg-white rounded border border-slate-200 hover:border-[#008BBB] overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between group cursor-pointer"
            >
              <div>
                {/* Visuel du projet */}
                <div className="relative h-52 overflow-hidden bg-slate-100">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span className="px-2.5 py-1 rounded bg-[#008BBB] text-white text-[11px] font-bold shadow-sm">
                      {project.categoryLabel}
                    </span>
                  </div>
                </div>

                {/* Contenu */}
                <div className="p-6">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 mb-2">
                    <MapPin className="w-3.5 h-3.5 text-[#008BBB]" />
                    <span>{project.location}</span>
                    <span>•</span>
                    <span>{project.clientType}</span>
                  </div>

                  <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-[#008BBB] transition-colors mb-2 leading-snug">
                    {project.title}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {project.summary}
                  </p>
                </div>
              </div>

              {/* Pied de carte */}
              <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-bold text-[#008BBB] inline-flex items-center gap-1">
                  <span>Voir les détails</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
                <span className="text-[11px] font-bold text-slate-400">
                  Installation Domtic
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Modale de détail d'une réalisation */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeProject.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            aria-hidden="true"
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
          />

          <div className="relative z-10 bg-white rounded border border-slate-200 max-w-2xl w-full overflow-hidden shadow-2xl">
            <div className="relative h-60 bg-slate-100">
              <img
                src={activeProject.image}
                alt={activeProject.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                aria-label="Fermer"
                onClick={() => setActiveProject(null)}
                className="absolute top-3 right-3 p-2 rounded bg-white/90 hover:bg-white text-slate-800 shadow-sm cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <span className="absolute bottom-3 left-4 px-3 py-1 rounded bg-[#008BBB] text-white text-xs font-bold">
                {activeProject.categoryLabel}
              </span>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500 mb-1">
                  <MapPin className="w-3.5 h-3.5 text-[#008BBB]" />
                  <span>
                    {activeProject.location} — {activeProject.clientType}
                  </span>
                </div>
                <h3 className="text-2xl font-extrabold text-slate-900">
                  {activeProject.title}
                </h3>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">
                {activeProject.summary}
              </p>

              <div className="space-y-2">
                <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                  Équipements installés
                </div>
                <div className="grid grid-cols-1 gap-2">
                  {activeProject.specs.map((spec) => (
                    <div
                      key={spec}
                      className="flex items-center gap-2.5 p-2.5 rounded bg-slate-50 border border-slate-200 text-xs font-bold text-slate-800"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#008BBB] shrink-0" />
                      <span>{spec}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex flex-wrap justify-end gap-3 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="px-4 py-2.5 rounded border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  Fermer
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const title = activeProject.title;
                    setActiveProject(null);
                    notify(`Demande de devis similaire : ${title}`);
                  }}
                  className="px-5 py-2.5 rounded bg-[#008BBB] hover:bg-[#00739B] text-white text-xs font-bold cursor-pointer"
                >
                  Demander une installation similaire
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Toast discret */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-4 py-2.5 rounded shadow-lg text-xs font-bold"
        >
          {toast}
        </div>
      )}
    </section>
  );
}

export default PortfolioSection;
