import { cacheTag } from "next/cache";
import { prisma } from "@/lib/prisma";
import DomticProductsCatalogClient, {
  DomticProductsListingPage,
} from "@/app/ai/DomticProductsCatalogClient";
import { Metadata } from "next";
import Container from "@/app/Components/Container";
import Breadcrumbs from "@/app/Components/Layout/BreadCrumbs";
import PageHeading from "@/app/Components/Layout/PageHeading";

export const metadata: Metadata = {
  title: "Catalogue Produits",
};

async function getCatalogData() {
  "use cache";
  cacheTag("catalog");

  const [categories, products] = await Promise.all([
    prisma.category.findMany({
      where: { active: true },
      orderBy: { name: "asc" },
      include: {
        _count: { select: { products: true } },
      },
    }),
    prisma.product.findMany({
      include: { category: true },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  return { categories, products };
}

export default async function ProductsListingPage() {
  const { categories, products } = await getCatalogData();

  return (
    <>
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
        <DomticProductsListingPage
          initialCategories={categories}
          initialProducts={products}
        />
      </div>
    </>
  );
}
