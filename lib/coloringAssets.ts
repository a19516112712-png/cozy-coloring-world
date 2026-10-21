import manifest from "@/data/coloring-assets.json";
export interface ColoringAsset {
  format: string;
  width: number;
  height: number;
  bytes: number;
  available: boolean;
  reason?: string;
}
export function getColoringAsset(url: string): ColoringAsset | undefined {
  return (manifest as Record<string, ColoringAsset>)[url];
}
export function getAssetFormatLabel(asset?: ColoringAsset): string {
  return asset?.format === "webp" ? "WebP" : asset?.format === "jpeg" ? "JPG" : asset?.format.toUpperCase() ?? "image";
}
