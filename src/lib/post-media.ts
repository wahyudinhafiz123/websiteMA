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
