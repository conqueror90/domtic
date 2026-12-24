"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { toSlug } from "@/lib/utils/slug";
import type { ActionState } from "./categories";
import { requireAdmin } from "../admin";

const BrandSchema = z.object({
  name: z.string().min(2, "Le nom est requis (min. 2 caractères)."),
  slug: z.string().optional(),
  description: z.string().optional(),
  logoUrl: z.string().optional(),
  active: z.boolean().default(true),
});

export async function createBrand(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireAdmin();

  const parsed = BrandSchema.safeParse({
    name: formData.get("name"),
    slug: formData.get("slug") || undefined,
    description: formData.get("description") || undefined,
    logoUrl: formData.get("logoUrl") || undefined,
    active: formData.get("active") === "on",
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Données invalides." };
  }

  const slug = parsed.data.slug?.trim() || toSlug(parsed.data.name);

  try {
    await prisma.brand.create({
      data: {
        name: parsed.data.name.trim(),
        slug,
        description: parsed.data.description?.trim() || null,
        logoUrl: parsed.data.logoUrl?.trim() || null,
        active: parsed.data.active,
      },
    });
  } catch {
    return { error: "Ce slug de marque existe déjà." };
  }

  revalidatePath("/admin/brands");
  revalidatePath("/admin/products");
  redirect("/admin/brands");
}

export async function updateBrand(
  id: string,
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireAdmin();

  const parsed = BrandSchema.safeParse({
    name: formData.get("name"),
    slug: formData.get("slug") || undefined,
    description: formData.get("description") || undefined,
    logoUrl: formData.get("logoUrl") || undefined,
    active: formData.get("active") === "on",
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Données invalides." };
  }

  const slug = parsed.data.slug?.trim() || toSlug(parsed.data.name);

  try {
    await prisma.brand.update({
      where: { id },
      data: {
        name: parsed.data.name.trim(),
        slug,
        description: parsed.data.description?.trim() || null,
        logoUrl: parsed.data.logoUrl?.trim() || null,
        active: parsed.data.active,
      },
    });
  } catch {
    return { error: "Impossible de mettre à jour la marque." };
  }

  revalidatePath("/admin/brands");
  revalidatePath("/admin/products");
  redirect("/admin/brands");
}

export async function deleteBrand(id: string): Promise<ActionState> {
  await requireAdmin();

  const linkedProducts = await prisma.product.count({
    where: { brandId: id },
  });

  if (linkedProducts > 0) {
    return {
      error: `Impossible : ${linkedProducts} produit(s) utilisent encore cette marque.`,
    };
  }

  await prisma.brand.delete({ where: { id } });
  revalidatePath("/admin/brands");
  return null;
}
