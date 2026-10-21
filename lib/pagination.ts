export function getPaginationPath(basePath: string, page: number): string {
  return page <= 1 ? basePath : `${basePath}/page/${page}`;
}

export function parsePaginationSegments(segments?: string[]): number | null {
  if (!segments || segments.length === 0) return 1;
  if (segments.length !== 2 || segments[0] !== "page") return null;

  const page = Number(segments[1]);
  if (!Number.isSafeInteger(page) || page < 2) return null;
  return page;
}

export function getPageNumbers(currentPage: number, totalPages: number): number[] {
  const pages = new Set([1, totalPages]);
  for (let page = currentPage - 2; page <= currentPage + 2; page += 1) {
    if (page >= 1 && page <= totalPages) pages.add(page);
  }
  return [...pages].sort((a, b) => a - b);
}
