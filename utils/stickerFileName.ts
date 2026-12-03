/** File name for a saved sticker, e.g. "stickersmash-2026-12-03.png". */
export function stickerFileName(savedAt: Date = new Date()): string {
  return `stickersmash-${savedAt.toISOString().slice(0, 10)}.png`;
}
