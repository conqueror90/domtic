import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "@/app/globals.css";
import { prisma } from "@/lib/prisma";
import { AdminSidebar } from "./Components/AdminSidebar";
import { requireAdmin } from "@/lib/admin";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Admin | Domtic",
    template: "%s | Domtic",
  },
  description: "Impressions de tous types de cartes de visite etc.",
};

export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: LayoutProps<"/">) {
  await requireAdmin();

  const [categories, subCategories, brands, products] = await Promise.all([
    prisma.category.count(),
    prisma.subCategory.count(),
    prisma.brand.count(),
    prisma.product.count(),
  ]);

  return (
    <html
      lang="fr"
      className={`${plusJakartaSans.variable} h-full antialiased`}
    >
      <body className="min-h-screen bg-slate-50 text-slate-900 flex">
        <AdminSidebar
          counts={{ categories, subCategories, brands, products }}
        />
        <div className="flex-1 flex flex-col min-w-0">{children}</div>
      </body>
    </html>
  );
}
