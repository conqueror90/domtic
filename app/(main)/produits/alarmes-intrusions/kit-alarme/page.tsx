import Container from "@/app/Components/Container";
import Breadcrumbs from "@/app/Components/Layout/BreadCrumbs";
import PageHeading from "@/app/Components/Layout/PageHeading";
import ProductDetailPage from "@/app/Components/produit/ProductDetailPage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Produit Single",
};

export default function ProductsListingPage() {
  return (
    <>
      <div className="min-h-screen bg-slate-50 text-foreground">
        <div className="relative bg-white border-b border-slate-200">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:40px_40px] opacity-35"
          />
          <Container className="relative z-10 py-8">
            <Breadcrumbs
              labels={{
                produits: "Catalogue Produits",
                "alarmes-intrusions": "Alarmes et Intrusions",
                "securite-domicile": "Sécurité à domicile",
                "kit-alarme": "Kit Alarme",
              }}
            />

            <PageHeading
              title="Kit Alarme Sans Fil Ajax Hub 2 Plus (4G / Wi-Fi)"
              highlightedText=""
              description=""
            />
          </Container>
        </div>
        <ProductDetailPage />
      </div>
    </>
  );
}
