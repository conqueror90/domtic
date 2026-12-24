"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { toSlug } from "@/lib/utils/slug";
import { requireAdmin } from "../admin";

const CategorySchema = z.object({
  name: z.string().min(2, "Le nom est requis (min. 2 caractères)."),
  slug: z.string().optional(),
  description: z.string().optional(),
  active: z.boolean().default(true),
});

export type ActionState = { error?: string } | null;

export async function createCategory(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireAdmin();

  const parsed = CategorySchema.safeParse({
    name: formData.get("name"),
    slug: formData.get("slug") || undefined,
    description: formData.get("description") || undefined,
    active: formData.get("active") === "on",
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Données invalides." };
  }

  const slug = parsed.data.slug?.trim() || toSlug(parsed.data.name);

  try {
    await prisma.category.create({
      data: {
        name: parsed.data.name.trim(),
        slug,
        description: parsed.data.description?.trim() || null,
        active: parsed.data.active,
      },
    });
  } catch {
    return { error: "Ce slug existe déjà ou une erreur est survenue." };
  }

  revalidatePath("/admin/categories");
  revalidatePath("/admin/products");
  redirect("/admin/categories");
}

export async function updateCategory(
  id: string,
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireAdmin();

  const parsed = CategorySchema.safeParse({
    name: formData.get("name"),
    slug: formData.get("slug") || undefined,
    description: formData.get("description") || undefined,
    active: formData.get("active") === "on",
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Données invalides." };
  }

  const slug = parsed.data.slug?.trim() || toSlug(parsed.data.name);

  try {
    await prisma.category.update({
      where: { id },
      data: {
        name: parsed.data.name.trim(),
        slug,
        description: parsed.data.description?.trim() || null,
        active: parsed.data.active,
      },
    });
  } catch {
    return { error: "Impossible de mettre à jour (slug déjà utilisé ?)." };
  }

  revalidatePath("/admin/categories");
  revalidatePath("/admin/products");
  redirect("/admin/categories");
}

export async function deleteCategory(id: string): Promise<ActionState> {
  await requireAdmin();

  const linkedProducts = await prisma.product.count({
    where: { categoryId: id },
  });

  if (linkedProducts > 0) {
    return {
      error: `Impossible : ${linkedProducts} produit(s) utilisent encore cette catégorie.`,
    };
  }

  await prisma.category.delete({ where: { id } });
  revalidatePath("/admin/categories");
  return null;
}
