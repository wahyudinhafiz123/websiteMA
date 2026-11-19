import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getDatabase, saveDatabase, Post } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const db = getDatabase();
    return NextResponse.json({ success: true, posts: db.posts });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Gagal memuat warta." }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, title, category, excerpt, content, mediaType, thumbnailUrl, videoUrl, author, status, isFeatured, userName, userRole } = body;

    if (!title || !category || !content) {
      return NextResponse.json(
        { success: false, message: "Judul, kategori, dan isi artikel wajib diisi." },
        { status: 400 }
      );
    }

    const db = getDatabase();
    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");

    if (id) {
      // Edit existing post
      const idx = db.posts.findIndex((p) => p.id === id);
      if (idx === -1) {
        return NextResponse.json({ success: false, message: "Warta tidak ditemukan." }, { status: 404 });
      }

      db.posts[idx] = {
        ...db.posts[idx],
        title,
        slug,
        category,
        excerpt: excerpt || title,
        content,
        mediaType: mediaType || db.posts[idx].mediaType || "image",
        thumbnailUrl: thumbnailUrl || db.posts[idx].thumbnailUrl,
        videoUrl: videoUrl !== undefined ? videoUrl : db.posts[idx].videoUrl,
        author: author || userName || db.posts[idx].author,
        status: status || db.posts[idx].status,
        isFeatured: isFeatured !== undefined ? isFeatured : db.posts[idx].isFeatured,
      };

      db.activityLogs.unshift({
        id: `log-${Date.now()}`,
        timestamp: new Date().toLocaleDateString("id-ID", {
          day: "numeric",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }) + " WIB",
        userName: userName || "Admin",
        userRole: userRole || "admin",
        action: "Perbarui Warta",
        target: title,
        details: `Memperbarui konten artikel "${title}".`,
      });

      saveDatabase(db);
      try {
        revalidatePath("/");
        revalidatePath("/admin");
        revalidatePath("/api/data");
      } catch (e) {
        // ignore
      }
      return NextResponse.json({ success: true, message: "Warta berhasil diperbarui.", post: db.posts[idx] });
    } else {
      // Create new post
      const newPost: Post = {
        id: `post-${Date.now()}`,
        title,
        slug,
        category,
        excerpt: excerpt || title.substring(0, 100),
        content,
        mediaType: mediaType || (videoUrl ? "video" : "image"),
        thumbnailUrl: thumbnailUrl || "/images/hero-santri.jpg",
        videoUrl: videoUrl || "",
        author: author || userName || "Humas MA Ihya' As-Sunnah",
        status: status || "published",
        isFeatured: !!isFeatured,
        publishedAt: new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }),
        readTime: mediaType === "video" ? "Video 4 menit" : "3 menit",
        views: 1,
      };

      db.posts.unshift(newPost);

      db.activityLogs.unshift({
        id: `log-${Date.now()}`,
        timestamp: new Date().toLocaleDateString("id-ID", {
          day: "numeric",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }) + " WIB",
        userName: userName || "Admin",
        userRole: userRole || "admin",
        action: "Tambah Warta Baru",
        target: title,
        details: `Menerbitkan warta baru dengan kategori [${category}].`,
      });

      saveDatabase(db);
      try {
        revalidatePath("/");
        revalidatePath("/admin");
        revalidatePath("/api/data");
      } catch (e) {
        // ignore
      }
      return NextResponse.json({ success: true, message: "Warta baru berhasil diterbitkan.", post: newPost });
    }
  } catch (error) {
    console.error("Error saving post:", error);
    return NextResponse.json({ success: false, message: "Gagal menyimpan warta." }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    const userRole = searchParams.get("role");
    const userName = searchParams.get("userName");

    if (userRole !== "super_admin") {
      return NextResponse.json(
        { success: false, message: "Akses ditolak: Hanya Super Admin yang berhak menghapus warta secara permanen." },
        { status: 403 }
      );
    }

    if (!id) {
      return NextResponse.json({ success: false, message: "ID warta diperlukan." }, { status: 400 });
    }

    const db = getDatabase();
    const postToDelete = db.posts.find((p) => p.id === id);
    if (!postToDelete) {
      return NextResponse.json({ success: false, message: "Warta tidak ditemukan." }, { status: 404 });
    }

    db.posts = db.posts.filter((p) => p.id !== id);

    db.activityLogs.unshift({
      id: `log-${Date.now()}`,
      timestamp: new Date().toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }) + " WIB",
      userName: userName || "Super Admin",
      userRole: "super_admin",
      action: "Hapus Warta Permanen",
      target: postToDelete.title,
      details: `Menghapus artikel "${postToDelete.title}" dari database.`,
    });

    saveDatabase(db);
    try {
      revalidatePath("/");
      revalidatePath("/admin");
      revalidatePath("/api/data");
    } catch (e) {
      // ignore
    }
    return NextResponse.json({ success: true, message: "Warta berhasil dihapus permanen." });
  } catch (error) {
    console.error("Error deleting post:", error);
    return NextResponse.json({ success: false, message: "Gagal menghapus warta." }, { status: 500 });
  }
}
