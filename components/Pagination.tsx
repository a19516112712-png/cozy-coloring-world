import Link from "next/link";
import { getPageNumbers, getPaginationPath } from "@/lib/pagination";

interface PaginationProps {
  basePath: string;
  currentPage: number;
  totalPages: number;
}

export default function Pagination({ basePath, currentPage, totalPages }: PaginationProps) {
  if (totalPages <= 1) return null;

  const pageNumbers = getPageNumbers(currentPage, totalPages);

  return (
    <nav className="mt-10 flex flex-wrap items-center justify-center gap-2" aria-label="Pagination">
      {currentPage > 1 ? (
        <Link
          prefetch={false}
          rel="prev"
          href={getPaginationPath(basePath, currentPage - 1)}
          className="rounded-lg border border-blush/30 bg-white px-4 py-2 text-sm font-medium text-cocoa hover:border-rose hover:text-rose"
        >
          ← Previous
        </Link>
      ) : (
        <span className="rounded-lg border border-blush/20 px-4 py-2 text-sm text-cocoa/30">← Previous</span>
      )}

      {pageNumbers.map((page, index) => {
        const previousPage = pageNumbers[index - 1];
        const showEllipsis = previousPage !== undefined && page - previousPage > 1;
        return (
          <span key={page} className="contents">
            {showEllipsis && <span className="px-1 text-cocoa/40" aria-hidden="true">…</span>}
            {page === currentPage ? (
              <span aria-current="page" className="rounded-lg bg-rose px-3.5 py-2 text-sm font-semibold text-white">
                {page}
              </span>
            ) : (
              <Link
                prefetch={false}
                href={getPaginationPath(basePath, page)}
                className="rounded-lg border border-blush/30 bg-white px-3.5 py-2 text-sm font-medium text-cocoa hover:border-rose hover:text-rose"
              >
                {page}
              </Link>
            )}
          </span>
        );
      })}

      {currentPage < totalPages ? (
        <Link
          prefetch={false}
          rel="next"
          href={getPaginationPath(basePath, currentPage + 1)}
          className="rounded-lg border border-blush/30 bg-white px-4 py-2 text-sm font-medium text-cocoa hover:border-rose hover:text-rose"
        >
          Next →
        </Link>
      ) : (
        <span className="rounded-lg border border-blush/20 px-4 py-2 text-sm text-cocoa/30">Next →</span>
      )}
    </nav>
  );
}
