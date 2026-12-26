"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import {
  ShieldCheck,
  CheckCircle2,
  Truck,
  Wrench,
  FileText,
  Phone,
  Plus,
  Minus,
  Layers,
  Cpu,
  Box,
  HelpCircle,
} from "lucide-react";
import Image from "next/image";
import Container from "../Container";

// ============================================================================
// INTERFACES TYPESCRIPT (ALIGNÉES AVEC PRISMA)
// ============================================================================

export interface ProductDetailData {
  id: string;
  sku: string;
  brand: string;
  name: string;
  slug: string;
  priceDzd: number;
  stock?: number;
  inStock: boolean;
  badge?: string | null;
  specs: string[];
  images: string[];
  category?: {
    id: string;
    name: string;
    slug: string;
  } | null;
}

export interface ProductDetailPageProps {
  product?: ProductDetailData;
}

// ============================================================================
// DONNÉES DE DÉMONSTRATION PAR DÉFAUT (FALLBACK PREVIEW)
// ============================================================================

const DEFAULT_PRODUCT: ProductDetailData = {
  id: "ajax-hub2-kit",
  sku: "DOM-ALM-001",
  brand: "Ajax Systems",
  name: "Kit Alarme Sans Fil Ajax Hub 2 Plus (4G / Wi-Fi)",
  badge: "Populaire",
  priceDzd: 68500,
  stock: 14,
  inStock: true,
  specs: [
    "Centrale + Détecteur photo + Contact + Télécommande",
    "Portée radio Jeweller jusqu'à 2 000 m en champ libre",
    "Alertes instantanées et photos en 9 secondes sur mobile",
    "Batterie de secours intégrée (autonomie jusqu'à 15h)",
  ],
  images: [
    "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1000&q=80",
  ],
  category: {
    id: "alarms",
    name: "Alarmes - Intrusions",
    slug: "alarmes-intrusions",
  },
};

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1000&q=80";

const COLOR_OPTIONS = [
  { id: "white", label: "Blanc Mat", hex: "#F8FAFC", border: "#CBD5E1" },
  { id: "black", label: "Noir Satiné", hex: "#0F172A", border: "#0F172A" },
];

const PACK_OPTIONS = [
  {
    id: "standard",
    label: "Pack Standard (Appartement)",
    desc: "Équipement principal + accessoires de base",
    priceAdd: 0,
  },
  {
    id: "plus",
    label: "Pack Confort (Villa / Commerce)",
    desc: "Standard + modules complémentaires & signalisation",
    priceAdd: 29500,
  },
  {
    id: "pro",
    label: "Pack Pro Entreprise",
    desc: "Confort + extension multi-zones & accessoires pro",
    priceAdd: 58000,
  },
];

const INSTALLATION_OPTIONS = [
  {
    id: "none",
    label: "Matériel seul (Sans pose)",
    priceAdd: 0,
  },
  {
    id: "install",
    label: "Installation & Paramétrage sur site",
    priceAdd: 12000,
  },
  {
    id: "install-maint",
    label: "Installation + Contrat Maintenance 1 an",
    priceAdd: 24000,
  },
];

// ============================================================================
// COMPOSANT PRINCIPAL : FICHE PRODUIT DOMTIC (CONNECTÉ À PRISMA)
// ============================================================================

export function ProductDetailPage({
  product = DEFAULT_PRODUCT,
}: ProductDetailPageProps) {
  const [activeImage, setActiveImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState("white");
  const [selectedPack, setSelectedPack] = useState("standard");
  const [selectedInstall, setSelectedInstall] = useState("install");
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<"specs" | "box" | "faq">("specs");
  const [toast, setToast] = useState<string | null>(null);

  // États des skeleton loaders internes
  const [isUpdatingQuote, setIsUpdatingQuote] = useState(false);
  const [isTabLoading, setIsTabLoading] = useState(false);

  const quoteTimerRef = useRef<number | null>(null);
  const tabTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (quoteTimerRef.current) window.clearTimeout(quoteTimerRef.current);
      if (tabTimerRef.current) window.clearTimeout(tabTimerRef.current);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const triggerQuoteSkeleton = (fn: () => void) => {
    fn();
    setIsUpdatingQuote(true);
    if (quoteTimerRef.current) window.clearTimeout(quoteTimerRef.current);
    quoteTimerRef.current = window.setTimeout(() => {
      setIsUpdatingQuote(false);
    }, 220);
  };

  const handleTabChange = (tab: "specs" | "box" | "faq") => {
    setActiveTab(tab);
    setIsTabLoading(true);
    if (tabTimerRef.current) window.clearTimeout(tabTimerRef.current);
    tabTimerRef.current = window.setTimeout(() => {
      setIsTabLoading(false);
    }, 200);
  };

  const images =
    product.images && product.images.length > 0
      ? product.images
      : [FALLBACK_IMAGE];

  const categoryLabel = product.category?.name || "Catalogue Domtic";

  const technicalRows = useMemo(() => {
    return [
      { label: "Référence (SKU)", value: product.sku },
      { label: "Marque", value: product.brand },
      { label: "Catégorie", value: categoryLabel },
      {
        label: "Disponibilité",
        value: product.inStock
          ? typeof product.stock === "number"
            ? `En stock (${product.stock} unités)`
            : "En stock"
          : "Sur commande",
      },
      { label: "Garantie", value: "2 ans Domtic & constructeur" },
    ];
  }, [product, categoryLabel]);

  const notify = (msg: string) => {
    setToast(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2800);
  };

  const estimatedTotal = useMemo(() => {
    const packObj =
      PACK_OPTIONS.find((p) => p.id === selectedPack) || PACK_OPTIONS[0];
    const installObj =
      INSTALLATION_OPTIONS.find((i) => i.id === selectedInstall) ||
      INSTALLATION_OPTIONS[0];

    const unitPrice = product.priceDzd + packObj.priceAdd;
    return unitPrice * quantity + installObj.priceAdd;
  }, [product.priceDzd, selectedPack, selectedInstall, quantity]);

  const handleAddToQuote = () => {
    const packLabel =
      PACK_OPTIONS.find((p) => p.id === selectedPack)?.label || "";
    const colorLabel =
      COLOR_OPTIONS.find((c) => c.id === selectedColor)?.label || "";
    notify(
      `Ajouté au devis : ${quantity}x ${product.name} — ${packLabel} (${colorLabel}) — ${estimatedTotal.toLocaleString("fr-DZ")} DA`,
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* =================================================================== */}
      {/* BLOC PRINCIPAL : GALERIE (GAUCHE) + CONFIGURATEUR DEVIS (DROITE)    */}
      {/* =================================================================== */}
      <Container className="py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* COLONNE GAUCHE : GALERIE PHOTOS (6 Colonnes) */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative bg-white rounded border border-slate-200 overflow-hidden shadow-sm">
              <img
                src={images[activeImage] || images[0]}
                alt={product.name}
                className="w-full h-[360px] sm:h-[440px] object-cover"
              />
              {product.badge && (
                <span className="absolute top-4 left-4 px-3 py-1 rounded bg-[#008BBB] text-white text-xs font-extrabold uppercase tracking-wider shadow-sm">
                  {product.badge}
                </span>
              )}
              <span
                className={`absolute top-4 right-4 px-3 py-1 rounded text-xs font-bold shadow-sm ${
                  product.inStock
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    : "bg-amber-50 text-amber-700 border border-amber-200"
                }`}
              >
                {product.inStock ? "En stock" : "Sur commande"}
              </span>
            </div>

            {/* Miniatures */}
            {images.length > 1 && (
              <div className="grid grid-cols-3 gap-3">
                {images.map((img, idx) => (
                  <button
                    key={`${img}-${idx}`}
                    type="button"
                    onClick={() => setActiveImage(idx)}
                    className={`rounded overflow-hidden border-2 transition-all cursor-pointer ${
                      activeImage === idx
                        ? "border-[#008BBB] shadow-sm"
                        : "border-slate-200 opacity-75 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${product.name} - Vue ${idx + 1}`}
                      className="w-full h-24 object-cover"
                      width={1000}
                      height={800}
                      priority={idx === 0}
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Points de réassurance */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="bg-white rounded border border-slate-200 p-3.5 flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-[#008BBB] shrink-0" />
                <span className="text-xs font-bold text-slate-800">
                  Garantie 2 ans
                </span>
              </div>
              <div className="bg-white rounded border border-slate-200 p-3.5 flex items-center gap-2.5">
                <Truck className="w-5 h-5 text-[#008BBB] shrink-0" />
                <span className="text-xs font-bold text-slate-800">
                  Livraison 58 Wilayas
                </span>
              </div>
              <div className="bg-white rounded border border-slate-200 p-3.5 flex items-center gap-2.5">
                <Wrench className="w-5 h-5 text-[#008BBB] shrink-0" />
                <span className="text-xs font-bold text-slate-800">
                  Pose & SAV Pro
                </span>
              </div>
            </div>
          </div>

          {/* COLONNE DROITE : INFOS & OPTIONS POUR LE DEVIS (6 Colonnes) */}
          <div className="lg:col-span-6">
            <div className="bg-white rounded border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
              {/* Marque & Réf */}
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-[#008BBB] uppercase tracking-wider">
                  {product.brand} • {categoryLabel}
                </span>
                <span className="text-slate-400">Réf. {product.sku}</span>
              </div>

              {/* Titre & Description */}
              <div className="space-y-2">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
                  {product.name}
                </h1>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Équipement professionnel {product.brand} garanti et certifié
                  pour vos installations de {categoryLabel.toLowerCase()}.
                </p>
              </div>

              {/* Points forts rapides (depuis Prisma specs) */}
              {product.specs.length > 0 && (
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {product.specs.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs font-bold text-slate-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#008BBB] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              <hr className="border-slate-200" />

              {/* OPTION 1 : COULEUR */}
              <div className="space-y-2.5">
                <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  1. Finition du matériel
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {COLOR_OPTIONS.map((color) => {
                    const active = selectedColor === color.id;
                    return (
                      <button
                        key={color.id}
                        type="button"
                        onClick={() =>
                          triggerQuoteSkeleton(() => setSelectedColor(color.id))
                        }
                        className={`px-4 py-2.5 rounded border text-xs font-bold inline-flex items-center gap-2 transition-colors cursor-pointer ${
                          active
                            ? "bg-[#008BBB]/10 border-[#008BBB] text-[#008BBB]"
                            : "bg-white border-slate-200 text-slate-700 hover:border-slate-400"
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border"
                          style={{
                            backgroundColor: color.hex,
                            borderColor: color.border,
                          }}
                        />
                        <span>{color.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* OPTION 2 : CONFIGURATION DU PACK */}
              <div className="space-y-2.5">
                <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  2. Configuration du kit
                </div>
                <div className="space-y-2">
                  {PACK_OPTIONS.map((pack) => {
                    const active = selectedPack === pack.id;
                    return (
                      <button
                        key={pack.id}
                        type="button"
                        onClick={() =>
                          triggerQuoteSkeleton(() => setSelectedPack(pack.id))
                        }
                        className={`w-full text-left p-3.5 rounded border transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                          active
                            ? "bg-[#008BBB]/10 border-[#008BBB]"
                            : "bg-white border-slate-200 hover:bg-slate-50"
                        }`}
                      >
                        <div>
                          <div
                            className={`text-xs font-extrabold ${
                              active ? "text-[#008BBB]" : "text-slate-900"
                            }`}
                          >
                            {pack.label}
                          </div>
                          <div className="text-[11px] text-slate-500 mt-0.5">
                            {pack.desc}
                          </div>
                        </div>
                        <span className="text-xs font-extrabold text-slate-900 shrink-0">
                          {pack.priceAdd === 0
                            ? "Inclus"
                            : `+${pack.priceAdd.toLocaleString("fr-DZ")} DA`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* OPTION 3 : INSTALLATION & MAINTENANCE */}
              <div className="space-y-2.5">
                <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  3. Prestation souhaitée
                </div>
                <div className="space-y-2">
                  {INSTALLATION_OPTIONS.map((opt) => {
                    const active = selectedInstall === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          triggerQuoteSkeleton(() => setSelectedInstall(opt.id))
                        }
                        className={`w-full text-left px-3.5 py-2.5 rounded border transition-colors flex items-center justify-between text-xs font-bold cursor-pointer ${
                          active
                            ? "bg-[#008BBB]/10 border-[#008BBB] text-[#008BBB]"
                            : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        <span>{opt.label}</span>
                        <span>
                          {opt.priceAdd === 0
                            ? "0 DA"
                            : `+${opt.priceAdd.toLocaleString("fr-DZ")} DA`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* RÉCAPITULATIF ESTIMÉ + QUANTITÉ + BOUTON DEVIS */}
              <div className="pt-4 border-t border-slate-200 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-50 p-4 rounded border border-slate-200">
                  {isUpdatingQuote ? (
                    <div className="space-y-2 animate-pulse">
                      <div className="h-3 w-36 bg-slate-200 rounded" />
                      <div className="h-8 w-44 bg-slate-200 rounded" />
                    </div>
                  ) : (
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        Estimation totale pour le devis
                      </div>
                      <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                        {estimatedTotal.toLocaleString("fr-DZ")}{" "}
                        <span className="text-sm font-bold text-slate-500">
                          DA TTC
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Sélecteur de quantité */}
                  <div className="flex items-center border border-slate-300 rounded bg-white">
                    <button
                      type="button"
                      aria-label="Diminuer la quantité"
                      onClick={() =>
                        triggerQuoteSkeleton(() =>
                          setQuantity((q) => Math.max(1, q - 1)),
                        )
                      }
                      className="p-2.5 text-slate-600 hover:text-[#008BBB] cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="px-3 text-sm font-extrabold text-slate-900">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      aria-label="Augmenter la quantité"
                      onClick={() =>
                        triggerQuoteSkeleton(() => setQuantity((q) => q + 1))
                      }
                      className="p-2.5 text-slate-600 hover:text-[#008BBB] cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={handleAddToQuote}
                    className="py-3.5 px-5 rounded bg-[#008BBB] hover:bg-[#00739B] text-white text-sm font-bold inline-flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
                  >
                    <FileText className="w-4 h-4" />
                    <span>Ajouter au devis</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      notify("Un conseiller technique va vous rappeler.")
                    }
                    className="py-3.5 px-5 rounded bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <Phone className="w-4 h-4 text-[#008BBB]" />
                    <span>Conseil Technique</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================================================================= */}
        {/* ONGLETS DÉTAILS TECHNIQUES / CONTENU DU PACK / FAQ                */}
        {/* ================================================================= */}
        <div className="mt-12 bg-white rounded border border-slate-200 shadow-sm overflow-hidden">
          <div
            role="tablist"
            className="flex flex-wrap border-b border-slate-200 bg-slate-50"
          >
            {[
              { id: "specs", label: "Caractéristiques Techniques", icon: Cpu },
              { id: "box", label: "Contenu du Pack", icon: Box },
              { id: "faq", label: "Questions Fréquentes", icon: HelpCircle },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() =>
                    handleTabChange(tab.id as "specs" | "box" | "faq")
                  }
                  className={`px-6 py-4 text-xs sm:text-sm font-bold inline-flex items-center gap-2 border-b-2 transition-colors cursor-pointer ${
                    active
                      ? "border-[#008BBB] text-[#008BBB] bg-white"
                      : "border-transparent text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="p-6 sm:p-8">
            {isTabLoading ? (
              <div
                aria-busy="true"
                className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-pulse"
              >
                <div className="h-12 bg-slate-100 rounded border border-slate-200" />
                <div className="h-12 bg-slate-100 rounded border border-slate-200" />
                <div className="h-12 bg-slate-100 rounded border border-slate-200" />
                <div className="h-12 bg-slate-100 rounded border border-slate-200" />
              </div>
            ) : (
              <>
                {activeTab === "specs" && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {technicalRows.map((spec) => (
                      <div
                        key={spec.label}
                        className="flex items-center justify-between p-3.5 rounded bg-slate-50 border border-slate-200 text-xs"
                      >
                        <span className="font-bold text-slate-500">
                          {spec.label}
                        </span>
                        <span className="font-extrabold text-slate-900">
                          {spec.value}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === "box" && (
                  <ul className="space-y-2.5 max-w-2xl">
                    {(product.specs.length > 0
                      ? [
                          `1x ${product.name} (${product.brand})`,
                          ...product.specs,
                          "Kit de fixation, documentation & garantie Domtic",
                        ]
                      : [
                          `1x ${product.name} (${product.brand})`,
                          "Accessoires d'origine et notice d'installation",
                        ]
                    ).map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 p-3 rounded bg-slate-50 border border-slate-200 text-sm font-bold text-slate-800"
                      >
                        <Layers className="w-4 h-4 text-[#008BBB] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {activeTab === "faq" && (
                  <div className="space-y-4 max-w-3xl text-sm">
                    <div>
                      <h4 className="font-extrabold text-slate-900 mb-1">
                        La livraison et l’installation sont-elles disponibles ?
                      </h4>
                      <p className="text-slate-600 text-xs leading-relaxed">
                        Oui, nous livrons dans les 58 wilayas et nos techniciens
                        assurent la pose et le paramétrage sur site.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-extrabold text-slate-900 mb-1">
                        Quelle est la garantie sur ce produit ?
                      </h4>
                      <p className="text-slate-600 text-xs leading-relaxed">
                        Tous nos équipements {product.brand} bénéficient d’une
                        garantie de 2 ans avec support technique et SAV Domtic.
                      </p>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </Container>

      {/* Toast de confirmation */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-4 py-3 rounded shadow-xl border border-slate-700 text-xs font-bold flex items-center gap-2"
        >
          <span className="w-2 h-2 rounded-full bg-[#008BBB]" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

export default ProductDetailPage;
