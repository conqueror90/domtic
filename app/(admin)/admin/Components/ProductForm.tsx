"use client";

import React, { useActionState, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Save } from "lucide-react";
import { toSlug } from "@/lib/utils/slug";
import type { ActionState } from "@/lib/actions/categories";
import { ProductImageDropzone } from "./ProductImageDropzone";

interface SubCategoryOption {
  id: string;
  name: string;
  categoryId: string;
}

interface ProductFormProps {
  action: (prevState: ActionState, formData: FormData) => Promise<ActionState>;
  categories: { id: string; name: string }[];
  subCategories: SubCategoryOption[];
  brands: { id: string; name: string }[];
  initialData?: {
    sku: string;
    name: string;
    slug: string;
    categoryId: string;
    subCategoryId?: string | null;
    brandId: string;
    priceDzd: number;
    stock: number;
    badge: string | null;
    specs: string[];
    images: unknown;
  };
  submitLabel: string;
}

export function ProductForm({
  action,
  categories,
  subCategories,
  brands,
  initialData,
  submitLabel,
}: ProductFormProps) {
  const [state, formAction, isPending] = useActionState(action, null);
  const [name, setName] = useState(initialData?.name ?? "");
  const [slug, setSlug] = useState(initialData?.slug ?? "");
  const [categoryId, setCategoryId] = useState(
    initialData?.categoryId ?? categories[0]?.id ?? "",
  );
  const [subCategoryId, setSubCategoryId] = useState(
    initialData?.subCategoryId ?? "",
  );

  const [images, setImages] = useState<string[]>(() =>
    Array.isArray(initialData?.images)
      ? (initialData.images as string[]).filter(Boolean).slice(0, 4)
      : [],
  );

  const availableSubCategories = useMemo(
    () => subCategories.filter((sc) => sc.categoryId === categoryId),
    [subCategories, categoryId],
  );

  return (
    <form
      action={formAction}
      className="bg-white rounded border border-slate-200 shadow-sm overflow-hidden max-w-3xl"
    >
      <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
        {state?.error && (
          <div className="sm:col-span-2 p-3 rounded bg-red-50 border border-red-200 text-xs font-bold text-red-700">
            {state.error}
          </div>
        )}

        <div className="sm:col-span-2">
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            Nom du produit *
          </label>
          <input
            type="text"
            name="name"
            required
            value={name}
            onChange={(e) => {
              const val = e.target.value;
              setName(val);
              if (!initialData) setSlug(toSlug(val));
            }}
            placeholder="Ex. Caméra IP Dôme 4K ColorVu PoE"
            className="w-full px-3.5 py-2.5 rounded border border-slate-300 text-sm focus:outline-none focus:border-primary"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            Slug URL
          </label>
          <input
            type="text"
            name="slug"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            placeholder="camera-ip-dome-4k"
            className="w-full px-3.5 py-2.5 rounded border border-slate-300 text-sm font-mono focus:outline-none focus:border-primary"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            Référence (SKU) *
          </label>
          <input
            type="text"
            name="sku"
            required
            defaultValue={initialData?.sku ?? ""}
            placeholder="DOM-CAM-001"
            className="w-full px-3.5 py-2.5 rounded border border-slate-300 text-sm font-mono focus:outline-none focus:border-primary"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            Catégorie *
          </label>
          <select
            name="categoryId"
            required
            value={categoryId}
            onChange={(e) => {
              const nextCatId = e.target.value;
              setCategoryId(nextCatId);
              if (
                subCategoryId &&
                !subCategories.some(
                  (sc) =>
                    sc.id === subCategoryId && sc.categoryId === nextCatId,
                )
              ) {
                setSubCategoryId("");
              }
            }}
            className="w-full px-3.5 py-2.5 rounded border border-slate-300 bg-white text-sm focus:outline-none focus:border-primary"
          >
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            Sous-catégorie (optionnel)
          </label>
          <select
            name="subCategoryId"
            value={subCategoryId}
            onChange={(e) => setSubCategoryId(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded border border-slate-300 bg-white text-sm focus:outline-none focus:border-primary"
          >
            <option value="">Aucune sous-catégorie</option>
            {availableSubCategories.map((sc) => (
              <option key={sc.id} value={sc.id}>
                {sc.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            Marque *
          </label>
          <select
            name="brandId"
            required
            defaultValue={initialData?.brandId ?? brands[0]?.id ?? ""}
            className="w-full px-3.5 py-2.5 rounded border border-slate-300 bg-white text-sm focus:outline-none focus:border-primary"
          >
            {brands.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            Prix (DA) *
          </label>
          <input
            type="number"
            name="priceDzd"
            min={0}
            required
            defaultValue={initialData?.priceDzd ?? ""}
            placeholder="25000"
            className="w-full px-3.5 py-2.5 rounded border border-slate-300 text-sm focus:outline-none focus:border-primary"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            Quantité en stock *
          </label>
          <input
            type="number"
            name="stock"
            min={0}
            required
            defaultValue={initialData?.stock ?? 0}
            className="w-full px-3.5 py-2.5 rounded border border-slate-300 text-sm focus:outline-none focus:border-primary"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            Badge (optionnel)
          </label>
          <input
            type="text"
            name="badge"
            defaultValue={initialData?.badge ?? ""}
            placeholder="Ex. Nouveau, Best-seller, 4K Ultra HD..."
            className="w-full px-3.5 py-2.5 rounded border border-slate-300 text-sm focus:outline-none focus:border-primary"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            Caractéristiques techniques (une par ligne)
          </label>
          <textarea
            name="specs"
            rows={4}
            defaultValue={initialData?.specs?.join("\n") ?? ""}
            placeholder={
              "Résolution 4K 8MP\nVision nocturne ColorVu\nIndice IP67"
            }
            className="w-full px-3.5 py-2.5 rounded border border-slate-300 text-sm focus:outline-none focus:border-primary"
          />
        </div>

        <div className="sm:col-span-2">
          <input
            type="hidden"
            name="images"
            value={images.slice(0, 4).join("\n")}
          />
          <ProductImageDropzone value={images} onChange={setImages} />
        </div>
      </div>

      <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
        <Link
          href="/admin/products"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded border border-slate-300 bg-white text-xs font-bold text-slate-700 hover:bg-slate-100"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Retour</span>
        </Link>
        <button
          type="submit"
          disabled={isPending}
          className="inline-flex items-center gap-1.5 px-5 py-2 rounded bg-primary hover:bg-[#00739B] disabled:opacity-60 text-white text-xs font-bold cursor-pointer"
        >
          <Save className="w-3.5 h-3.5" />
          <span>{isPending ? "Enregistrement..." : submitLabel}</span>
        </button>
      </div>
    </form>
  );
}
