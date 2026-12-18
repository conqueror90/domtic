import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "@/app/globals.css";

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

export default function AdminLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${plusJakartaSans.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-slate-50 flex flex-col">
        <main>{children}</main>
      </body>
    </html>
  );
}
