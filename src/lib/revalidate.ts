import { revalidatePath } from "next/cache";

export const ALL_PUBLIC_ROUTES = [
  "/",
  "/admin",
  "/berita",
  "/fasilitas",
  "/galeri",
  "/kalender",
  "/kontak",
  "/ppdb",
  "/profil",
  "/siswa-guru",
  "/api/data",
];

/**
 * Revalidates all public pages and data cache in Next.js
 * so changes made in Admin are instantly reflected everywhere.
 */
export function revalidateAllRoutes() {
  for (const route of ALL_PUBLIC_ROUTES) {
    try {
      revalidatePath(route);
    } catch (err: any) {
      console.warn(`[revalidatePath] Warning for route ${route}:`, err?.message || err);
    }
  }
  try {
    revalidatePath("/berita/[slug]", "page");
  } catch (err: any) {
    console.warn("[revalidatePath] Warning for /berita/[slug]:", err?.message || err);
  }
}
