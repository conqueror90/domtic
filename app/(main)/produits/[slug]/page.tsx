import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Container from "@/app/Components/Container";
import Breadcrumbs from "@/app/Components/Layout/BreadCrumbs";
import {
  ProductDetailPage,
  type ProductDetailData,
} from "@/app/Components/produit/ProductDetailPage";
import ProductDetailSuspense from "@/app/Components/produit/ProductDetailSuspense";
import { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return {
      title: "Produit introuvable | Domtic",
    };
  }

  const categoryName = product.category?.name;
  const description = categoryName
    ? `${product.name} (${product.brand}) — ${categoryName}. Disponible chez Domtic.`
    : `${product.name} (${product.brand}) — Équipement professionnel Domtic.`;

  return {
    title: `${product.name}`,
    description,
    openGraph: {
      title: `${product.name} | Domtic`,
      description,
      images: product.images[0] ? [{ url: product.images[0] }] : undefined,
    },
  };
}

async function getProductBySlug(
  slug: string,
): Promise<ProductDetailData | null> {
  const product = await prisma.product.findFirst({
    where: {
      OR: [{ slug }, { sku: slug }, { id: slug }],
    },
    include: {
      category: true,
    },
  });

  if (!product) return notFound();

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

async function ProductDetailRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ProductDetailLoader slug={slug} />;
}

export function ProductDetailFallback() {
  return (
    <div
      aria-busy="true"
      aria-label="Chargement de la fiche produit"
      className="min-h-screen bg-slate-50 animate-pulse"
    >
      {/* Breadcrumb skeleton */}
      <div className="bg-white border-b border-slate-200">
        <Container className="py-4">
          <div className="flex items-center gap-2">
            <div className="h-3.5 w-16 bg-slate-200 rounded" />
            <div className="h-3.5 w-3 bg-slate-100 rounded" />
            <div className="h-3.5 w-28 bg-slate-200 rounded" />
            <div className="h-3.5 w-3 bg-slate-100 rounded" />
            <div className="h-3.5 w-44 bg-slate-200 rounded" />
          </div>
        </Container>
      </div>

      <Container className="py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Colonne gauche : Galerie + Réassurance */}
          <div className="lg:col-span-6 space-y-4">
            <div className="h-[360px] sm:h-[440px] w-full bg-white rounded border border-slate-200 p-4">
              <div className="h-full w-full bg-slate-200 rounded" />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="h-24 bg-white rounded border border-slate-200 p-2">
                <div className="h-full w-full bg-slate-200 rounded" />
              </div>
              <div className="h-24 bg-white rounded border border-slate-200 p-2">
                <div className="h-full w-full bg-slate-200 rounded" />
              </div>
              <div className="h-24 bg-white rounded border border-slate-200 p-2">
                <div className="h-full w-full bg-slate-200 rounded" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="h-12 bg-white rounded border border-slate-200" />
              <div className="h-12 bg-white rounded border border-slate-200" />
              <div className="h-12 bg-white rounded border border-slate-200" />
            </div>
          </div>

          {/* Colonne droite : Configurateur */}
          <div className="lg:col-span-6 bg-white rounded border border-slate-200 p-6 sm:p-8 space-y-6">
            <div className="flex justify-between">
              <div className="h-3.5 w-36 bg-slate-200 rounded" />
              <div className="h-3.5 w-24 bg-slate-200 rounded" />
            </div>

            <div className="space-y-2.5">
              <div className="h-8 w-5/6 bg-slate-200 rounded" />
              <div className="h-4 w-full bg-slate-100 rounded" />
              <div className="h-4 w-2/3 bg-slate-100 rounded" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="h-4 bg-slate-100 rounded" />
              <div className="h-4 bg-slate-100 rounded" />
              <div className="h-4 bg-slate-100 rounded" />
              <div className="h-4 bg-slate-100 rounded" />
            </div>

            <div className="space-y-2.5 pt-2">
              <div className="h-3 w-32 bg-slate-200 rounded" />
              <div className="flex gap-2.5">
                <div className="h-10 w-28 bg-slate-100 rounded border border-slate-200" />
                <div className="h-10 w-28 bg-slate-100 rounded border border-slate-200" />
              </div>
            </div>

            <div className="space-y-2">
              <div className="h-3 w-36 bg-slate-200 rounded" />
              <div className="h-16 bg-slate-100 rounded border border-slate-200" />
              <div className="h-16 bg-slate-100 rounded border border-slate-200" />
              <div className="h-16 bg-slate-100 rounded border border-slate-200" />
            </div>

            <div className="h-24 bg-slate-100 rounded border border-slate-200" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="h-12 bg-slate-200 rounded" />
              <div className="h-12 bg-slate-100 rounded border border-slate-200" />
            </div>
          </div>
        </div>

        {/* Onglets skeleton */}
        <div className="mt-12 bg-white rounded border border-slate-200 overflow-hidden">
          <div className="flex gap-4 px-6 py-4 border-b border-slate-200 bg-slate-50">
            <div className="h-5 w-44 bg-slate-200 rounded" />
            <div className="h-5 w-32 bg-slate-200 rounded" />
            <div className="h-5 w-36 bg-slate-200 rounded" />
          </div>
          <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="h-12 bg-slate-100 rounded border border-slate-200" />
            <div className="h-12 bg-slate-100 rounded border border-slate-200" />
            <div className="h-12 bg-slate-100 rounded border border-slate-200" />
            <div className="h-12 bg-slate-100 rounded border border-slate-200" />
          </div>
        </div>
      </Container>
    </div>
  );
}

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
