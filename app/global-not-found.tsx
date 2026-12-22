import Link from "next/link";
import { Home, ArrowRight, Wrench, SearchX, Phone } from "lucide-react";
import Container from "./Components/Container";
import { Plus_Jakarta_Sans } from "next/font/google";
import "@/app/globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
});

export default function GlobalNotFound() {
  return (
    <html
      lang="fr"
      className={`${plusJakartaSans.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-slate-50 flex flex-col">
        <section className="w-full min-h-[70vh] bg-slate-50 border-b border-slate-200 flex items-center py-16 sm:py-32">
          <Container>
            <div className="max-w-2xl mx-auto text-center space-y-8">
              {/* Icône & Code 404 */}
              <div className="space-y-4">
                <div className="inline-flex items-center justify-center size-16 rounded-2xl bg-primary/10 border border-primary/20 text-primary mx-auto">
                  <SearchX className="size-8" />
                </div>

                <div className="space-y-2">
                  <span className="inline-block px-3.5 py-1 rounded-full bg-white border border-slate-200 text-xs font-extrabold uppercase tracking-wider text-primary shadow-xs">
                    Erreur 404
                  </span>
                  <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
                    Page introuvable
                  </h1>
                  <p className="text-sm sm:text-base text-slate-600 max-w-lg mx-auto leading-relaxed">
                    La page que vous recherchez n&apos;existe pas, a été
                    déplacée ou l&apos;adresse saisie est incorrecte.
                  </p>
                </div>
              </div>

              {/* Actions principales */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link
                  href="/"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-primary hover:bg-[#00739B] text-white text-sm font-bold shadow-xs transition-colors"
                >
                  <Home className="size-4" />
                  <span>Retour à l&apos;accueil</span>
                </Link>

                <Link
                  href="/services"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 text-sm font-bold shadow-xs transition-colors"
                >
                  <Wrench className="size-4 text-primary" />
                  <span>Voir nos services</span>
                </Link>
              </div>

              {/* Liens rapides */}
              <div className="pt-8 border-t border-slate-200">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
                  Liens utiles
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
                  <Link
                    href="/services/videosurveillance"
                    className="group p-4 rounded bg-white border border-slate-200 hover:border-primary/60 shadow-xs flex items-center justify-between transition-colors"
                  >
                    <span className="text-xs font-bold text-slate-800 group-hover:text-primary transition-colors">
                      Vidéosurveillance
                    </span>
                    <ArrowRight className="size-3.5 text-slate-400 group-hover:text-primary transition-colors" />
                  </Link>

                  <Link
                    href="/services/detection-incendie"
                    className="group p-4 rounded bg-white border border-slate-200 hover:border-primary/60 shadow-xs flex items-center justify-between transition-colors"
                  >
                    <span className="text-xs font-bold text-slate-800 group-hover:text-primary transition-colors">
                      Détection incendie
                    </span>
                    <ArrowRight className="size-3.5 text-slate-400 group-hover:text-primary transition-colors" />
                  </Link>

                  <Link
                    href="/contact"
                    className="group p-4 rounded bg-white border border-slate-200 hover:border-primary/60 shadow-xs flex items-center justify-between transition-colors"
                  >
                    <span className="text-xs font-bold text-slate-800 group-hover:text-primary transition-colors inline-flex items-center gap-1.5">
                      <Phone className="size-3.5 text-primary" />
                      <span>Contact</span>
                    </span>
                    <ArrowRight className="size-3.5 text-slate-400 group-hover:text-primary transition-colors" />
                  </Link>
                </div>
              </div>
            </div>
          </Container>
        </section>
      </body>
    </html>
  );
}
