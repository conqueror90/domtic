"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FolderTree,
  GitBranch,
  Award,
  Package,
  Layers,
  Menu,
  X,
  HardDriveUpload,
  FileBadge,
} from "lucide-react";
import { LogoutButton } from "./LogoutButton";

interface AdminSidebarProps {
  counts: {
    categories: number;
    subCategories: number;
    brands: number;
    products: number;
  };
}

export function AdminSidebar({ counts }: AdminSidebarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    {
      href: "/admin",
      label: "Vue d'ensemble",
      icon: LayoutDashboard,
      exact: true,
    },
    {
      href: "/admin/categories",
      label: "Catégories",
      icon: FolderTree,
      count: counts.categories,
    },
    {
      href: "/admin/subcategories",
      label: "Sous-catégories",
      icon: GitBranch,
      count: counts.subCategories,
    },
    {
      href: "/admin/brands",
      label: "Marques",
      icon: Award,
      count: counts.brands,
    },
    {
      href: "/admin/products",
      label: "Produits",
      icon: Package,
      count: counts.products,
    },
    { href: "/admin/uploads", label: "Uploads", icon: HardDriveUpload },
    { href: "/", label: "Votre Site", icon: FileBadge },
  ];

  const isActive = (href: string, exact?: boolean) =>
    exact || href === "/" ? pathname === href : pathname.startsWith(href);

  const content = (
    <div className="flex flex-col h-full justify-between">
      <div>
        <div className="h-16 px-5 border-b border-slate-200 flex items-center justify-between">
          <Link href="/admin" className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded bg-primary text-white flex items-center justify-center shrink-0">
              <Layers className="w-4 h-4" />
            </span>
            <div>
              <div className="font-extrabold text-base text-slate-900 leading-tight">
                Domtic Admin
              </div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Gestion Catalogue
              </div>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="lg:hidden p-1.5 rounded text-slate-500 hover:bg-slate-100"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav className="p-4 space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href, item.exact);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`w-full px-3.5 py-2.5 rounded text-sm font-bold flex items-center justify-between transition-colors ${
                  active
                    ? "bg-primary text-white shadow-sm"
                    : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </span>
                {typeof item.count === "number" && (
                  <span
                    className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                      active
                        ? "bg-white/20 text-white"
                        : "bg-slate-200 text-slate-600"
                    }`}
                  >
                    {item.count}
                  </span>
                )}
              </Link>
            );
          })}
          <LogoutButton />
        </nav>
      </div>

      <div className="p-4 border-t border-slate-200 text-xs text-slate-500">
        <div className="font-bold text-slate-800">Espace Administrateur</div>
        <div className="text-[11px] mt-0.5">Domtic.dz</div>
      </div>
    </div>
  );

  return (
    <>
      <button
        type="button"
        aria-label="Ouvrir le menu"
        onClick={() => setMobileOpen(true)}
        className="lg:hidden fixed top-3.5 left-4 z-40 p-2 rounded bg-white border border-slate-200 text-slate-700 shadow-sm"
      >
        <Menu className="w-5 h-5" />
      </button>

      <aside className="hidden lg:flex lg:w-64 lg:flex-col bg-white border-r border-slate-200 shrink-0 sticky top-0 h-screen">
        {content}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm"
          />
          <aside className="fixed inset-y-0 left-0 w-64 bg-white shadow-2xl border-r border-slate-200">
            {content}
          </aside>
        </div>
      )}
    </>
  );
}
