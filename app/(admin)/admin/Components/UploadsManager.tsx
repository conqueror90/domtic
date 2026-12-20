"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Upload, Copy, Check, Trash2, FolderOpen } from "lucide-react";

type FolderKey = "products" | "brands" | "general";

interface UploadedFile {
  name: string;
  folder: FolderKey;
  url: string;
  size: number;
  updatedAt: string;
}

export function UploadsManager() {
  const [folder, setFolder] = useState<FolderKey>("products");
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

  const loadFiles = useCallback(async (targetFolder: FolderKey) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/uploads?folder=${targetFolder}`, {
        cache: "no-store",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Erreur de chargement.");
      setFiles(data.files ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur inconnue.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadFiles(folder);
  }, [folder, loadFiles]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append("folder", folder);
      formData.append("file", file);

      const res = await fetch("/api/uploads", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Échec de l'envoi.");
      await loadFiles(folder);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Échec de l'envoi.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleDelete = async (file: UploadedFile) => {
    setError(null);
    const res = await fetch(
      `/api/uploads?folder=${file.folder}&name=${encodeURIComponent(file.name)}`,
      { method: "DELETE" },
    );
    if (res.ok) {
      setFiles((prev) => prev.filter((item) => item.name !== file.name));
    } else {
      setError("Impossible de supprimer ce fichier.");
    }
  };

  const handleCopy = async (url: string) => {
    await navigator.clipboard.writeText(url);
    setCopiedUrl(url);
    setTimeout(() => setCopiedUrl(null), 1800);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded border border-slate-200 p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2 flex-wrap">
          {(["products", "brands", "general"] as FolderKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setFolder(key)}
              className={`px-3.5 py-2 rounded text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${
                folder === key
                  ? "bg-primary text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              <FolderOpen className="w-3.5 h-3.5" />
              <span>/uploads/{key}</span>
            </button>
          ))}
        </div>

        <label className="inline-flex items-center gap-2 px-4 py-2 rounded bg-primary hover:bg-[#00739B] text-white text-xs font-bold cursor-pointer">
          <Upload className="w-4 h-4" />
          <span>{uploading ? "Envoi..." : "Uploader un fichier"}</span>
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp,image/svg+xml"
            disabled={uploading}
            onChange={handleFileChange}
            className="hidden"
          />
        </label>
      </div>

      {error && (
        <div className="p-3 rounded bg-red-50 border border-red-200 text-xs font-bold text-red-700">
          {error}
        </div>
      )}

      <div className="bg-white rounded border border-slate-200 shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-10 text-center text-xs font-bold text-slate-500">
            Chargement des fichiers...
          </div>
        ) : files.length === 0 ? (
          <div className="p-10 text-center text-xs font-bold text-slate-500">
            Aucun fichier dans /uploads/{folder}.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-5">
            {files.map((file) => (
              <div
                key={file.name}
                className="border border-slate-200 rounded overflow-hidden bg-slate-50 flex flex-col"
              >
                <div className="h-36 bg-white flex items-center justify-center p-3 border-b border-slate-200">
                  <img
                    src={file.url}
                    alt={file.name}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <div className="p-3 space-y-2 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-bold text-slate-900 truncate">
                      {file.name}
                    </div>
                    <div className="text-[11px] font-mono text-slate-500 truncate">
                      {file.url}
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5">
                      {(file.size / 1024).toFixed(1)} Ko
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-200">
                    <button
                      type="button"
                      onClick={() => handleCopy(file.url)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-white border border-slate-300 text-[11px] font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
                    >
                      {copiedUrl === file.url ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Copié</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copier URL</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      aria-label={`Supprimer ${file.name}`}
                      onClick={() => handleDelete(file)}
                      className="p-1.5 rounded text-slate-500 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
