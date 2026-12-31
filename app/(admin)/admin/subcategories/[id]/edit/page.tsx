import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { updateSubCategory } from "@/lib/actions/subcategories";
import { SubCategoryForm } from "../../../Components/SubCategoryForm";

export default async function EditSubCategoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const [subCategory, categories] = await Promise.all([
    prisma.subCategory.findUnique({ where: { id } }),
    prisma.category.findMany({
      select: { id: true, name: true },
      orderBy: { name: "asc" },
    }),
  ]);

  if (!subCategory) notFound();

  const updateWithId = updateSubCategory.bind(null, subCategory.id);

  return (
    <>
      <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center sticky top-0 z-30">
        <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 pl-10 lg:pl-0">
          Modifier : {subCategory.name}
        </h1>
      </header>
      <main className="p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
        <SubCategoryForm
          action={updateWithId}
          categories={categories}
          initialData={subCategory}
          submitLabel="Enregistrer"
        />
      </main>
    </>
  );
}
