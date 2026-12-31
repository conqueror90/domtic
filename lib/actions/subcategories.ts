"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { toSlug } from "@/lib/utils/slug";

export type ActionState = {
  error?: string;
} | null;

export async function createSubCategory(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const name = (formData.get("name") as string)?.trim();
  const rawSlug = (formData.get("slug") as string)?.trim();
  const description = (formData.get("description") as string)?.trim() || null;
  const categoryId = (formData.get("categoryId") as string)?.trim();
  const active = formData.get("active") === "on";

  if (!name) {
    return { error: "Le nom de la sous-catégorie est requis." };
  }

  if (!categoryId) {
    return { error: "Veuillez sélectionner une catégorie parente." };
  }

  const slug = rawSlug ? toSlug(rawSlug) : toSlug(name);

  try {
    await prisma.subCategory.create({
      data: {
        name,
        slug,
        description,
        categoryId,
        active,
      },
    });
  } catch (error: unknown) {
    const code = (error as { code?: string })?.code;
    if (code === "P2002") {
      return {
        error: "Ce slug est déjà utilisé par une autre sous-catégorie.",
      };
    }
    return { error: "Erreur lors de la création de la sous-catégorie." };
  }

  revalidatePath("/admin/subcategories");
  revalidatePath("/admin/categories");
  revalidatePath("/admin");
  redirect("/admin/subcategories");
}

export async function updateSubCategory(
  id: string,
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const name = (formData.get("name") as string)?.trim();
  const rawSlug = (formData.get("slug") as string)?.trim();
  const description = (formData.get("description") as string)?.trim() || null;
  const categoryId = (formData.get("categoryId") as string)?.trim();
  const active = formData.get("active") === "on";

  if (!name) {
    return { error: "Le nom de la sous-catégorie est requis." };
  }

  if (!categoryId) {
    return { error: "Veuillez sélectionner une catégorie parente." };
  }

  const slug = rawSlug ? toSlug(rawSlug) : toSlug(name);

  try {
    await prisma.subCategory.update({
      where: { id },
      data: {
        name,
        slug,
        description,
        categoryId,
        active,
      },
    });
  } catch (error: unknown) {
    const code = (error as { code?: string })?.code;
    if (code === "P2002") {
      return {
        error: "Ce slug est déjà utilisé par une autre sous-catégorie.",
      };
    }
    return { error: "Erreur lors de la mise à jour de la sous-catégorie." };
  }

  revalidatePath("/admin/subcategories");
  revalidatePath("/admin/categories");
  revalidatePath("/admin");
  redirect("/admin/subcategories");
}

export async function deleteSubCategory(id: string) {
  try {
    const linkedProducts = await prisma.product.count({
      where: { subCategoryId: id },
    });

    if (linkedProducts > 0) {
      return {
        error: `Impossible de supprimer : ${linkedProducts} produit(s) utilisent cette sous-catégorie.`,
      };
    }

    await prisma.subCategory.delete({ where: { id } });
    revalidatePath("/admin/subcategories");
    revalidatePath("/admin/categories");
    revalidatePath("/admin");
    return { success: true };
  } catch {
    return { error: "Erreur lors de la suppression de la sous-catégorie." };
  }
}
