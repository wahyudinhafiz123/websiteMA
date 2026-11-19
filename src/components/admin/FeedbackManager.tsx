"use client";

import React, { useState } from "react";
import {
  MessageSquare,
  Mail,
  Phone,
  Search,
  CheckCircle2,
  Clock,
  Send,
  Trash2,
  AlertCircle,
  ExternalLink,
  Loader2,
  X,
  MessageCircle,
  Check,
  RefreshCw,
  Sparkles,
} from "lucide-react";
import { AdminUser, FeedbackMessage } from "@/lib/db";

interface FeedbackManagerProps {
  currentUser: AdminUser;
  feedbackMessages: FeedbackMessage[];
  onReload: () => Promise<void>;
  onNotify: (msg: string) => void;
}

export default function FeedbackManager({
  currentUser,
  feedbackMessages,
  onReload,
  onNotify,
}: FeedbackManagerProps) {
  // State
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "unreplied" | "replied" | "unread">("all");
  const [selectedMessage, setSelectedMessage] = useState<FeedbackMessage | null>(null);
  const [replyText, setReplyText] = useState("");
  const [replyStatus, setReplyStatus] = useState<"read" | "replied">("replied");
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  // Quick reply templates
  const quickTemplates = [
    {
      title: "Info PPDB & Asrama",
      text: "Wa'alaikumussalam Warahmatullah. Terima kasih telah menghubungi MA Ihya' As-Sunnah Singkut. Pendaftaran santri baru dapat diakses langsung pada menu PPDB Online di website ini. Untuk program mukim asrama dan halaqah tahfidz 30 juz, asatidz kami siap menyambut silaturahmi Bapak/Ibu di kampus madrasah.",
    },
    {
      title: "Jadwal Kunjungan Kampus",
      text: "Terima kasih atas pertanyaan Anda. Survey sarana dan silaturahmi ke Kampus MA Ihya' As-Sunnah Singkut dapat dilaksanakan setiap hari kerja (Senin sampai Sabtu pukul 08.00 - 15.00 WIB). Petugas piket kami akan mendampingi kunjungan asrama dan fasilitas madrasah.",
    },
    {
      title: "Beasiswa Prestasi & Tahfidz",
      text: "Assalamu'alaikum Warahmatullah. MA Ihya' As-Sunnah menyediakan jalur beasiswa prestasi bagi calon santri berprestasi akademik maupun hafizh Al-Qur'an (minimal 3 juz mutqin). Silakan melampirkan syahadah/sertifikat tahfidz saat pengisian formulir pendaftaran.",
    },
  ];

  // Helper to detect if contact is WhatsApp/Phone number or Email
  const isEmail = (contact: string) => contact.includes("@");

  const getCleanPhone = (contact: string) => {
    let clean = contact.replace(/[^0-9]/g, "");
    if (clean.startsWith("0")) {
      clean = "62" + clean.slice(1);
    }
    return clean;
  };

  // Metrics
  const totalCount = feedbackMessages.length;
  const unrepliedCount = feedbackMessages.filter((m) => m.status !== "replied").length;
  const repliedCount = feedbackMessages.filter((m) => m.status === "replied").length;
  const unreadCount = feedbackMessages.filter((m) => m.status === "unread").length;

  // Filter messages
  const filteredMessages = feedbackMessages.filter((item) => {
    // Status Filter
    if (statusFilter === "unreplied" && item.status === "replied") return false;
    if (statusFilter === "replied" && item.status !== "replied") return false;
    if (statusFilter === "unread" && item.status !== "unread") return false;

    // Search Query
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      item.name.toLowerCase().includes(q) ||
      item.contact.toLowerCase().includes(q) ||
      item.subject.toLowerCase().includes(q) ||
      item.message.toLowerCase().includes(q) ||
      (item.replyMessage && item.replyMessage.toLowerCase().includes(q))
    );
  });

  // Open Message Detail Modal
  const handleOpenDetail = (item: FeedbackMessage) => {
    setSelectedMessage(item);
    setReplyText(item.replyMessage || "");
    setReplyStatus(item.status === "replied" ? "replied" : "replied");
    setErrorMessage(null);

    // If unread, automatically update to read in background
    if (item.status === "unread") {
      updateMessageStatus(item, "read");
    }
  };

  // Update Status silently (e.g. marking as read)
  const updateMessageStatus = async (item: FeedbackMessage, newStatus: "unread" | "read" | "replied") => {
    try {
      await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "save_item",
          section: "feedbackMessages",
          item: {
            ...item,
            status: newStatus,
          },
          userEmail: currentUser.email,
          userRole: currentUser.role,
        }),
      });
      onReload();
    } catch (err) {
      console.error("Gagal memperbarui status pesan:", err);
    }
  };

  // Save Response / Reply
  const handleSaveReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMessage) return;

    if (!replyText.trim()) {
      setErrorMessage("Teks jawaban atau tanggapan resmi tidak boleh kosong.");
      return;
    }

    setIsSaving(true);
    setErrorMessage(null);

    const nowFormatted =
      new Date().toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }) + " WIB";

    const updatedItem: FeedbackMessage = {
      ...selectedMessage,
      status: replyStatus,
      replyMessage: replyText.trim(),
      repliedAt: nowFormatted,
      repliedBy: currentUser.name,
    };

    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "save_item",
          section: "feedbackMessages",
          item: updatedItem,
          userEmail: currentUser.email,
          userRole: currentUser.role,
        }),
      });

      const data = await res.json();
      if (data.success) {
        onNotify("Jawaban dan tanggapan resmi berhasil disimpan.");
        setSelectedMessage(null);
        await onReload();
      } else {
        setErrorMessage(data.message || "Gagal menyimpan jawaban.");
      }
    } catch (err) {
      console.error("Error saving feedback reply:", err);
      setErrorMessage("Terjadi kesalahan jaringan saat menyimpan tanggapan.");
    } finally {
      setIsSaving(false);
    }
  };

  // Delete Message
  const handleDeleteMessage = async (id: string) => {
    setIsDeleting(true);
    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "delete_item",
          section: "feedbackMessages",
          id: id,
          userEmail: currentUser.email,
          userRole: currentUser.role,
        }),
      });

      const data = await res.json();
      if (data.success) {
        onNotify("Pesan masukan berhasil dihapus dari sistem.");
        setDeleteConfirmId(null);
        if (selectedMessage?.id === id) {
          setSelectedMessage(null);
        }
        await onReload();
      } else {
        alert(data.message || "Gagal menghapus pesan.");
      }
    } catch (err) {
      console.error("Error deleting feedback message:", err);
      alert("Terjadi kesalahan jaringan saat menghapus pesan.");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner / Metrics */}
      <div className="bg-white p-6 rounded-xl border border-[#E5E2DC] shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E5E2DC]">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-[#153E75]/10 text-[#153E75]">
                Layanan Publik &amp; Konsultasi
              </span>
              {unreadCount > 0 && (
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-800 border border-rose-300">
                  {unreadCount} Pesan Baru Belum Dibaca
                </span>
              )}
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-sans text-[#153E75] mt-1">
              Pesan, Saran, dan Jawaban Konsultasi
            </h2>
            <p className="text-xs text-[#55606D] mt-1 max-w-2xl">
              Pusat penerimaan kritik, saran, serta pertanyaan dari masyarakat dan calon wali santri melalui formulir kontak. Anda dapat membaca, mencatat jawaban resmi, serta langsung membuka WhatsApp atau surel pengirim.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onReload()}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[#E5E2DC] bg-[#FAF9F6] hover:bg-white text-xs font-semibold text-[#153E75] transition-colors min-h-[44px]"
            >
              <RefreshCw className="w-4 h-4 text-[#D4AF37]" />
              <span>Muat Ulang</span>
            </button>
          </div>
        </div>

        {/* 3 Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6">
          <div className="p-4 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] flex items-center justify-between">
            <div>
              <span className="text-[11px] font-semibold text-[#55606D] block">
                Total Pesan Masuk
              </span>
              <span className="text-2xl font-bold font-sans text-[#153E75]">
                {totalCount}
              </span>
            </div>
            <div className="w-10 h-10 rounded-lg bg-white border border-[#E5E2DC] flex items-center justify-center text-[#153E75]">
              <MessageSquare className="w-5 h-5 text-[#D4AF37]" />
            </div>
          </div>

          <div className="p-4 rounded-lg bg-amber-50/60 border border-amber-200 flex items-center justify-between">
            <div>
              <span className="text-[11px] font-semibold text-amber-900 block">
                Menunggu Jawaban
              </span>
              <span className="text-2xl font-bold font-sans text-amber-900">
                {unrepliedCount}
              </span>
            </div>
            <div className="w-10 h-10 rounded-lg bg-white border border-amber-200 flex items-center justify-center text-amber-700">
              <Clock className="w-5 h-5 text-amber-600" />
            </div>
          </div>

          <div className="p-4 rounded-lg bg-emerald-50/60 border border-emerald-200 flex items-center justify-between">
            <div>
              <span className="text-[11px] font-semibold text-emerald-900 block">
                Sudah Diberi Tanggapan
              </span>
              <span className="text-2xl font-bold font-sans text-emerald-900">
                {repliedCount}
              </span>
            </div>
            <div className="w-10 h-10 rounded-lg bg-white border border-emerald-200 flex items-center justify-center text-emerald-700">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-[#E5E2DC] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#55606D] absolute left-3 top-3.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari berdasarkan nama pengirim, email, nomor WA, subjek, atau isi saran..."
            className="w-full pl-9 pr-3.5 py-2 text-xs rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] text-[#1E242B] focus:border-[#D4AF37] focus:outline-none min-h-[44px]"
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setStatusFilter("all")}
            className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors min-h-[44px] ${
              statusFilter === "all"
                ? "bg-[#153E75] text-white"
                : "bg-[#FAF9F6] text-[#55606D] hover:bg-[#F3F1EC] hover:text-[#153E75]"
            }`}
          >
            Semua ({totalCount})
          </button>
          <button
            type="button"
            onClick={() => setStatusFilter("unreplied")}
            className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors min-h-[44px] ${
              statusFilter === "unreplied"
                ? "bg-amber-700 text-white"
                : "bg-[#FAF9F6] text-[#55606D] hover:bg-[#F3F1EC] hover:text-amber-800"
            }`}
          >
            Belum Dijawab ({unrepliedCount})
          </button>
          <button
            type="button"
            onClick={() => setStatusFilter("replied")}
            className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors min-h-[44px] ${
              statusFilter === "replied"
                ? "bg-emerald-700 text-white"
                : "bg-[#FAF9F6] text-[#55606D] hover:bg-[#F3F1EC] hover:text-emerald-800"
            }`}
          >
            Sudah Dijawab ({repliedCount})
          </button>
          <button
            type="button"
            onClick={() => setStatusFilter("unread")}
            className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors min-h-[44px] ${
              statusFilter === "unread"
                ? "bg-blue-700 text-white"
                : "bg-[#FAF9F6] text-[#55606D] hover:bg-[#F3F1EC] hover:text-blue-800"
            }`}
          >
            Belum Dibaca ({unreadCount})
          </button>
        </div>
      </div>

      {/* Message List */}
      <div className="space-y-3">
        {filteredMessages.length === 0 ? (
          /* Empty State */
          <div className="bg-white p-12 rounded-xl border border-[#E5E2DC] text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-[#FAF9F6] border border-[#E5E2DC] text-[#55606D] flex items-center justify-center mx-auto">
              <MessageSquare className="w-6 h-6 text-[#D4AF37]" />
            </div>
            <h3 className="text-base font-bold font-sans text-[#153E75]">
              Tidak Ada Pesan Ditemukan
            </h3>
            <p className="text-xs text-[#55606D] max-w-md mx-auto">
              {searchQuery
                ? `Tidak ditemukan pesan atau saran yang cocok dengan kata kunci "${searchQuery}". Coba gunakan kata kunci lain.`
                : "Belum ada pesan atau pertanyaan yang masuk dalam kategori ini."}
            </p>
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="px-4 py-2 rounded-lg border border-[#E5E2DC] bg-[#FAF9F6] hover:bg-white text-xs font-semibold text-[#153E75] min-h-[44px]"
              >
                Reset Pencarian
              </button>
            )}
          </div>
        ) : (
          filteredMessages.map((item) => {
            const hasPhone = !isEmail(item.contact);
            const isReplied = item.status === "replied";
            const isUnread = item.status === "unread";

            return (
              <div
                key={item.id}
                className={`bg-white rounded-xl border transition-all p-5 shadow-xs ${
                  isUnread
                    ? "border-blue-300 ring-2 ring-blue-100 bg-blue-50/20"
                    : "border-[#E5E2DC] hover:border-[#D4AF37]/60"
                }`}
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                  {/* Left: Sender & Message */}
                  <div className="space-y-2 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-sm text-[#153E75]">
                        {item.name}
                      </span>

                      {/* Contact Badge */}
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[11px] font-mono bg-[#FAF9F6] border border-[#E5E2DC] text-[#1E242B]">
                        {hasPhone ? (
                          <>
                            <Phone className="w-3 h-3 text-[#D4AF37]" />
                            <span>{item.contact}</span>
                          </>
                        ) : (
                          <>
                            <Mail className="w-3 h-3 text-[#D4AF37]" />
                            <span>{item.contact}</span>
                          </>
                        )}
                      </span>

                      {/* Status Badges */}
                      {isReplied ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                          <Check className="w-3 h-3" />
                          <span>Sudah Dijawab</span>
                        </span>
                      ) : isUnread ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-800 border border-rose-300">
                          <AlertCircle className="w-3 h-3" />
                          <span>Pesan Baru</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-300">
                          <Clock className="w-3 h-3" />
                          <span>Menunggu Tanggapan</span>
                        </span>
                      )}

                      <span className="text-[11px] text-[#55606D] ml-auto">
                        {item.submittedAt}
                      </span>
                    </div>

                    {/* Subject */}
                    <h4 className="text-xs font-bold text-[#1E242B] flex items-center gap-1.5">
                      <span className="text-[#D4AF37]">Topik:</span>
                      <span>{item.subject}</span>
                    </h4>

                    {/* Message Body */}
                    <p className="text-xs text-[#55606D] leading-relaxed line-clamp-3 bg-[#FAF9F6] p-3 rounded-lg border border-[#E5E2DC]">
                      {item.message}
                    </p>

                    {/* Reply Preview if Available */}
                    {isReplied && item.replyMessage && (
                      <div className="bg-emerald-50/70 p-3 rounded-lg border border-emerald-200 space-y-1">
                        <div className="flex items-center justify-between text-[11px] text-emerald-900 font-bold">
                          <span className="flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                            <span>Jawaban Resmi Madrasah:</span>
                          </span>
                          <span className="font-normal text-[10px] text-emerald-800">
                            {item.repliedAt} oleh {item.repliedBy || "Admin"}
                          </span>
                        </div>
                        <p className="text-xs text-emerald-950 leading-relaxed line-clamp-2">
                          {item.replyMessage}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Right: Actions */}
                  <div className="flex flex-row lg:flex-col items-center lg:items-end gap-2 shrink-0 pt-2 lg:pt-0 border-t lg:border-t-0 border-[#E5E2DC]">
                    <button
                      type="button"
                      onClick={() => handleOpenDetail(item)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#153E75] hover:bg-[#0D274C] text-white text-xs font-semibold transition-colors min-h-[44px]"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>{isReplied ? "Lihat & Edit Jawaban" : "Buka & Beri Jawaban"}</span>
                    </button>

                    <div className="flex items-center gap-1.5">
                      {/* Direct WhatsApp link */}
                      {hasPhone && (
                        <a
                          href={`https://wa.me/${getCleanPhone(item.contact)}?text=Assalamu%27alaikum%20${encodeURIComponent(item.name)}%2C%20kami%20dari%20Sekretariat%20MA%20Ihya%27%20As-Sunnah%20Singkut%20menanggapi%20pertanyaan%20Anda%20mengenai%3A%20${encodeURIComponent(item.subject)}.`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors min-h-[44px]"
                          title="Buka Chat WhatsApp Langsung"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>WhatsApp</span>
                        </a>
                      )}

                      {/* Direct Email link */}
                      {isEmail(item.contact) && (
                        <a
                          href={`mailto:${item.contact}?subject=Tanggapan%20MA%20Ihya%27%20As-Sunnah%3A%20${encodeURIComponent(item.subject)}`}
                          className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-[#153E75] hover:bg-[#0D274C] text-white text-xs font-semibold transition-colors min-h-[44px]"
                          title="Kirim Surel Langsung"
                        >
                          <Mail className="w-3.5 h-3.5 text-[#D4AF37]" />
                          <span>Email</span>
                        </a>
                      )}

                      {/* Delete button */}
                      <button
                        type="button"
                        onClick={() => setDeleteConfirmId(item.id)}
                        className="p-2.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
                        title="Hapus Pesan"
                        aria-label="Hapus Pesan"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* MODAL 1: DETAIL PESAN & FORM JAWABAN */}
      {selectedMessage && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-2xl w-full border border-[#E5E2DC] shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col">
            {/* Modal Header */}
            <div className="p-5 border-b border-[#E5E2DC] bg-[#FAF9F6] flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#153E75] text-[#D4AF37] flex items-center justify-center">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-base font-sans text-[#153E75]">
                    Detail Pesan &amp; Tanggapan Resmi
                  </h3>
                  <span className="text-[11px] text-[#55606D] block">
                    MA Ihya&apos; As-Sunnah Singkut
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedMessage(null)}
                className="p-2 rounded-lg hover:bg-[#E5E2DC] text-[#1E242B] transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
                aria-label="Tutup jendela"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6 overflow-y-auto flex-1">
              {errorMessage && (
                <div className="p-3.5 rounded-lg bg-rose-50 border border-rose-300 text-rose-800 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Sender Information Card */}
              <div className="bg-[#FAF9F6] p-4 rounded-xl border border-[#E5E2DC] space-y-2.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-[#55606D] block text-[11px]">Nama Pengirim:</span>
                    <span className="font-bold text-[#153E75] text-sm">{selectedMessage.name}</span>
                  </div>
                  <div>
                    <span className="text-[#55606D] block text-[11px]">Kontak Aktif:</span>
                    <span className="font-mono font-bold text-[#1E242B]">{selectedMessage.contact}</span>
                  </div>
                  <div>
                    <span className="text-[#55606D] block text-[11px]">Tanggal Masuk:</span>
                    <span className="text-[#1E242B] font-medium">{selectedMessage.submittedAt}</span>
                  </div>
                  <div>
                    <span className="text-[#55606D] block text-[11px]">Status Saat Ini:</span>
                    <span className="inline-block mt-0.5">
                      {selectedMessage.status === "replied" ? (
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                          Sudah Diberi Jawaban
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-300">
                          Menunggu Jawaban
                        </span>
                      )}
                    </span>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#E5E2DC]">
                  <span className="text-[#55606D] block text-[11px]">Topik / Subjek:</span>
                  <span className="font-bold text-[#1E242B] text-xs">{selectedMessage.subject}</span>
                </div>

                <div>
                  <span className="text-[#55606D] block text-[11px]">Isi Pesan / Saran:</span>
                  <div className="mt-1 p-3 rounded-lg bg-white border border-[#E5E2DC] text-xs text-[#1E242B] leading-relaxed whitespace-pre-wrap">
                    {selectedMessage.message}
                  </div>
                </div>

                {/* Direct Action Hub */}
                <div className="pt-2 flex flex-wrap items-center gap-2">
                  {!isEmail(selectedMessage.contact) ? (
                    <a
                      href={`https://wa.me/${getCleanPhone(selectedMessage.contact)}?text=Assalamu%27alaikum%20${encodeURIComponent(selectedMessage.name)}%2C%20kami%20dari%20Sekretariat%20MA%20Ihya%27%20As-Sunnah%20Singkut%20menanggapi%20pertanyaan%20Anda%20mengenai%3A%20${encodeURIComponent(selectedMessage.subject)}.`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors min-h-[44px]"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Buka Obrolan WhatsApp Langsung</span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                    </a>
                  ) : (
                    <a
                      href={`mailto:${selectedMessage.contact}?subject=Tanggapan%20MA%20Ihya%27%20As-Sunnah%3A%20${encodeURIComponent(selectedMessage.subject)}`}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#153E75] hover:bg-[#0D274C] text-white text-xs font-semibold transition-colors min-h-[44px]"
                    >
                      <Mail className="w-4 h-4 text-[#D4AF37]" />
                      <span>Kirim Surel Langsung via Email Client</span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                    </a>
                  )}
                </div>
              </div>

              {/* Form Input Jawaban / Tanggapan */}
              <form onSubmit={handleSaveReply} className="space-y-4">
                <div className="flex items-center justify-between border-b border-[#E5E2DC] pb-2">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                    <h4 className="font-bold text-xs uppercase tracking-wider text-[#153E75]">
                      Tulis Tanggapan atau Jawaban Resmi
                    </h4>
                  </div>
                  <span className="text-[11px] text-[#55606D]">Tersimpan di Sistem</span>
                </div>

                {/* Quick Templates */}
                <div className="space-y-1.5">
                  <span className="text-[11px] font-semibold text-[#55606D] block">
                    Gunakan Templat Jawaban Cepat (1-Klik):
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {quickTemplates.map((tmpl, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setReplyText(tmpl.text)}
                        className="px-2.5 py-1.5 rounded-lg border border-[#E5E2DC] bg-[#FAF9F6] hover:bg-emerald-50 hover:border-emerald-300 text-[11px] text-[#153E75] font-medium transition-colors min-h-[38px] text-left"
                      >
                        + {tmpl.title}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Textarea */}
                <div>
                  <label htmlFor="reply-textarea" className="block text-xs font-bold text-[#1E242B] mb-1">
                    Isi Catatan Tanggapan / Jawaban:
                  </label>
                  <textarea
                    id="reply-textarea"
                    rows={5}
                    required
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    placeholder="Tuliskan jawaban lengkap yang telah atau akan disampaikan kepada pengirim saran..."
                    className="w-full px-3.5 py-2.5 text-xs rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] text-[#1E242B] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>

                {/* Status Toggle */}
                <div className="flex items-center gap-4 text-xs">
                  <span className="font-bold text-[#1E242B]">Perbarui Status:</span>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="status"
                      checked={replyStatus === "replied"}
                      onChange={() => setReplyStatus("replied")}
                      className="accent-[#153E75]"
                    />
                    <span className="font-semibold text-emerald-800">Tandai Sudah Dijawab (Replied)</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="status"
                      checked={replyStatus === "read"}
                      onChange={() => setReplyStatus("read")}
                      className="accent-[#153E75]"
                    />
                    <span className="font-semibold text-[#55606D]">Cukup Tandai Telah Dibaca</span>
                  </label>
                </div>

                {/* Submit Action */}
                <div className="pt-2 flex items-center justify-end gap-3 border-t border-[#E5E2DC]">
                  <button
                    type="button"
                    onClick={() => setSelectedMessage(null)}
                    className="px-4 py-2 rounded-lg border border-[#E5E2DC] hover:bg-[#FAF9F6] text-xs font-semibold text-[#55606D] min-h-[44px]"
                  >
                    Batal
                  </button>

                  <button
                    type="submit"
                    disabled={isSaving}
                    className="inline-flex items-center gap-2 px-6 py-2 rounded-lg bg-[#153E75] hover:bg-[#0D274C] text-white text-xs font-semibold disabled:opacity-60 transition-colors min-h-[44px]"
                  >
                    {isSaving ? (
                      <>
                        <Loader2 className="w-4 h-4 text-[#D4AF37] animate-spin" />
                        <span>Menyimpan Jawaban...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 text-[#D4AF37]" />
                        <span>Simpan Jawaban Resmi</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: CONFIRM DELETE */}
      {deleteConfirmId && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full border border-[#E5E2DC] shadow-2xl p-6 space-y-4">
            <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-700 flex items-center justify-center mx-auto">
              <Trash2 className="w-6 h-6" />
            </div>

            <div className="text-center space-y-1">
              <h3 className="font-bold text-base font-sans text-[#153E75]">
                Konfirmasi Hapus Pesan
              </h3>
              <p className="text-xs text-[#55606D]">
                Apakah Anda yakin ingin menghapus pesan saran ini dari basis data? Tindakan ini bersifat permanen dan tidak dapat dibatalkan.
              </p>
            </div>

            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                type="button"
                disabled={isDeleting}
                onClick={() => setDeleteConfirmId(null)}
                className="px-4 py-2 rounded-lg border border-[#E5E2DC] hover:bg-[#FAF9F6] text-xs font-semibold text-[#55606D] min-h-[44px]"
              >
                Batal
              </button>

              <button
                type="button"
                disabled={isDeleting}
                onClick={() => handleDeleteMessage(deleteConfirmId)}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-rose-700 hover:bg-rose-800 text-white text-xs font-semibold disabled:opacity-60 transition-colors min-h-[44px]"
              >
                {isDeleting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Menghapus...</span>
                  </>
                ) : (
                  <>
                    <Trash2 className="w-4 h-4" />
                    <span>Ya, Hapus Sekarang</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
