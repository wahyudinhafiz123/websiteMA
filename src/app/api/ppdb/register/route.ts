import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getDatabase, saveDatabase, PPDBApplication } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      fullName,
      nisn,
      gender,
      birthPlace,
      birthDate,
      originSchool,
      programChoice,
      parentName,
      parentPhone,
      address,
      customData,
    } = body;

    // Validation
    if (!fullName || !nisn || !gender || !birthPlace || !birthDate || !originSchool || !programChoice || !parentName || !parentPhone || !address) {
      return NextResponse.json(
        { success: false, message: "Semua kolom utama formulir pendaftaran wajib diisi dengan benar." },
        { status: 400 }
      );
    }

    if (!/^\d{10}$/.test(nisn.trim())) {
      return NextResponse.json(
        { success: false, message: "NISN harus terdiri dari tepat 10 digit angka." },
        { status: 400 }
      );
    }

    const db = getDatabase();

    // Check required custom fields if configured
    if (db.settings.ppdb?.formFields) {
      for (const field of db.settings.ppdb.formFields) {
        if (field.required) {
          const val = customData?.[field.id];
          if (val === undefined || val === null || val === "" || (Array.isArray(val) && val.length === 0)) {
            return NextResponse.json(
              {
                success: false,
                message: `Kolom persyaratan "${field.label}" wajib diisi atau dilampirkan.`,
              },
              { status: 400 }
            );
          }
        }
      }
    }

    // Check if NISN already registered
    const existing = db.ppdbApplications.find((app) => app.nisn.trim() === nisn.trim());
    if (existing) {
      return NextResponse.json(
        {
          success: false,
          message: `NISN ${nisn} sudah terdaftar sebelumnya dengan nomor registrasi ${existing.registrationNumber}. Silakan gunakan fitur Cek Status Pendaftaran.`,
        },
        { status: 409 }
      );
    }

    // Generate registration number: PPDB-2026-XXXX
    const nextSeq = String(db.ppdbApplications.length + 1).padStart(4, "0");
    const regNum = `PPDB-2026-${nextSeq}`;

    const newApplication: PPDBApplication = {
      id: `ppdb-${Date.now()}`,
      registrationNumber: regNum,
      fullName: fullName.trim(),
      nisn: nisn.trim(),
      gender,
      birthPlace: birthPlace.trim(),
      birthDate,
      originSchool: originSchool.trim(),
      programChoice,
      parentName: parentName.trim(),
      parentPhone: parentPhone.trim(),
      address: address.trim(),
      status: "pending",
      adminNotes: "Pendaftaran baru diterima sistem. Menunggu verifikasi berkas oleh sekretariat PPDB.",
      submittedAt: new Date().toISOString().replace("T", " ").substring(0, 16),
      customData: customData || {},
    };

    db.ppdbApplications.unshift(newApplication);

    // Record activity log
    db.activityLogs.unshift({
      id: `log-${Date.now()}`,
      timestamp: new Date().toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }) + " WIB",
      userName: "Sistem PPDB Online",
      userRole: "admin",
      action: "Pendaftaran Santri Baru",
      target: regNum,
      details: `Pendaftar baru atas nama ${fullName} (${programChoice}) berhasil disimpan.`,
    });

    saveDatabase(db);

    try {
      revalidatePath("/");
      revalidatePath("/admin");
      revalidatePath("/api/data");
    } catch (e) {
      // ignore
    }

    return NextResponse.json({
      success: true,
      message: "Alhamdulillah, formulir pendaftaran santri baru berhasil dikirim.",
      data: {
        registrationNumber: regNum,
        fullName: newApplication.fullName,
        programChoice: newApplication.programChoice,
        status: newApplication.status,
      },
    });
  } catch (error) {
    console.error("Error submitting PPDB:", error);
    return NextResponse.json(
      { success: false, message: "Terjadi gangguan saat memproses formulir pendaftaran." },
      { status: 500 }
    );
  }
}
