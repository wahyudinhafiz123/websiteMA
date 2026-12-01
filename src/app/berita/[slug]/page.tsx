import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, Calendar, Clock, Home, Images, User } from "lucide-react";
import { getDatabase } from "@/lib/db";
import { normalizePostImages, buildShareTeaser } from "@/lib/post-media";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import BackToTop from "@/components/BackToTop";
import ThemeStyle from "@/components/ThemeStyle";
import PostMediaGallery from "@/components/PostMediaGallery";
import ShareArticleBar from "@/components/ShareArticleBar";
import ScrollReveal from "@/components/ScrollReveal";

export const dynamic = "force-dynamic";

interface BeritaDetailPageProps {
  params: Promise<{ slug: string }>;
}

function findPublishedPost(slug: string) {
  const db = getDatabase();
  const decodedSlug = decodeURIComponent(slug);
  const post = db.posts.find(
    (p) => p.status === "published" && (p.slug === decodedSlug || p.id === decodedSlug)
  );
  return { db, post };
}

export async function generateMetadata({
  params,
}: BeritaDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const { post } = findPublishedPost(slug);

  if (!post) {
    return {
      title: "Berita Tidak Ditemukan | MA Ihya' As-Sunnah Singkut",
    };
  }

  const photos = normalizePostImages(post.thumbnailUrl, post.images);
  const coverImage = photos[0] || "/images/hero-santri.jpg";
  const description = buildShareTeaser(post.excerpt, post.content, 165);
  const articlePath = `/berita/${post.slug}`;

  return {
    title: `${post.title} | MA Ihya' As-Sunnah Singkut`,
    description,
    openGraph: {
      title: post.title,
      description,
      type: "article",
      locale: "id_ID",
      siteName: "MA Ihya' As-Sunnah Singkut",
      url: articlePath,
      authors: [post.author],
      images: [
        {
          url: coverImage,
          width: 1200,
          height: 675,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description,
      images: [coverImage],
    },
  };
}

export default async function BeritaDetailPage({ params }: BeritaDetailPageProps) {
  const { slug } = await params;
  const { db, post } = findPublishedPost(slug);

  if (!post) {
    notFound();
  }

  const photos = normalizePostImages(post.thumbnailUrl, post.images);
  const paragraphs = post.content
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean);
  const relatedPosts = db.posts
    .filter((p) => p.status === "published" && p.id !== post.id)
    .slice(0, 3);
  const articlePath = `/berita/${post.slug}`;

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6] text-[#1E242B]">
      <ThemeStyle {...(db.settings.theme || {})} />

      <Header
        logoUrl={db.settings.logoUrl}
        tickerText={db.settings.ppdb.infoNotice}
        runningText={db.settings.runningText}
        activeSection="berita"
      />

      <div className="border-b border-[#E5E2DC] bg-white/60 px-4 py-2.5 sm:px-8">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[#55606D] flex-wrap">
            <Link
              href="/"
              className="inline-flex items-center gap-1 hover:text-[#0F3D2E] transition-colors font-medium"
            >
              <Home className="w-3.5 h-3.5 text-[#C5A059]" aria-hidden="true" />
              <span>Beranda</span>
            </Link>
            <span className="text-[#55606D]/60">/</span>
            <Link href="/berita" className="hover:text-[#0F3D2E] transition-colors font-medium">
              Warta &amp; Agenda
            </Link>
            <span className="text-[#55606D]/60">/</span>
            <span className="font-bold text-[#0F3D2E] line-clamp-1">{post.category}</span>
          </nav>

          <Link
            href="/berita"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-[#E5E2DC] bg-white hover:border-[#C5A059] text-[#0F3D2E] font-semibold transition-colors shadow-2xs min-h-[36px]"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Semua Warta</span>
          </Link>
        </div>
      </div>

      <main id="main-content" className="flex-1 py-6 sm:py-10 lg:py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          <ScrollReveal animation="fade-up">
          <article className="bg-white rounded-xl border border-[#E5E2DC] shadow-xs p-5 sm:p-8 lg:p-10 space-y-6 sm:space-y-8">
            <header className="space-y-4 border-b border-[#E5E2DC] pb-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[#85641F] dark:text-[#C5A059]">
                  {post.category}
                </span>
                {photos.length > 1 && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#55606D]">
                    <Images className="w-3.5 h-3.5 text-[#85641F] dark:text-[#C5A059]" aria-hidden="true" />
                    <span>{photos.length} Foto Terlampir</span>
                  </span>
                )}
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-editorial text-[#0F3D2E] leading-tight tracking-tight">
                {post.title}
              </h1>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-sm text-[#55606D]">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />
                  <span>{post.publishedAt}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <User className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />
                  <span>{post.author}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />
                  <span>{post.readTime}</span>
                </span>
              </div>

              <div className="pt-2">
                <ShareArticleBar
                  title={post.title}
                  urlPath={articlePath}
                  excerpt={post.excerpt}
                  content={post.content}
                  compact
                />
              </div>
            </header>

            <PostMediaGallery
              title={post.title}
              mediaType={post.mediaType}
              videoUrl={post.videoUrl}
              photos={photos}
            />

            <div className="max-w-3xl space-y-4 text-sm sm:text-base text-[#1E242B] leading-relaxed sm:leading-loose">
              {paragraphs.map((paragraph, idx) => (
                <p key={idx} className="whitespace-pre-line">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="pt-4">
              <ShareArticleBar
                title={post.title}
                urlPath={articlePath}
                excerpt={post.excerpt}
                content={post.content}
              />
            </div>
          </article>
          </ScrollReveal>

          {relatedPosts.length > 0 && (
            <section aria-label="Warta madrasah lainnya" className="space-y-4">
              <ScrollReveal animation="fade-up">
                <div className="flex items-center justify-between border-b border-[#E5E2DC] pb-3">
                  <h2 className="text-lg sm:text-xl font-bold font-editorial text-[#0F3D2E]">
                    Warta Madrasah Lainnya
                  </h2>
                  <Link
                    href="/berita"
                    className="text-xs font-bold text-[#0F3D2E] hover:text-[#85641F] dark:hover:text-[#C5A059] underline underline-offset-4"
                  >
                    Lihat Semua
                  </Link>
                </div>
              </ScrollReveal>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
                {relatedPosts.map((other, rIdx) => (
                  <ScrollReveal key={other.id} animation="fade-up" delay={rIdx * 75} className="h-full">
                  <Link
                    href={`/berita/${other.slug}`}
                    className="h-full group bg-white rounded-lg border border-[#E5E2DC] hover:border-[#C5A059] overflow-hidden transition-all flex flex-col justify-between card-lift"
                  >
                    <div>
                      <div className="relative aspect-[16/10] w-full bg-[#F3F1EC] overflow-hidden">
                        <Image
                          src={other.thumbnailUrl || "/images/hero-santri.jpg"}
                          alt={other.title}
                          fill
                          sizes="(max-width: 640px) 100vw, 33vw"
                          className="object-cover img-zoom"
                        />
                      </div>
                      <div className="p-4 space-y-1.5">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#85641F] dark:text-[#C5A059] block">
                          {other.category}
                        </span>
                        <h3 className="text-sm font-bold font-editorial text-[#0F3D2E] leading-snug line-clamp-2 group-hover:text-[#85641F] dark:group-hover:text-[#C5A059] transition-colors">
                          {other.title}
                        </h3>
                      </div>
                    </div>
                    <div className="px-4 pb-3 text-[11px] text-[#55606D]">
                      {other.publishedAt}
                    </div>
                  </Link>
                  </ScrollReveal>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <BackToTop />
      <FloatingWhatsApp
        phoneNumber="6285384780910"
        academicYear={db.settings.ppdb.academicYear}
      />
      <Footer settings={db.settings} />
    </div>
  );
}
