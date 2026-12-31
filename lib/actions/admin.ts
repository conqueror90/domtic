"use server";

import { revalidateTag } from "next/cache";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import crypto from "crypto";
import { prisma } from "@/lib/prisma";
import {
  categorySchema,
  subCategorySchema,
  productSchema,
  siteSettingsSchema,
  type CategoryFormValues,
  type SubCategoryFormValues,
  type ProductFormValues,
  type SiteSettingsFormValues,
} from "@/components/DomticAdminZone";

// ============================================================================
// UPLOAD D'IMAGE (Stockage local /public/uploads - remplaçable par S3/R2)
// ============================================================================
export async function uploadImageAction(formData: FormData): Promise<{
  success: boolean;
  url?: string;
  error?: string;
}> {
  try {
    const file = formData.get("file") as File | null;
    if (!file) {
      return { success: false, error: "Aucun fichier fourni." };
    }

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/avif",
    ];
    if (!allowedTypes.includes(file.type)) {
      return {
        success: false,
        error: "Format non supporté (JPG, PNG, WEBP ou AVIF uniquement).",
      };
    }

    const maxSizeBytes = 5 * 1024 * 1024; // 5 Mo
    if (file.size > maxSizeBytes) {
      return {
        success: false,
        error: "L'image dépasse la taille maximale de 5 Mo.",
      };
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const ext = file.name.split(".").pop()?.toLowerCase() || "webp";
    const filename = `${Date.now()}-${crypto.randomUUID().slice(0, 8)}.${ext}`;
    const uploadDir = path.join(process.cwd(), "public", "uploads");

    await mkdir(uploadDir, { recursive: true });
    await writeFile(path.join(uploadDir, filename), buffer);

    return { success: true, url: `/uploads/${filename}` };
  } catch (error) {
    console.error("uploadImageAction error:", error);
    return {
      success: false,
      error: "Impossible d'enregistrer l'image sur le serveur.",
    };
  }
}

// ============================================================================
// CRUD CATÉGORIES
// ============================================================================
export async function upsertCategoryAction(
  id: string | null,
  rawValues: CategoryFormValues,
) {
  try {
    const parsed = categorySchema.safeParse(rawValues);
    if (!parsed.success) {
      return {
        success: false,
        error: parsed.error.issues[0]?.message || "Données invalides.",
      };
    }

    const data = {
      name: parsed.data.name,
      slug: parsed.data.slug,
      description: parsed.data.description || "",
      active: parsed.data.active,
    };

    const record = id
      ? await prisma.category.update({ where: { id }, data })
      : await prisma.category.create({ data });

    revalidateTag("catalog");
    return { success: true, data: record };
  } catch (error) {
    console.error("upsertCategoryAction error:", error);
    return {
      success: false,
      error: "Erreur lors de l'enregistrement de la catégorie.",
    };
  }
}

export async function deleteCategoryAction(id: string) {
  try {
    const [linkedProducts, linkedSubCategories] = await Promise.all([
      prisma.product.count({ where: { categoryId: id } }),
      prisma.subCategory.count({ where: { categoryId: id } }),
    ]);

    if (linkedSubCategories > 0) {
      return {
        success: false,
        error: `Impossible : ${linkedSubCategories} sous-catégorie(s) appartiennent encore à cette catégorie.`,
      };
    }

    if (linkedProducts > 0) {
      return {
        success: false,
        error: `Impossible : ${linkedProducts} produit(s) appartiennent encore à cette catégorie.`,
      };
    }

    await prisma.category.delete({ where: { id } });
    revalidateTag("catalog");
    return { success: true };
  } catch (error) {
    console.error("deleteCategoryAction error:", error);
    return {
      success: false,
      error: "Erreur lors de la suppression de la catégorie.",
    };
  }
}

// ============================================================================
// CRUD SOUS-CATÉGORIES
// ============================================================================
export async function upsertSubCategoryAction(
  id: string | null,
  rawValues: SubCategoryFormValues,
) {
  try {
    const parsed = subCategorySchema.safeParse(rawValues);
    if (!parsed.success) {
      return {
        success: false,
        error: parsed.error.issues[0]?.message || "Données invalides.",
      };
    }

    const data = {
      name: parsed.data.name,
      slug: parsed.data.slug,
      description: parsed.data.description || "",
      categoryId: parsed.data.categoryId,
      active: parsed.data.active,
    };

    const record = id
      ? await prisma.subCategory.update({ where: { id }, data })
      : await prisma.subCategory.create({ data });

    revalidateTag("catalog");
    return { success: true, data: record };
  } catch (error) {
    console.error("upsertSubCategoryAction error:", error);
    return {
      success: false,
      error: "Erreur lors de l'enregistrement de la sous-catégorie.",
    };
  }
}

export async function deleteSubCategoryAction(id: string) {
  try {
    const linkedProducts = await prisma.product.count({
      where: { subCategoryId: id },
    });

    if (linkedProducts > 0) {
      return {
        success: false,
        error: `Impossible : ${linkedProducts} produit(s) appartiennent encore à cette sous-catégorie.`,
      };
    }

    await prisma.subCategory.delete({ where: { id } });
    revalidateTag("catalog");
    return { success: true };
  } catch (error) {
    console.error("deleteSubCategoryAction error:", error);
    return {
      success: false,
      error: "Erreur lors de la suppression de la sous-catégorie.",
    };
  }
}

// ============================================================================
// CRUD PRODUITS
// ============================================================================
export async function upsertProductAction(
  id: string | null,
  rawValues: ProductFormValues,
  images: string[],
) {
  try {
    const parsed = productSchema.safeParse(rawValues);
    if (!parsed.success) {
      return {
        success: false,
        error: parsed.error.issues[0]?.message || "Données invalides.",
      };
    }

    const specs = (parsed.data.specsText || "")
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

    const data = {
      sku: parsed.data.sku,
      name: parsed.data.name,
      brand: parsed.data.brand,
      categoryId: parsed.data.categoryId,
      priceDzd: parsed.data.priceDzd,
      stock: parsed.data.stock,
      inStock: parsed.data.stock > 0,
      badge: parsed.data.badge || null,
      specs,
      images,
    };

    const record = id
      ? await prisma.product.update({ where: { id }, data })
      : await prisma.product.create({ data });

    revalidateTag("catalog");
    return { success: true, data: record };
  } catch (error) {
    console.error("upsertProductAction error:", error);
    return {
      success: false,
      error: "Erreur lors de l'enregistrement du produit.",
    };
  }
}

export async function deleteProductAction(id: string) {
  try {
    await prisma.product.delete({ where: { id } });
    revalidateTag("catalog");
    return { success: true };
  } catch (error) {
    console.error("deleteProductAction error:", error);
    return {
      success: false,
      error: "Erreur lors de la suppression du produit.",
    };
  }
}

// ============================================================================
// PERSONNALISATION DU SITE (SiteSettings singleton id: "default")
// ============================================================================
export async function saveSiteSettingsAction(
  rawValues: SiteSettingsFormValues,
) {
  try {
    const parsed = siteSettingsSchema.safeParse(rawValues);
    if (!parsed.success) {
      return {
        success: false,
        error: parsed.error.issues[0]?.message || "Paramètres invalides.",
      };
    }

    const record = await prisma.siteSettings.upsert({
      where: { id: "default" },
      update: parsed.data,
      create: { id: "default", ...parsed.data },
    });

    revalidateTag("site-settings");
    return { success: true, data: record };
  } catch (error) {
    console.error("saveSiteSettingsAction error:", error);
    return {
      success: false,
      error: "Erreur lors de la sauvegarde des paramètres du site.",
    };
  }
}
