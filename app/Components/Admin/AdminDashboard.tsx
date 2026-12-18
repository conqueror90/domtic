"use client";

import React, { useState, useMemo } from "react";
import {
  LayoutDashboard,
  Package,
  FolderTree,
  Plus,
  Pencil,
  Trash2,
  Search,
  X,
  CheckCircle2,
  AlertTriangle,
  Layers,
  Menu,
  Box,
  Tag,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react";

// ============================================================================
// INTERFACES TYPESCRIPT
// ============================================================================

export interface AdminCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  active: boolean;
}

export interface AdminProduct {
  id: string;
  sku: string;
  name: string;
  categoryId: string;
  brand: string;
  priceDzd: number;
  stock: number;
  inStock: boolean;
  badge?: string;
}

type AdminSection = "overview" | "categories" | "products";

// ============================================================================
// DONNÉES INITIALES (ALIGNÉES AVEC LE CATALOGUE DOMTIC)
// ============================================================================

const INITIAL_CATEGORIES: AdminCategory[] = [
  {
    id: "alarms",
    name: "Alarmes - Intrusions",
    slug: "alarmes-intrusions",
    description: "Centrales sans fil, détecteurs, sirènes et contrôle d'accès.",
    active: true,
  },
  {
    id: "cctv",
    name: "Vidéosurveillance",
    slug: "videosurveillance",
    description:
      "Caméras IP PoE 4K, dômes anti-vandalisme et enregistreurs NVR.",
    active: true,
  },
  {
    id: "fire",
    name: "Détection d'incendie",
    slug: "detection-incendie",
    description: "Centrales SSI adressables EN54, détecteurs optiques et BAES.",
    active: true,
  },
  {
    id: "smarthome",
    name: "Sécurité à domicile",
    slug: "securite-domicile",
    description: "Serrures connectées, visiophones Wi-Fi et domotique.",
    active: true,
  },
  {
    id: "it",
    name: "Informatique & Réseaux",
    slug: "informatique-reseaux",
    description:
      "Bornes Wi-Fi 7, switchs PoE, serveurs NAS et baies de brassage.",
    active: true,
  },
];

const INITIAL_PRODUCTS: AdminProduct[] = [
  {
    id: "p1",
    sku: "DOM-ALM-001",
    name: "Kit Alarme Sans Fil Ajax Hub 2 Plus (4G / Wi-Fi)",
    categoryId: "alarms",
    brand: "Ajax Systems",
    priceDzd: 68500,
    stock: 14,
    inStock: true,
    badge: "Best-seller",
  },
  {
    id: "p2",
    sku: "DOM-CAM-014",
    name: "Caméra IP Dôme 4K ColorVu PoE Audio Intégré",
    categoryId: "cctv",
    brand: "Hikvision",
    priceDzd: 19800,
    stock: 32,
    inStock: true,
    badge: "4K Ultra HD",
  },
  {
    id: "p3",
    sku: "DOM-NVR-008",
    name: "Enregistreur NVR 16 Canaux PoE 4K SMD Plus",
    categoryId: "cctv",
    brand: "Dahua",
    priceDzd: 44000,
    stock: 9,
    inStock: true,
  },
  {
    id: "p4",
    sku: "DOM-INC-022",
    name: "Centrale Détection Incendie Adressable 2 Boucles EN54",
    categoryId: "fire",
    brand: "Honeywell",
    priceDzd: 145000,
    stock: 4,
    inStock: true,
    badge: "Certifié EN54",
  },
  {
    id: "p5",
    sku: "DOM-DOM-011",
    name: "Serrure Connectée Biométrique Empreinte, Code & NFC",
    categoryId: "smarthome",
    brand: "Aqara",
    priceDzd: 36900,
    stock: 18,
    inStock: true,
    badge: "Nouveau",
  },
  {
    id: "p6",
    sku: "DOM-NET-041",
    name: "Borne Wi-Fi 7 Tri-Bande Professionnelle UniFi U7 Pro",
    categoryId: "it",
    brand: "Ubiquiti",
    priceDzd: 41500,
    stock: 11,
    inStock: true,
  },
  {
    id: "p7",
    sku: "DOM-NET-052",
    name: "Switch Administrable 24 Ports Gigabit PoE+ Rackable",
    categoryId: "it",
    brand: "TP-Link Omada",
    priceDzd: 59000,
    stock: 0,
    inStock: false,
  },
];

// ============================================================================
// UTILITAIRE SLUG
// ============================================================================

function toSlug(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

// ============================================================================
// COMPOSANT PRINCIPAL : ADMINISTRATION DOMTIC (CRUD CATÉGORIES & PRODUITS)
// ============================================================================

export function AdminDashboardPage() {
  const [section, setSection] = useState<AdminSection>("overview");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // États des données
  const [categories, setCategories] =
    useState<AdminCategory[]>(INITIAL_CATEGORIES);
  const [products, setProducts] = useState<AdminProduct[]>(INITIAL_PRODUCTS);

  // Filtres de recherche
  const [catSearch, setCatSearch] = useState("");
  const [prodSearch, setProdSearch] = useState("");
  const [prodCategoryFilter, setProdCategoryFilter] = useState<string>("all");

  // Toast de feedback
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  const showToast = (
    message: string,
    type: "success" | "error" = "success",
  ) => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 2800);
  };

  // États Modale Catégorie
  const [catModalOpen, setCatModalOpen] = useState(false);
  const [editingCat, setEditingCat] = useState<AdminCategory | null>(null);
  const [catForm, setCatForm] = useState({
    name: "",
    slug: "",
    description: "",
    active: true,
  });

  // États Modale Produit
  const [prodModalOpen, setProdModalOpen] = useState(false);
  const [editingProd, setEditingProd] = useState<AdminProduct | null>(null);
  const [prodForm, setProdForm] = useState({
    sku: "",
    name: "",
    categoryId: INITIAL_CATEGORIES[0].id,
    brand: "",
    priceDzd: "",
    stock: "",
    badge: "",
  });

  // Modale de confirmation de suppression (remplace confirm())
  const [deleteTarget, setDeleteTarget] = useState<{
    kind: "category" | "product";
    id: string;
    name: string;
  } | null>(null);

  // Helper nom de catégorie
  const getCategoryName = (catId: string) =>
    categories.find((c) => c.id === catId)?.name || "Sans catégorie";

  // Listes filtrées
  const filteredCategories = useMemo(() => {
    const q = catSearch.trim().toLowerCase();
    if (!q) return categories;
    return categories.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.slug.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q),
    );
  }, [categories, catSearch]);

  const filteredProducts = useMemo(() => {
    const q = prodSearch.trim().toLowerCase();
    return products.filter((p) => {
      const matchCat =
        prodCategoryFilter === "all" || p.categoryId === prodCategoryFilter;
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [products, prodSearch, prodCategoryFilter]);

  // Statistiques globales
  const stats = useMemo(() => {
    const inStockCount = products.filter(
      (p) => p.inStock && p.stock > 0,
    ).length;
    const lowStockCount = products.filter(
      (p) => p.stock > 0 && p.stock <= 5,
    ).length;
    const totalInventoryValue = products.reduce(
      (acc, p) => acc + p.priceDzd * p.stock,
      0,
    );
    return {
      totalCategories: categories.length,
      totalProducts: products.length,
      inStockCount,
      lowStockCount,
      totalInventoryValue,
    };
  }, [categories, products]);

  // ========================================================================
  // ACTIONS CRUD : CATÉGORIES
  // ========================================================================

  const openNewCategoryModal = () => {
    setEditingCat(null);
    setCatForm({ name: "", slug: "", description: "", active: true });
    setCatModalOpen(true);
  };

  const openEditCategoryModal = (cat: AdminCategory) => {
    setEditingCat(cat);
    setCatForm({
      name: cat.name,
      slug: cat.slug,
      description: cat.description,
      active: cat.active,
    });
    setCatModalOpen(true);
  };

  const handleSaveCategory = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = catForm.name.trim();
    if (!cleanName) return;

    const cleanSlug = catForm.slug.trim() || toSlug(cleanName);

    if (editingCat) {
      setCategories((prev) =>
        prev.map((c) =>
          c.id === editingCat.id
            ? {
                ...c,
                name: cleanName,
                slug: cleanSlug,
                description: catForm.description.trim(),
                active: catForm.active,
              }
            : c,
        ),
      );
      showToast(`Catégorie « ${cleanName} » mise à jour.`);
    } else {
      const newCat: AdminCategory = {
        id: `cat-${Date.now()}`,
        name: cleanName,
        slug: cleanSlug,
        description: catForm.description.trim(),
        active: catForm.active,
      };
      setCategories((prev) => [newCat, ...prev]);
      showToast(`Catégorie « ${cleanName} » créée avec succès.`);
    }

    setCatModalOpen(false);
  };

  // ========================================================================
  // ACTIONS CRUD : PRODUITS
  // ========================================================================

  const openNewProductModal = () => {
    setEditingProd(null);
    setProdForm({
      sku: `DOM-PRD-${String(products.length + 1).padStart(3, "0")}`,
      name: "",
      categoryId: categories[0]?.id || "",
      brand: "",
      priceDzd: "",
      stock: "10",
      badge: "",
    });
    setProdModalOpen(true);
  };

  const openEditProductModal = (prod: AdminProduct) => {
    setEditingProd(prod);
    setProdForm({
      sku: prod.sku,
      name: prod.name,
      categoryId: prod.categoryId,
      brand: prod.brand,
      priceDzd: String(prod.priceDzd),
      stock: String(prod.stock),
      badge: prod.badge || "",
    });
    setProdModalOpen(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = prodForm.name.trim();
    const priceNum = Number(prodForm.priceDzd);
    const stockNum = Number(prodForm.stock);

    if (!cleanName || isNaN(priceNum) || priceNum < 0) {
      showToast("Veuillez vérifier le nom et le prix du produit.", "error");
      return;
    }

    const safeStock = isNaN(stockNum) || stockNum < 0 ? 0 : stockNum;

    if (editingProd) {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === editingProd.id
            ? {
                ...p,
                sku: prodForm.sku.trim() || p.sku,
                name: cleanName,
                categoryId: prodForm.categoryId,
                brand: prodForm.brand.trim() || "Domtic",
                priceDzd: priceNum,
                stock: safeStock,
                inStock: safeStock > 0,
                badge: prodForm.badge.trim() || undefined,
              }
            : p,
        ),
      );
      showToast(`Produit « ${cleanName} » mis à jour.`);
    } else {
      const newProd: AdminProduct = {
        id: `prod-${Date.now()}`,
        sku:
          prodForm.sku.trim() ||
          `DOM-PRD-${String(products.length + 1).padStart(3, "0")}`,
        name: cleanName,
        categoryId: prodForm.categoryId,
        brand: prodForm.brand.trim() || "Domtic",
        priceDzd: priceNum,
        stock: safeStock,
        inStock: safeStock > 0,
        badge: prodForm.badge.trim() || undefined,
      };
      setProducts((prev) => [newProd, ...prev]);
      showToast(`Produit « ${cleanName} » ajouté au catalogue.`);
    }

    setProdModalOpen(false);
  };

  // ========================================================================
  // SUPPRESSION CONFIRMÉE
  // ========================================================================

  const confirmDelete = () => {
    if (!deleteTarget) return;

    if (deleteTarget.kind === "category") {
      const linkedCount = products.filter(
        (p) => p.categoryId === deleteTarget.id,
      ).length;
      if (linkedCount > 0) {
        showToast(
          `Impossible : ${linkedCount} produit(s) utilisent encore cette catégorie.`,
          "error",
        );
        setDeleteTarget(null);
        return;
      }
      setCategories((prev) => prev.filter((c) => c.id !== deleteTarget.id));
      showToast(`Catégorie « ${deleteTarget.name} » supprimée.`);
    } else {
      setProducts((prev) => prev.filter((p) => p.id !== deleteTarget.id));
      showToast(`Produit « ${deleteTarget.name} » supprimé.`);
    }

    setDeleteTarget(null);
  };

  // Navigation items
  const navItems: {
    id: AdminSection;
    label: string;
    icon: typeof LayoutDashboard;
    count?: number;
  }[] = [
    { id: "overview", label: "Vue d'ensemble", icon: LayoutDashboard },
    {
      id: "categories",
      label: "Catégories",
      icon: FolderTree,
      count: categories.length,
    },
    {
      id: "products",
      label: "Produits",
      icon: Package,
      count: products.length,
    },
  ];

  const renderSidebarContent = () => (
    <div className="flex flex-col h-full justify-between">
      <div>
        {/* Logo Admin */}
        <div className="h-16 px-5 border-b border-slate-200 flex items-center gap-2.5">
          <span className="w-8 h-8 rounded bg-primary text-white flex items-center justify-center shrink-0">
            <Layers className="w-4 h-4" />
          </span>
          <div>
            <div className="font-extrabold text-base text-slate-900 leading-tight">
              Domtic Admin
            </div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Gestion Vitrine
            </div>
          </div>
        </div>

        {/* Menu */}
        <nav className="p-4 space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = section === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSection(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full px-3.5 py-2.5 rounded text-sm font-bold flex items-center justify-between transition-colors cursor-pointer ${
                  active
                    ? "bg-primary text-white shadow-sm"
                    : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </span>
                {typeof item.count === "number" && (
                  <span
                    className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                      active
                        ? "bg-white/20 text-white"
                        : "bg-slate-200 text-slate-600"
                    }`}
                  >
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="p-4 border-t border-slate-200 text-xs text-slate-500">
        <div className="font-bold text-slate-800">Espace Administrateur</div>
        <div className="text-[11px] mt-0.5">
          Modifications en temps réel (démo)
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex">
      {/* Sidebar Bureau */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col bg-white border-r border-slate-200 shrink-0 sticky top-0 h-screen">
        {renderSidebarContent()}
      </aside>

      {/* Tiroir Mobile */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            aria-hidden="true"
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm"
          />
          <aside className="fixed inset-y-0 left-0 w-64 bg-white shadow-2xl border-r border-slate-200">
            {renderSidebarContent()}
          </aside>
        </div>
      )}

      {/* Contenu Principal */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Barre supérieure */}
        <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Ouvrir le menu"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded text-slate-600 hover:bg-slate-100"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-lg sm:text-xl font-extrabold text-slate-900">
              {section === "overview" && "Tableau de bord"}
              {section === "categories" && "Gestion des Catégories"}
              {section === "products" && "Gestion des Produits"}
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setSection("categories");
                openNewCategoryModal();
              }}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-slate-300 bg-white hover:bg-slate-100 text-xs font-bold text-slate-800 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 text-primary" />
              <span>Catégorie</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setSection("products");
                openNewProductModal();
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-primary hover:bg-[#00739B] text-white text-xs font-bold shadow-sm cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Nouveau Produit</span>
            </button>
          </div>
        </header>

        {/* Zone principale */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6">
          {/* =============================================================== */}
          {/* 1. VUE D'ENSEMBLE                                               */}
          {/* =============================================================== */}
          {section === "overview" && (
            <>
              {/* Cartes KPI */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white rounded border border-slate-200 p-5 shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-500 uppercase">
                      Catégories
                    </span>
                    <FolderTree className="w-4 h-4 text-primary" />
                  </div>
                  <div className="text-2xl font-extrabold text-slate-900">
                    {stats.totalCategories}
                  </div>
                </div>

                <div className="bg-white rounded border border-slate-200 p-5 shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-500 uppercase">
                      Produits
                    </span>
                    <Box className="w-4 h-4 text-primary" />
                  </div>
                  <div className="text-2xl font-extrabold text-slate-900">
                    {stats.totalProducts}
                  </div>
                  <div className="text-[11px] font-semibold text-emerald-600 mt-1">
                    {stats.inStockCount} disponibles en stock
                  </div>
                </div>

                <div className="bg-white rounded border border-slate-200 p-5 shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-500 uppercase">
                      Stock faible (≤ 5)
                    </span>
                    <Tag className="w-4 h-4 text-amber-500" />
                  </div>
                  <div className="text-2xl font-extrabold text-slate-900">
                    {stats.lowStockCount}
                  </div>
                </div>

                <div className="bg-white rounded border border-slate-200 p-5 shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-500 uppercase">
                      Valeur Stock Estimée
                    </span>
                    <TrendingUp className="w-4 h-4 text-primary" />
                  </div>
                  <div className="text-xl font-extrabold text-slate-900">
                    {stats.totalInventoryValue.toLocaleString("fr-DZ")}{" "}
                    <span className="text-xs font-bold text-slate-500">DA</span>
                  </div>
                </div>
              </div>

              {/* Accès rapides aux CRUD */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded border border-slate-200 p-6 shadow-sm flex flex-col justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-extrabold text-slate-900">
                      Gérer les Catégories
                    </h2>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      Créez, modifiez ou activez les rayons affichés dans le
                      méga menu et les filtres du catalogue.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSection("categories")}
                    className="self-start px-4 py-2 rounded bg-primary/10 text-primary hover:bg-primary hover:text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>Ouvrir les catégories</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="bg-white rounded border border-slate-200 p-6 shadow-sm flex flex-col justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-extrabold text-slate-900">
                      Gérer les Produits
                    </h2>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      Ajoutez de nouvelles références, mettez à jour les tarifs
                      en DA, les quantités en stock et les badges.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSection("products")}
                    className="self-start px-4 py-2 rounded bg-primary hover:bg-[#00739B] text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>Ouvrir les produits</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </>
          )}

          {/* =============================================================== */}
          {/* 2. CRUD CATÉGORIES                                              */}
          {/* =============================================================== */}
          {section === "categories" && (
            <div className="bg-white rounded border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-4 sm:p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="relative flex-1 max-w-sm">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={catSearch}
                    onChange={(e) => setCatSearch(e.target.value)}
                    placeholder="Rechercher une catégorie..."
                    className="w-full pl-9 pr-3 py-2 rounded border border-slate-300 text-xs sm:text-sm focus:outline-none focus:border-primary"
                  />
                </div>
                <button
                  type="button"
                  onClick={openNewCategoryModal}
                  className="px-4 py-2 rounded bg-primary hover:bg-[#00739B] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Ajouter une catégorie</span>
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                      <th className="px-5 py-3">Catégorie</th>
                      <th className="px-5 py-3">Slug</th>
                      <th className="px-5 py-3">Produits</th>
                      <th className="px-5 py-3">Statut</th>
                      <th className="px-5 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm">
                    {filteredCategories.map((cat) => {
                      const count = products.filter(
                        (p) => p.categoryId === cat.id,
                      ).length;
                      return (
                        <tr
                          key={cat.id}
                          className="hover:bg-slate-50/80 transition-colors"
                        >
                          <td className="px-5 py-3.5">
                            <div className="font-bold text-slate-900">
                              {cat.name}
                            </div>
                            <div className="text-xs text-slate-500 max-w-md truncate">
                              {cat.description || "Aucune description"}
                            </div>
                          </td>
                          <td className="px-5 py-3.5 font-mono text-xs text-slate-500">
                            {cat.slug}
                          </td>
                          <td className="px-5 py-3.5 text-xs font-bold text-slate-700">
                            {count}
                          </td>
                          <td className="px-5 py-3.5">
                            <span
                              className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                                cat.active
                                  ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                  : "bg-slate-100 text-slate-600 border border-slate-200"
                              }`}
                            >
                              {cat.active ? "Active" : "Masquée"}
                            </span>
                          </td>
                          <td className="px-5 py-3.5 text-right whitespace-nowrap">
                            <button
                              type="button"
                              aria-label={`Modifier ${cat.name}`}
                              onClick={() => openEditCategoryModal(cat)}
                              className="p-2 rounded text-slate-600 hover:text-primary hover:bg-primary/10 transition-colors cursor-pointer"
                            >
                              <Pencil className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              aria-label={`Supprimer ${cat.name}`}
                              onClick={() =>
                                setDeleteTarget({
                                  kind: "category",
                                  id: cat.id,
                                  name: cat.name,
                                })
                              }
                              className="p-2 rounded text-slate-600 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                    {filteredCategories.length === 0 && (
                      <tr>
                        <td
                          colSpan={5}
                          className="px-5 py-10 text-center text-xs font-bold text-slate-500"
                        >
                          Aucune catégorie trouvée.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* =============================================================== */}
          {/* 3. CRUD PRODUITS                                                */}
          {/* =============================================================== */}
          {section === "products" && (
            <div className="bg-white rounded border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-4 sm:p-5 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="flex flex-col sm:flex-row gap-2.5 flex-1">
                  <div className="relative flex-1 max-w-sm">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={prodSearch}
                      onChange={(e) => setProdSearch(e.target.value)}
                      placeholder="Rechercher produit, SKU, marque..."
                      className="w-full pl-9 pr-3 py-2 rounded border border-slate-300 text-xs sm:text-sm focus:outline-none focus:border-primary"
                    />
                  </div>
                  <select
                    aria-label="Filtrer par catégorie"
                    value={prodCategoryFilter}
                    onChange={(e) => setProdCategoryFilter(e.target.value)}
                    className="px-3 py-2 rounded border border-slate-300 bg-white text-xs sm:text-sm font-bold text-slate-700 focus:outline-none focus:border-primary"
                  >
                    <option value="all">Toutes les catégories</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="button"
                  onClick={openNewProductModal}
                  className="px-4 py-2 rounded bg-primary hover:bg-[#00739B] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Ajouter un produit</span>
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                      <th className="px-5 py-3">Produit / SKU</th>
                      <th className="px-5 py-3">Catégorie</th>
                      <th className="px-5 py-3">Marque</th>
                      <th className="px-5 py-3">Prix (DA)</th>
                      <th className="px-5 py-3">Stock</th>
                      <th className="px-5 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm">
                    {filteredProducts.map((prod) => (
                      <tr
                        key={prod.id}
                        className="hover:bg-slate-50/80 transition-colors"
                      >
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-bold text-slate-900">
                              {prod.name}
                            </span>
                            {prod.badge && (
                              <span className="px-1.5 py-0.5 rounded bg-primary/10 text-primary text-[10px] font-bold">
                                {prod.badge}
                              </span>
                            )}
                          </div>
                          <div className="text-[11px] font-mono text-slate-400">
                            {prod.sku}
                          </div>
                        </td>
                        <td className="px-5 py-3.5 text-xs font-semibold text-slate-700">
                          {getCategoryName(prod.categoryId)}
                        </td>
                        <td className="px-5 py-3.5 text-xs font-semibold text-slate-600">
                          {prod.brand}
                        </td>
                        <td className="px-5 py-3.5 text-xs font-extrabold text-slate-900 whitespace-nowrap">
                          {prod.priceDzd.toLocaleString("fr-DZ")} DA
                        </td>
                        <td className="px-5 py-3.5">
                          <span
                            className={`px-2 py-0.5 rounded text-[11px] font-bold whitespace-nowrap ${
                              prod.stock > 5
                                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                : prod.stock > 0
                                  ? "bg-amber-50 text-amber-700 border border-amber-200"
                                  : "bg-red-50 text-red-700 border border-red-200"
                            }`}
                          >
                            {prod.stock > 0
                              ? `${prod.stock} en stock`
                              : "Rupture"}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-right whitespace-nowrap">
                          <button
                            type="button"
                            aria-label={`Modifier ${prod.name}`}
                            onClick={() => openEditProductModal(prod)}
                            className="p-2 rounded text-slate-600 hover:text-primary hover:bg-primary/10 transition-colors cursor-pointer"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            aria-label={`Supprimer ${prod.name}`}
                            onClick={() =>
                              setDeleteTarget({
                                kind: "product",
                                id: prod.id,
                                name: prod.name,
                              })
                            }
                            className="p-2 rounded text-slate-600 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                    {filteredProducts.length === 0 && (
                      <tr>
                        <td
                          colSpan={6}
                          className="px-5 py-10 text-center text-xs font-bold text-slate-500"
                        >
                          Aucun produit trouvé.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* =================================================================== */}
      {/* MODALE : AJOUTER / MODIFIER CATÉGORIE                               */}
      {/* =================================================================== */}
      {catModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            aria-hidden="true"
            onClick={() => setCatModalOpen(false)}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
          />
          <form
            onSubmit={handleSaveCategory}
            className="relative z-10 bg-white rounded border border-slate-200 max-w-md w-full shadow-2xl overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <h2 className="text-base font-extrabold text-slate-900">
                {editingCat ? "Modifier la catégorie" : "Nouvelle catégorie"}
              </h2>
              <button
                type="button"
                aria-label="Fermer"
                onClick={() => setCatModalOpen(false)}
                className="p-1.5 rounded text-slate-500 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Nom de la catégorie *
                </label>
                <input
                  type="text"
                  required
                  value={catForm.name}
                  onChange={(e) => {
                    const name = e.target.value;
                    setCatForm((f) => ({
                      ...f,
                      name,
                      slug: editingCat ? f.slug : toSlug(name),
                    }));
                  }}
                  placeholder="Ex. Contrôle d'accès"
                  className="w-full px-3 py-2 rounded border border-slate-300 text-sm focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Slug URL
                </label>
                <input
                  type="text"
                  value={catForm.slug}
                  onChange={(e) =>
                    setCatForm((f) => ({ ...f, slug: e.target.value }))
                  }
                  placeholder="controle-acces"
                  className="w-full px-3 py-2 rounded border border-slate-300 text-sm font-mono focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={catForm.description}
                  onChange={(e) =>
                    setCatForm((f) => ({ ...f, description: e.target.value }))
                  }
                  placeholder="Courte description de la catégorie..."
                  className="w-full px-3 py-2 rounded border border-slate-300 text-sm focus:outline-none focus:border-primary"
                />
              </div>

              <label className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={catForm.active}
                  onChange={(e) =>
                    setCatForm((f) => ({ ...f, active: e.target.checked }))
                  }
                  className="w-4 h-4 accent-primary"
                />
                <span className="text-xs font-bold text-slate-700">
                  Catégorie visible sur la boutique
                </span>
              </label>
            </div>

            <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setCatModalOpen(false)}
                className="px-4 py-2 rounded border border-slate-300 bg-white text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                Annuler
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded bg-primary hover:bg-[#00739B] text-white text-xs font-bold cursor-pointer"
              >
                {editingCat ? "Enregistrer" : "Créer"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODALE : AJOUTER / MODIFIER PRODUIT                                 */}
      {/* =================================================================== */}
      {prodModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            aria-hidden="true"
            onClick={() => setProdModalOpen(false)}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
          />
          <form
            onSubmit={handleSaveProduct}
            className="relative z-10 bg-white rounded border border-slate-200 max-w-lg w-full shadow-2xl overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <h2 className="text-base font-extrabold text-slate-900">
                {editingProd ? "Modifier le produit" : "Nouveau produit"}
              </h2>
              <button
                type="button"
                aria-label="Fermer"
                onClick={() => setProdModalOpen(false)}
                className="p-1.5 rounded text-slate-500 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Nom du produit *
                </label>
                <input
                  type="text"
                  required
                  value={prodForm.name}
                  onChange={(e) =>
                    setProdForm((f) => ({ ...f, name: e.target.value }))
                  }
                  placeholder="Ex. Caméra IP 4K Hikvision"
                  className="w-full px-3 py-2 rounded border border-slate-300 text-sm focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Référence (SKU)
                </label>
                <input
                  type="text"
                  value={prodForm.sku}
                  onChange={(e) =>
                    setProdForm((f) => ({ ...f, sku: e.target.value }))
                  }
                  className="w-full px-3 py-2 rounded border border-slate-300 text-sm font-mono focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Marque
                </label>
                <input
                  type="text"
                  value={prodForm.brand}
                  onChange={(e) =>
                    setProdForm((f) => ({ ...f, brand: e.target.value }))
                  }
                  placeholder="Ex. Hikvision, Ajax..."
                  className="w-full px-3 py-2 rounded border border-slate-300 text-sm focus:outline-none focus:border-primary"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Catégorie *
                </label>
                <select
                  required
                  value={prodForm.categoryId}
                  onChange={(e) =>
                    setProdForm((f) => ({ ...f, categoryId: e.target.value }))
                  }
                  className="w-full px-3 py-2 rounded border border-slate-300 bg-white text-sm focus:outline-none focus:border-primary"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Prix (DA) *
                </label>
                <input
                  type="number"
                  min={0}
                  required
                  value={prodForm.priceDzd}
                  onChange={(e) =>
                    setProdForm((f) => ({ ...f, priceDzd: e.target.value }))
                  }
                  placeholder="25000"
                  className="w-full px-3 py-2 rounded border border-slate-300 text-sm focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Quantité en stock *
                </label>
                <input
                  type="number"
                  min={0}
                  required
                  value={prodForm.stock}
                  onChange={(e) =>
                    setProdForm((f) => ({ ...f, stock: e.target.value }))
                  }
                  className="w-full px-3 py-2 rounded border border-slate-300 text-sm focus:outline-none focus:border-primary"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Badge (optionnel)
                </label>
                <input
                  type="text"
                  value={prodForm.badge}
                  onChange={(e) =>
                    setProdForm((f) => ({ ...f, badge: e.target.value }))
                  }
                  placeholder="Ex. Nouveau, Best-seller, Promo..."
                  className="w-full px-3 py-2 rounded border border-slate-300 text-sm focus:outline-none focus:border-primary"
                />
              </div>
            </div>

            <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setProdModalOpen(false)}
                className="px-4 py-2 rounded border border-slate-300 bg-white text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                Annuler
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded bg-primary hover:bg-[#00739B] text-white text-xs font-bold cursor-pointer"
              >
                {editingProd ? "Enregistrer" : "Ajouter"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODALE : CONFIRMATION DE SUPPRESSION                                */}
      {/* =================================================================== */}
      {deleteTarget && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            aria-hidden="true"
            onClick={() => setDeleteTarget(null)}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
          />
          <div className="relative z-10 bg-white rounded border border-slate-200 max-w-sm w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded bg-red-50 text-red-600 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-slate-900">
                  Confirmer la suppression
                </h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Voulez-vous vraiment supprimer{" "}
                  <span className="font-bold text-slate-900">
                    « {deleteTarget.name} »
                  </span>{" "}
                  ?
                </p>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 rounded border border-slate-300 bg-white text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                className="px-4 py-2 rounded bg-red-600 hover:bg-red-700 text-white text-xs font-bold cursor-pointer"
              >
                Supprimer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast de feedback */}
      {toast && (
        <div
          role="status"
          className={`fixed bottom-5 right-5 z-50 px-4 py-3 rounded shadow-xl text-xs font-bold flex items-center gap-2 border ${
            toast.type === "error"
              ? "bg-red-900 text-white border-red-700"
              : "bg-slate-900 text-white border-slate-700"
          }`}
        >
          {toast.type === "error" ? (
            <AlertTriangle className="w-4 h-4 text-red-300" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-primary" />
          )}
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}

export default AdminDashboardPage;
