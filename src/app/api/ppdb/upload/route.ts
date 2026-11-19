import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = (formData.get("file") || formData.get("document")) as File | null;

    if (!file) {
      return NextResponse.json(
        { success: false, message: "Tidak ada berkas yang dipilih." },
        { status: 400 }
      );
    }

    // Validasi tipe berkas (Gambar dan Dokumen PDF)
    const allowedTypes = [
      "application/pdf",
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        {
          success: false,
          message: `Format berkas (${file.type}) tidak didukung. Harap gunakan format PDF atau gambar (JPG, PNG, WebP).`,
        },
        { status: 400 }
      );
    }

    // Validasi batas ukuran berkas (Maks 5 MB)
    const MAX_SIZE = 5 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
      return NextResponse.json(
        {
          success: false,
          message: `Ukuran berkas melebihi 5 MB (Ukuran saat ini: ${(file.size / (1024 * 1024)).toFixed(2)} MB). Mohon kompres atau perkecil berkas Anda.`,
        },
        { status: 400 }
      );
    }

    const uploadsDir = path.join(process.cwd(), "public", "uploads");
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }

    const rawExt =
      path.extname(file.name) ||
      (file.type === "application/pdf"
        ? ".pdf"
        : file.type === "image/png"
        ? ".png"
        : file.type === "image/webp"
        ? ".webp"
        : ".jpg");

    const sanitizedBase = path
      .basename(file.name, rawExt)
      .toLowerCase()
      .replace(/[^a-z0-9_-]/g, "_")
      .slice(0, 30);

    const uniqueFileName = `ppdb_${Date.now()}_${sanitizedBase}${rawExt}`;
    const destinationPath = path.join(uploadsDir, uniqueFileName);

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    fs.writeFileSync(destinationPath, buffer);

    const publicUrl = `/uploads/${uniqueFileName}`;

    return NextResponse.json({
      success: true,
      message: "Berkas berhasil diunggah.",
      url: publicUrl,
      fileName: file.name,
      storedName: uniqueFileName,
      size: file.size,
      mimeType: file.type,
      isPdf: file.type === "application/pdf",
    });
  } catch (error) {
    console.error("Error in PPDB file upload:", error);
    return NextResponse.json(
      { success: false, message: "Terjadi gangguan saat menyimpan berkas." },
      { status: 500 }
    );
  }
}
