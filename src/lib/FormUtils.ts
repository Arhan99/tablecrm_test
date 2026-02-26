export function keywordsToString(arr: string[]): string {
  return arr.filter(Boolean).join(", ");
}

export function stringToKeywords(s: string): string[] {
  return s
    .split(/[,;]/)
    .map((x) => x.trim())
    .filter(Boolean);
}
