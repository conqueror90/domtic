import { Metadata } from "next";
import Breadcrumbs from "../../Components/Layout/BreadCrumbs";
import PageHeading from "../../Components/Layout/PageHeading";
import Container from "../../Components/Container";
import ContactPage from "../../Components/Contact/Contact";
import { Mail, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact & Devis",
};

export default function ProductsListingPage() {
  return (
    <>
      <div className="min-h-screen bg-slate-50 text-foreground">
        <div className="relative bg-white border-b border-slate-200">
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:40px_40px] opacity-35"
          />
          <Container className="relative z-10 py-8">
            <Breadcrumbs labels={{ contact: "Contact & Devis" }} />

            <PageHeading
              title="Parlons de votre projet avec"
              highlightedText="Domtic"
              description="Besoin d’un conseil technique, d’une visite sur site ou d’un devis chiffré ? Notre équipe vous répond sous 24h ouvrées."
            />

            <div className="pt-6 flex flex-wrap items-center gap-3">
              <a
                href="tel:+21341000000"
                className="px-5 py-3 rounded bg-primary hover:bg-[#00739B] text-white text-sm font-bold inline-flex items-center gap-2 shadow-sm transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>+213 (0) 41 23 45 67</span>
              </a>
              <a
                href="mailto:contact@domtic.dz"
                className="px-5 py-3 rounded bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 text-sm font-bold inline-flex items-center gap-2 transition-colors"
              >
                <Mail className="w-4 h-4 text-primary" />
                <span>contact@domtic.dz</span>
              </a>
            </div>
          </Container>
        </div>
        <ContactPage />
      </div>
    </>
  );
}
