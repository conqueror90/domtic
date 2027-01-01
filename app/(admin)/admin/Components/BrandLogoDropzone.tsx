"use client";

import React, { useRef, useState } from "react";
import { UploadCloud, X, Loader2 } from "lucide-react";

const MAX_FILE_SIZE_MB = 8;
const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/svg+xml",
]);

interface BrandLogoDropzoneProps {
  value: string;
  onChange: (url: string) => void;
  uploadEndpoint?: string;
}

export function BrandLogoDropzone({
  value,
  onChange,
  uploadEndpoint = "/api/uploads",
}: BrandLogoDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const uploadFile = async (fileList: FileList | File[]) => {
    setError(null);
    const file = fileList[0];
    if (!file) return;

    if (!ALLOWED_MIME_TYPES.has(file.type)) {
      setError("Format non supporté. Utilisez JPG, PNG, WEBP ou SVG.");
      return;
    }

    if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
      setError(`Le logo doit faire au maximum ${MAX_FILE_SIZE_MB} Mo.`);
      return;
    }

    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", "brands");

      const res = await fetch(uploadEndpoint, {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const errBody = (await res.json().catch(() => null)) as {
          error?: string;
        } | null;
        throw new Error(errBody?.error || `Échec de l'upload (${file.name}).`);
      }

      const data = (await res.json()) as { url?: string; path?: string };
      const url = data.url || data.path;
      if (!url) {
        throw new Error("Réponse invalide du serveur.");
      }

      onChange(url);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Erreur lors de l'envoi du logo.",
      );
    } finally {
      setIsUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="block text-xs font-bold text-slate-700">
          Logo de la marque
        </label>
        {value && (
          <span className="text-[11px] font-mono text-slate-500 truncate max-w-[260px]">
            {value}
          </span>
        )}
      </div>

      {value ? (
        <div className="flex items-center gap-4 p-3.5 rounded border border-slate-200 bg-slate-50/70">
          <div className="w-16 h-16 rounded border border-slate-200 bg-white p-1.5 flex items-center justify-center shrink-0">
            <img
              src={value}
              alt="Aperçu logo marque"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-xs font-bold text-slate-800">Logo prêt</div>
            <div className="text-[11px] font-mono text-slate-500 truncate">
              {value}
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              disabled={isUploading}
              onClick={() => inputRef.current?.click()}
              className="px-3 py-1.5 rounded border border-slate-300 bg-white hover:bg-slate-100 text-xs font-bold text-slate-700 cursor-pointer"
            >
              Remplacer
            </button>
            <button
              type="button"
              aria-label="Supprimer le logo"
              onClick={() => {
                setError(null);
                onChange("");
              }}
              className="p-1.5 rounded bg-red-600 hover:bg-red-700 text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            if (!isUploading) setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            if (!isUploading) void uploadFile(e.dataTransfer.files);
          }}
          onClick={() => {
            if (!isUploading) inputRef.current?.click();
          }}
          className={`rounded border-2 border-dashed p-5 text-center transition-colors ${
            isDragging
              ? "border-primary bg-primary/5 cursor-pointer"
              : "border-slate-300 bg-slate-50/70 hover:border-primary cursor-pointer"
          }`}
        >
          <div className="flex flex-col items-center gap-1.5">
            {isUploading ? (
              <Loader2 className="w-6 h-6 text-primary animate-spin" />
            ) : (
              <UploadCloud className="w-6 h-6 text-primary" />
            )}
            <div className="text-xs font-bold text-slate-800">
              {isUploading
                ? "Téléversement en cours..."
                : "Glissez-déposez le logo ici ou cliquez pour parcourir"}
            </div>
            <div className="text-[11px] text-slate-500">
              JPG, PNG, WEBP, SVG — max {MAX_FILE_SIZE_MB} Mo
            </div>
          </div>
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/svg+xml"
        className="hidden"
        onChange={(e) => {
          if (e.target.files) void uploadFile(e.target.files);
        }}
      />

      {error && (
        <div className="p-2.5 rounded bg-red-50 border border-red-200 text-xs font-bold text-red-700">
          {error}
        </div>
      )}
    </div>
  );
}
