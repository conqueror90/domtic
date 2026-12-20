import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { updateCategory } from "@/lib/actions/categories";
import { CategoryForm } from "../../../Components/CategoryForm";

export default async function EditCategoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const category = await prisma.category.findUnique({ where: { id } });

  if (!category) notFound();

  const updateWithId = updateCategory.bind(null, category.id);

  return (
    <>
      <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center sticky top-0 z-30">
        <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 pl-10 lg:pl-0">
          Modifier : {category.name}
        </h1>
      </header>
      <main className="p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
        <CategoryForm
          action={updateWithId}
          initialData={category}
          submitLabel="Enregistrer"
        />
      </main>
    </>
  );
}
