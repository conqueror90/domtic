import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Camera,
  ShieldAlert,
  Network,
  KeyRound,
  Flame,
  Wind,
  Tv,
  Clock,
  type LucideIcon,
} from "lucide-react";
import { DOMTIC_SERVICES, type ServiceIconName } from "@/lib/services";
import Container from "@/app/Components/Container";

const ICON_MAP: Record<ServiceIconName, LucideIcon> = {
  Camera,
  ShieldAlert,
  Network,
  KeyRound,
  Flame,
  Wind,
  Tv,
  Clock,
};

export function generateStaticParams() {
  return DOMTIC_SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = DOMTIC_SERVICES.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const Icon = ICON_MAP[service.iconName];

  return (
    <section className="w-full bg-white border-b border-b-slate-200 py-12 sm:py-16">
      <Container>
        <div className="max-w-4xl mx-auto space-y-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-primary transition-colors"
          >
            <ArrowLeft className="size-4" />
            <span>Retour à tous les services</span>
          </Link>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-7 sm:p-10 shadow-xs space-y-6">
            <div className="flex items-center justify-between gap-4">
              <div className="text-primary font-bold bg-primary/10 px-3.5 py-1 rounded-full text-xs">
                Service 0{service.num} sur 0{DOMTIC_SERVICES.length}
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-3 flex items-center justify-center">
                <Icon className="text-primary size-5" />
              </div>
            </div>

            <div className="space-y-3">
              <h1 className="font-bold text-3xl sm:text-4xl text-slate-900">
                {service.title}
              </h1>
              <p className="text-primary font-semibold text-base">
                {service.smallDescription}
              </p>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {service.description}
              </p>
              {service.highlights && (
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {service.highlights}
                </p>
              )}
            </div>

            <div className="pt-4 border-t border-slate-200">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-4">
                Nos solutions
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {service.solutions.map((solution, index) => (
                  <div
                    key={index}
                    className="rounded-xl px-4 py-3 bg-white font-semibold flex gap-x-2.5 items-start border border-slate-200"
                  >
                    <CheckCircle2 className="text-emerald-600 size-4 shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-slate-700 leading-snug">
                      {solution}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {service.prestations && (
              <div className="rounded-xl px-4 py-3.5 bg-white border border-slate-200 text-xs sm:text-sm text-slate-700">
                <span className="font-extrabold text-slate-900">
                  Nos prestations :{" "}
                </span>
                {service.prestations}
              </div>
            )}

            <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center gap-3">
              <Link
                href={`/devis?service=${service.slug}`}
                className="px-6 py-3 rounded-lg bg-primary hover:bg-primary/90 text-white text-sm font-bold inline-flex items-center gap-2 transition-colors"
              >
                <span>Demander un devis</span>
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/contact"
                className="px-6 py-3 rounded-lg border border-slate-300 bg-white hover:border-primary text-slate-800 text-sm font-bold transition-colors"
              >
                Nous contacter
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
