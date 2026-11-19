import { NextRequest, NextResponse } from "next/server";
import { getDatabase, saveDatabase, FeedbackMessage } from "@/lib/db";
import { revalidatePath } from "next/cache";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, contact, subject, message } = body;

    const trimmedName = (name || "").trim();
    const trimmedContact = (contact || "").trim();
    const trimmedSubject = (subject || "").trim();
    const trimmedMessage = (message || "").trim();

    if (!trimmedName || trimmedName.length < 2) {
      return NextResponse.json(
        { success: false, message: "Nama lengkap wajib diisi minimal 2 karakter." },
        { status: 400 }
      );
    }

    if (!trimmedContact || trimmedContact.length < 4) {
      return NextResponse.json(
        { success: false, message: "Email atau nomor WhatsApp aktif wajib diisi." },
        { status: 400 }
      );
    }

    if (!trimmedSubject || trimmedSubject.length < 2) {
      return NextResponse.json(
        { success: false, message: "Topik atau subjek pesan wajib diisi." },
        { status: 400 }
      );
    }

    if (!trimmedMessage || trimmedMessage.length < 5) {
      return NextResponse.json(
        { success: false, message: "Isi pesan atau pertanyaan wajib diisi minimal 5 karakter." },
        { status: 400 }
      );
    }

    const db = getDatabase();
    if (!Array.isArray(db.feedbackMessages)) {
      db.feedbackMessages = [];
    }

    const nowFormatted =
      new Date().toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }) + " WIB";

    const newFeedback: FeedbackMessage = {
      id: `fb-${Date.now()}`,
      name: trimmedName,
      contact: trimmedContact,
      subject: trimmedSubject,
      message: trimmedMessage,
      status: "unread",
      submittedAt: nowFormatted,
    };

    db.feedbackMessages.unshift(newFeedback);

    // Record activity log
    db.activityLogs.unshift({
      id: `log-${Date.now()}`,
      timestamp: nowFormatted,
      userName: "Publik / Pengunjung",
      userRole: "admin",
      action: "Pesan Masuk Baru",
      target: `Kotak Saran: ${trimmedName}`,
      details: `Subjek: ${trimmedSubject} (${trimmedContact})`,
    });

    saveDatabase(db);
    revalidatePath("/admin");

    return NextResponse.json({
      success: true,
      message:
        "Pesan dan saran Anda berhasil dikirimkan ke sekretariat madrasah. Tim humas akan segera menindaklanjuti.",
      data: newFeedback,
    });
  } catch (error) {
    console.error("Error processing contact form submission:", error);
    return NextResponse.json(
      { success: false, message: "Terjadi kesalahan sistem saat mengirim pesan. Silakan coba lagi." },
      { status: 500 }
    );
  }
}
