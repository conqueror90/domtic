import { NextRequest, NextResponse } from "next/server";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const runtime = "nodejs";

const UPLOAD_ROOT =
  process.env.UPLOAD_DIR ||
  (process.env.NODE_ENV === "production"
    ? "/uploads"
    : path.join(process.cwd(), "uploads"));

const MIME_BY_EXT: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
};

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ folder: string; filename: string }> },
) {
  const { folder, filename } = await context.params;
  const cleanFolder = path.basename(folder);
  const cleanFile = path.basename(filename);
  const fullPath = path.resolve(UPLOAD_ROOT, cleanFolder, cleanFile);
  const rootPrefix = path.resolve(UPLOAD_ROOT) + path.sep;

  if (!fullPath.startsWith(rootPrefix)) {
    return new NextResponse("Forbidden", { status: 403 });
  }

  try {
    const data = await readFile(fullPath);
    const ext = path.extname(cleanFile).toLowerCase();
    return new NextResponse(data, {
      headers: {
        "Content-Type": MIME_BY_EXT[ext] || "application/octet-stream",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return new NextResponse("Not found", { status: 404 });
  }
}
