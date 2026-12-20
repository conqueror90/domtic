"use client";

import React, { useRef, useState, useTransition } from "react";
import { Upload, CheckCircle2, AlertTriangle } from "lucide-react";
import type { ImportResult } from "@/lib/actions/import";

interface CsvImportButtonProps {
  label?: string;
  action: (formData: FormData) => Promise<ImportResult>;
}

export function CsvImportButton({
  label = "Importer CSV",
  action,
}: CsvImportButtonProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isPending, startTransition] = useTransition();
  const [status, setStatus] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    setStatus(null);
    startTransition(async () => {
      const res = await action(formData);
      if (res.ok) {
        setStatus({
          type: "success",
          message: `${res.imported} importé(s)${res.skipped ? `, ${res.skipped} ignoré(s)` : ""}.`,
        });
      } else {
        setStatus({
          type: "error",
          message: res.error || "Erreur lors de l'import.",
        });
      }
      if (inputRef.current) inputRef.current.value = "";
      setTimeout(() => setStatus(null), 4000);
    });
  };

  return (
    <div className="relative inline-flex items-center">
      <input
        ref={inputRef}
        type="file"
        accept=".csv,text/csv"
        onChange={handleChange}
        disabled={isPending}
        className="hidden"
      />
      <button
        type="button"
        disabled={isPending}
        onClick={() => inputRef.current?.click()}
        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-slate-300 bg-white hover:bg-slate-100 disabled:opacity-60 text-xs font-bold text-slate-800 cursor-pointer"
      >
        <Upload className="w-3.5 h-3.5 text-primary" />
        <span>{isPending ? "Importation..." : label}</span>
      </button>

      {status && (
        <div
          role="status"
          className={`fixed bottom-5 right-5 z-50 px-4 py-3 rounded shadow-xl text-xs font-bold flex items-center gap-2 border ${
            status.type === "error"
              ? "bg-red-900 text-white border-red-700"
              : "bg-slate-900 text-white border-slate-700"
          }`}
        >
          {status.type === "error" ? (
            <AlertTriangle className="w-4 h-4 text-red-300" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-primary" />
          )}
          <span>{status.message}</span>
        </div>
      )}
    </div>
  );
}
