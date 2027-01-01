import { NextRequest, NextResponse } from "next/server";
import { mkdir, readdir, stat, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { requireAdminApi } from "@/lib/admin";

export const runtime = "nodejs";

const UPLOAD_ROOT = path.resolve(
  /* turbopackIgnore: true */
  process.env.UPLOAD_DIR || "/var/www/domtic/uploads",
);

const ALLOWED_FOLDERS = new Set(["brands", "products", "general"]);

const ALLOWED_MIME = new Map<string, string>([
  ["image/jpeg", ".jpg"],
  ["image/png", ".png"],
  ["image/webp", ".webp"],
  ["image/svg+xml", ".svg"],
]);

const MAX_BYTES = 8 * 1024 * 1024; // 8 MB

function resolveFolder(raw?: string | null): string {
  return raw && ALLOWED_FOLDERS.has(raw) ? raw : "general";
}

function safeFilePath(folder: string, filename: string): string {
  const cleanName = path.basename(filename);
  const directory = path.resolve(
    /* turbopackIgnore: true */ UPLOAD_ROOT,
    folder,
  );

  const fullPath = path.resolve(directory, cleanName);
  const expectedPrefix = directory + path.sep;

  if (!fullPath.startsWith(expectedPrefix)) {
    throw new Error("Invalid file path");
  }

  return fullPath;
}

async function authorize() {
  const { response } = await requireAdminApi();
  return response;
}

export async function GET(req: NextRequest) {
  const response = await authorize();

  if (response) return response;

  const folder = resolveFolder(req.nextUrl.searchParams.get("folder"));

  const dirPath = path.join(/* turbopackIgnore: true */ UPLOAD_ROOT, folder);

  try {
    await mkdir(dirPath, { recursive: true });

    const entries = await readdir(dirPath);

    const files = await Promise.all(
      entries
        .filter((name) => !name.startsWith("."))
        .map(async (name) => {
          const filePath = safeFilePath(folder, name);
          const info = await stat(filePath);

          return {
            name,
            folder,
            url: `/uploads/${folder}/${encodeURIComponent(name)}`,
            size: info.size,
            updatedAt: info.mtime.toISOString(),
          };
        }),
    );

    files.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));

    return NextResponse.json({ folder, files });
  } catch (err) {
    console.error("Upload list error:", err);

    return NextResponse.json(
      { error: "Unable to read upload directory." },
      { status: 500 },
    );
  }
}

export async function POST(req: NextRequest) {
  const response = await authorize();

  if (response) return response;

  try {
    const formData = await req.formData();

    const folder = resolveFolder(formData.get("folder")?.toString());

    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file provided." }, { status: 400 });
    }

    const ext = ALLOWED_MIME.get(file.type);

    if (!ext) {
      return NextResponse.json(
        { error: "Unsupported format. Use PNG, JPG, WEBP, or SVG." },
        { status: 400 },
      );
    }

    if (file.size === 0) {
      return NextResponse.json({ error: "File is empty." }, { status: 400 });
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: "File exceeds the 8 MB limit." },
        { status: 400 },
      );
    }

    const dirPath = path.join(/* turbopackIgnore: true */ UPLOAD_ROOT, folder);

    await mkdir(dirPath, { recursive: true });

    const id = crypto.randomBytes(6).toString("hex");
    const filename = `${Date.now()}-${id}${ext}`;

    const targetPath = safeFilePath(folder, filename);

    const buffer = Buffer.from(await file.arrayBuffer());

    await writeFile(targetPath, buffer, { flag: "wx" });

    return NextResponse.json(
      {
        name: filename,
        folder,
        url: `/uploads/${folder}/${encodeURIComponent(filename)}`,
        size: file.size,
      },
      { status: 201 },
    );
  } catch (err) {
    console.error("Upload error:", err);

    return NextResponse.json(
      { error: "Unable to upload file." },
      { status: 500 },
    );
  }
}

export async function DELETE(req: NextRequest) {
  const response = await authorize();

  if (response) return response;

  const folder = resolveFolder(req.nextUrl.searchParams.get("folder"));

  const name = req.nextUrl.searchParams.get("name") || "";

  if (!name || name !== path.basename(name)) {
    return NextResponse.json({ error: "Invalid filename." }, { status: 400 });
  }

  try {
    const targetPath = safeFilePath(folder, name);

    await unlink(targetPath);

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Delete upload error:", err);

    return NextResponse.json({ error: "File not found." }, { status: 404 });
  }
}
