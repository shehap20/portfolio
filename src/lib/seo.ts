export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return "https://shehap.dev";
  return raw.replace(/\/+$/, "");
}

/**
 * Lightweight 16x10 charcoal SVG data URL for next/image blur placeholders on raster assets.
 */
export const BLUR_DATA_URL =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjE2IiBoZWlnaHQ9IjEwIiBmaWxsPSIjMTcxODFiIi8+PC9zdmc+";

export function isRasterImage(src: string): boolean {
  const clean = src.split("?")[0]?.toLowerCase() ?? "";
  return !clean.endsWith(".svg");
}
