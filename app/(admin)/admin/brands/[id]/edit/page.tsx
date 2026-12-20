import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { updateBrand } from "@/lib/actions/brands";
import { BrandForm } from "../../../Components/BrandForm";

export default async function EditBrandPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const brand = await prisma.brand.findUnique({ where: { id } });

  if (!brand) notFound();

  const updateWithId = updateBrand.bind(null, brand.id);

  return (
    <>
      <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center sticky top-0 z-30">
        <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 pl-10 lg:pl-0">
          Modifier : {brand.name}
        </h1>
      </header>
      <main className="p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
        <BrandForm
          action={updateWithId}
          initialData={brand}
          submitLabel="Enregistrer"
        />
      </main>
    </>
  );
}
