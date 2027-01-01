"use client";

import React, { useState, useMemo, useEffect, useCallback } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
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
  RotateCcw,
  ChevronRight,
  ChevronLeft,
  Eye,
  CheckCircle2,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

// ============================================================================
// INTERFACES & DONNÉES DU CATALOGUE DOMTIC
// ============================================================================

export type ProductCategoryId = "alarms" | "cctv" | "fire" | "smarthome" | "it";

export interface DomticBrandRef {
  id: string;
  name: string;
  slug: string;
  logoUrl?: string | null;
}

export interface DomticSubCategoryRef {
  id: string;
  name: string;
  slug: string;
  categoryId?: string;
}

export interface DomticProduct {
  id: string;
  sku: string;
  name: string;
  slug: string;
  category?: ProductCategoryId | { id: string; name: string; slug: string };
  categoryId?: string;
  categoryLabel?: string;
  subCategory?: DomticSubCategoryRef | null;
  subCategoryId?: string | null;
  brand: string | DomticBrandRef;
  brandId?: string;
  priceDzd: number;
  inStock: boolean;
  badge?: string | null;
  specs: string[];
  image?: string;
  images?: string[];
}

export interface DomticCategoryProp {
  id: string;
  name?: string;
  label?: string;
  slug?: string;
  icon?: LucideIcon;
  _count?: { products: number };
}

export interface DomticSubCategoryProp {
  id: string;
  name: string;
  slug: string;
  categoryId: string;
  category?: { id: string; name: string; slug: string };
  _count?: { products: number };
}

export interface DomticBrandProp {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  logoUrl?: string | null;
  active?: boolean;
  _count?: { products: number };
}

export interface DomticProductsListingPageProps {
  initialCategories?: DomticCategoryProp[];
  initialSubCategories?: DomticSubCategoryProp[];
  initialBrands?: DomticBrandProp[];
  initialProducts?: DomticProduct[];
}

// Helper to normalize product image
function getProductImage(product: DomticProduct): string {
  if (product.images && product.images.length > 0) return product.images[0];
  if (product.image) return product.image;
  return "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=80";
}

// Helper to normalize product category key
function getProductCategoryKey(product: DomticProduct): string {
  if (product.categoryId) return product.categoryId;
  if (typeof product.category === "string") return product.category;
  if (product.category && typeof product.category === "object") {
    return product.category.id;
  }
  return "";
}

// Helper to normalize product category slug (used for URL filtering)
function getProductCategorySlug(product: DomticProduct): string {
  if (product.category && typeof product.category === "object") {
    return product.category.slug;
  }
  if (typeof product.category === "string") {
    return product.category;
  }
  return product.categoryId || "";
}

// Helper to normalize product category label
function getProductCategoryLabel(product: DomticProduct): string {
  if (product.categoryLabel) return product.categoryLabel;
  if (product.category && typeof product.category === "object") {
    return product.category.name;
  }
  return "";
}

function getProductSubCategorySlug(product: DomticProduct): string {
  return product.subCategory?.slug || "";
}

function getProductSubCategoryLabel(product: DomticProduct): string {
  return product.subCategory?.name || "";
}

// Helpers to normalize product brand
function getProductBrandName(product: DomticProduct): string {
  if (typeof product.brand === "string") return product.brand;
  return product.brand?.name || "";
}

function getProductBrandSlug(product: DomticProduct): string {
  if (typeof product.brand === "string") {
    return product.brand.toLowerCase().replace(/\s+/g, "-");
  }
  return product.brand?.slug || "";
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

const PRICE_RANGES = [
  { id: "all", label: "Tous les prix", min: 0, max: Infinity },
  { id: "under-25k", label: "Moins de 25 000 DA", min: 0, max: 25000 },
  { id: "25k-60k", label: "25 000 DA – 60 000 DA", min: 25000, max: 60000 },
  { id: "over-60k", label: "Plus de 60 000 DA", min: 60000, max: Infinity },
];

const ITEMS_PER_PAGE = 6;
const SKELETON_DURATION_MS = 400;

// ============================================================================
// COMPOSANT SKELETON POUR UNE CARTE PRODUIT
// ============================================================================

function ProductCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="bg-white rounded border border-slate-200 overflow-hidden shadow-sm animate-pulse flex flex-col justify-between"
    >
      <div>
        <div className="h-48 bg-slate-200" />
        <div className="p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div className="h-3 w-20 bg-slate-200 rounded" />
            <div className="h-3 w-16 bg-slate-200 rounded" />
          </div>
          <div className="h-4 w-full bg-slate-200 rounded" />
          <div className="h-4 w-3/4 bg-slate-200 rounded" />
          <div className="space-y-1.5 pt-1">
            <div className="h-2.5 w-5/6 bg-slate-100 rounded" />
            <div className="h-2.5 w-2/3 bg-slate-100 rounded" />
          </div>
        </div>
      </div>
      <div className="p-5 pt-3 border-t border-slate-100 space-y-3">
        <div className="flex items-center justify-between">
          <div className="h-5 w-24 bg-slate-200 rounded" />
          <div className="h-4 w-16 bg-slate-200 rounded" />
        </div>
        <div className="h-9 w-full bg-slate-200 rounded" />
      </div>
    </div>
  );
}

// ============================================================================
// COMPOSANT PRINCIPAL : PAGE CATALOGUE PRODUITS (URL = SINGLE SOURCE OF TRUTH)
// ============================================================================

export function DomticProductsListingPage({
  initialCategories,
  initialSubCategories,
  initialBrands,
  initialProducts,
}: DomticProductsListingPageProps) {
  const categoriesSource = useMemo(() => {
    if (initialCategories && initialCategories.length > 0) {
      return initialCategories.map((cat) => ({
        id: cat.id,
        slug: cat.slug || cat.id,
        label: cat.name || cat.label || cat.slug || "Catégorie",
        icon: cat.icon || ShieldAlert,
        count: cat._count?.products,
      }));
    }
    return CATEGORIES.map((cat) => ({
      id: cat.id,
      slug: cat.id,
      label: cat.label,
      icon: cat.icon,
      count: undefined as number | undefined,
    }));
  }, [initialCategories]);

  const productsSource = useMemo(
    () => initialProducts ?? [],
    [initialProducts],
  );

  const subCategoriesSource = useMemo(() => {
    if (initialSubCategories && initialSubCategories.length > 0) {
      return initialSubCategories.map((sub) => ({
        id: sub.id,
        slug: sub.slug,
        name: sub.name,
        categoryId: sub.categoryId,
        categorySlug: sub.category?.slug,
        count: sub._count?.products,
      }));
    }

    const map = new Map<
      string,
      {
        id: string;
        slug: string;
        name: string;
        categoryId: string;
        categorySlug?: string;
        count: number;
      }
    >();
    for (const product of productsSource) {
      const sub = product.subCategory;
      if (!sub?.slug || !sub?.name) continue;
      const existing = map.get(sub.slug);
      if (existing) {
        existing.count += 1;
      } else {
        map.set(sub.slug, {
          id: sub.id,
          slug: sub.slug,
          name: sub.name,
          categoryId: sub.categoryId || getProductCategoryKey(product),
          categorySlug: getProductCategorySlug(product),
          count: 1,
        });
      }
    }
    return Array.from(map.values());
  }, [initialSubCategories, productsSource]);

  const brandsSource = useMemo(() => {
    if (initialBrands && initialBrands.length > 0) {
      return initialBrands.map((brand) => ({
        id: brand.id,
        slug: brand.slug,
        name: brand.name,
        logoUrl: brand.logoUrl ?? null,
        count: brand._count?.products,
      }));
    }

    const map = new Map<
      string,
      {
        id: string;
        slug: string;
        name: string;
        logoUrl: string | null;
        count: number;
      }
    >();
    for (const product of productsSource) {
      const name = getProductBrandName(product);
      const slug = getProductBrandSlug(product);
      if (!name || !slug) continue;
      const existing = map.get(slug);
      if (existing) {
        existing.count += 1;
      } else {
        map.set(slug, {
          id: typeof product.brand === "object" ? product.brand.id : slug,
          slug,
          name,
          logoUrl:
            typeof product.brand === "object"
              ? (product.brand.logoUrl ?? null)
              : null,
          count: 1,
        });
      }
    }
    return Array.from(map.values());
  }, [initialBrands, productsSource]);

  // ========================================================================
  // URL AS THE SINGLE SOURCE OF TRUTH (next/navigation)
  // ========================================================================
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const searchQuery = searchParams.get("q") ?? "";
  const selectedCategories = useMemo(
    () => (searchParams.get("category") ?? "").split(",").filter(Boolean),
    [searchParams],
  );
  const selectedSubCategories = useMemo(
    () => (searchParams.get("subCategory") ?? "").split(",").filter(Boolean),
    [searchParams],
  );
  const selectedBrands = useMemo(
    () => (searchParams.get("brand") ?? "").split(",").filter(Boolean),
    [searchParams],
  );
  const selectedPriceRange = searchParams.get("price") ?? "all";
  const onlyInStock = searchParams.get("stock") === "1";
  const sortBy = (searchParams.get("sort") ?? "featured") as
    | "featured"
    | "price-asc"
    | "price-desc";
  const parsedPage = Number(searchParams.get("page") ?? "1");
  const currentPage =
    Number.isFinite(parsedPage) && parsedPage >= 1 ? Math.floor(parsedPage) : 1;

  // Input local synchronisé avec ?q= pour une saisie fluide
  const [searchInput, setSearchInput] = useState(searchQuery);
  useEffect(() => {
    setSearchInput(searchQuery);
  }, [searchQuery]);

  const updateUrlParams = useCallback(
    (updates: Record<string, string | null>, resetPage = true) => {
      const params = new URLSearchParams(searchParams.toString());

      Object.entries(updates).forEach(([key, value]) => {
        if (
          !value ||
          value === "all" ||
          value === "featured" ||
          value === "0"
        ) {
          params.delete(key);
        } else {
          params.set(key, value);
        }
      });

      if (resetPage) {
        params.delete("page");
      } else if (params.get("page") === "1") {
        params.delete("page");
      }

      const qs = params.toString();
      const nextUrl = qs ? `${pathname}?${qs}` : pathname;
      router.push(nextUrl, { scroll: false });
    },
    [searchParams, pathname, router],
  );

  // Debounce de la recherche vers l'URL
  useEffect(() => {
    if (searchInput === searchQuery) return;
    const timer = setTimeout(() => {
      updateUrlParams({ q: searchInput.trim() || null }, true);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchInput, searchQuery, updateUrlParams]);

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [quoteList, setQuoteList] = useState<string[]>([]);
  const [quickViewProduct, setQuickViewProduct] =
    useState<DomticProduct | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  // Déclenche un skeleton loader de 400ms à l'initialisation et à chaque changement d'URL
  const paramsKey = searchParams.toString();
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, SKELETON_DURATION_MS);

    return () => clearTimeout(timer);
  }, [paramsKey]);

  // Bascule catégorie (via slug dans l'URL) et retire les sous-catégories orphelines
  /*const toggleCategory = (catId: string, catSlug: string) => {
    const isRemoving = selectedCategories.includes(catSlug);
    const nextCategories = isRemoving
      ? selectedCategories.filter((c) => c !== catSlug)
      : [...selectedCategories, catSlug];

    const allowedCategoryIds = new Set(
      categoriesSource
        .filter((c) => nextCategories.includes(c.slug))
        .map((c) => c.id),
    );
    const nextSubCategories =
      nextCategories.length === 0
        ? selectedSubCategories
        : selectedSubCategories.filter((subSlug) => {
            const sub = subCategoriesSource.find((s) => s.slug === subSlug);
            return sub ? allowedCategoryIds.has(sub.categoryId) : false;
          });

    updateUrlParams(
      {
        category: nextCategories.length > 0 ? nextCategories.join(",") : null,
        subCategory:
          nextSubCategories.length > 0 ? nextSubCategories.join(",") : null,
      },
      true,
    );
  };*/

  // Bascule catégorie : sélectionne/désélectionne aussi toutes ses sous-catégories
  const toggleCategory = (catId: string, catSlug: string) => {
    const isRemoving = selectedCategories.includes(catSlug);
    const nextCategories = isRemoving
      ? selectedCategories.filter((c) => c !== catSlug)
      : [...selectedCategories, catSlug];

    const childSubSlugs = subCategoriesSource
      .filter((sub) => sub.categoryId === catId || sub.categorySlug === catSlug)
      .map((sub) => sub.slug);

    const nextSubSet = new Set(selectedSubCategories);

    if (isRemoving) {
      childSubSlugs.forEach((slug) => nextSubSet.delete(slug));
    } else {
      childSubSlugs.forEach((slug) => nextSubSet.add(slug));
    }

    const allowedCategoryIds = new Set(
      categoriesSource
        .filter((c) => nextCategories.includes(c.slug))
        .map((c) => c.id),
    );

    const nextSubCategories =
      nextCategories.length === 0
        ? Array.from(nextSubSet)
        : Array.from(nextSubSet).filter((subSlug) => {
            const sub = subCategoriesSource.find((s) => s.slug === subSlug);
            return sub ? allowedCategoryIds.has(sub.categoryId) : false;
          });

    updateUrlParams(
      {
        category: nextCategories.length > 0 ? nextCategories.join(",") : null,
        subCategory:
          nextSubCategories.length > 0 ? nextSubCategories.join(",") : null,
      },
      true,
    );
  };

  // Bascule sous-catégorie (via slug dans l'URL)
  const toggleSubCategory = (subSlug: string) => {
    const next = selectedSubCategories.includes(subSlug)
      ? selectedSubCategories.filter((s) => s !== subSlug)
      : [...selectedSubCategories, subSlug];
    updateUrlParams(
      { subCategory: next.length > 0 ? next.join(",") : null },
      true,
    );
  };

  // Bascule marque (via slug dans l'URL)
  const toggleBrand = (brandSlug: string) => {
    const next = selectedBrands.includes(brandSlug)
      ? selectedBrands.filter((b) => b !== brandSlug)
      : [...selectedBrands, brandSlug];
    updateUrlParams({ brand: next.length > 0 ? next.join(",") : null }, true);
  };

  // Réinitialiser tous les filtres (vide la query string)
  const resetFilters = () => {
    setSearchInput("");
    router.push(pathname, { scroll: false });
  };

  // Filtrage + Tri mémorisé
  const filteredProducts = useMemo(() => {
    const range =
      PRICE_RANGES.find((r) => r.id === selectedPriceRange) || PRICE_RANGES[0];

    const list = productsSource.filter((product) => {
      const brandName = getProductBrandName(product);
      const brandSlug = getProductBrandSlug(product);
      const subSlug = getProductSubCategorySlug(product);
      const subName = getProductSubCategoryLabel(product);

      if (
        searchQuery.trim() &&
        !product.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !product.sku.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !brandName.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !subName.toLowerCase().includes(searchQuery.toLowerCase())
      ) {
        return false;
      }

      if (
        selectedCategories.length > 0 &&
        !selectedCategories.includes(getProductCategorySlug(product))
      ) {
        return false;
      }

      if (
        selectedSubCategories.length > 0 &&
        (!subSlug || !selectedSubCategories.includes(subSlug))
      ) {
        return false;
      }

      if (selectedBrands.length > 0 && !selectedBrands.includes(brandSlug)) {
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
    productsSource,
    searchQuery,
    selectedCategories,
    selectedSubCategories,
    selectedBrands,
    selectedPriceRange,
    onlyInStock,
    sortBy,
  ]);

  // Pagination
  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / ITEMS_PER_PAGE),
  );
  const safePage = Math.min(currentPage, totalPages);
  const paginatedProducts = filteredProducts.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE,
  );

  // Changer de page (via URL)
  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages || page === safePage) return;
    updateUrlParams({ page: page === 1 ? null : String(page) }, false);
    const catalogTop = document.getElementById("catalog-grid-top");
    if (catalogTop) {
      catalogTop.scrollIntoView({ behavior: "smooth", block: "start" });
    }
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

  const activeFiltersCount =
    selectedCategories.length +
    selectedSubCategories.length +
    selectedBrands.length +
    (selectedPriceRange !== "all" ? 1 : 0) +
    (onlyInStock ? 1 : 0);

  // Contenu réutilisable de la barre latérale de filtres
  const renderFiltersSidebar = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-3 border-b border-slate-200">
        <span className="text-sm font-extrabold text-foreground uppercase tracking-wider">
          Filtres {activeFiltersCount > 0 && `(${activeFiltersCount})`}
        </span>
        {activeFiltersCount > 0 && (
          <button
            type="button"
            onClick={resetFilters}
            className="text-xs font-bold text-[#008BBB] hover:underline inline-flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Réinitialiser</span>
          </button>
        )}
      </div>

      {/* 1. Catégories & Sous-catégories */}
      <div>
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-3">
          Catégories &amp; Sous-catégories
        </h3>
        <div className="space-y-1.5">
          {categoriesSource.map((cat) => {
            const Icon = cat.icon;
            const checked = selectedCategories.includes(cat.slug);
            const count =
              cat.count ??
              productsSource.filter(
                (p) =>
                  getProductCategorySlug(p) === cat.slug ||
                  getProductCategoryKey(p) === cat.id,
              ).length;
            const childSubs = subCategoriesSource.filter(
              (sub) =>
                sub.categoryId === cat.id || sub.categorySlug === cat.slug,
            );

            return (
              <div key={cat.id} className="space-y-1">
                <label
                  className={`flex items-center justify-between p-2.5 rounded border cursor-pointer transition-colors ${
                    checked
                      ? "bg-[#008BBB]/10 border-[#008BBB] text-[#008BBB]"
                      : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleCategory(cat.id, cat.slug)}
                      className="sr-only"
                    />
                    <span
                      className={`w-4 h-4 rounded flex items-center justify-center border ${
                        checked
                          ? "bg-[#008BBB] border-[#008BBB] text-white"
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

                {childSubs.length > 0 && (
                  <div className="pl-5 space-y-1">
                    {childSubs.map((sub) => {
                      const subChecked = selectedSubCategories.includes(
                        sub.slug,
                      );
                      const subCount =
                        sub.count ??
                        productsSource.filter(
                          (p) => getProductSubCategorySlug(p) === sub.slug,
                        ).length;
                      return (
                        <label
                          key={sub.id}
                          className={`flex items-center justify-between px-2.5 py-1.5 rounded border text-xs cursor-pointer transition-colors ${
                            subChecked
                              ? "bg-[#008BBB]/10 border-[#008BBB]/60 text-[#008BBB] font-bold"
                              : "bg-slate-50/70 border-slate-200/80 text-slate-600 hover:bg-slate-100"
                          }`}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <input
                              type="checkbox"
                              checked={subChecked}
                              onChange={() => toggleSubCategory(sub.slug)}
                              className="sr-only"
                            />
                            <span
                              className={`w-3.5 h-3.5 rounded flex items-center justify-center border shrink-0 ${
                                subChecked
                                  ? "bg-[#008BBB] border-[#008BBB] text-white"
                                  : "border-slate-300 bg-white"
                              }`}
                            >
                              {subChecked && <Check className="w-2.5 h-2.5" />}
                            </span>
                            <span className="truncate">{sub.name}</span>
                          </div>
                          <span className="text-[10px] font-bold text-slate-400 ml-2">
                            {subCount}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                )}
              </div>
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
          {brandsSource.map((brand) => {
            const checked = selectedBrands.includes(brand.slug);
            return (
              <label
                key={brand.id}
                className="flex items-center justify-between cursor-pointer group"
              >
                <div className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleBrand(brand.slug)}
                    className="sr-only"
                  />
                  <span
                    className={`w-4 h-4 rounded flex items-center justify-center border transition-colors ${
                      checked
                        ? "bg-[#008BBB] border-[#008BBB] text-white"
                        : "border-slate-300 bg-white group-hover:border-[#008BBB]"
                    }`}
                  >
                    {checked && <Check className="w-3 h-3" />}
                  </span>
                  {brand.logoUrl && (
                    <img
                      src={brand.logoUrl}
                      alt={brand.name}
                      className="w-4 h-4 object-contain shrink-0"
                    />
                  )}
                  <span
                    className={`text-xs font-bold ${
                      checked
                        ? "text-[#008BBB]"
                        : "text-slate-700 group-hover:text-slate-950"
                    }`}
                  >
                    {brand.name}
                  </span>
                </div>
                {typeof brand.count === "number" && (
                  <span className="text-[11px] font-bold text-slate-400">
                    {brand.count}
                  </span>
                )}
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
                  onChange={() =>
                    updateUrlParams(
                      { price: range.id === "all" ? null : range.id },
                      true,
                    )
                  }
                  className="sr-only"
                />
                <span
                  className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                    active ? "border-[#008BBB]" : "border-slate-300"
                  }`}
                >
                  {active && (
                    <span className="w-2 h-2 rounded-full bg-[#008BBB]" />
                  )}
                </span>
                <span
                  className={`text-xs font-bold ${
                    active ? "text-[#008BBB]" : "text-slate-700"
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
            onClick={() =>
              updateUrlParams({ stock: onlyInStock ? null : "1" }, true)
            }
            className={`w-10 h-5 rounded-full transition-colors p-0.5 cursor-pointer ${
              onlyInStock ? "bg-[#008BBB]" : "bg-slate-300"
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
    <div className="min-h-screen bg-slate-50 text-foreground">
      {/* Corps principal : Sidebar Filtres à Gauche + Grille Produits à Droite */}
      <div
        id="catalog-grid-top"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 scroll-mt-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* COLONNE GAUCHE : FILTRES BUREAU (3 Colonnes) */}
          <aside
            aria-label="Filtres produits"
            className="hidden lg:block lg:col-span-3 bg-white rounded border border-slate-200 p-5 sticky top-20 shadow-sm"
          >
            {renderFiltersSidebar()}
          </aside>

          {/* COLONNE DROITE : BARRE RECHERCHE / TRI + LISTE PRODUITS + PAGINATION (9 Colonnes) */}
          <main className="lg:col-span-9 space-y-6">
            {/* Barre supérieure de recherche et tri */}
            <div className="bg-white rounded border border-slate-200 p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 shadow-sm">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Rechercher un produit, une marque ou une référence..."
                  className="w-full pl-10 pr-4 py-2 rounded border border-slate-300 text-sm focus:outline-none focus:border-[#008BBB]"
                />
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(true)}
                  className="lg:hidden px-3.5 py-2 rounded border border-slate-300 bg-slate-50 text-xs font-bold text-slate-800 inline-flex items-center gap-1.5"
                >
                  <SlidersHorizontal className="w-4 h-4 text-[#008BBB]" />
                  <span>
                    Filtres{" "}
                    {activeFiltersCount > 0 ? `(${activeFiltersCount})` : ""}
                  </span>
                </button>

                <select
                  aria-label="Trier les produits"
                  value={sortBy}
                  onChange={(e) =>
                    updateUrlParams(
                      {
                        sort:
                          e.target.value === "featured" ? null : e.target.value,
                      },
                      true,
                    )
                  }
                  className="px-3 py-2 rounded border border-slate-300 bg-white text-xs sm:text-sm font-bold text-slate-700 focus:outline-none focus:border-[#008BBB]"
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
                {isLoading
                  ? "Mise à jour des produits..."
                  : `${filteredProducts.length} produit${filteredProducts.length > 1 ? "s" : ""} trouvé${filteredProducts.length > 1 ? "s" : ""} — Page ${safePage} sur ${totalPages}`}
              </span>
              {activeFiltersCount > 0 && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-[#008BBB] hover:underline cursor-pointer"
                >
                  Effacer les filtres actifs
                </button>
              )}
            </div>

            {/* Grille des produits ou Skeletons (400ms) */}
            {isLoading ? (
              <div
                aria-busy="true"
                aria-label="Chargement des produits"
                className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5"
              >
                {Array.from({ length: ITEMS_PER_PAGE }).map((_, idx) => (
                  <ProductCardSkeleton key={idx} />
                ))}
              </div>
            ) : paginatedProducts.length === 0 ? (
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
                  className="px-4 py-2 rounded bg-[#008BBB] text-white text-xs font-bold cursor-pointer"
                >
                  Réinitialiser les filtres
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                  {paginatedProducts.map((product) => {
                    const isInQuote = quoteList.includes(product.id);
                    const brandName = getProductBrandName(product);
                    return (
                      <article
                        key={product.id}
                        className="bg-white rounded border border-slate-200 overflow-hidden shadow-sm transition-all flex flex-col justify-between group"
                      >
                        <div>
                          <div className="relative h-48 bg-slate-100 overflow-hidden">
                            <Link
                              prefetch={false}
                              href={`/produits/${product.slug}`}
                            >
                              <Image
                                src={getProductImage(product)}
                                alt={product.name}
                                className="w-full h-full object-cover transition-transform duration-300"
                                width={800}
                                height={600}
                              />
                            </Link>
                            {product.badge && (
                              <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded bg-[#008BBB] text-white text-[10px] font-extrabold uppercase tracking-wider">
                                {product.badge}
                              </span>
                            )}
                            <button
                              type="button"
                              aria-label="Aperçu rapide"
                              onClick={() => setQuickViewProduct(product)}
                              className="absolute top-3 right-3 p-2 rounded bg-white/90 hover:bg-white text-slate-700 hover:text-[#008BBB] shadow-sm transition-colors cursor-pointer"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="p-5 space-y-2.5">
                            <div className="flex items-center justify-between text-[11px] font-bold">
                              <span className="text-[#008BBB]">
                                {brandName}
                              </span>
                              <span className="text-slate-400">
                                Réf. {product.sku}
                              </span>
                            </div>

                            <Link
                              prefetch={false}
                              href={`/produits/${product.slug}`}
                            >
                              <h2 className="text-sm font-extrabold text-foreground leading-snug line-clamp-2 group-hover:text-[#008BBB] transition-colors">
                                {product.name}
                              </h2>
                            </Link>

                            <ul className="space-y-1 pt-1">
                              {product.specs.map((spec) => (
                                <li
                                  key={spec}
                                  className="text-[11px] text-slate-500 flex items-center gap-1.5"
                                >
                                  <span className="w-1 h-1 rounded-full bg-[#008BBB]" />
                                  <span className="truncate">{spec}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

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
                                ? "bg-slate-900 text-white"
                                : "bg-[#008BBB] hover:bg-[#00739B] text-white"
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

                {/* Pagination */}
                {totalPages > 1 && (
                  <nav
                    aria-label="Pagination du catalogue"
                    className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200"
                  >
                    <span className="text-xs font-bold text-slate-500">
                      Affichage {(safePage - 1) * ITEMS_PER_PAGE + 1}–
                      {Math.min(
                        safePage * ITEMS_PER_PAGE,
                        filteredProducts.length,
                      )}{" "}
                      sur {filteredProducts.length} produits
                    </span>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={safePage === 1}
                        onClick={() => handlePageChange(safePage - 1)}
                        className="px-3 py-2 rounded border border-slate-300 bg-white text-xs font-bold text-slate-700 hover:border-[#008BBB] hover:text-[#008BBB] disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center gap-1 cursor-pointer transition-colors"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        <span>Précédent</span>
                      </button>

                      {Array.from({ length: totalPages }).map((_, idx) => {
                        const pageNum = idx + 1;
                        const active = pageNum === safePage;
                        return (
                          <button
                            key={pageNum}
                            type="button"
                            aria-current={active ? "page" : undefined}
                            onClick={() => handlePageChange(pageNum)}
                            className={`w-9 h-9 rounded text-xs font-extrabold transition-colors cursor-pointer ${
                              active
                                ? "bg-[#008BBB] text-white shadow-sm"
                                : "bg-white border border-slate-300 text-slate-700 hover:border-[#008BBB] hover:text-[#008BBB]"
                            }`}
                          >
                            {pageNum}
                          </button>
                        );
                      })}

                      <button
                        type="button"
                        disabled={safePage === totalPages}
                        onClick={() => handlePageChange(safePage + 1)}
                        className="px-3 py-2 rounded border border-slate-300 bg-white text-xs font-bold text-slate-700 hover:border-[#008BBB] hover:text-[#008BBB] disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center gap-1 cursor-pointer transition-colors"
                      >
                        <span>Suivant</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </nav>
                )}
              </>
            )}
          </main>
        </div>
      </div>

      {/* Tiroir Filtres Mobile */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            aria-hidden="true"
            onClick={() => setMobileFiltersOpen(false)}
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm"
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
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
          />
          <div className="relative z-10 bg-white rounded border border-slate-200 max-w-lg w-full overflow-hidden shadow-2xl">
            <div className="relative h-56 bg-slate-100">
              <img
                src={getProductImage(quickViewProduct)}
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
                <span className="text-[#008BBB]">
                  {getProductBrandName(quickViewProduct)} •{" "}
                  {getProductCategoryLabel(quickViewProduct)}
                  {getProductSubCategoryLabel(quickViewProduct)
                    ? ` / ${getProductSubCategoryLabel(quickViewProduct)}`
                    : ""}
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
                    <CheckCircle2 className="w-4 h-4 text-[#008BBB]" />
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
                  className="px-5 py-2.5 rounded bg-[#008BBB] hover:bg-[#00739B] text-white text-xs font-bold cursor-pointer"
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
          className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-4 py-2.5 rounded shadow-lg text-xs font-bold"
        >
          {toast}
        </div>
      )}
    </div>
  );
}

export default DomticProductsListingPage;
