"use client";

import React, { useRef, useState } from "react";
import { UploadCloud, X, Star, Loader2 } from "lucide-react";

const MAX_IMAGES = 4;
const MAX_FILE_SIZE_MB = 8;
const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/svg+xml",
]);

interface ProductImageDropzoneProps {
  value: string[];
  onChange: (urls: string[]) => void;
  uploadEndpoint?: string;
}

export function ProductImageDropzone({
  value,
  onChange,
  uploadEndpoint = "/api/uploads",
}: ProductImageDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const uploadFiles = async (fileList: FileList | File[]) => {
    setError(null);
    const files = Array.from(fileList);
    if (files.length === 0) return;

    const remainingSlots = MAX_IMAGES - value.length;
    if (remainingSlots <= 0) {
      setError(`Maximum ${MAX_IMAGES} images autorisées par produit.`);
      return;
    }

    const accepted = files.slice(0, remainingSlots).filter((file) => {
      if (!ALLOWED_MIME_TYPES.has(file.type)) {
        setError("Format non supporté. Utilisez JPG, PNG, WEBP ou SVG.");
        return false;
      }
      if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
        setError(`Chaque image doit faire au maximum ${MAX_FILE_SIZE_MB} Mo.`);
        return false;
      }
      return true;
    });

    if (files.length > remainingSlots) {
      setError(
        `Limite atteinte : seules ${remainingSlots} image(s) ont été ajoutées (max ${MAX_IMAGES}).`,
      );
    }

    if (accepted.length === 0) return;

    setIsUploading(true);
    try {
      const uploadedUrls: string[] = [];

      for (const file of accepted) {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("folder", "products");

        const res = await fetch(uploadEndpoint, {
          method: "POST",
          body: formData,
        });

        if (!res.ok) {
          const errBody = (await res.json().catch(() => null)) as {
            error?: string;
          } | null;
          throw new Error(
            errBody?.error || `Échec de l'upload (${file.name}).`,
          );
        }

        const data = (await res.json()) as { url?: string; path?: string };
        const url = data.url || data.path;
        if (!url) {
          throw new Error(`Réponse invalide du serveur pour ${file.name}.`);
        }
        uploadedUrls.push(url);
      }

      onChange([...value, ...uploadedUrls].slice(0, MAX_IMAGES));
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Erreur lors de l'envoi des images.",
      );
    } finally {
      setIsUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const removeImage = (index: number) => {
    setError(null);
    onChange(value.filter((_, i) => i !== index));
  };

  const makePrimary = (index: number) => {
    if (index === 0) return;
    const copy = [...value];
    const [selected] = copy.splice(index, 1);
    copy.unshift(selected);
    onChange(copy);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="block text-xs font-bold text-slate-700">
          Images du produit ({value.length}/{MAX_IMAGES} max)
        </label>
        {value.length > 0 && (
          <span className="text-[11px] text-slate-500">
            La 1re image est l&apos;image principale
          </span>
        )}
      </div>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          if (!isUploading && value.length < MAX_IMAGES) {
            setIsDragging(true);
          }
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          if (!isUploading) {
            void uploadFiles(e.dataTransfer.files);
          }
        }}
        onClick={() => {
          if (!isUploading && value.length < MAX_IMAGES) {
            inputRef.current?.click();
          }
        }}
        className={`rounded border-2 border-dashed p-5 text-center transition-colors ${
          value.length >= MAX_IMAGES
            ? "border-slate-200 bg-slate-50 cursor-not-allowed opacity-70"
            : isDragging
              ? "border-primary bg-primary/5 cursor-pointer"
              : "border-slate-300 bg-slate-50/70 hover:border-primary cursor-pointer"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/svg+xml"
          multiple
          className="hidden"
          onChange={(e) => {
            if (e.target.files) void uploadFiles(e.target.files);
          }}
        />

        <div className="flex flex-col items-center gap-1.5">
          {isUploading ? (
            <Loader2 className="w-6 h-6 text-primary animate-spin" />
          ) : (
            <UploadCloud className="w-6 h-6 text-primary" />
          )}
          <div className="text-xs font-bold text-slate-800">
            {isUploading
              ? "Téléversement en cours..."
              : value.length >= MAX_IMAGES
                ? `Limite de ${MAX_IMAGES} images atteinte`
                : "Glissez-déposez vos images ici ou cliquez pour parcourir"}
          </div>
          <div className="text-[11px] text-slate-500">
            JPG, PNG, WEBP, SVG — max {MAX_FILE_SIZE_MB} Mo par image
          </div>
        </div>
      </div>

      {error && (
        <div className="p-2.5 rounded bg-red-50 border border-red-200 text-xs font-bold text-red-700">
          {error}
        </div>
      )}

      {value.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {value.map((url, idx) => (
            <div
              key={`${url}-${idx}`}
              className="group relative rounded border border-slate-200 bg-white overflow-hidden aspect-square"
            >
              <img
                src={url}
                alt={`Aperçu produit ${idx + 1}`}
                className="w-full h-full object-cover"
              />

              {idx === 0 && (
                <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-primary text-white text-[10px] font-bold">
                  Principale
                </span>
              )}

              <div className="absolute inset-x-0 bottom-0 p-1.5 bg-slate-900/75 flex items-center justify-between gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                <button
                  type="button"
                  onClick={() => makePrimary(idx)}
                  disabled={idx === 0}
                  title="Définir comme image principale"
                  className="p-1 rounded bg-white/15 hover:bg-white/25 disabled:opacity-40 text-white cursor-pointer"
                >
                  <Star className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => removeImage(idx)}
                  title="Supprimer l'image"
                  className="p-1 rounded bg-red-600 hover:bg-red-700 text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
