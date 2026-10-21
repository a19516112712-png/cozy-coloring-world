import type { WordSearchPuzzle } from "@/lib/wordSearchUtils";

interface Props {
  puzzle: WordSearchPuzzle;
}

export default function WordSearchGrid({ puzzle }: Props) {
  const { grid, placedWords, size, words } = puzzle;

  return (
    <div className="word-search-grid-container min-w-0" data-puzzle-slug={puzzle.slug}>
      {/* Word List */}
      <div className="mb-4 flex flex-wrap gap-2">
        <span className="text-xs font-semibold text-cocoa/50 uppercase tracking-wide">Find these words:</span>
        {words.map((word) => (
          <span key={word.word} className="text-xs font-bold text-rose bg-rose/5 px-2 py-0.5 rounded capitalize">
            {word.labels.join(" / ")}
          </span>
        ))}
      </div>

      {/* Grid */}
      <div
        className="inline-block border-2 border-cocoa/20 rounded-lg overflow-hidden"
        data-word-search-grid={size}
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))`,
          width: "100%",
          maxWidth: size * 36,
          gap: "1px",
        }}
      >
        {grid.map((row, ri) =>
          row.map((cell, ci) => (
            <div
              key={`${ri}-${ci}`}
              className="flex items-center justify-center font-mono text-sm sm:text-base font-bold text-cocoa bg-cream/30 hover:bg-rose/10 transition-colors cursor-default select-none"
              style={{ width: "100%", aspectRatio: "1", minWidth: 0, fontSize: "clamp(10px, 3vw, 16px)" }}
            >
              {cell}
            </div>
          ))
        )}
      </div>

      {/* Solution Toggle */}
      <details className="mt-6 group">
        <summary className="inline-flex items-center gap-2 px-4 py-2 bg-cream/50 border border-blush/20 rounded-pill text-sm font-medium text-cocoa cursor-pointer hover:bg-cream transition-colors">
          <span>💡</span> Show Solution
          <span className="text-xs text-cocoa/40 group-open:rotate-180 transition-transform ml-1">▼</span>
        </summary>
        <div className="mt-3 p-4 bg-cream/30 rounded-xl">
          <p className="text-xs text-cocoa/50 mb-2">Start and end positions (rows from top, columns from left, starting at 1):</p>
          <div className="flex flex-wrap gap-3">
            {placedWords.map((pw) => (
              <div key={pw.word} data-word={pw.word} data-row={pw.row} data-col={pw.col} data-dr={pw.dr} data-dc={pw.dc} className="text-xs bg-white border border-blush/20 rounded-lg px-3 py-1.5">
                <span className="font-bold text-rose">{pw.labels.join(" / ")}</span>
                <span className="text-cocoa/40 ml-1">
                  &mdash; R{pw.row + 1}, C{pw.col + 1} → R{pw.row + pw.dr * (pw.word.length - 1) + 1}, C{pw.col + pw.dc * (pw.word.length - 1) + 1} ({pw.direction.replace(/-/g, " ")})
                </span>
              </div>
            ))}
          </div>
        </div>
      </details>
    </div>
  );
}
