import Link from "next/link";
import { Plus, Pencil, Search } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { deleteProduct } from "@/lib/actions/products";
import { DeleteButton } from "../Components/DeleteButton";
import { importProductsCsv } from "@/lib/actions/import";
import { CsvImportButton } from "@/app/Components/Admin/CSVImportButton";

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string;
    category?: string;
    subCategory?: string;
    brand?: string;
  }>;
}) {
  const {
    q = "",
    category = "all",
    subCategory = "all",
    brand = "all",
  } = await searchParams;

  const [products, categories, subCategories, brands] = await Promise.all([
    prisma.product.findMany({
      where: {
        ...(category !== "all" ? { categoryId: category } : {}),
        ...(subCategory !== "all" ? { subCategoryId: subCategory } : {}),
        ...(brand !== "all" ? { brandId: brand } : {}),
        ...(q
          ? {
              OR: [
                { name: { contains: q, mode: "insensitive" } },
                { sku: { contains: q, mode: "insensitive" } },
                { brand: { name: { contains: q, mode: "insensitive" } } },
                { subCategory: { name: { contains: q, mode: "insensitive" } } },
              ],
            }
          : {}),
      },
      include: { category: true, subCategory: true, brand: true },
      orderBy: { createdAt: "desc" },
    }),
    prisma.category.findMany({ orderBy: { name: "asc" } }),
    prisma.subCategory.findMany({
      where: category !== "all" ? { categoryId: category } : undefined,
      orderBy: { name: "asc" },
    }),
    prisma.brand.findMany({ orderBy: { name: "asc" } }),
  ]);

  return (
    <>
      <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between sticky top-0 z-30">
        <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 pl-10 lg:pl-0">
          Gestion des Produits
        </h1>
        <div className="flex gap-2.5 items-center">
          <CsvImportButton action={importProductsCsv} />
          <Link
            href="/admin/products/new"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-primary hover:bg-[#00739B] text-white text-xs font-bold shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Nouveau Produit</span>
          </Link>
        </div>
      </header>

      <main className="p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
        <div className="bg-white rounded border border-slate-200 shadow-sm overflow-hidden">
          <form
            method="GET"
            className="p-4 sm:p-5 border-b border-slate-200 flex flex-col md:flex-row md:items-center gap-2.5 flex-wrap"
          >
            <div className="relative flex-1 min-w-[220px] max-w-sm">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                name="q"
                defaultValue={q}
                placeholder="Rechercher produit, SKU, marque..."
                className="w-full pl-9 pr-3 py-2 rounded border border-slate-300 text-xs sm:text-sm focus:outline-none focus:border-primary"
              />
            </div>

            <select
              name="category"
              defaultValue={category}
              className="px-3 py-2 rounded border border-slate-300 bg-white text-xs sm:text-sm font-bold text-slate-700 focus:outline-none focus:border-primary"
            >
              <option value="all">Toutes les catégories</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>

            <select
              name="subCategory"
              defaultValue={subCategory}
              className="px-3 py-2 rounded border border-slate-300 bg-white text-xs sm:text-sm font-bold text-slate-700 focus:outline-none focus:border-primary"
            >
              <option value="all">Toutes les sous-catégories</option>
              {subCategories.map((sc) => (
                <option key={sc.id} value={sc.id}>
                  {sc.name}
                </option>
              ))}
            </select>

            <select
              name="brand"
              defaultValue={brand}
              className="px-3 py-2 rounded border border-slate-300 bg-white text-xs sm:text-sm font-bold text-slate-700 focus:outline-none focus:border-primary"
            >
              <option value="all">Toutes les marques</option>
              {brands.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>

            <button
              type="submit"
              className="px-3.5 py-2 rounded border border-slate-300 bg-white hover:bg-slate-100 text-xs font-bold text-slate-700 cursor-pointer"
            >
              Filtrer
            </button>
          </form>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                  <th className="px-5 py-3">Produit / SKU</th>
                  <th className="px-5 py-3">Catégorie</th>
                  <th className="px-5 py-3">Sous-catégorie</th>
                  <th className="px-5 py-3">Marque</th>
                  <th className="px-5 py-3">Prix (DA)</th>
                  <th className="px-5 py-3">Stock</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {products.map((prod) => (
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
                      {prod.category.name}
                    </td>
                    <td className="px-5 py-3.5 text-xs font-semibold text-slate-600">
                      {prod.subCategory?.name || "—"}
                    </td>
                    <td className="px-5 py-3.5 text-xs font-semibold text-slate-600">
                      {prod.brand.name}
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
                        {prod.stock > 0 ? `${prod.stock} en stock` : "Rupture"}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right whitespace-nowrap">
                      <Link
                        href={`/admin/products/${prod.id}/edit`}
                        aria-label={`Modifier ${prod.name}`}
                        className="inline-flex p-2 rounded text-slate-600 hover:text-primary hover:bg-primary/10 transition-colors"
                      >
                        <Pencil className="w-4 h-4" />
                      </Link>
                      <DeleteButton
                        itemName={prod.name}
                        onDelete={async () => {
                          "use server";
                          return deleteProduct(prod.id);
                        }}
                      />
                    </td>
                  </tr>
                ))}
                {products.length === 0 && (
                  <tr>
                    <td
                      colSpan={7}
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
      </main>
    </>
  );
}
