import { NextResponse } from "next/server";
import { getDatabase } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const db = getDatabase();
    return NextResponse.json({
      success: true,
      data: {
        settings: db.settings,
        posts: db.posts.filter((p) => p.status === "published"),
        staff: db.staff,
        agendas: db.agendas,
        gallery: db.gallery,
        dailySchedules: db.dailySchedules,
        facilities: db.facilities,
        partners: db.partners,
        alumniRecords: db.alumniRecords,
        extracurriculars: db.extracurriculars,
        educationPillars: db.educationPillars || [],
        studentStats: db.studentStats,
        ppdbSummary: {
          academicYear: db.settings.ppdb.academicYear,
          currentWave: db.settings.ppdb.currentWave,
          status: db.settings.ppdb.status,
          totalApplicants: db.ppdbApplications.length,
          quota: db.settings.ppdb.quota,
        },
      },
    });
  } catch (error) {
    console.error("API error fetching data:", error);
    return NextResponse.json(
      { success: false, message: "Gagal memuat data dari database." },
      { status: 500 }
    );
  }
}
