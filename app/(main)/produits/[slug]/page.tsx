import { notFound } from "next/navigation";
import { cacheTag } from "next/cache";
import { prisma } from "@/lib/prisma";
import Container from "@/app/Components/Container";
import Breadcrumbs from "@/app/Components/Layout/BreadCrumbs";
import {
  ProductDetailPage,
  type ProductDetailData,
} from "@/app/Components/produit/ProductDetailPage";
import ProductDetailSuspense from "@/app/Components/produit/ProductDetailSuspense";

// ============================================================================
// FETCH PRODUIT PAR SLUG (avec fallback SKU/ID optionnel)
// ============================================================================
async function getProductBySlug(
  slug: string,
): Promise<ProductDetailData | null> {
  /*"use cache";

  cacheTag("catalog");*/

  const product = await prisma.product.findFirst({
    where: {
      OR: [{ slug }, { sku: slug }, { id: slug }],
    },
    include: {
      category: true,
    },
  });

  if (!product) return null;

  return {
    id: product.id,
    sku: product.sku,
    slug: product.slug,
    brand: product.brand,
    name: product.name,
    priceDzd: product.priceDzd,
    stock: product.stock,
    inStock: product.inStock,
    badge: product.badge,
    images: Array.isArray(product.images) ? (product.images as string[]) : [],
    specs: Array.isArray(product.specs) ? (product.specs as string[]) : [],
    category: product.category
      ? {
          id: product.category.id,
          name: product.category.name,
          slug: product.category.slug,
        }
      : null,
  };
}

// ============================================================================
// LOADER ASYNCHRONE
// ============================================================================
async function ProductDetailLoader({ slug }: { slug: string }) {
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <>
      <div className="bg-white border-b border-slate-200">
        <Container className="py-4">
          <Breadcrumbs
            labels={{
              produits: "Catalogue Produits",
              [slug]: product.name,
            }}
          />
        </Container>
      </div>

      <ProductDetailPage product={product} />
    </>
  );
}

// ============================================================================
// RESOLUTION DES PARAMÈTRES DYNAMIQUES
// IMPORTANT: This component must remain inside Suspense.
// ============================================================================
async function ProductDetailRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return <ProductDetailLoader slug={slug} />;
}

// ============================================================================
// SKELETON FALLBACK
// ============================================================================
function ProductDetailFallback() {
  return (
    <div
      aria-busy="true"
      aria-label="Chargement de la fiche produit"
      className="min-h-screen bg-slate-50"
    >
      <div className="bg-white border-b border-slate-200">
        <Container className="py-4">
          <div className="h-4 w-56 bg-slate-200 rounded animate-pulse" />
        </Container>
      </div>

      <Container className="py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start animate-pulse">
          <div className="lg:col-span-6 space-y-4">
            <div className="h-[360px] sm:h-[440px] bg-slate-200 rounded border border-slate-200" />

            <div className="grid grid-cols-3 gap-3">
              <div className="h-24 bg-slate-200 rounded border border-slate-200" />
              <div className="h-24 bg-slate-200 rounded border border-slate-200" />
              <div className="h-24 bg-slate-200 rounded border border-slate-200" />
            </div>
          </div>

          <div className="lg:col-span-6 bg-white rounded border border-slate-200 p-6 sm:p-8 space-y-5">
            <div className="h-3 w-36 bg-slate-200 rounded" />
            <div className="h-8 w-4/5 bg-slate-200 rounded" />
            <div className="h-4 w-full bg-slate-100 rounded" />
            <div className="h-24 w-full bg-slate-100 rounded" />
            <div className="h-28 w-full bg-slate-100 rounded" />
            <div className="h-12 w-full bg-slate-200 rounded" />
          </div>
        </div>
      </Container>
    </div>
  );
}

// ============================================================================
// PAGE DYNAMIQUE : /produits/[slug]
// ============================================================================
export default function SingleProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <ProductDetailSuspense fallback={<ProductDetailFallback />}>
      <ProductDetailRoute params={params} />
    </ProductDetailSuspense>
  );
}
