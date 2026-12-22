"use client";

import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  type LucideIcon,
} from "lucide-react";
import { Button } from "../ui/button";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";

interface ServicesRightItemProps {
  num: number;
  total: number;
  slug: string;
  icon: LucideIcon;
  title: string;
  smallDescription: string;
  description: string;
  highlights?: string;
  solutions: string[];
  prestations?: string;
  onClickNext: () => void;
  onClickPrev: () => void;
}

export default function ServicesRightItem({
  num,
  total,
  slug,
  icon: Icon,
  title,
  smallDescription,
  description,
  highlights,
  solutions,
  prestations,
  onClickNext,
  onClickPrev,
}: ServicesRightItemProps) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={num}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -4 }}
        transition={{
          duration: 0.15,
          ease: "easeOut",
        }}
        className="text-left w-full min-w-0 rounded-lg border p-7 sm:p-10 shadow-xs bg-slate-50 border-slate-200 min-h-[380px] flex flex-col justify-between"
      >
        <div>
          <div className="w-full flex justify-between items-center mb-5">
            <div className="text-primary font-bold bg-primary/10 px-3.5 py-1 rounded-full text-xs">
              Service 0{num} sur 0{total}
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-3 flex items-center justify-center">
              <Icon className="text-primary size-5" />
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-bold text-2xl sm:text-3xl text-slate-900">
              {title}
            </h3>

            <p className="text-primary font-semibold text-sm">
              {smallDescription}
            </p>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {description}
            </p>

            {highlights && (
              <p className="text-slate-600 text-sm leading-relaxed">
                {highlights}
              </p>
            )}

            <div className="pt-2">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-3">
                Nos solutions
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {solutions.map((solution, index) => (
                  <div
                    key={index}
                    className="rounded-xl px-4 py-2.5 bg-white font-semibold flex gap-x-2 items-start border border-slate-200"
                  >
                    <CheckCircle2 className="text-emerald-600 size-4 shrink-0 mt-0.5" />
                    <span className="text-xs text-slate-700 leading-snug">
                      {solution}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {prestations && (
              <div className="mt-4 rounded-xl px-4 py-3 bg-white border border-slate-200 text-xs text-slate-600">
                <span className="font-extrabold text-slate-900">
                  Nos prestations :{" "}
                </span>
                {prestations}
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-y-4 items-center justify-between mt-8 pt-6 border-t border-t-slate-200">
          <div className="flex items-center gap-x-2.5">
            <Button
              variant="outline"
              size="xs"
              className="px-3 h-8 w-28"
              onClick={onClickPrev}
              disabled={num <= 1}
            >
              <ArrowLeft className="mr-1 size-3.5" /> <span>Précédent</span>
            </Button>
            <Button
              variant="outline"
              size="xs"
              className="px-3 h-8 w-28"
              onClick={onClickNext}
              disabled={num >= total}
            >
              <span>Suivant</span> <ArrowRight className="ml-1 size-3.5" />
            </Button>
          </div>

          <Link
            href={`/services/${slug}`}
            prefetch={false}
            className="flex items-center gap-x-2 font-extrabold text-primary text-sm hover:text-primary/90 transition-colors"
          >
            Voir la page du service <ArrowRight className="size-4" />
          </Link>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
