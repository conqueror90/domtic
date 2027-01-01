"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { toSlug } from "@/lib/utils/slug";
import type { ActionState } from "./categories";
import { requireAdmin } from "../admin";

const ProductSchema = z.object({
  sku: z.string().min(2, "Le SKU est requis."),
  name: z.string().min(2, "Le nom du produit est requis."),
  slug: z.string().optional(),
  categoryId: z.string().min(1, "Veuillez choisir une catégorie."),
  subCategoryId: z.string().optional(),
  brandId: z.string().min(1, "Veuillez choisir une marque."),
  priceDzd: z.coerce.number().int().min(0, "Prix invalide."),
  stock: z.coerce.number().int().min(0, "Stock invalide."),
  badge: z.string().optional(),
  specs: z.string().optional(), // one per line
  images: z.string().optional(), // one URL per line
});

function parseLines(raw?: string, max?: number): string[] {
  if (!raw) return [];
  const lines = raw
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  return typeof max === "number" ? lines.slice(0, max) : lines;
}

async function resolveSubCategoryId(
  subCategoryId: string | undefined,
  categoryId: string,
): Promise<{ subCategoryId: string | null; error?: string }> {
  const trimmed = subCategoryId?.trim();
  if (!trimmed) return { subCategoryId: null };

  const subCategory = await prisma.subCategory.findUnique({
    where: { id: trimmed },
    select: { id: true, categoryId: true },
  });

  if (!subCategory) {
    return { subCategoryId: null, error: "Sous-catégorie introuvable." };
  }

  if (subCategory.categoryId !== categoryId) {
    return {
      subCategoryId: null,
      error: "La sous-catégorie ne correspond pas à la catégorie choisie.",
    };
  }

  return { subCategoryId: subCategory.id };
}

export async function createProduct(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireAdmin();

  const parsed = ProductSchema.safeParse({
    sku: formData.get("sku"),
    name: formData.get("name"),
    slug: formData.get("slug") || undefined,
    categoryId: formData.get("categoryId"),
    subCategoryId: formData.get("subCategoryId") || undefined,
    brandId: formData.get("brandId"),
    priceDzd: formData.get("priceDzd"),
    stock: formData.get("stock"),
    badge: formData.get("badge") || undefined,
    specs: formData.get("specs") || undefined,
    images: formData.get("images") || undefined,
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Données invalides." };
  }

  const subCheck = await resolveSubCategoryId(
    parsed.data.subCategoryId,
    parsed.data.categoryId,
  );
  if (subCheck.error) {
    return { error: subCheck.error };
  }

  const slug = parsed.data.slug?.trim() || toSlug(parsed.data.name);

  try {
    await prisma.product.create({
      data: {
        sku: parsed.data.sku.trim(),
        name: parsed.data.name.trim(),
        slug,
        categoryId: parsed.data.categoryId,
        subCategoryId: subCheck.subCategoryId,
        brandId: parsed.data.brandId,
        priceDzd: parsed.data.priceDzd,
        stock: parsed.data.stock,
        inStock: parsed.data.stock > 0,
        badge: parsed.data.badge?.trim() || null,
        specs: parseLines(parsed.data.specs),
        images: parseLines(parsed.data.images, 4),
      },
    });
  } catch {
    return { error: "Ce SKU ou ce slug existe déjà." };
  }

  revalidatePath("/admin/products");
  revalidatePath("/admin/subcategories");
  revalidatePath("/admin/categories");
  revalidatePath("/produits");
  redirect("/admin/products");
}

export async function updateProduct(
  id: string,
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireAdmin();

  const parsed = ProductSchema.safeParse({
    sku: formData.get("sku"),
    name: formData.get("name"),
    slug: formData.get("slug") || undefined,
    categoryId: formData.get("categoryId"),
    subCategoryId: formData.get("subCategoryId") || undefined,
    brandId: formData.get("brandId"),
    priceDzd: formData.get("priceDzd"),
    stock: formData.get("stock"),
    badge: formData.get("badge") || undefined,
    specs: formData.get("specs") || undefined,
    images: formData.get("images") || undefined,
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Données invalides." };
  }

  const subCheck = await resolveSubCategoryId(
    parsed.data.subCategoryId,
    parsed.data.categoryId,
  );
  if (subCheck.error) {
    return { error: subCheck.error };
  }

  const slug = parsed.data.slug?.trim() || toSlug(parsed.data.name);

  try {
    await prisma.product.update({
      where: { id },
      data: {
        sku: parsed.data.sku.trim(),
        name: parsed.data.name.trim(),
        slug,
        categoryId: parsed.data.categoryId,
        subCategoryId: subCheck.subCategoryId,
        brandId: parsed.data.brandId,
        priceDzd: parsed.data.priceDzd,
        stock: parsed.data.stock,
        inStock: parsed.data.stock > 0,
        badge: parsed.data.badge?.trim() || null,
        specs: parseLines(parsed.data.specs),
        images: parseLines(parsed.data.images, 4),
      },
    });
  } catch {
    return { error: "Impossible de mettre à jour le produit." };
  }

  revalidatePath("/admin/products");
  revalidatePath("/admin/subcategories");
  revalidatePath("/admin/categories");
  revalidatePath("/produits");
  redirect("/admin/products");
}

export async function deleteProduct(id: string): Promise<ActionState> {
  await requireAdmin();

  await prisma.product.delete({ where: { id } });
  revalidatePath("/admin/products");
  revalidatePath("/admin/subcategories");
  revalidatePath("/admin/categories");
  revalidatePath("/produits");
  return null;
}
