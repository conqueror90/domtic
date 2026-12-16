import { Metadata } from "next";
import Breadcrumbs from "../Components/Layout/BreadCrumbs";
import PageHeading from "../Components/Layout/PageHeading";
import ProductsGrid from "../Components/ProductsPage/ProductsGrid";
import Container from "../Components/Container";

export const metadata: Metadata = {
  title: "Catalogue Produits",
};

export default function ProductsListingPage() {
  return (
    <>
      <div className="min-h-screen bg-slate-50 text-foreground">
        {/* En-tête de la page Catalogue */}
        <div className="relative bg-white border-b border-slate-200">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:40px_40px] opacity-35"
          />
          <Container className="lg:px-8 py-8">
            <Breadcrumbs labels={{ produits: "Catalogue Produits" }} />

            <PageHeading
              title="Équipements & Solutions"
              highlightedText="Domtic"
              description="Matériel professionnel garanti — vente au détail, installation sur site et devis entreprise."
            />
          </Container>
        </div>
        <ProductsGrid />
      </div>
    </>
  );
}
