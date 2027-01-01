import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { createProduct } from "@/lib/actions/products";
import { ProductForm } from "../../Components/ProductForm";

export default async function NewProductPage() {
  const [categories, subCategories, brands] = await Promise.all([
    prisma.category.findMany({ orderBy: { name: "asc" } }),
    prisma.subCategory.findMany({ orderBy: { name: "asc" } }),
    prisma.brand.findMany({ orderBy: { name: "asc" } }),
  ]);

  return (
    <>
      <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center sticky top-0 z-30">
        <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 pl-10 lg:pl-0">
          Nouveau Produit
        </h1>
      </header>
      <main className="p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
        {categories.length === 0 || brands.length === 0 ? (
          <div className="bg-white rounded border border-slate-200 p-6 max-w-xl text-sm text-slate-700 space-y-3">
            <p className="font-bold">
              Vous devez créer au moins une catégorie et une marque avant
              d&apos;ajouter un produit.
            </p>
            <div className="flex gap-2">
              <Link
                href="/admin/categories/new"
                className="px-4 py-2 rounded bg-primary text-white text-xs font-bold"
              >
                Créer une catégorie
              </Link>
              <Link
                href="/admin/brands/new"
                className="px-4 py-2 rounded border border-slate-300 text-xs font-bold"
              >
                Créer une marque
              </Link>
            </div>
          </div>
        ) : (
          <ProductForm
            action={createProduct}
            categories={categories}
            subCategories={subCategories}
            brands={brands}
            submitLabel="Ajouter le produit"
          />
        )}
      </main>
    </>
  );
}
