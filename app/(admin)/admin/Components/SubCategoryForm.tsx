"use client";

import React, { useActionState, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Save } from "lucide-react";
import { toSlug } from "@/lib/utils/slug";
import type { ActionState } from "@/lib/actions/subcategories";

interface CategoryOption {
  id: string;
  name: string;
}

interface SubCategoryFormProps {
  action: (prevState: ActionState, formData: FormData) => Promise<ActionState>;
  categories: CategoryOption[];
  initialData?: {
    name: string;
    slug: string;
    description: string | null;
    categoryId: string;
    active: boolean;
  };
  submitLabel: string;
}

export function SubCategoryForm({
  action,
  categories,
  initialData,
  submitLabel,
}: SubCategoryFormProps) {
  const [state, formAction, isPending] = useActionState(action, null);
  const [name, setName] = useState(initialData?.name ?? "");
  const [slug, setSlug] = useState(initialData?.slug ?? "");

  return (
    <form
      action={formAction}
      className="bg-white rounded border border-slate-200 shadow-sm overflow-hidden max-w-2xl"
    >
      <div className="p-6 space-y-5">
        {state?.error && (
          <div className="p-3 rounded bg-red-50 border border-red-200 text-xs font-bold text-red-700">
            {state.error}
          </div>
        )}

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            Catégorie parente *
          </label>
          <select
            name="categoryId"
            required
            defaultValue={initialData?.categoryId ?? ""}
            className="w-full px-3.5 py-2.5 rounded border border-slate-300 bg-white text-sm focus:outline-none focus:border-primary"
          >
            <option value="" disabled>
              Sélectionner une catégorie...
            </option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            Nom de la sous-catégorie *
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
            placeholder="Ex. Caméras IP PoE"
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
            placeholder="cameras-ip-poe"
            className="w-full px-3.5 py-2.5 rounded border border-slate-300 text-sm font-mono focus:outline-none focus:border-primary"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            Description
          </label>
          <textarea
            name="description"
            rows={4}
            defaultValue={initialData?.description ?? ""}
            placeholder="Courte description de la sous-catégorie..."
            className="w-full px-3.5 py-2.5 rounded border border-slate-300 text-sm focus:outline-none focus:border-primary"
          />
        </div>

        <label className="flex items-center gap-2.5 cursor-pointer pt-1">
          <input
            type="checkbox"
            name="active"
            defaultChecked={initialData?.active ?? true}
            className="w-4 h-4 accent-primary"
          />
          <span className="text-xs font-bold text-slate-700">
            Sous-catégorie visible sur la boutique
          </span>
        </label>
      </div>

      <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
        <Link
          href="/admin/subcategories"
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
