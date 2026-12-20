"use client";

import React, { useActionState, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Save } from "lucide-react";
import { toSlug } from "@/lib/utils/slug";
import type { ActionState } from "@/lib/actions/categories";

interface BrandFormProps {
  action: (prevState: ActionState, formData: FormData) => Promise<ActionState>;
  initialData?: {
    name: string;
    slug: string;
    description: string | null;
    logoUrl: string | null;
    active: boolean;
  };
  submitLabel: string;
}

export function BrandForm({
  action,
  initialData,
  submitLabel,
}: BrandFormProps) {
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

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Nom de la marque *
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
              placeholder="Ex. Hikvision"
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
              placeholder="hikvision"
              className="w-full px-3.5 py-2.5 rounded border border-slate-300 text-sm font-mono focus:outline-none focus:border-primary"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            URL du logo
          </label>
          <input
            type="text"
            name="logoUrl"
            defaultValue={initialData?.logoUrl ?? ""}
            placeholder="/uploads/brands/hikvision.png"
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
            placeholder="Présentation de la marque..."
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
            Marque visible sur la boutique
          </span>
        </label>
      </div>

      <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
        <Link
          href="/admin/brands"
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
