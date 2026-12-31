import Link from "next/link";
import {
  FolderTree,
  Award,
  Box,
  Tag,
  TrendingUp,
  ArrowUpRight,
  Layers,
} from "lucide-react";
import { prisma } from "@/lib/prisma";

export default async function AdminOverviewPage() {
  const [totalCategories, totalSubCategories, totalBrands, products] =
    await Promise.all([
      prisma.category.count(),
      prisma.subCategory.count(),
      prisma.brand.count(),
      prisma.product.findMany({
        select: { priceDzd: true, stock: true, inStock: true },
      }),
    ]);

  const totalProducts = products.length;
  const inStockCount = products.filter((p) => p.inStock && p.stock > 0).length;
  const lowStockCount = products.filter(
    (p) => p.stock > 0 && p.stock <= 5,
  ).length;
  const totalInventoryValue = products.reduce(
    (acc, p) => acc + p.priceDzd * p.stock,
    0,
  );

  return (
    <>
      <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center sticky top-0 z-30">
        <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 pl-10 lg:pl-0">
          Tableau de bord
        </h1>
      </header>

      <main className="p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="bg-white rounded border border-slate-200 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-500 uppercase">
                Catégories
              </span>
              <FolderTree className="w-4 h-4 text-primary" />
            </div>
            <div className="text-2xl font-extrabold">{totalCategories}</div>
          </div>

          <div className="bg-white rounded border border-slate-200 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-500 uppercase">
                Sous-catégories
              </span>
              <Layers className="w-4 h-4 text-primary" />
            </div>
            <div className="text-2xl font-extrabold">{totalSubCategories}</div>
          </div>

          <div className="bg-white rounded border border-slate-200 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-500 uppercase">
                Marques
              </span>
              <Award className="w-4 h-4 text-primary" />
            </div>
            <div className="text-2xl font-extrabold">{totalBrands}</div>
          </div>

          <div className="bg-white rounded border border-slate-200 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-500 uppercase">
                Produits
              </span>
              <Box className="w-4 h-4 text-primary" />
            </div>
            <div className="text-2xl font-extrabold">{totalProducts}</div>
            <div className="text-[11px] font-semibold text-emerald-600 mt-1">
              {inStockCount} en stock
            </div>
          </div>

          <div className="bg-white rounded border border-slate-200 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-500 uppercase">
                Stock faible
              </span>
              <Tag className="w-4 h-4 text-amber-500" />
            </div>
            <div className="text-2xl font-extrabold">{lowStockCount}</div>
          </div>

          <div className="bg-white rounded border border-slate-200 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-500 uppercase">
                Valeur Stock
              </span>
              <TrendingUp className="w-4 h-4 text-primary" />
            </div>
            <div className="text-xl font-extrabold">
              {totalInventoryValue.toLocaleString("fr-DZ")}{" "}
              <span className="text-xs font-bold text-slate-500">DA</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "Gérer les Catégories",
              desc: "Créez et organisez les rayons de votre boutique.",
              href: "/admin/categories",
            },
            {
              title: "Gérer les Sous-catégories",
              desc: "Structurez vos sous-rayons et rattachez-les à une catégorie parente.",
              href: "/admin/subcategories",
            },
            {
              title: "Gérer les Marques",
              desc: "Ajoutez vos marques partenaires et leurs logos.",
              href: "/admin/brands",
            },
            {
              title: "Gérer les Produits",
              desc: "Gérez les SKU, prix en DA, stocks et fiches techniques.",
              href: "/admin/products",
            },
          ].map((card) => (
            <div
              key={card.href}
              className="bg-white rounded border border-slate-200 p-6 shadow-sm flex flex-col justify-between gap-4"
            >
              <div>
                <h2 className="text-base font-extrabold text-slate-900">
                  {card.title}
                </h2>
                <p className="text-xs text-slate-600 mt-1">{card.desc}</p>
              </div>
              <Link
                href={card.href}
                className="self-start px-4 py-2 rounded bg-primary/10 text-primary hover:bg-primary hover:text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
              >
                <span>Ouvrir</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}
