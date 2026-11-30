"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FileText,
  Plus,
  Search,
  Edit,
  Trash2,
  Eye,
  CheckCircle2,
  Film,
  Award,
  Calendar,
  User,
  X,
  Loader2,
  ExternalLink,
  AlertCircle,
  Copy,
  Check,
  Images,
} from "lucide-react";
import { Post, AdminUser } from "@/lib/db";
import { normalizePostImages, buildShareMessage } from "@/lib/post-media";
import ImageUploader from "@/components/admin/ImageUploader";
import MultiImageUploader from "@/components/admin/MultiImageUploader";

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

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [selectedStatus, setSelectedStatus] = useState("Semua");

  const [editingPost, setEditingPost] = useState<Partial<Post> | null>(null);
  const [previewPost, setPreviewPost] = useState<Post | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [deleteLoadingId, setDeleteLoadingId] = useState<string | null>(null);
  const [statusTogglingId, setStatusTogglingId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyShareLink = async (post: Post) => {
    const shareUrl = `${window.location.origin}/berita/${post.slug}`;
    const shareText = buildShareMessage(post.title, shareUrl, post.excerpt, post.content);
    try {
      await navigator.clipboard.writeText(shareText);
      setCopiedId(post.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      window.prompt("Salin info dan tautan berita:", shareText);
    }
  };

  const categories = [
    "Semua",
    "Berita",
    "Prestasi Santri",
    "Pengumuman Resmi",
    "Kajian & Artikel",
  ];

  const stats = useMemo(() => {
    const total = posts.length;
    const published = posts.filter((p) => p.status === "published").length;
    const draft = posts.filter((p) => p.status === "draft").length;
    const featured = posts.filter((p) => p.isFeatured).length;
    return { total, published, draft, featured };
  }, [posts]);

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      if (selectedCategory !== "Semua" && post.category !== selectedCategory) {
        return false;
      }
      if (selectedStatus !== "Semua" && post.status !== selectedStatus) {
        return false;
      }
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
      thumbnailUrl: "",
      images: [],
      videoUrl: "",
    });
  };

  const handleOpenEdit = (post: Post) => {
    setEditingPost({
      ...post,
      images: normalizePostImages(post.thumbnailUrl, post.images),
    });
  };
  const handleSavePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPost || !currentUser) return;

    if (!editingPost.title?.trim() || !editingPost.category || !editingPost.content?.trim()) {
      alert("Mohon lengkapi judul warta, kategori, dan isi artikel.");
      return;
    }

    const normalizedPhotos = normalizePostImages(editingPost.thumbnailUrl, editingPost.images);
    if (editingPost.mediaType !== "video" && normalizedPhotos.length === 0) {
      alert("Mohon unggah atau tambahkan minimal 1 foto untuk warta ini.");
      return;
    }

    setIsSaving(true);
    try {
      const payload = {
        ...editingPost,
        images: normalizedPhotos,
        thumbnailUrl:
          editingPost.mediaType === "video"
            ? editingPost.thumbnailUrl || normalizedPhotos[0] || "/images/hero-santri.jpg"
            : normalizedPhotos[0] || "/images/hero-santri.jpg",
        userName: currentUser.name,
        userRole: currentUser.role,
      };
      const res = await fetch("/api/admin/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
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
      <div className="bg-white p-5 sm:p-6 rounded-xl border border-[#E5E2DC] shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
            <FileText className="w-3.5 h-3.5" />
            <span>Portal Publikasi &amp; Berita Madrasah</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold font-sans text-[#0F3D2E]">
            Kelola Warta, Prestasi &amp; Pengumuman
          </h2>
          <p className="text-xs text-[#55606D] max-w-2xl">
            Tambah, perbarui, dan atur publikasi warta berita madrasah. Artikel yang berstatus &quot;Published&quot; akan otomatis langsung tayang dan dapat dibaca pengunjung di beranda website.
          </p>
        </div>
        <div className="shrink-0 flex items-center gap-3">
          <button
            type="button"
            onClick={handleOpenCreate}
            style={{ backgroundColor: "#0F3D2E", color: "#FFFFFF" }}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-[#0A291E] text-white text-xs sm:text-sm font-bold shadow-md hover:opacity-90 transition-all min-h-[44px] cursor-pointer"
          >
            <Plus className="w-4 h-4 text-[#C5A059] shrink-0" />
            <span className="text-white font-bold">Tulis Warta / Berita Baru</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        <div className="p-4 rounded-xl bg-white border border-[#E5E2DC] shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs text-[#55606D] font-medium">Total Warta</span>
            <FileText className="w-4 h-4 text-[#0F3D2E]" />
          </div>
          <span className="text-2xl font-bold font-sans text-[#0F3D2E] block mt-1">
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
            <Award className="w-4 h-4 text-[#85641F] dark:text-[#C5A059]" aria-hidden="true" />
          </div>
          <span className="text-2xl font-bold font-sans text-[#85641F] dark:text-[#C5A059] block mt-1">
            {stats.featured}
          </span>
          <span className="text-[11px] text-[#55606D]">Kartu hero warta beranda</span>
        </div>
      </div>

      <div className="p-4 rounded-xl bg-white border border-[#E5E2DC] shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  type="button"
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  style={{
                    backgroundColor: isActive ? "#0F3D2E" : "#FAF9F6",
                    color: isActive ? "#FFFFFF" : "#1E242B",
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 transition-all min-h-[38px] border ${
                    isActive
                      ? "border-[#0A291E] shadow-sm"
                      : "border-[#CBD5E1] hover:bg-[#F3F1EC] hover:text-[#0F3D2E] hover:border-[#0F3D2E]"
                  }`}
                >
                  <span className="font-bold">{cat}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs text-[#55606D] font-semibold">Status:</span>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] text-[#0F3D2E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus:border-[#C5A059] min-h-[38px]"
            >
              <option value="Semua">Semua Status</option>
              <option value="published">Hanya Tayang (Published)</option>
              <option value="draft">Hanya Draf (Draft)</option>
            </select>
          </div>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-[#55606D] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari judul berita, nama penulis, isi warta..."
            className="w-full pl-9 pr-24 py-2 text-xs rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus:border-[#C5A059] min-h-[42px]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#55606D] hover:text-[#0F3D2E] font-semibold"
            >
              Hapus
            </button>
          )}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-[#E5E2DC] overflow-hidden shadow-xs">
        {filteredPosts.length === 0 ? (
          <div className="p-12 text-center space-y-3">
            <FileText className="w-12 h-12 text-[#85641F] dark:text-[#C5A059] mx-auto opacity-70" />
            <h3 className="text-base font-bold text-[#0F3D2E] font-sans">
              Belum Ada Warta yang Sesuai
            </h3>
            <p className="text-xs text-[#55606D] max-w-sm mx-auto">
              Tidak ditemukan artikel warta dengan filter atau kata kunci saat ini. Anda dapat membuat warta baru sekarang.
            </p>
            <button
              type="button"
              onClick={handleOpenCreate}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0F3D2E] !text-white text-xs font-bold min-h-[44px]"
            >
              <Plus className="w-4 h-4 text-[#C5A059]" />
              <span className="!text-white font-bold">Tulis Warta Sekarang</span>
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-[#E5E2DC] text-xs">
              <thead className="bg-[#FAF9F6] text-[#0F3D2E] font-bold">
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
                  const photoCount = normalizePostImages(post.thumbnailUrl, post.images).length;

                  return (
                    <tr key={post.id} className="hover:bg-[#FAF9F6]/80 transition-colors">
                      <td className="px-4 py-3">
                        <div className="w-16 h-12 rounded-lg bg-[#0A291E] relative overflow-hidden border border-[#E5E2DC] shrink-0">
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
                              <Film className="w-4 h-4 text-[#C5A059]" />
                            </div>
                          )}
                          {photoCount > 1 && (
                            <span className="absolute bottom-0.5 right-0.5 px-1 py-0.2 rounded bg-black/75 text-white text-[9px] font-bold">
                              +{photoCount - 1}
                            </span>
                          )}
                        </div>
                      </td>

                      <td className="px-4 py-3 max-w-md">
                        <div className="space-y-1">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            {isFeatured && (
                              <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-[#C5A059] text-[#0A291E] uppercase">
                                Headline Utama
                              </span>
                            )}
                            <h4 className="font-bold text-[#0F3D2E] text-xs line-clamp-1 hover:text-[#85641F] dark:hover:text-[#C5A059] transition-colors cursor-pointer"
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

                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className="px-2.5 py-1 rounded-md bg-[#F3F1EC] text-[#0F3D2E] font-bold text-[10px] border border-[#E5E2DC]">
                          {post.category}
                        </span>
                      </td>

                      <td className="px-4 py-3 whitespace-nowrap">
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-1 text-[#1E242B] font-semibold">
                            <User className="w-3 h-3 text-[#55606D]" />
                            <span>{post.author}</span>
                          </div>
                          <div className="flex items-center gap-1 text-[11px] text-[#55606D]">
                            <Calendar className="w-3 h-3 text-[#C5A059]" />
                            <span>{post.publishedAt}</span>
                          </div>
                        </div>
                      </td>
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

                      <td className="px-4 py-3 text-right whitespace-nowrap space-x-1">
                        {isPublished && (
                          <>
                            <button
                              type="button"
                              onClick={() => handleCopyShareLink(post)}
                              className="p-2 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] text-[#55606D] hover:text-[#0F3D2E] hover:bg-white transition-colors"
                              title="Salin Tautan Halaman Berita"
                            >
                              {copiedId === post.id ? (
                                <Check className="w-4 h-4 text-emerald-600" />
                              ) : (
                                <Copy className="w-4 h-4" />
                              )}
                            </button>
                            <Link
                              href={`/berita/${post.slug}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex p-2 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] text-[#55606D] hover:text-[#0F3D2E] hover:bg-white transition-colors align-middle"
                              title="Buka Halaman Berita Publik"
                            >
                              <ExternalLink className="w-4 h-4" />
                            </Link>
                          </>
                        )}

                        <button
                          type="button"
                          onClick={() => setPreviewPost(post)}
                          className="p-2 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] text-[#55606D] hover:text-[#0F3D2E] hover:bg-white transition-colors"
                          title="Pratinjau Tampilan Warta"
                        >
                          <Eye className="w-4 h-4" />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleOpenEdit(post)}
                          className="p-2 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] text-[#0F3D2E] hover:bg-[#0F3D2E] hover:text-white transition-colors"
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

      {editingPost && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs overflow-y-auto"
        >
          <div className="bg-white rounded-2xl border border-[#E5E2DC] max-w-3xl w-full p-5 sm:p-7 shadow-2xl space-y-5 my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-[#E5E2DC]">
              <div className="space-y-0.5">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#85641F] dark:text-[#C5A059] uppercase">
                  <FileText className="w-3.5 h-3.5" />
                  <span>Editor Publikasi Warta</span>
                </div>
                <h3 className="text-lg font-bold font-sans text-[#0F3D2E]">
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
            <form onSubmit={handleSavePost} className="space-y-4 text-xs">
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
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus:border-[#C5A059] text-sm font-semibold"
                />
              </div>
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
                    className="w-full px-3 py-2 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus:border-[#C5A059] font-medium"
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
                    className="w-full px-3 py-2 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus:border-[#C5A059]"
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
                    className="w-full px-3 py-2 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus:border-[#C5A059] font-semibold"
                  >
                    <option value="published">Tayang Langsung (Published)</option>
                    <option value="draft">Simpan Konsep (Draft)</option>
                  </select>
                </div>
              </div>
              <div className="p-3 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] flex items-center justify-between">
                <div className="space-y-0.5">
                  <span className="font-bold text-[#0F3D2E] block">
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
                  className="w-4 h-4 text-[#0F3D2E] rounded accent-[#0F3D2E] cursor-pointer"
                />
              </div>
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
                      className="accent-[#0F3D2E]"
                    />
                    <span>Foto / Gambar Utama</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer font-medium">
                    <input
                      type="radio"
                      name="mediaType"
                      checked={editingPost.mediaType === "video"}
                      onChange={() => setEditingPost({ ...editingPost, mediaType: "video" })}
                      className="accent-[#0F3D2E]"
                    />
                    <span>Video Dokumentasi (YouTube)</span>
                  </label>
                </div>

                {editingPost.mediaType === "video" ? (
                  <div className="space-y-4 pt-2">
                    <div>
                      <label className="block font-bold text-[#1E242B] mb-1">
                        URL / Tautan Video YouTube *
                      </label>
                      <input
                        type="url"
                        value={editingPost.videoUrl || ""}
                        onChange={(e) => setEditingPost({ ...editingPost, videoUrl: e.target.value })}
                        placeholder="Contoh: https://www.youtube.com/watch?v=..."
                        className="w-full px-3 py-2 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus:border-[#C5A059]"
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

                    <MultiImageUploader
                      values={editingPost.images || []}
                      onChange={(urls) => setEditingPost({ ...editingPost, images: urls })}
                      label="Foto Dokumentasi Tambahan (Opsional)"
                      recommendedAspect="16:9 Landscape"
                      recommendedResolution="1200 x 675 piksel"
                      maxSizeMb={3}
                      description="Tambahkan satu atau beberapa foto kegiatan bila diperlukan sebagai dokumentasi pendamping video."
                    />
                  </div>
                ) : (
                  <div className="pt-2">
                    <MultiImageUploader
                      values={editingPost.images || []}
                      onChange={(urls) =>
                        setEditingPost({
                          ...editingPost,
                          images: urls,
                          thumbnailUrl: urls[0] || "",
                        })
                      }
                      label="Galeri Foto Warta / Berita *"
                      recommendedAspect="16:9 Landscape"
                      recommendedResolution="1200 x 675 piksel (Maksimal 3 MB)"
                      maxSizeMb={3}
                      description="Unggah beberapa foto sekaligus atau tambahkan tautan URL. Foto urutan ke-1 menjadi foto utama & pratinjau link share."
                    />
                  </div>
                )}
              </div>
              <div className="pt-2 border-t border-[#E5E2DC]">
                <label className="block font-bold text-[#1E242B] mb-1">
                  Ringkasan Warta (Excerpt)
                </label>
                <textarea
                  rows={2}
                  value={editingPost.excerpt || ""}
                  onChange={(e) => setEditingPost({ ...editingPost, excerpt: e.target.value })}
                  placeholder="Ringkasan 1-2 kalimat yang menarik untuk kartu depan beranda..."
                  className="w-full px-3 py-2 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus:border-[#C5A059]"
                />
              </div>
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
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF9F6] border border-[#E5E2DC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus:border-[#C5A059] leading-relaxed"
                />
              </div>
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
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#0F3D2E] hover:bg-[#0A291E] !text-white font-bold shadow-md min-h-[44px] cursor-pointer"
                >
                  {isSaving ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin !text-white" />
                      <span className="!text-white font-bold">Menyimpan...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-[#C5A059]" />
                      <span className="!text-white font-bold">Simpan &amp; Publikasikan</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {previewPost && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs"
        >
          <div className="bg-white rounded-2xl border border-[#E5E2DC] max-w-2xl w-full p-5 sm:p-6 shadow-2xl space-y-4 my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-[#E5E2DC]">
              <span className="px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-[#0F3D2E] text-white">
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

            {(() => {
              const previewPhotos = normalizePostImages(previewPost.thumbnailUrl, previewPost.images);
              if (previewPhotos.length === 0) return null;
              return (
                <div className="space-y-2">
                  <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-[#F3F1EC]">
                    <Image
                      src={previewPhotos[0]}
                      alt={previewPost.title}
                      fill
                      sizes="600px"
                      className="object-cover"
                    />
                    {previewPhotos.length > 1 && (
                      <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded bg-black/70 text-white text-xs font-semibold">
                        <Images className="w-3.5 h-3.5 text-[#C5A059]" />
                        <span>{previewPhotos.length} Foto</span>
                      </span>
                    )}
                  </div>
                  {previewPhotos.length > 1 && (
                    <div className="grid grid-cols-4 gap-2">
                      {previewPhotos.slice(1).map((url, idx) => (
                        <div key={`${url}-${idx}`} className="relative aspect-video rounded-lg overflow-hidden bg-[#F3F1EC] border border-[#E5E2DC]">
                          <Image src={url} alt={`${previewPost.title} ${idx + 2}`} fill sizes="150px" className="object-cover" />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })()}

            <div className="space-y-2">
              <h3 className="text-xl sm:text-2xl font-bold font-sans text-[#0F3D2E] leading-snug">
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

            <div className="pt-4 flex flex-wrap items-center justify-end gap-2">
              {previewPost.status === "published" && (
                <>
                  <button
                    type="button"
                    onClick={() => handleCopyShareLink(previewPost)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#E5E2DC] bg-[#FAF9F6] text-[#0F3D2E] text-xs font-bold min-h-[44px]"
                  >
                    {copiedId === previewPost.id ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-600" />
                        <span>Tautan Disalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Salin Link Share</span>
                      </>
                    )}
                  </button>
                  <Link
                    href={`/berita/${previewPost.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#0F3D2E] text-[#0F3D2E] text-xs font-bold min-h-[44px]"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Buka Halaman Berita</span>
                  </Link>
                </>
              )}
              <button
                type="button"
                onClick={() => setPreviewPost(null)}
                className="px-5 py-2 rounded-lg bg-[#0F3D2E] !text-white text-xs font-bold min-h-[44px]"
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
