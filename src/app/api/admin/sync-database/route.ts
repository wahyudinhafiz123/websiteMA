import { NextRequest, NextResponse } from "next/server";
import { syncDatabaseFromPostgres, getDatabase } from "@/lib/db";
import { isPostgresConnected } from "@/lib/postgres";
import { revalidateAllRoutes } from "@/lib/revalidate";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const isConnected = await isPostgresConnected();
    if (!isConnected) {
      return NextResponse.json({
        success: false,
        message: "Tidak dapat terhubung ke server database PostgreSQL.",
      }, { status: 503 });
    }

    const synced = await syncDatabaseFromPostgres();
    if (synced) {
      revalidateAllRoutes();
      const db = getDatabase();
      return NextResponse.json({
        success: true,
        message: "Data riil berhasil ditarik dan disinkronkan langsung dari database server PostgreSQL!",
        data: {
          headline: db.settings?.heroHeadline,
          postsCount: db.posts.length,
          ppdbCount: db.ppdbApplications.length,
          staffCount: db.staff.length,
        },
      });
    }

    return NextResponse.json({
      success: false,
      message: "Gagal mengambil data dari PostgreSQL.",
    }, { status: 500 });
  } catch (err: any) {
    console.error("Sync error:", err);
    return NextResponse.json({
      success: false,
      message: err?.message || "Terjadi kesalahan sistem saat sinkronisasi.",
    }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  return GET();
}
