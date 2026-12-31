import { prisma } from "@/lib/prisma";
import { createSubCategory } from "@/lib/actions/subcategories";
import { SubCategoryForm } from "../../Components/SubCategoryForm";

export default async function NewSubCategoryPage() {
  const categories = await prisma.category.findMany({
    select: { id: true, name: true },
    orderBy: { name: "asc" },
  });

  return (
    <>
      <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center sticky top-0 z-30">
        <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 pl-10 lg:pl-0">
          Nouvelle Sous-catégorie
        </h1>
      </header>
      <main className="p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
        <SubCategoryForm
          action={createSubCategory}
          categories={categories}
          submitLabel="Créer la sous-catégorie"
        />
      </main>
    </>
  );
}
