export function normalizePostImages(
  thumbnailUrl?: string,
  images?: string[]
): string[] {
  const candidates = [
    ...(Array.isArray(images) ? images : []),
    thumbnailUrl,
  ];
  const seen = new Set<string>();
  const result: string[] = [];

  for (const raw of candidates) {
    if (typeof raw !== "string") continue;
    const url = raw.trim();
    if (!url || seen.has(url)) continue;
    seen.add(url);
    result.push(url);
  }

  return result;
}

export function getYoutubeEmbedUrl(url?: string): string {
  if (!url) return "";
  if (url.includes("youtube.com/watch?v=")) {
    return url.replace("watch?v=", "embed/").split("&")[0];
  }
  if (url.includes("youtu.be/")) {
    return "https://www.youtube.com/embed/" + url.split("youtu.be/")[1].split("?")[0];
  }
  return url;
}

export function buildShareTeaser(
  excerpt?: string,
  content?: string,
  maxLength = 160
): string {
  const cleanExcerpt = (excerpt || "").replace(/\s+/g, " ").trim();
  const cleanContent = (content || "").replace(/\s+/g, " ").trim();

  const source =
    cleanContent && (!cleanExcerpt || cleanExcerpt.length < 95)
      ? cleanContent
      : cleanExcerpt || cleanContent;

  if (!source) return "";
  if (source.length <= maxLength) {
    return cleanContent.length > source.length
      ? `${source.replace(/[.]+$/, "")}...`
      : source;
  }

  const sliced = source.slice(0, maxLength);
  const lastSpace = sliced.lastIndexOf(" ");
  const cut = lastSpace > Math.floor(maxLength * 0.6) ? sliced.slice(0, lastSpace) : sliced;
  return `${cut.replace(/[,:;.\-\s]+$/, "")}...`;
}

export function buildShareMessage(
  title: string,
  url: string,
  excerpt?: string,
  content?: string
): string {
  const teaser = buildShareTeaser(excerpt, content, 210);
  const parts = [`*${title}*`];
  if (teaser) {
    parts.push("", teaser);
  }
  parts.push("", "Baca selengkapnya:", url);
  return parts.join("\n");
}
