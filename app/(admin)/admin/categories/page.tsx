import Link from "next/link";
import { Plus, Pencil, Search } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { deleteCategory } from "@/lib/actions/categories";
import { DeleteButton } from "../Components/DeleteButton";
import { CsvImportButton } from "@/app/Components/Admin/CSVImportButton";
import { importCategoriesCsv } from "@/lib/actions/import";

export default async function CategoriesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;

  const categories = await prisma.category.findMany({
    where: q
      ? {
          OR: [
            { name: { contains: q, mode: "insensitive" } },
            { slug: { contains: q, mode: "insensitive" } },
            { description: { contains: q, mode: "insensitive" } },
          ],
        }
      : undefined,
    include: { _count: { select: { products: true } } },
    orderBy: { createdAt: "desc" },
  });

  return (
    <>
      <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between sticky top-0 z-30">
        <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 pl-10 lg:pl-0">
          Gestion des Catégories
        </h1>
        <div className="flex gap-2.5 items-center">
          <CsvImportButton action={importCategoriesCsv} />
          <Link
            href="/admin/categories/new"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-primary hover:bg-[#00739B] text-white text-xs font-bold shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Nouvelle Catégorie</span>
          </Link>
        </div>
      </header>

      <main className="p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
        <div className="bg-white rounded border border-slate-200 shadow-sm overflow-hidden">
          <form
            method="GET"
            className="p-4 sm:p-5 border-b border-slate-200 flex items-center gap-3"
          >
            <div className="relative flex-1 max-w-sm">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                name="q"
                defaultValue={q}
                placeholder="Rechercher une catégorie..."
                className="w-full pl-9 pr-3 py-2 rounded border border-slate-300 text-xs sm:text-sm focus:outline-none focus:border-primary"
              />
            </div>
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
                  <th className="px-5 py-3">Catégorie</th>
                  <th className="px-5 py-3">Slug</th>
                  <th className="px-5 py-3">Produits</th>
                  <th className="px-5 py-3">Statut</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {categories.map((cat) => (
                  <tr
                    key={cat.id}
                    className="hover:bg-slate-50/80 transition-colors"
                  >
                    <td className="px-5 py-3.5">
                      <div className="font-bold text-slate-900">{cat.name}</div>
                      <div className="text-xs text-slate-500 max-w-md truncate">
                        {cat.description || "Aucune description"}
                      </div>
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs text-slate-500">
                      {cat.slug}
                    </td>
                    <td className="px-5 py-3.5 text-xs font-bold text-slate-700">
                      {cat._count.products}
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
                      <Link
                        href={`/admin/categories/${cat.id}/edit`}
                        aria-label={`Modifier ${cat.name}`}
                        className="inline-flex p-2 rounded text-slate-600 hover:text-primary hover:bg-primary/10 transition-colors"
                      >
                        <Pencil className="w-4 h-4" />
                      </Link>
                      <DeleteButton
                        itemName={cat.name}
                        onDelete={async () => {
                          "use server";
                          return deleteCategory(cat.id);
                        }}
                      />
                    </td>
                  </tr>
                ))}
                {categories.length === 0 && (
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
      </main>
    </>
  );
}
