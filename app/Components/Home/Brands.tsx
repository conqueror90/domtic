// ============================================================================
// DONNÉES DES MARQUES PARTENAIRES DOMTIC
// ============================================================================

import Image from "next/image";

export interface PartnerBrand {
  id: string;
  name: string;
  image: string;
}

const PARTNER_BRANDS: PartnerBrand[] = [
  { id: "ajax", name: "Ajax Systems", image: "/assets/partenaires/01.png" },
  { id: "hikvision", name: "Hikvision", image: "/assets/partenaires/02.png" },
  { id: "dahua", name: "Dahua", image: "/assets/partenaires/03.png" },
  { id: "honeywell", name: "Honeywell", image: "/assets/partenaires/04.png" },
  { id: "ubiquiti", name: "Ubiquiti", image: "/assets/partenaires/05.png" },
  { id: "tplink", name: "TP-Link Omada", image: "/assets/partenaires/06.png" },
  { id: "aqara", name: "Aqara", image: "/assets/partenaires/07.png" },
  { id: "zkteco", name: "ZKTeco", image: "/assets/partenaires/08.png" },
  { id: "zkteco1", name: "ZKTeco", image: "/assets/partenaires/09.png" },
  { id: "zkteco2", name: "ZKTeco", image: "/assets/partenaires/10.png" },
  { id: "zkteco3", name: "ZKTeco", image: "/assets/partenaires/11.png" },
  { id: "zkteco4", name: "ZKTeco", image: "/assets/partenaires/12.png" },
  { id: "zkteco5", name: "ZKTeco", image: "/assets/partenaires/13.png" },
];

// ============================================================================
// COMPOSANT PRINCIPAL : GRILLE ÉPURÉE UNIQUEMENT AVEC LOGOS
// ============================================================================

export function BrandsSection() {
  return (
    <section className="py-16 lg:py-20 bg-slate-50 border-b border-slate-200 text-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-left max-w-3xl mb-10 space-y-2">
          <span className="inline-block px-3 py-1 rounded bg-primary/10 text-primary text-[11px] font-bold uppercase tracking-wider">
            Ils nous font confiance
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
            Des collaborations <span className="text-primary">durables</span>,
            fondées sur la qualité, le sérieux et l'excellence de nos
            services.{" "}
          </h2>
        </div>

        {/* Grille épurée uniquement avec logos */}
        <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-l border-slate-200">
          {PARTNER_BRANDS.map((brand) => (
            <button
              key={brand.id}
              type="button"
              aria-label={brand.name}
              className="border-r border-b border-slate-200 bg-white hover:bg-slate-50/25 px-6 py-10 flex items-center justify-center transition-colors cursor-pointer"
            >
              <Image
                src={brand.image}
                width={144}
                height={56}
                alt={brand.name}
                className="w-36 h-14"
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BrandsSection;
