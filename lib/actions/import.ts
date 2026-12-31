"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { toSlug } from "@/lib/utils/slug";
import { parseCsv } from "../utils/csx";
import { requireAdmin } from "../admin";

export type ImportResult = {
  ok: boolean;
  imported?: number;
  skipped?: number;
  error?: string;
};

function parseBool(value?: string, fallback = true): boolean {
  if (!value) return fallback;
  const v = value.toLowerCase();
  if (["false", "0", "non", "no"].includes(v)) return false;
  if (["true", "1", "oui", "yes"].includes(v)) return true;
  return fallback;
}

export async function importCategoriesCsv(
  formData: FormData,
): Promise<ImportResult> {
  await requireAdmin();

  const file = formData.get("file");
  if (!(file instanceof File)) {
    return { ok: false, error: "Aucun fichier CSV sélectionné." };
  }

  const rows = parseCsv(await file.text());
  if (rows.length === 0) {
    return { ok: false, error: "Le fichier CSV est vide ou invalide." };
  }

  let imported = 0;
  let skipped = 0;

  for (const row of rows) {
    const name = row.name?.trim();
    if (!name) {
      skipped++;
      continue;
    }

    const slug = row.slug?.trim() || toSlug(name);

    await prisma.category.upsert({
      where: { slug },
      update: {
        name,
        description: row.description?.trim() || null,
        active: parseBool(row.active, true),
      },
      create: {
        name,
        slug,
        description: row.description?.trim() || null,
        active: parseBool(row.active, true),
      },
    });
    imported++;
  }

  revalidatePath("/admin/categories");
  revalidatePath("/admin/products");
  return { ok: true, imported, skipped };
}

export async function importSubCategoriesCsv(
  formData: FormData,
): Promise<ImportResult> {
  await requireAdmin();

  const file = formData.get("file");
  if (!(file instanceof File)) {
    return { ok: false, error: "Aucun fichier CSV sélectionné." };
  }

  const rows = parseCsv(await file.text());
  if (rows.length === 0) {
    return { ok: false, error: "Le fichier CSV est vide ou invalide." };
  }

  let imported = 0;
  let skipped = 0;

  for (const row of rows) {
    const name = row.name?.trim();
    const categoryRef = (
      row.categoryslug ||
      row.category ||
      row.categoryid ||
      ""
    ).trim();

    if (!name || !categoryRef) {
      skipped++;
      continue;
    }

    const category = await prisma.category.findFirst({
      where: {
        OR: [
          { id: categoryRef },
          { slug: toSlug(categoryRef) },
          { name: { equals: categoryRef, mode: "insensitive" } },
        ],
      },
      select: { id: true },
    });

    if (!category) {
      skipped++;
      continue;
    }

    const slug = row.slug?.trim() ? toSlug(row.slug.trim()) : toSlug(name);

    await prisma.subCategory.upsert({
      where: { slug },
      update: {
        name,
        description: row.description?.trim() || null,
        categoryId: category.id,
        active: parseBool(row.active, true),
      },
      create: {
        name,
        slug,
        description: row.description?.trim() || null,
        categoryId: category.id,
        active: parseBool(row.active, true),
      },
    });
    imported++;
  }

  revalidatePath("/admin/subcategories");
  revalidatePath("/admin/categories");
  revalidatePath("/admin/products");
  return { ok: true, imported, skipped };
}

export async function importProductsCsv(
  formData: FormData,
): Promise<ImportResult> {
  await requireAdmin();

  const file = formData.get("file");
  if (!(file instanceof File)) {
    return { ok: false, error: "Aucun fichier CSV sélectionné." };
  }

  const rows = parseCsv(await file.text());
  if (rows.length === 0) {
    return { ok: false, error: "Le fichier CSV est vide ou invalide." };
  }

  let imported = 0;
  let skipped = 0;

  for (const row of rows) {
    const sku = row.sku?.trim();
    const name = row.name?.trim();
    const categoryName = row.category?.trim();
    const brandName = row.brand?.trim();

    if (!sku || !name || !categoryName || !brandName) {
      skipped++;
      continue;
    }

    const categorySlug = toSlug(categoryName);
    const brandSlug = toSlug(brandName);
    const productSlug = row.slug?.trim() || toSlug(name);
    const priceDzd = Math.max(
      0,
      Math.round(Number(row.pricedzd || row.price || 0)),
    );
    const stock = Math.max(0, Math.round(Number(row.stock || 0)));
    const specs = row.specs
      ? row.specs
          .split("|")
          .map((s) => s.trim())
          .filter(Boolean)
      : [];
    const images = row.images
      ? row.images
          .split("|")
          .map((s) => s.trim())
          .filter(Boolean)
      : [];

    const category = await prisma.category.upsert({
      where: { slug: categorySlug },
      update: {},
      create: { name: categoryName, slug: categorySlug, active: true },
    });

    const brand = await prisma.brand.upsert({
      where: { slug: brandSlug },
      update: {},
      create: { name: brandName, slug: brandSlug, active: true },
    });

    const subCategoryRef = (
      row.subcategoryslug ||
      row.subcategory ||
      row.subcategoryid ||
      ""
    ).trim();

    let subCategoryId: string | null = null;
    if (subCategoryRef) {
      const subCategory = await prisma.subCategory.findFirst({
        where: {
          categoryId: category.id,
          OR: [
            { id: subCategoryRef },
            { slug: toSlug(subCategoryRef) },
            { name: { equals: subCategoryRef, mode: "insensitive" } },
          ],
        },
        select: { id: true },
      });
      subCategoryId = subCategory?.id ?? null;
    }

    await prisma.product.upsert({
      where: { sku },
      update: {
        name,
        slug: productSlug,
        categoryId: category.id,
        subCategoryId,
        brandId: brand.id,
        priceDzd,
        stock,
        inStock: stock > 0,
        badge: row.badge?.trim() || null,
        specs,
        images,
      },
      create: {
        sku,
        name,
        slug: productSlug,
        categoryId: category.id,
        subCategoryId,
        brandId: brand.id,
        priceDzd,
        stock,
        inStock: stock > 0,
        badge: row.badge?.trim() || null,
        specs,
        images,
      },
    });
    imported++;
  }

  revalidatePath("/admin/products");
  revalidatePath("/admin/subcategories");
  revalidatePath("/admin/categories");
  revalidatePath("/admin/brands");
  return { ok: true, imported, skipped };
}

export async function importBrandsCsv(
  formData: FormData,
): Promise<ImportResult> {
  await requireAdmin();

  const file = formData.get("file");
  if (!(file instanceof File)) {
    return { ok: false, error: "Aucun fichier CSV sélectionné." };
  }

  const rows = parseCsv(await file.text());
  if (rows.length === 0) {
    return { ok: false, error: "Le fichier CSV est vide ou invalide." };
  }

  let imported = 0;
  let skipped = 0;

  for (const row of rows) {
    const name = row.name?.trim();
    if (!name) {
      skipped++;
      continue;
    }

    const slug = row.slug?.trim() || toSlug(name);

    await prisma.brand.upsert({
      where: { slug },
      update: {
        name,
        description: row.description?.trim() || null,
        logoUrl: row.logourl?.trim() || null,
        active: parseBool(row.active, true),
      },
      create: {
        name,
        slug,
        description: row.description?.trim() || null,
        logoUrl: row.logourl?.trim() || null,
        active: parseBool(row.active, true),
      },
    });
    imported++;
  }

  revalidatePath("/admin/brands");
  revalidatePath("/admin/products");
  return { ok: true, imported, skipped };
}
