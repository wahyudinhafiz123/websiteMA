import { NextRequest, NextResponse } from "next/server";
import { getDatabase } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const query = searchParams.get("query")?.trim();

    if (!query) {
      return NextResponse.json(
        { success: false, message: "Nomor Registrasi atau NISN wajib dicantumkan." },
        { status: 400 }
      );
    }

    const db = getDatabase();
    const queryLower = query.toLowerCase();

    const application = db.ppdbApplications.find(
      (app) =>
        app.registrationNumber.toLowerCase() === queryLower ||
        app.nisn === query ||
        app.fullName.toLowerCase().includes(queryLower)
    );

    if (!application) {
      return NextResponse.json(
        {
          success: false,
          notFound: true,
          message: `Data pendaftaran dengan kata kunci "${query}" tidak ditemukan dalam sistem PPDB. Pastikan nomor registrasi atau NISN yang Anda masukkan sudah benar.`,
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: application,
    });
  } catch (error) {
    console.error("Error checking PPDB status:", error);
    return NextResponse.json(
      { success: false, message: "Terjadi kesalahan saat memeriksa status pendaftaran." },
      { status: 500 }
    );
  }
}
