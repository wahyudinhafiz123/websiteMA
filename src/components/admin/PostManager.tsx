"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import {
  FileText,
  Plus,
  Search,
  Edit,
  Trash2,
  Eye,
  CheckCircle2,
  Film,
  Sparkles,
  Calendar,
  User,
  X,
  Loader2,
  ExternalLink,
  AlertCircle,
  HelpCircle,
  Filter,
} from "lucide-react";
import { Post, AdminUser } from "@/lib/db";
import ImageUploader from "@/components/admin/ImageUploader";

interface PostManagerProps {
  posts: Post[];
  currentUser: AdminUser;
  onRefresh: () => void;
  onSuccessMessage?: (msg: string) => void;
}

export default function PostManager({
  posts,
  currentUser,
  onRefresh,
  onSuccessMessage,
}: PostManagerProps) {
  const isSuper = currentUser.role === "super_admin";

  // Filter & Search States
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [selectedStatus, setSelectedStatus] = useState("Semua");

  // Modal States
  const [editingPost, setEditingPost] = useState<Partial<Post> | null>(null);
  const [previewPost, setPreviewPost] = useState<Post | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [deleteLoadingId, setDeleteLoadingId] = useState<string | null>(null);
  const [statusTogglingId, setStatusTogglingId] = useState<string | null>(null);

  const categories = [
    "Semua",
    "Berita",
    "Prestasi Santri",
    "Pengumuman Resmi",
    "Kajian & Artikel",
  ];

  // Statistics
  const stats = useMemo(() => {
    const total = posts.length;
    const published = posts.filter((p) => p.status === "published").length;
    const draft = posts.filter((p) => p.status === "draft").length;
    const featured = posts.filter((p) => p.isFeatured).length;
    return { total, published, draft, featured };
  }, [posts]);

  // Filtered Posts
  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      // Category filter
      if (selectedCategory !== "Semua" && post.category !== selectedCategory) {
        return false;
      }
      // Status filter
      if (selectedStatus !== "Semua" && post.status !== selectedStatus) {
        return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesTitle = post.title.toLowerCase().includes(query);
        const matchesAuthor = post.author.toLowerCase().includes(query);
        const matchesExcerpt = post.excerpt?.toLowerCase().includes(query);
        const matchesContent = post.content?.toLowerCase().includes(query);
        if (!matchesTitle && !matchesAuthor && !matchesExcerpt && !matchesContent) {
          return false;
        }
      }
      return true;
    });
  }, [posts, selectedCategory, selectedStatus, searchQuery]);

  // Open Create Modal
  const handleOpenCreate = () => {
    setEditingPost({
      title: "",
      category: "Berita",
      excerpt: "",
      content: "",
      mediaType: "image",
      status: "published",
      isFeatured: false,
      author: currentUser.name || "Humas & Publikasi MA",
      thumbnailUrl: "/images/hero-santri.jpg",
      videoUrl: "",
    });
  };

  // Save Post Handler (Create or Update)
  const handleSavePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPost || !currentUser) return;

    if (!editingPost.title?.trim() || !editingPost.category || !editingPost.content?.trim()) {
      alert("Mohon lengkapi judul warta, kategori, dan isi artikel.");
      return;
    }

    setIsSaving(true);
    try {
      const res = await fetch("/api/admin/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...editingPost,
          userName: currentUser.name,
          userRole: currentUser.role,
        }),
      });
      const data = await res.json();

      if (data.success) {
        setEditingPost(null);
        onRefresh();
        if (onSuccessMessage) {
          onSuccessMessage(data.message || "Warta berhasil disimpan dan segera tampil di website.");
        }
      } else {
        alert(data.message || "Gagal menyimpan warta.");
      }
    } catch (err) {
      alert("Terjadi kesalahan jaringan saat menyimpan warta.");
    } finally {
      setIsSaving(false);
    }
  };

  // Quick Status Toggle (Published <-> Draft)
  const handleToggleStatus = async (post: Post) => {
    const newStatus = post.status === "published" ? "draft" : "published";
    setStatusTogglingId(post.id);

    try {
      const res = await fetch("/api/admin/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...post,
          status: newStatus,
          userName: currentUser.name,
          userRole: currentUser.role,
        }),
      });
      const data = await res.json();

      if (data.success) {
        onRefresh();
        if (onSuccessMessage) {
          onSuccessMessage(
            `Status warta "${post.title}" diubah menjadi [${newStatus === "published" ? "Tayang" : "Draf"}].`
          );
        }
      } else {
        alert(data.message || "Gagal mengubah status warta.");
      }
    } catch (err) {
      alert("Terjadi gangguan jaringan saat mengubah status warta.");
    } finally {
      setStatusTogglingId(null);
    }
  };

  // Delete Post (Super Admin Only)
  const handleDeletePost = async (post: Post) => {
    if (!isSuper) {
      alert("Hanya Super Admin yang berhak menghapus warta permanen.");
      return;
    }

    const confirmed = window.confirm(
      `Apakah Anda yakin ingin menghapus warta "${post.title}" secara permanen? Data yang dihapus tidak dapat dipulihkan.`
    );
    if (!confirmed) return;

    setDeleteLoadingId(post.id);
    try {
      const res = await fetch(
        `/api/admin/posts?id=${encodeURIComponent(post.id)}&role=${currentUser.role}&userName=${encodeURIComponent(
          currentUser.name
        )}`,
        { method: "DELETE" }
      );
      const data = await res.json();

      if (data.success) {
        onRefresh();
        if (onSuccessMessage) {
          onSuccessMessage(`Warta "${post.title}" berhasil dihapus dari sistem.`);
        }
      } else {
        alert(data.message || "Gagal menghapus warta.");
      }
    } catch (err) {
      alert("Terjadi gangguan koneksi saat menghapus warta.");
    } finally {
      setDeleteLoadingId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* SECTION TOP HEADER & PRIMARY ACTION */}
      <div className="bg-white p-5 sm:p-6 rounded-xl border border-[#E5E2DC] shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
            <FileText className="w-3.5 h-3.5" />
            <span>Portal Publikasi &amp; Berita Madrasah</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold font-sans text-[#153E75]">
            Kelola Warta, Prestasi &amp; Pengumuman
          </h2>
          <p className="text-xs text-[#55606D] max-w-2xl">
            Tambah, perbarui, dan atur publikasi warta berita madrasah. Artikel yang berstatus &quot;Published&quot; akan otomatis langsung tayang dan dapat dibaca pengunjung di beranda website.
          </p>
        </div>

        {/* Big Prominent Action Button */}
        <div className="shrink-0 flex items-center gap-3">
          <button
            type="button"
            onClick={handleOpenCreate}
            style={{ backgroundColor: "#153E75", color: "#FFFFFF" }}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-[#0D274C] text-white text-xs sm:text-sm font-bold shadow-md hover:opacity-90 transition-all min-h-[44px] cursor-pointer"
          >
            <Plus className="w-4 h-4 text-[#D4AF37] shrink-0" />
            <span className="text-white font-bold">Tulis Warta / Berita Baru</span>
          </button>
        </div>
      </div>

      {/* STATS TILES */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        <div className="p-4 rounded-xl bg-white border border-[#E5E2DC] shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs text-[#55606D] font-medium">Total Warta</span>
            <FileText className="w-4 h-4 text-[#153E75]" />
          </div>
          <span className="text-2xl font-bold font-sans text-[#153E75] block mt-1">
            {stats.total}
          </span>
          <span className="text-[11px] text-[#55606D]">Semua artikel di database</span>
        </div>

        <div className="p-4 rounded-xl bg-white border border-[#E5E2DC] shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs text-[#55606D] font-medium">Tayang (Published)</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <span className="text-2xl font-bold font-sans text-emerald-700 block mt-1">
            {stats.published}
          </span>
          <span className="text-[11px] text-emerald-600">Tampil di beranda website</span>
        </div>

        <div className="p-4 rounded-xl bg-white border border-[#E5E2DC] shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs text-[#55606D] font-medium">Konsep (Draft)</span>
            <AlertCircle className="w-4 h-4 text-amber-600" />
          </div>
          <span className="text-2xl font-bold font-sans text-amber-700 block mt-1">
            {stats.draft}
          </span>
          <span className="text-[11px] text-[#55606D]">Disimpan belum tayang</span>
        </div>

        <div className="p-4 rounded-xl bg-white border border-[#E5E2DC] shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs text-[#55606D] font-medium">Headline Utama</span>
            <Sparkles className="w-4 h-4 text-[#D4AF37]" />
          </div>
          <span className="text-2xl font-bold font-sans text-[#D4AF37] block mt-1">
            {stats.featured}
          </span>
          <span className="text-[11px] text-[#55606D]">Kartu hero warta beranda</span>
        </div>
      </div>

      {/* FILTER & SEARCH TOOLBAR */}
      <div className="p-4 rounded-xl bg-white border border-[#E5E2DC] shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  type="button"
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  style={{
                    backgroundColor: isActive ? "#153E75" : "#FAF9F6",
                    color: isActive ? "#FFFFFF" : "#1E242B",
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 transition-all min-h-[38px] border ${
                    isActive
                      ? "border-[#0D274C] shadow-sm"
                      : "border-[#CBD5E1] hover:bg-[#F3F1EC] hover:text-[#153E75] hover:border-[#153E75]"
                  }`}
                >
                  <span className="font-bold">{cat}</span>
                </button>
              );
            })}
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs text-[#55606D] font-semibold">Status:</span>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] text-[#153E75] focus:outline-none focus:border-[#D4AF37] min-h-[38px]"
            >
              <option value="Semua">Semua Status</option>
              <option value="published">Hanya Tayang (Published)</option>
              <option value="draft">Hanya Draf (Draft)</option>
            </select>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="w-4 h-4 text-[#55606D] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari judul berita, nama penulis, isi warta..."
            className="w-full pl-9 pr-24 py-2 text-xs rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus:border-[#D4AF37] min-h-[42px]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#55606D] hover:text-[#153E75] font-semibold"
            >
              Hapus
            </button>
          )}
        </div>
      </div>

      {/* TABLE / LIST OF POSTS */}
      <div className="bg-white rounded-xl border border-[#E5E2DC] overflow-hidden shadow-xs">
        {filteredPosts.length === 0 ? (
          <div className="p-12 text-center space-y-3">
            <FileText className="w-12 h-12 text-[#D4AF37] mx-auto opacity-70" />
            <h3 className="text-base font-bold text-[#153E75] font-sans">
              Belum Ada Warta yang Sesuai
            </h3>
            <p className="text-xs text-[#55606D] max-w-sm mx-auto">
              Tidak ditemukan artikel warta dengan filter atau kata kunci saat ini. Anda dapat membuat warta baru sekarang.
            </p>
            <button
              type="button"
              onClick={handleOpenCreate}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#153E75] !text-white text-xs font-bold min-h-[44px]"
            >
              <Plus className="w-4 h-4 text-[#D4AF37]" />
              <span className="!text-white font-bold">Tulis Warta Sekarang</span>
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-[#E5E2DC] text-xs">
              <thead className="bg-[#FAF9F6] text-[#153E75] font-bold">
                <tr>
                  <th className="px-4 py-3.5 text-left w-16">Foto</th>
                  <th className="px-4 py-3.5 text-left">Judul Warta &amp; Ringkasan</th>
                  <th className="px-4 py-3.5 text-left">Kategori</th>
                  <th className="px-4 py-3.5 text-left">Penulis &amp; Tanggal</th>
                  <th className="px-4 py-3.5 text-left">Status</th>
                  <th className="px-4 py-3.5 text-right w-36">Tindakan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E2DC] text-[#1E242B]">
                {filteredPosts.map((post) => {
                  const isFeatured = post.isFeatured;
                  const isVideo = post.mediaType === "video";
                  const isPublished = post.status === "published";

                  return (
                    <tr key={post.id} className="hover:bg-[#FAF9F6]/80 transition-colors">
                      {/* Thumbnail */}
                      <td className="px-4 py-3">
                        <div className="w-16 h-12 rounded-lg bg-[#0D274C] relative overflow-hidden border border-[#E5E2DC] shrink-0">
                          {post.thumbnailUrl ? (
                            <Image
                              src={post.thumbnailUrl}
                              alt={post.title}
                              fill
                              sizes="64px"
                              className="object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-white/50 text-[10px]">
                              No Foto
                            </div>
                          )}
                          {isVideo && (
                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                              <Film className="w-4 h-4 text-[#D4AF37]" />
                            </div>
                          )}
                        </div>
                      </td>

                      {/* Judul & Excerpt */}
                      <td className="px-4 py-3 max-w-md">
                        <div className="space-y-1">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            {isFeatured && (
                              <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-[#D4AF37] text-[#0D274C] uppercase">
                                Headline Utama
                              </span>
                            )}
                            <h4 className="font-bold text-[#153E75] text-xs line-clamp-1 hover:text-[#D4AF37] transition-colors cursor-pointer"
                              onClick={() => setPreviewPost(post)}
                            >
                              {post.title}
                            </h4>
                          </div>
                          <p className="text-[11px] text-[#55606D] line-clamp-1">
                            {post.excerpt || post.content?.slice(0, 100)}
                          </p>
                        </div>
                      </td>

                      {/* Kategori */}
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className="px-2.5 py-1 rounded-md bg-[#F3F1EC] text-[#153E75] font-bold text-[10px] border border-[#E5E2DC]">
                          {post.category}
                        </span>
                      </td>

                      {/* Penulis & Tanggal */}
                      <td className="px-4 py-3 whitespace-nowrap">
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-1 text-[#1E242B] font-semibold">
                            <User className="w-3 h-3 text-[#55606D]" />
                            <span>{post.author}</span>
                          </div>
                          <div className="flex items-center gap-1 text-[11px] text-[#55606D]">
                            <Calendar className="w-3 h-3 text-[#D4AF37]" />
                            <span>{post.publishedAt}</span>
                          </div>
                        </div>
                      </td>

                      {/* Status with Quick Toggle */}
                      <td className="px-4 py-3 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => handleToggleStatus(post)}
                          disabled={statusTogglingId === post.id}
                          title="Klik untuk beralih status Tayang / Draf"
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold transition-all min-h-[30px] border ${
                            isPublished
                              ? "bg-emerald-50 text-emerald-800 border-emerald-300 hover:bg-emerald-100"
                              : "bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200"
                          }`}
                        >
                          {statusTogglingId === post.id ? (
                            <Loader2 className="w-3 h-3 animate-spin" />
                          ) : isPublished ? (
                            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                          ) : (
                            <AlertCircle className="w-3 h-3 text-gray-500" />
                          )}
                          <span>{isPublished ? "Tayang" : "Draf"}</span>
                        </button>
                      </td>

                      {/* Actions */}
                      <td className="px-4 py-3 text-right whitespace-nowrap space-x-1">
                        <button
                          type="button"
                          onClick={() => setPreviewPost(post)}
                          className="p-2 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] text-[#55606D] hover:text-[#153E75] hover:bg-white transition-colors"
                          title="Pratinjau Tampilan Warta"
                        >
                          <Eye className="w-4 h-4" />
                        </button>

                        <button
                          type="button"
                          onClick={() => setEditingPost(post)}
                          className="p-2 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] text-[#153E75] hover:bg-[#153E75] hover:text-white transition-colors"
                          title="Edit Artikel Warta"
                        >
                          <Edit className="w-4 h-4" />
                        </button>

                        {isSuper && (
                          <button
                            type="button"
                            onClick={() => handleDeletePost(post)}
                            disabled={deleteLoadingId === post.id}
                            className="p-2 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 hover:bg-rose-600 hover:text-white transition-colors"
                            title="Hapus Warta Permanen"
                          >
                            {deleteLoadingId === post.id ? (
                              <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                              <Trash2 className="w-4 h-4" />
                            )}
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* MODAL: ADD / EDIT POST (DENGAN FORM LENGKAP & LANGSUNG TERSIMPAN KE DB) */}
      {/* ========================================================================= */}
      {editingPost && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs overflow-y-auto"
        >
          <div className="bg-white rounded-2xl border border-[#E5E2DC] max-w-3xl w-full p-5 sm:p-7 shadow-2xl space-y-5 my-8 max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-3 border-b border-[#E5E2DC]">
              <div className="space-y-0.5">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#D4AF37] uppercase">
                  <FileText className="w-3.5 h-3.5" />
                  <span>Editor Publikasi Warta</span>
                </div>
                <h3 className="text-lg font-bold font-sans text-[#153E75]">
                  {editingPost.id ? "Edit Artikel Warta" : "Tulis Warta / Berita Baru"}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setEditingPost(null)}
                className="w-8 h-8 rounded-lg border border-[#E5E2DC] flex items-center justify-center text-[#55606D] hover:text-[#1E242B] hover:bg-[#FAF9F6]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSavePost} className="space-y-4 text-xs">
              {/* Judul Warta */}
              <div>
                <label className="block font-bold text-[#1E242B] mb-1">
                  Judul Warta / Berita *
                </label>
                <input
                  type="text"
                  required
                  value={editingPost.title || ""}
                  onChange={(e) => setEditingPost({ ...editingPost, title: e.target.value })}
                  placeholder="Contoh: Santri MA Ihya' As-Sunnah Raih Juara 1 KSM Tingkat Kabupaten"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus:border-[#D4AF37] text-sm font-semibold"
                />
              </div>

              {/* Kategori, Penulis, Status */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-[#1E242B] mb-1">
                    Kategori Warta *
                  </label>
                  <select
                    value={editingPost.category || "Berita"}
                    onChange={(e) =>
                      setEditingPost({
                        ...editingPost,
                        category: e.target.value as any,
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus:border-[#D4AF37] font-medium"
                  >
                    <option value="Berita">Berita</option>
                    <option value="Prestasi Santri">Prestasi Santri</option>
                    <option value="Pengumuman Resmi">Pengumuman Resmi</option>
                    <option value="Kajian &amp; Artikel">Kajian &amp; Artikel</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-[#1E242B] mb-1">
                    Penulis / Redaksi *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingPost.author || ""}
                    onChange={(e) => setEditingPost({ ...editingPost, author: e.target.value })}
                    placeholder="Nama penulis..."
                    className="w-full px-3 py-2 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#1E242B] mb-1">
                    Status Publikasi *
                  </label>
                  <select
                    value={editingPost.status || "published"}
                    onChange={(e) =>
                      setEditingPost({
                        ...editingPost,
                        status: e.target.value as any,
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus:border-[#D4AF37] font-semibold"
                  >
                    <option value="published">Tayang Langsung (Published)</option>
                    <option value="draft">Simpan Konsep (Draft)</option>
                  </select>
                </div>
              </div>

              {/* Headline / Featured Option */}
              <div className="p-3 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] flex items-center justify-between">
                <div className="space-y-0.5">
                  <span className="font-bold text-[#153E75] block">
                    Jadikan Berita Utama (Featured Headline)
                  </span>
                  <p className="text-[11px] text-[#55606D]">
                    Berita ini akan tampil di kartu besar teratas warta pada halaman depan.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={!!editingPost.isFeatured}
                  onChange={(e) => setEditingPost({ ...editingPost, isFeatured: e.target.checked })}
                  className="w-4 h-4 text-[#153E75] rounded accent-[#153E75] cursor-pointer"
                />
              </div>

              {/* Pilihan Tipe Media: Foto atau Video */}
              <div className="space-y-2 pt-2 border-t border-[#E5E2DC]">
                <label className="block font-bold text-[#1E242B]">
                  Format Media Utama:
                </label>
                <div className="flex items-center gap-4">
                  <label className="flex items-center gap-2 cursor-pointer font-medium">
                    <input
                      type="radio"
                      name="mediaType"
                      checked={editingPost.mediaType !== "video"}
                      onChange={() => setEditingPost({ ...editingPost, mediaType: "image" })}
                      className="accent-[#153E75]"
                    />
                    <span>Foto / Gambar Utama</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer font-medium">
                    <input
                      type="radio"
                      name="mediaType"
                      checked={editingPost.mediaType === "video"}
                      onChange={() => setEditingPost({ ...editingPost, mediaType: "video" })}
                      className="accent-[#153E75]"
                    />
                    <span>Video Dokumentasi (YouTube)</span>
                  </label>
                </div>

                {editingPost.mediaType === "video" ? (
                  <div className="space-y-3 pt-2">
                    <div>
                      <label className="block font-bold text-[#1E242B] mb-1">
                        URL / Tautan Video YouTube *
                      </label>
                      <input
                        type="url"
                        value={editingPost.videoUrl || ""}
                        onChange={(e) => setEditingPost({ ...editingPost, videoUrl: e.target.value })}
                        placeholder="Contoh: https://www.youtube.com/watch?v=..."
                        className="w-full px-3 py-2 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>

                    <ImageUploader
                      value={editingPost.thumbnailUrl || ""}
                      onChange={(url) => setEditingPost({ ...editingPost, thumbnailUrl: url })}
                      label="Foto Poster Video (Thumbnail)"
                      recommendedAspect="16:9 Landscape"
                      recommendedResolution="1280 x 720 piksel"
                      maxSizeMb={3}
                      aspectClass="aspect-video max-w-sm"
                    />
                  </div>
                ) : (
                  <div className="pt-2">
                    <ImageUploader
                      value={editingPost.thumbnailUrl || ""}
                      onChange={(url) => setEditingPost({ ...editingPost, thumbnailUrl: url })}
                      label="Foto Utama Warta / Berita"
                      recommendedAspect="16:9 Landscape"
                      recommendedResolution="1200 x 675 piksel (Maksimal 3 MB)"
                      maxSizeMb={3}
                      aspectClass="aspect-video max-w-sm"
                    />
                  </div>
                )}
              </div>

              {/* Ringkasan Berita (Excerpt) */}
              <div className="pt-2 border-t border-[#E5E2DC]">
                <label className="block font-bold text-[#1E242B] mb-1">
                  Ringkasan Warta (Excerpt)
                </label>
                <textarea
                  rows={2}
                  value={editingPost.excerpt || ""}
                  onChange={(e) => setEditingPost({ ...editingPost, excerpt: e.target.value })}
                  placeholder="Ringkasan 1-2 kalimat yang menarik untuk kartu depan beranda..."
                  className="w-full px-3 py-2 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              {/* Isi Warta Lengkap */}
              <div>
                <label className="block font-bold text-[#1E242B] mb-1">
                  Isi Warta / Berita Lengkap *
                </label>
                <textarea
                  rows={7}
                  required
                  value={editingPost.content || ""}
                  onChange={(e) => setEditingPost({ ...editingPost, content: e.target.value })}
                  placeholder="Tuliskan isi berita, pengumuman, atau artikel secara lengkap..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus:border-[#D4AF37] leading-relaxed"
                />
              </div>

              {/* Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#E5E2DC]">
                <button
                  type="button"
                  onClick={() => setEditingPost(null)}
                  className="px-4 py-2.5 rounded-lg border border-[#E5E2DC] text-[#55606D] font-bold hover:bg-[#FAF9F6] min-h-[44px]"
                >
                  Batal
                </button>

                <button
                  type="submit"
                  disabled={isSaving}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#153E75] hover:bg-[#0D274C] !text-white font-bold shadow-md min-h-[44px] cursor-pointer"
                >
                  {isSaving ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin !text-white" />
                      <span className="!text-white font-bold">Menyimpan...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                      <span className="!text-white font-bold">Simpan &amp; Publikasikan</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL: PRATINJAU WARTA (PREVIEW READER)                                   */}
      {/* ========================================================================= */}
      {previewPost && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs"
        >
          <div className="bg-white rounded-2xl border border-[#E5E2DC] max-w-2xl w-full p-5 sm:p-6 shadow-2xl space-y-4 my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-[#E5E2DC]">
              <span className="px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-[#153E75] text-white">
                {previewPost.category}
              </span>
              <button
                type="button"
                onClick={() => setPreviewPost(null)}
                className="w-8 h-8 rounded-lg border border-[#E5E2DC] flex items-center justify-center text-[#55606D] hover:text-[#1E242B]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {previewPost.thumbnailUrl && (
              <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-[#0D274C]">
                <Image
                  src={previewPost.thumbnailUrl}
                  alt={previewPost.title}
                  fill
                  sizes="600px"
                  className="object-cover"
                />
              </div>
            )}

            <div className="space-y-2">
              <h3 className="text-xl sm:text-2xl font-bold font-sans text-[#153E75] leading-snug">
                {previewPost.title}
              </h3>
              <div className="flex items-center gap-3 text-xs text-[#55606D]">
                <span>Penulis: <strong>{previewPost.author}</strong></span>
                <span>•</span>
                <span>{previewPost.publishedAt}</span>
              </div>
            </div>

            <div className="text-xs sm:text-sm text-[#1E242B] leading-relaxed whitespace-pre-line pt-2 border-t border-[#E5E2DC]">
              {previewPost.content}
            </div>

            <div className="pt-4 flex justify-end">
              <button
                type="button"
                onClick={() => setPreviewPost(null)}
                className="px-5 py-2 rounded-lg bg-[#153E75] !text-white text-xs font-bold min-h-[44px]"
              >
                Tutup Pratinjau
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
