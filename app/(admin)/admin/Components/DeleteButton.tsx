"use client";

import React, { useState, useTransition } from "react";
import { Trash2, AlertTriangle } from "lucide-react";

interface DeleteButtonProps {
  itemName: string;
  onDelete: () => Promise<{ error?: string } | null>;
}

export function DeleteButton({ itemName, onDelete }: DeleteButtonProps) {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleConfirm = () => {
    setError(null);
    startTransition(async () => {
      const res = await onDelete();
      if (res?.error) {
        setError(res.error);
      } else {
        setOpen(false);
      }
    });
  };

  return (
    <>
      <button
        type="button"
        aria-label={`Supprimer ${itemName}`}
        onClick={() => {
          setError(null);
          setOpen(true);
        }}
        className="p-2 rounded text-slate-600 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
      >
        <Trash2 className="w-4 h-4" />
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 text-left"
        >
          <div
            onClick={() => setOpen(false)}
            className="fixed inset-0 bg-fortext-foreground/60 backdrop-blur-sm"
          />
          <div className="relative z-10 bg-white rounded border border-slate-200 w-full max-w-sm min-w-0 p-6 shadow-2xl space-y-4">
            <div className="flex items-start gap-3 min-w-0 w-full">
              <div className="w-10 h-10 rounded bg-red-50 text-red-600 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>

              <div className="flex-1 min-w-0 overflow-hidden">
                <h3 className="text-sm font-extrabold text-foreground">
                  Confirmer la suppression
                </h3>

                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Voulez-vous vraiment supprimer{" "}
                  <span className="font-bold text-foreground break-all!">
                    « {itemName} »
                  </span>{" "}
                  ?
                </p>
              </div>
            </div>

            {error && (
              <div className="p-3 rounded bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
                {error}
              </div>
            )}

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                disabled={isPending}
                onClick={() => setOpen(false)}
                className="px-4 py-2 rounded border border-slate-300 bg-white text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                Annuler
              </button>
              <button
                type="button"
                disabled={isPending}
                onClick={handleConfirm}
                className="px-4 py-2 rounded bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white text-xs font-bold cursor-pointer"
              >
                {isPending ? "Suppression..." : "Supprimer"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
