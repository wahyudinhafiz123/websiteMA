import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = (formData.get("file") || formData.get("image")) as File | null;

    if (!file) {
      return NextResponse.json(
        { success: false, message: "Tidak ada berkas gambar yang diunggah." },
        { status: 400 }
      );
    }

    // Validasi tipe berkas
    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/gif",
      "image/svg+xml",
      "application/pdf",
    ];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        {
          success: false,
          message: `Format berkas tidak didukung (${file.type}). Gunakan format JPG, PNG, WebP, atau PDF.`,
        },
        { status: 400 }
      );
    }

    // Validasi ukuran berkas (Maks 5 MB)
    const MAX_SIZE = 5 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
      return NextResponse.json(
        {
          success: false,
          message: `Ukuran berkas melebihi batas 5 MB (Ukuran: ${(file.size / (1024 * 1024)).toFixed(2)} MB).`,
        },
        { status: 400 }
      );
    }

    // Pastikan direktori public/uploads ada
    const uploadsDir = path.join(process.cwd(), "public", "uploads");
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }

    // Format nama berkas unik dan aman
    const rawExt = path.extname(file.name) || (file.type === "image/png" ? ".png" : file.type === "image/webp" ? ".webp" : ".jpg");
    const sanitizedBase = path
      .basename(file.name, rawExt)
      .toLowerCase()
      .replace(/[^a-z0-9_-]/g, "_")
      .slice(0, 30);
    const uniqueFileName = `${Date.now()}-${sanitizedBase}${rawExt}`;
    const destinationPath = path.join(uploadsDir, uniqueFileName);

    // Tulis berkas ke disk
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    fs.writeFileSync(destinationPath, buffer);

    const publicUrl = `/uploads/${uniqueFileName}`;

    return NextResponse.json({
      success: true,
      message: "Berkas gambar berhasil diunggah.",
      url: publicUrl,
      fileName: uniqueFileName,
      size: file.size,
      mimeType: file.type,
    });
  } catch (error) {
    console.error("Error handling file upload:", error);
    return NextResponse.json(
      { success: false, message: "Terjadi kesalahan internal saat menyimpan berkas." },
      { status: 500 }
    );
  }
}
