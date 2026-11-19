import { NextRequest, NextResponse } from "next/server";
import { getDatabase, saveDatabase } from "@/lib/db";
import { revalidatePath } from "next/cache";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const db = getDatabase();
    return NextResponse.json({
      success: true,
      data: {
        facilities: db.facilities,
        partners: db.partners,
        staff: db.staff,
        studentStats: db.studentStats,
        alumniRecords: db.alumniRecords,
        dailySchedules: db.dailySchedules,
        extracurriculars: db.extracurriculars,
        gallery: db.gallery,
        agendas: db.agendas,
        settings: db.settings,
        posts: db.posts,
        ppdbApplications: db.ppdbApplications,
        feedbackMessages: db.feedbackMessages || [],
      },
    });
  } catch (error) {
    console.error("Error fetching admin content:", error);
    return NextResponse.json(
      { success: false, message: "Gagal memuat seluruh konten manajemen." },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { action, section, item, items, userEmail, userRole } = body;

    const validSections = [
      "facilities",
      "partners",
      "staff",
      "studentStats",
      "alumniRecords",
      "dailySchedules",
      "extracurriculars",
      "gallery",
      "agendas",
      "settings",
      "feedbackMessages",
    ];

    if (!validSections.includes(section)) {
      return NextResponse.json(
        { success: false, message: `Bagian '${section}' tidak dikenal dalam basis data.` },
        { status: 400 }
      );
    }

    const db = getDatabase();
    const adminName = userEmail || "Administrator";

    // 1. Action: Bulk update section (e.g. for studentStats or settings or reordered list)
    if (action === "update_section") {
      if (section === "studentStats" || section === "settings") {
        (db as any)[section] = { ...(db as any)[section], ...body.data };
      } else if (Array.isArray(items)) {
        (db as any)[section] = items;
      }

      db.activityLogs.unshift({
        id: `log-${Date.now()}`,
        timestamp: new Date().toLocaleDateString("id-ID", {
          day: "numeric",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }) + " WIB",
        userName: adminName,
        userRole: (userRole as any) || "super_admin",
        action: "Pembaruan Konten",
        target: `Seksi ${section}`,
        details: `Memperbarui data keseluruhan pada seksi ${section}.`,
      });

      saveDatabase(db);
      revalidatePath("/");
      revalidatePath("/admin");

      return NextResponse.json({
        success: true,
        message: `Konten seksi ${section} berhasil diperbarui.`,
        data: (db as any)[section],
      });
    }

    // 2. Action: Save (Create or Update) single item
    if (action === "save_item") {
      if (!item) {
        return NextResponse.json(
          { success: false, message: "Data item tidak boleh kosong." },
          { status: 400 }
        );
      }

      const list: any[] = (db as any)[section];
      if (!Array.isArray(list)) {
        return NextResponse.json(
          { success: false, message: `Seksi ${section} bukan bertipe daftar.` },
          { status: 400 }
        );
      }

      const itemId = item.id || `${section.slice(0, 3)}-${Date.now()}`;
      const itemWithId = { ...item, id: itemId };
      const existingIdx = list.findIndex((i: any) => i.id === itemId);

      if (existingIdx >= 0) {
        list[existingIdx] = itemWithId;
      } else {
        list.push(itemWithId);
      }

      db.activityLogs.unshift({
        id: `log-${Date.now()}`,
        timestamp: new Date().toLocaleDateString("id-ID", {
          day: "numeric",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }) + " WIB",
        userName: adminName,
        userRole: (userRole as any) || "super_admin",
        action: existingIdx >= 0 ? "Edit Item" : "Tambah Item Baru",
        target: `${section}: ${item.name || item.title || item.fullName || itemId}`,
        details: `Menyimpan data item pada seksi ${section}.`,
      });

      saveDatabase(db);
      revalidatePath("/");
      revalidatePath("/admin");

      return NextResponse.json({
        success: true,
        message: `Item pada ${section} berhasil disimpan dan langsung diterapkan ke halaman utama.`,
        item: itemWithId,
        list: (db as any)[section],
      });
    }

    // 3. Action: Delete single item
    if (action === "delete_item") {
      const targetId = body.id || body.itemId;
      if (!targetId) {
        return NextResponse.json(
          { success: false, message: "ID item yang akan dihapus wajib disertakan." },
          { status: 400 }
        );
      }

      const list: any[] = (db as any)[section];
      if (!Array.isArray(list)) {
        return NextResponse.json(
          { success: false, message: `Seksi ${section} bukan bertipe daftar.` },
          { status: 400 }
        );
      }

      const filtered = list.filter((i: any) => i.id !== targetId);
      (db as any)[section] = filtered;

      db.activityLogs.unshift({
        id: `log-${Date.now()}`,
        timestamp: new Date().toLocaleDateString("id-ID", {
          day: "numeric",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }) + " WIB",
        userName: adminName,
        userRole: (userRole as any) || "super_admin",
        action: "Hapus Item",
        target: `${section}: ID ${targetId}`,
        details: `Menghapus item dengan ID ${targetId} dari seksi ${section}.`,
      });

      saveDatabase(db);
      revalidatePath("/");
      revalidatePath("/admin");

      return NextResponse.json({
        success: true,
        message: `Item dari ${section} berhasil dihapus.`,
        list: (db as any)[section],
      });
    }

    return NextResponse.json(
      { success: false, message: `Aksi '${action}' tidak valid.` },
      { status: 400 }
    );
  } catch (error) {
    console.error("Error modifying content in admin API:", error);
    return NextResponse.json(
      { success: false, message: "Terjadi kesalahan internal saat memproses konten." },
      { status: 500 }
    );
  }
}
