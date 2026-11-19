import { NextRequest, NextResponse } from "next/server";
import { getDatabase, saveDatabase } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const { id, status, adminNotes, verifiedBy, userRole } = await req.json();

    if (!id || !status) {
      return NextResponse.json(
        { success: false, message: "ID pendaftaran dan status baru wajib dikirimkan." },
        { status: 400 }
      );
    }

    const db = getDatabase();
    const index = db.ppdbApplications.findIndex((app) => app.id === id);

    if (index === -1) {
      return NextResponse.json(
        { success: false, message: "Data pendaftaran tidak ditemukan." },
        { status: 404 }
      );
    }

    const oldStatus = db.ppdbApplications[index].status;
    db.ppdbApplications[index].status = status;
    if (adminNotes !== undefined) {
      db.ppdbApplications[index].adminNotes = adminNotes;
    }
    if (verifiedBy) {
      db.ppdbApplications[index].verifiedBy = verifiedBy;
    }

    // Add activity log
    db.activityLogs.unshift({
      id: `log-${Date.now()}`,
      timestamp: new Date().toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }) + " WIB",
      userName: verifiedBy || "Admin",
      userRole: userRole === "super_admin" ? "super_admin" : "admin",
      action: "Verifikasi Pendaftar PPDB",
      target: db.ppdbApplications[index].registrationNumber,
      details: `Mengubah status pendaftar ${db.ppdbApplications[index].fullName} dari [${oldStatus}] menjadi [${status}].`,
    });

    saveDatabase(db);

    return NextResponse.json({
      success: true,
      message: "Status pendaftaran santri berhasil diperbarui.",
      data: db.ppdbApplications[index],
    });
  } catch (error) {
    console.error("Error updating PPDB status:", error);
    return NextResponse.json(
      { success: false, message: "Gagal memperbarui status pendaftar." },
      { status: 500 }
    );
  }
}
