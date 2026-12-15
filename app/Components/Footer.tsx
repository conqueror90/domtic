import { Phone, Mail, Clock, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const FOOTER_CATEGORIES = [
  { label: "Alarmes & Anti-Intrusion", href: "#alarmes" },
  { label: "Vidéosurveillance 4K & NVR", href: "#videosurveillance" },
  { label: "Détection d'Incendie (SSI)", href: "#incendie" },
  { label: "Domotique & Sécurité Maison", href: "#domotique" },
  { label: "Informatique & Réseaux Pro", href: "#informatique" },
];

const FOOTER_COMPANY = [
  { label: "Accueil", href: "#accueil" },
  { label: "Nos Services & Installation", href: "#services" },
  { label: "À Propos de Domtic", href: "#a-propos" },
  { label: "Contrats de Maintenance", href: "#maintenance" },
  { label: "Demander un Devis", href: "#devis" },
  { label: "Contact", href: "#contact" },
];

const CURRENT_YEAR = new Date().getFullYear();

export function Footer({
  onNavigate,
}: {
  onNavigate?: (label: string, href?: string) => void;
}) {
  return (
    <div className="bg-slate-100 text-slate-900 flex flex-col">
      {/* =================================================================== */}
      {/* FOOTER : AVEC BANDEAU DEVIS SUPÉRIEUR                               */}
      {/* =================================================================== */}
      <footer className="bg-white border-t border-slate-200">
        {/* Bandeau d'appel à l'action #008BBB */}
        <div className="bg-[#008BBB] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-2xl">
              <span className="inline-block px-2.5 py-0.5 rounded bg-white/20 text-[11px] font-bold uppercase tracking-wider">
                Étude technique & Chiffrage rapide
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Un projet d’alarme, de caméras ou de domotique ?
              </h3>
              <p className="text-sm text-white/90">
                Nos techniciens vous conseillent et réalisent votre devis
                personnalisé sous 24h.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                className="px-6 py-3.5 rounded bg-white text-[#008BBB] hover:bg-slate-100 text-sm font-extrabold inline-flex items-center gap-2 shadow-sm transition-colors cursor-pointer"
              >
                <span>Faire un Devis Gratuit</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                className="px-5 py-3.5 rounded bg-[#00739B] hover:bg-[#005f80] text-white border border-white/25 text-sm font-bold inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Phone className="w-4 h-4" />
                <span>Nous Appeler</span>
              </button>
            </div>
          </div>
        </div>

        {/* Colonnes de liens */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-3">
              <Link href={"/"}>
                <Image
                  src={"/assets/logo-domtic.png"}
                  alt={"Logo Domtic"}
                  width={474}
                  height={237}
                  className="h-20 w-auto"
                />
              </Link>
              <p className="text-xs text-slate-600 leading-relaxed">
                Votre partenaire de confiance pour la protection des biens, des
                personnes et la modernisation connectée des bâtiments.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 mb-3">
                Catégories
              </h4>
              <ul className="space-y-2">
                {FOOTER_CATEGORIES.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-xs font-bold text-slate-600 hover:text-[#008BBB]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 mb-3">
                Navigation
              </h4>
              <ul className="space-y-2">
                {FOOTER_COMPANY.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-xs font-bold text-slate-600 hover:text-[#008BBB]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2.5 text-xs font-semibold text-slate-700">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 mb-3">
                Horaires & Contact
              </h4>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#008BBB]" />
                <span>Sam – Jeu : 08h30 – 18h00</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#008BBB]" />
                <span>+213 (0) 41 00 00 00</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#008BBB]" />
                <span>contact@domtic.dz</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-200 bg-slate-50 py-4 text-center text-xs font-semibold text-slate-500">
          © {CURRENT_YEAR} Domtic — Sécurité Électronique, Domotique &
          Informatique.
        </div>
      </footer>
    </div>
  );
}

export default Footer;
