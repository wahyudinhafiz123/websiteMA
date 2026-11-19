import { NextRequest, NextResponse } from "next/server";
import { getDatabase } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const role = searchParams.get("role");

    if (role !== "super_admin") {
      return NextResponse.json(
        { success: false, message: "Akses ditolak: Fitur ekspor data PPDB hanya dapat diakses oleh Super Admin." },
        { status: 403 }
      );
    }

    const db = getDatabase();
    const rows = [
      [
        "No. Registrasi",
        "Nama Lengkap",
        "NISN",
        "Jenis Kelamin",
        "Tempat Lahir",
        "Tanggal Lahir",
        "Asal Sekolah",
        "Pilihan Program",
        "Nama Orang Tua/Wali",
        "No. WhatsApp/HP",
        "Alamat",
        "Status Verifikasi",
        "Catatan Verifikator",
        "Tanggal Mendaftar",
      ],
      ...db.ppdbApplications.map((app) => [
        `"${app.registrationNumber}"`,
        `"${app.fullName.replace(/"/g, '""')}"`,
        `"${app.nisn}"`,
        `"${app.gender}"`,
        `"${app.birthPlace}"`,
        `"${app.birthDate}"`,
        `"${app.originSchool.replace(/"/g, '""')}"`,
        `"${app.programChoice}"`,
        `"${app.parentName.replace(/"/g, '""')}"`,
        `"${app.parentPhone}"`,
        `"${app.address.replace(/"/g, '""')}"`,
        `"${app.status}"`,
        `"${(app.adminNotes || "").replace(/"/g, '""')}"`,
        `"${app.submittedAt}"`,
      ]),
    ];

    const csvContent = rows.map((e) => e.join(",")).join("\n");

    return new NextResponse(csvContent, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="data-pendaftar-ppdb-ma-ihya-${Date.now()}.csv"`,
      },
    });
  } catch (error) {
    console.error("Export error:", error);
    return NextResponse.json(
      { success: false, message: "Gagal mengekspor data pendaftaran PPDB." },
      { status: 500 }
    );
  }
}
