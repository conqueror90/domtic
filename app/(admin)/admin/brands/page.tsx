import Link from "next/link";
import { Plus, Pencil, Search } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { deleteBrand } from "@/lib/actions/brands";
import { DeleteButton } from "../Components/DeleteButton";
import { importBrandsCsv } from "@/lib/actions/import";
import { CsvImportButton } from "@/app/Components/Admin/CSVImportButton";

export default async function BrandsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;

  const brands = await prisma.brand.findMany({
    where: q
      ? {
          OR: [
            { name: { contains: q, mode: "insensitive" } },
            { slug: { contains: q, mode: "insensitive" } },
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
          Gestion des Marques
        </h1>
        <div className="flex gap-2.5 items-center">
          <CsvImportButton action={importBrandsCsv} />
          <Link
            href="/admin/brands/new"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-primary hover:bg-[#00739B] text-white text-xs font-bold shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Nouvelle Marque</span>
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
                placeholder="Rechercher une marque..."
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
                  <th className="px-5 py-3">Marque</th>
                  <th className="px-5 py-3">Slug</th>
                  <th className="px-5 py-3">Produits</th>
                  <th className="px-5 py-3">Statut</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {brands.map((brand) => (
                  <tr
                    key={brand.id}
                    className="hover:bg-slate-50/80 transition-colors"
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        {brand.logoUrl ? (
                          <img
                            src={brand.logoUrl}
                            alt={brand.name}
                            className="w-8 h-8 rounded object-contain border border-slate-200 bg-white p-0.5"
                          />
                        ) : (
                          <div className="w-8 h-8 rounded bg-slate-100 text-slate-500 text-xs font-extrabold flex items-center justify-center">
                            {brand.name.slice(0, 2).toUpperCase()}
                          </div>
                        )}
                        <div>
                          <div className="font-bold text-slate-900">
                            {brand.name}
                          </div>
                          <div className="text-xs text-slate-500 max-w-md truncate">
                            {brand.description || "Aucune description"}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs text-slate-500">
                      {brand.slug}
                    </td>
                    <td className="px-5 py-3.5 text-xs font-bold text-slate-700">
                      {brand._count.products}
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                          brand.active
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : "bg-slate-100 text-slate-600 border border-slate-200"
                        }`}
                      >
                        {brand.active ? "Active" : "Masquée"}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right whitespace-nowrap">
                      <Link
                        href={`/admin/brands/${brand.id}/edit`}
                        aria-label={`Modifier ${brand.name}`}
                        className="inline-flex p-2 rounded text-slate-600 hover:text-primary hover:bg-primary/10 transition-colors"
                      >
                        <Pencil className="w-4 h-4" />
                      </Link>
                      <DeleteButton
                        itemName={brand.name}
                        onDelete={async () => {
                          "use server";
                          return deleteBrand(brand.id);
                        }}
                      />
                    </td>
                  </tr>
                ))}
                {brands.length === 0 && (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-5 py-10 text-center text-xs font-bold text-slate-500"
                    >
                      Aucune marque trouvée.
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
