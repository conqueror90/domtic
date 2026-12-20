import { createBrand } from "@/lib/actions/brands";
import { BrandForm } from "../../Components/BrandForm";

export default function NewBrandPage() {
  return (
    <>
      <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center sticky top-0 z-30">
        <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 pl-10 lg:pl-0">
          Nouvelle Marque
        </h1>
      </header>
      <main className="p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
        <BrandForm action={createBrand} submitLabel="Créer la marque" />
      </main>
    </>
  );
}
