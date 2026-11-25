import { NextRequest, NextResponse } from "next/server";
import { getDatabase, saveDatabase } from "@/lib/db";
import { revalidateAllRoutes } from "@/lib/revalidate";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const db = getDatabase();
    return NextResponse.json({
      success: true,
      settings: db.settings,
    });
  } catch (error) {
    console.error("Error fetching settings:", error);
    return NextResponse.json(
      { success: false, message: "Terjadi kesalahan saat memuat pengaturan." },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const { userEmail, userRole, settings } = await req.json();

    if (userRole !== "super_admin") {
      return NextResponse.json(
        { success: false, message: "Akses ditolak: Hanya Super Admin yang berhak mengubah pengaturan situs." },
        { status: 403 }
      );
    }

    if (!settings) {
      return NextResponse.json(
        { success: false, message: "Data pengaturan tidak boleh kosong." },
        { status: 400 }
      );
    }

    const db = getDatabase();
    db.settings = { ...db.settings, ...settings };

    // Record audit log
    db.activityLogs.unshift({
      id: `log-${Date.now()}`,
      timestamp: new Date().toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }) + " WIB",
      userName: userEmail || "Super Admin",
      userRole: "super_admin",
      action: "Pembaruan Pengaturan Situs",
      target: "Site Settings & Identitas",
      details: "Memperbarui konfigurasi identitas, headline hero, dan kontak madrasah.",
    });

    saveDatabase(db);
    revalidateAllRoutes();

    return NextResponse.json({
      success: true,
      message: "Pengaturan situs berhasil disimpan.",
      settings: db.settings,
    });
  } catch (error) {
    console.error("Error updating settings:", error);
    return NextResponse.json(
      { success: false, message: "Terjadi kesalahan saat menyimpan pengaturan." },
      { status: 500 }
    );
  }
}
