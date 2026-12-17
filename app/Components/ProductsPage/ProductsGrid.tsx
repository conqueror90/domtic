"use client";

import React, { useState, useMemo } from "react";
import {
  Search,
  SlidersHorizontal,
  X,
  Check,
  ShieldAlert,
  Camera,
  Flame,
  Home,
  Computer,
  ShoppingCart,
  FileText,
  RotateCcw,
  ChevronRight,
  Eye,
  CheckCircle2,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import Breadcrumbs from "../Layout/BreadCrumbs";
import PageHeading from "../Layout/PageHeading";
import Container from "../Container";

// ============================================================================
// INTERFACES & DONNÉES DU CATALOGUE DOMTIC
// ============================================================================

export type ProductCategoryId = "alarms" | "cctv" | "fire" | "smarthome" | "it";

export interface DomticProduct {
  id: string;
  sku: string;
  name: string;
  category: ProductCategoryId;
  categoryLabel: string;
  brand: string;
  priceDzd: number;
  inStock: boolean;
  badge?: string;
  specs: string[];
  image: string;
}

const CATEGORIES: {
  id: ProductCategoryId;
  label: string;
  icon: LucideIcon;
}[] = [
  { id: "alarms", label: "Alarmes - Intrusions", icon: ShieldAlert },
  { id: "cctv", label: "Vidéosurveillance", icon: Camera },
  { id: "fire", label: "Détection d'incendie", icon: Flame },
  { id: "smarthome", label: "Sécurité à domicile", icon: Home },
  { id: "it", label: "Informatique & Réseaux", icon: Computer },
];

const BRANDS = [
  "Ajax Systems",
  "Hikvision",
  "Dahua",
  "Honeywell",
  "Ubiquiti",
  "TP-Link Omada",
  "Aqara",
];

const PRODUCTS: DomticProduct[] = [
  {
    id: "ajax-hub2-kit",
    sku: "DOM-ALM-001",
    name: "Kit Alarme Sans Fil Ajax Hub 2 Plus (4G / Wi-Fi)",
    category: "alarms",
    categoryLabel: "Alarmes - Intrusions",
    brand: "Ajax Systems",
    priceDzd: 68500,
    inStock: true,
    badge: "Best-seller",
    specs: [
      "Centrale + Détecteur photo + Contact + Télécommande",
      "Portée radio 2000m",
    ],
    image:
      "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "hik-4k-colorvu",
    sku: "DOM-CAM-014",
    name: "Caméra IP Dôme 4K ColorVu PoE Audio Intégré",
    category: "cctv",
    categoryLabel: "Vidéosurveillance",
    brand: "Hikvision",
    priceDzd: 19800,
    inStock: true,
    badge: "4K Ultra HD",
    specs: ["Vision nocturne couleur 24/7", "Protection IP67 & IK10"],
    image:
      "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "dahua-nvr-16ch",
    sku: "DOM-NVR-008",
    name: "Enregistreur NVR 16 Canaux PoE 4K SMD Plus",
    category: "cctv",
    categoryLabel: "Vidéosurveillance",
    brand: "Dahua",
    priceDzd: 44000,
    inStock: true,
    specs: ["16 ports PoE intégrés", "2 baies SATA jusqu'à 20 To"],
    image:
      "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "honeywell-ssi-panel",
    sku: "DOM-INC-022",
    name: "Centrale Détection Incendie Adressable 2 Boucles EN54",
    category: "fire",
    categoryLabel: "Détection d'incendie",
    brand: "Honeywell",
    priceDzd: 145000,
    inStock: true,
    badge: "Certifié EN54",
    specs: ["Jusqu'à 250 points adressables", "Écran LCD rétroéclairé"],
    image:
      "https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "honeywell-optical-smoke",
    sku: "DOM-INC-035",
    name: "Détecteur Optique de Fumée Adressable avec Socle",
    category: "fire",
    categoryLabel: "Détection d'incendie",
    brand: "Honeywell",
    priceDzd: 6400,
    inStock: true,
    specs: ["Chambre optique haute sensibilité", "LED d'alarme 360°"],
    image:
      "https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "aqara-smart-lock-u100",
    sku: "DOM-DOM-011",
    name: "Serrure Connectée Biométrique Empreinte, Code & NFC",
    category: "smarthome",
    categoryLabel: "Sécurité à domicile",
    brand: "Aqara",
    priceDzd: 36900,
    inStock: true,
    badge: "Nouveau",
    specs: ["Déverrouillage 0,3s", "Compatible Apple Home, Matter & Zigbee"],
    image:
      "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "ubiquiti-u7-pro",
    sku: "DOM-NET-041",
    name: "Borne Wi-Fi 7 Tri-Bande Professionnelle UniFi U7 Pro",
    category: "it",
    categoryLabel: "Informatique & Réseaux",
    brand: "Ubiquiti",
    priceDzd: 41500,
    inStock: true,
    badge: "Wi-Fi 7",
    specs: ["Débit jusqu'à 9,3 Gbit/s", "Alimentation PoE+ 2.5GbE"],
    image:
      "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "omada-switch-24poe",
    sku: "DOM-NET-052",
    name: "Switch Administrable 24 Ports Gigabit PoE+ Rackable",
    category: "it",
    categoryLabel: "Informatique & Réseaux",
    brand: "TP-Link Omada",
    priceDzd: 59000,
    inStock: false,
    specs: ["Budget PoE 250W", "4 slots SFP Gigabit"],
    image:
      "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "hik-biometric-terminal",
    sku: "DOM-ACC-019",
    name: "Terminal Contrôle d'Accès Reconnaissance Faciale & RFID",
    category: "alarms",
    categoryLabel: "Alarmes - Intrusions",
    brand: "Hikvision",
    priceDzd: 32500,
    inStock: true,
    badge: "Pro",
    specs: ["Écran tactile 4,3 pouces", "Capacité 3 000 visages & cartes"],
    image:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80",
  },
];

const PRICE_RANGES = [
  { id: "all", label: "Tous les prix", min: 0, max: Infinity },
  { id: "under-25k", label: "Moins de 25 000 DA", min: 0, max: 25000 },
  { id: "25k-60k", label: "25 000 DA – 60 000 DA", min: 25000, max: 60000 },
  { id: "over-60k", label: "Plus de 60 000 DA", min: 60000, max: Infinity },
];

// ============================================================================
// COMPOSANT PRINCIPAL : PAGE CATALOGUE PRODUITS AVEC FILTRES À GAUCHE
// ============================================================================

export function ProductsGrid() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<
    ProductCategoryId[]
  >([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedPriceRange, setSelectedPriceRange] = useState<string>("all");
  const [onlyInStock, setOnlyInStock] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">(
    "featured",
  );
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [quoteList, setQuoteList] = useState<string[]>([]);
  const [quickViewProduct, setQuickViewProduct] =
    useState<DomticProduct | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  // Bascule catégorie
  const toggleCategory = (catId: ProductCategoryId) => {
    setSelectedCategories((prev) =>
      prev.includes(catId) ? prev.filter((c) => c !== catId) : [...prev, catId],
    );
  };

  // Bascule marque
  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand],
    );
  };

  // Réinitialiser tous les filtres
  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategories([]);
    setSelectedBrands([]);
    setSelectedPriceRange("all");
    setOnlyInStock(false);
    setSortBy("featured");
  };

  // Ajouter / retirer un produit de la sélection devis
  const toggleQuoteItem = (product: DomticProduct) => {
    setQuoteList((prev) => {
      const exists = prev.includes(product.id);
      if (exists) {
        notify(`Retiré du devis : ${product.name}`);
        return prev.filter((id) => id !== product.id);
      } else {
        notify(`Ajouté au devis : ${product.name}`);
        return [...prev, product.id];
      }
    });
  };

  // Filtrage + Tri mémorisé
  const filteredProducts = useMemo(() => {
    const range =
      PRICE_RANGES.find((r) => r.id === selectedPriceRange) || PRICE_RANGES[0];

    const list = PRODUCTS.filter((product) => {
      if (
        searchQuery.trim() &&
        !product.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !product.sku.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !product.brand.toLowerCase().includes(searchQuery.toLowerCase())
      ) {
        return false;
      }

      if (
        selectedCategories.length > 0 &&
        !selectedCategories.includes(product.category)
      ) {
        return false;
      }

      if (
        selectedBrands.length > 0 &&
        !selectedBrands.includes(product.brand)
      ) {
        return false;
      }

      if (product.priceDzd < range.min || product.priceDzd > range.max) {
        return false;
      }

      if (onlyInStock && !product.inStock) {
        return false;
      }

      return true;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.priceDzd - b.priceDzd);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.priceDzd - a.priceDzd);
    }
    return list;
  }, [
    searchQuery,
    selectedCategories,
    selectedBrands,
    selectedPriceRange,
    onlyInStock,
    sortBy,
  ]);

  const activeFiltersCount =
    selectedCategories.length +
    selectedBrands.length +
    (selectedPriceRange !== "all" ? 1 : 0) +
    (onlyInStock ? 1 : 0);

  // Contenu réutilisable de la barre latérale de filtres
  const renderFiltersSidebar = () => (
    <div className="space-y-6">
      {/* En-tête filtres + Reset */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-200">
        <span className="text-sm font-extrabold text-foreground uppercase tracking-wider">
          Filtres {activeFiltersCount > 0 && `(${activeFiltersCount})`}
        </span>
        {activeFiltersCount > 0 && (
          <button
            type="button"
            onClick={resetFilters}
            className="text-xs font-bold text-primary hover:underline inline-flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Réinitialiser</span>
          </button>
        )}
      </div>

      {/* 1. Catégories */}
      <div>
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-3">
          Catégories
        </h3>
        <div className="space-y-1.5">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const checked = selectedCategories.includes(cat.id);
            const count = PRODUCTS.filter((p) => p.category === cat.id).length;
            return (
              <label
                key={cat.id}
                className={`flex items-center justify-between p-2.5 rounded border cursor-pointer transition-colors ${
                  checked
                    ? "bg-primary/10 border-primary text-primary"
                    : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleCategory(cat.id)}
                    className="sr-only"
                  />
                  <span
                    className={`w-4 h-4 rounded flex items-center justify-center border ${
                      checked
                        ? "bg-primary border-primary text-white"
                        : "border-slate-300 bg-white"
                    }`}
                  >
                    {checked && <Check className="w-3 h-3" />}
                  </span>
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="text-xs font-bold">{cat.label}</span>
                </div>
                <span className="text-[11px] font-bold text-slate-400">
                  {count}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* 2. Marques */}
      <div className="pt-4 border-t border-slate-200">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-3">
          Marques
        </h3>
        <div className="space-y-2">
          {BRANDS.map((brand) => {
            const checked = selectedBrands.includes(brand);
            return (
              <label
                key={brand}
                className="flex items-center gap-2.5 cursor-pointer group"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleBrand(brand)}
                  className="sr-only"
                />
                <span
                  className={`w-4 h-4 rounded flex items-center justify-center border transition-colors ${
                    checked
                      ? "bg-primary border-primary text-white"
                      : "border-slate-300 bg-white group-hover:border-primary"
                  }`}
                >
                  {checked && <Check className="w-3 h-3" />}
                </span>
                <span
                  className={`text-xs font-bold ${
                    checked
                      ? "text-primary"
                      : "text-slate-700 group-hover:text-slate-950"
                  }`}
                >
                  {brand}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* 3. Budget / Fourchette de prix */}
      <div className="pt-4 border-t border-slate-200">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-3">
          Fourchette de prix
        </h3>
        <div className="space-y-2">
          {PRICE_RANGES.map((range) => {
            const active = selectedPriceRange === range.id;
            return (
              <label
                key={range.id}
                className="flex items-center gap-2.5 cursor-pointer"
              >
                <input
                  type="radio"
                  name="price-range"
                  checked={active}
                  onChange={() => setSelectedPriceRange(range.id)}
                  className="sr-only"
                />
                <span
                  className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                    active ? "border-primary" : "border-slate-300"
                  }`}
                >
                  {active && (
                    <span className="w-2 h-2 rounded-full bg-primary" />
                  )}
                </span>
                <span
                  className={`text-xs font-bold ${
                    active ? "text-primary" : "text-slate-700"
                  }`}
                >
                  {range.label}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* 4. Disponibilité */}
      <div className="pt-4 border-t border-slate-200">
        <label className="flex items-center justify-between cursor-pointer">
          <span className="text-xs font-extrabold text-slate-800">
            En stock uniquement
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={onlyInStock}
            onClick={() => setOnlyInStock(!onlyInStock)}
            className={`w-10 h-5 rounded-full transition-colors p-0.5 cursor-pointer ${
              onlyInStock ? "bg-primary" : "bg-slate-300"
            }`}
          >
            <span
              className={`block w-4 h-4 rounded-full bg-white transition-transform ${
                onlyInStock ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
        </label>
      </div>
    </div>
  );

  return (
    <div className="">
      {/* En-tête de la page Catalogue */}

      {/* Corps principal : Sidebar Filtres à Gauche + Grille Produits à Droite */}
      <Container className="py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* COLONNE GAUCHE : FILTRES BUREAU (3 Colonnes) */}
          <aside
            aria-label="Filtres produits"
            className="hidden lg:block lg:col-span-3 bg-white rounded border border-slate-200 p-5 sticky top-20 shadow-sm"
          >
            {renderFiltersSidebar()}
          </aside>

          {/* COLONNE DROITE : BARRE RECHERCHE / TRI + LISTE PRODUITS (9 Colonnes) */}
          <main className="lg:col-span-9 space-y-6">
            {/* Barre supérieure de recherche et tri */}
            <div className="bg-white rounded border border-slate-200 p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 shadow-sm">
              {/* Champ de recherche */}
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Rechercher un produit, une marque ou une référence..."
                  className="w-full pl-10 pr-4 py-2 rounded border border-slate-300 text-sm focus:outline-none focus:border-primary"
                />
              </div>

              <div className="flex items-center gap-2">
                {/* Bouton Filtres Mobile */}
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(true)}
                  className="lg:hidden px-3.5 py-2 rounded border border-slate-300 bg-slate-50 text-xs font-bold text-slate-800 inline-flex items-center gap-1.5"
                >
                  <SlidersHorizontal className="w-4 h-4 text-primary" />
                  <span>
                    Filtres{" "}
                    {activeFiltersCount > 0 ? `(${activeFiltersCount})` : ""}
                  </span>
                </button>

                {/* Sélecteur de tri */}
                <select
                  aria-label="Trier les produits"
                  value={sortBy}
                  onChange={(e) =>
                    setSortBy(
                      e.target.value as "featured" | "price-asc" | "price-desc",
                    )
                  }
                  className="px-3 py-2 rounded border border-slate-300 bg-white text-xs sm:text-sm font-bold text-slate-700 focus:outline-none focus:border-primary"
                >
                  <option value="featured">Trier : Pertinence</option>
                  <option value="price-asc">Prix : Croissant</option>
                  <option value="price-desc">Prix : Décroissant</option>
                </select>
              </div>
            </div>

            {/* Résumé des résultats */}
            <div className="flex items-center justify-between text-xs font-bold text-slate-500">
              <span>
                {filteredProducts.length} produit
                {filteredProducts.length > 1 ? "s" : ""} affiché
                {filteredProducts.length > 1 ? "s" : ""}
              </span>
              {activeFiltersCount > 0 && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-primary hover:underline cursor-pointer"
                >
                  Effacer les filtres actifs
                </button>
              )}
            </div>

            {/* Grille des produits */}
            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded border border-slate-200 p-12 text-center space-y-3">
                <p className="text-base font-extrabold text-foreground">
                  Aucun produit ne correspond à vos critères.
                </p>
                <p className="text-xs text-slate-500">
                  Essayez de modifier vos filtres ou de réinitialiser votre
                  recherche.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-4 py-2 rounded bg-primary text-white text-xs font-bold cursor-pointer"
                >
                  Réinitialiser les filtres
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {filteredProducts.map((product) => {
                  const isInQuote = quoteList.includes(product.id);
                  return (
                    <article
                      key={product.id}
                      className="bg-white rounded border border-slate-200 overflow-hidden shadow-sm flex flex-col justify-between group"
                    >
                      <div>
                        {/* Image produit */}
                        <div className="relative h-48 bg-slate-100 overflow-hidden">
                          <Link href={"/"}>
                            <Image
                              src={product.image}
                              alt={product.name}
                              className="w-full h-full object-cover transition-transform duration-300"
                              width={800}
                              height={600}
                            />
                          </Link>

                          {product.badge && (
                            <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded bg-primary text-white text-[10px] font-extrabold uppercase tracking-wider">
                              {product.badge}
                            </span>
                          )}
                          <button
                            type="button"
                            aria-label="Aperçu rapide"
                            onClick={() => setQuickViewProduct(product)}
                            className="absolute top-3 right-3 p-2 rounded bg-white/90 hover:bg-white text-slate-700 hover:text-primary shadow-sm transition-colors cursor-pointer"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Détails produit */}
                        <div className="p-5 space-y-2.5">
                          <div className="flex items-center justify-between text-[11px] font-bold">
                            <Link href={"/"}>
                              <span className="text-primary">
                                {product.brand}
                              </span>
                            </Link>

                            {/*<span className="text-slate-400">
                              Réf. {product.sku}
                            </span>*/}
                          </div>

                          <Link href={"/"}>
                            <h2 className="text-sm font-extrabold text-foreground leading-snug line-clamp-2 hover:text-primary transition-colors">
                              {product.name}
                            </h2>
                          </Link>

                          <ul className="space-y-1 pt-1">
                            {product.specs.map((spec) => (
                              <li
                                key={spec}
                                className="text-[11px] text-slate-500 flex items-center gap-1.5"
                              >
                                <span className="w-1 h-1 rounded-full bg-primary" />
                                <span className="truncate">{spec}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Prix + Bouton d'action */}
                      <div className="p-5 pt-3 border-t border-slate-100 space-y-3">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-lg font-extrabold text-foreground">
                              {product.priceDzd.toLocaleString("fr-DZ")}{" "}
                              <span className="text-xs font-bold text-slate-500">
                                DA
                              </span>
                            </div>
                          </div>
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              product.inStock
                                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                : "bg-amber-50 text-amber-700 border border-amber-200"
                            }`}
                          >
                            {product.inStock ? "En stock" : "Sur commande"}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleQuoteItem(product)}
                          className={`w-full py-2.5 px-3 rounded text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                            isInQuote
                              ? "bg-fortext-foreground text-white"
                              : "bg-primary hover:bg-[#00739B] text-white"
                          }`}
                        >
                          <ShoppingCart className="w-3.5 h-3.5" />
                          <span>
                            {isInQuote
                              ? "Ajouté au devis ✓"
                              : "Ajouter au devis"}
                          </span>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </main>
        </div>
      </Container>

      {/* Tiroir Filtres Mobile */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            aria-hidden="true"
            onClick={() => setMobileFiltersOpen(false)}
            className="fixed inset-0 bg-fortext-foreground/50 backdrop-blur-sm"
          />
          <div className="fixed inset-y-0 left-0 w-full max-w-xs bg-white p-5 overflow-y-auto shadow-2xl border-r border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <span className="font-extrabold text-base text-foreground">
                Filtrer le catalogue
              </span>
              <button
                type="button"
                aria-label="Fermer les filtres"
                onClick={() => setMobileFiltersOpen(false)}
                className="p-2 rounded text-slate-500 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {renderFiltersSidebar()}
          </div>
        </div>
      )}

      {/* Modale Aperçu Rapide Produit */}
      {quickViewProduct && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            aria-hidden="true"
            onClick={() => setQuickViewProduct(null)}
            className="fixed inset-0 bg-fortext-foreground/60 backdrop-blur-sm"
          />
          <div className="relative z-10 bg-white rounded border border-slate-200 max-w-lg w-full overflow-hidden shadow-2xl">
            <div className="relative h-56 bg-slate-100">
              <img
                src={quickViewProduct.image}
                alt={quickViewProduct.name}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                aria-label="Fermer"
                onClick={() => setQuickViewProduct(null)}
                className="absolute top-3 right-3 p-2 rounded bg-white/90 text-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-primary">
                  {quickViewProduct.brand} • {quickViewProduct.categoryLabel}
                </span>
                <span className="text-slate-400">
                  Réf. {quickViewProduct.sku}
                </span>
              </div>
              <h3 className="text-xl font-extrabold text-foreground">
                {quickViewProduct.name}
              </h3>
              <div className="space-y-1.5">
                {quickViewProduct.specs.map((spec) => (
                  <div
                    key={spec}
                    className="flex items-center gap-2 text-xs font-bold text-slate-700"
                  >
                    <CheckCircle2 className="w-4 h-4 text-primary" />
                    <span>{spec}</span>
                  </div>
                ))}
              </div>
              <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
                <div className="text-xl font-extrabold text-foreground">
                  {quickViewProduct.priceDzd.toLocaleString("fr-DZ")} DA
                </div>
                <button
                  type="button"
                  onClick={() => {
                    toggleQuoteItem(quickViewProduct);
                    setQuickViewProduct(null);
                  }}
                  className="px-5 py-2.5 rounded bg-primary hover:bg-[#00739B] text-white text-xs font-bold cursor-pointer"
                >
                  Ajouter au devis
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Toast de feedback */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 bg-fortext-foreground text-white px-4 py-2.5 rounded shadow-lg text-xs font-bold"
        >
          {toast}
        </div>
      )}
    </div>
  );
}

export default ProductsGrid;
