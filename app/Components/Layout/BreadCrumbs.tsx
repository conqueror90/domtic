"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";

interface BreadcrumbsProps {
  labels?: Record<string, string>;
}

export default function Breadcrumbs({ labels = {} }: BreadcrumbsProps) {
  const pathname = usePathname();

  const segments = pathname.split("/").filter(Boolean);

  if (segments.length === 0) return null;

  return (
    <nav
      aria-label="Fil d'Ariane"
      className="flex items-center gap-2 text-xs font-bold text-zinc-500 mb-3"
    >
      <Link href="/" className="transition-colors hover:text-zinc-900">
        Accueil
      </Link>

      {segments.map((segment, index) => {
        const href = `/${segments.slice(0, index + 1).join("/")}`;
        const isLast = index === segments.length - 1;

        const label =
          labels[segment] ??
          decodeURIComponent(segment)
            .replace(/-/g, " ")
            .replace(/\b\w/g, (char) => char.toUpperCase());

        return (
          <div
            key={href}
            className="flex items-center gap-1.5 min-w-0 font-bold"
          >
            <ChevronRight className="w-3.5 h-3.5 text-zinc-500 shrink-0" />

            {isLast ? (
              <span aria-current="page" className=" text-primary truncate">
                {label}
              </span>
            ) : (
              <Link
                href={href}
                className="text-muted-foreground hover:text-foreground transition-colors capitalize truncate"
              >
                {label}
              </Link>
            )}
          </div>
        );
      })}
    </nav>
  );
}
