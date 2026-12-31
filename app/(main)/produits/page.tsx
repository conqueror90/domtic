import { Suspense } from "react";
import { cacheTag } from "next/cache";
import { prisma } from "@/lib/prisma";
import {
  DomticProductsListingPage,
  type DomticProduct,
} from "@/app/ai/DomticProductsListingPage";
import Container from "@/app/Components/Container";
import Breadcrumbs from "@/app/Components/Layout/BreadCrumbs";
import PageHeading from "@/app/Components/Layout/PageHeading";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Catalogue Produits",
};

// ============================================================================
// FETCH DATA AVEC CACHE (Next.js 16 - compatible cacheComponents / PPR)
// ============================================================================
async function getCatalogData() {
  /*"use cache";
  cacheTag("catalog");*/

  const [categories, subCategories, brands, products] = await Promise.all([
    prisma.category.findMany({
      where: { active: true },
      orderBy: { name: "asc" },
      include: {
        _count: { select: { products: true } },
      },
    }),
    prisma.subCategory.findMany({
      where: { active: true },
      orderBy: { name: "asc" },
      include: {
        category: { select: { id: true, name: true, slug: true } },
        _count: { select: { products: true } },
      },
    }),
    prisma.brand.findMany({
      where: { active: true },
      orderBy: { name: "asc" },
      include: {
        _count: { select: { products: true } },
      },
    }),
    prisma.product.findMany({
      include: {
        category: true,
        subCategory: true,
        brand: true,
      },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  // Normalisation de `images` (Prisma Json) et `specs` pour le composant client
  const normalizedProducts: DomticProduct[] = products.map((product) => ({
    ...product,
    images: Array.isArray(product.images) ? (product.images as string[]) : [],
    specs: Array.isArray(product.specs) ? (product.specs as string[]) : [],
  }));

  return { categories, subCategories, brands, products: normalizedProducts };
}

// ============================================================================
// LOADER ASYNCHRONE ENVELOPPÉ DANS <Suspense>
// ============================================================================
async function ProductsCatalogLoader() {
  const { categories, subCategories, brands, products } =
    await getCatalogData();

  return (
    <DomticProductsListingPage
      initialCategories={categories}
      initialSubCategories={subCategories}
      initialBrands={brands}
      initialProducts={products}
    />
  );
}

// ============================================================================
// FALLBACK PENDANT LE CHARGEMENT SERVEUR
// ============================================================================
function CatalogPageFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 text-sm font-bold text-slate-500">
      Chargement du catalogue Domtic...
    </div>
  );
}

// ============================================================================
// PAGE PRINCIPALE : /produits
// ============================================================================
export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-foreground">
      <div className="relative bg-white border-b border-slate-200">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:40px_40px] opacity-35"
        />
        <Container className="relative z-10 py-8">
          <Breadcrumbs labels={{ produits: "Catalogue Produits" }} />

          <PageHeading
            title="Équipements & Solutions"
            highlightedText="Domtic"
            description="Matériel professionnel garanti — vente au détail, installation sur site et devis entreprise."
          />
        </Container>
      </div>
      <Suspense fallback={<CatalogPageFallback />}>
        <ProductsCatalogLoader />
      </Suspense>
    </div>
  );
}
