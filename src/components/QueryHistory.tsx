import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useQueryContext, type HistoryEntry } from "../context/QueryContext";

type Filter = "all" | "starred" | "tagged";

function formatTime(date: Date): string {
  return date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false });
}

function truncateSql(sql: string, maxLines = 3): string {
  const lines = sql.split("\n").slice(0, maxLines);
  const result = lines.join("\n");
  return sql.split("\n").length > maxLines ? result + "\n..." : result;
}

function HistoryEntryItem({
  entry,
  isBranch,
}: {
  entry: HistoryEntry;
  isBranch: boolean;
}) {
  const { dispatch } = useQueryContext();
  const [hovered, setHovered] = useState(false);

  const dotColor = entry.starred
    ? "bg-mars-glow"
    : entry.parentId
      ? "bg-nebula-teal"
      : "bg-starlight/40";

  return (
    <div
      className={`relative flex gap-3 group ${isBranch ? "ml-4" : ""}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Timeline dot */}
      <div className="flex flex-col items-center shrink-0 pt-1">
        <div className={`w-2 h-2 rounded-full ${dotColor} shrink-0`} />
        {isBranch && (
          <div className="absolute -left-1 top-2 w-5 border-t border-starlight/20" />
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0 pb-4">
        <div className="flex items-start justify-between gap-2">
          <p className="text-xs text-starlight/80 font-mono truncate flex-1 leading-tight">
            {entry.naturalLanguage}
          </p>
          <span className="text-[9px] text-starlight/60 tracking-wider shrink-0 pt-0.5">
            {formatTime(entry.timestamp)}
          </span>
        </div>

        {/* Badges */}
        <div className="flex items-center gap-2 mt-1.5">
          <span className="text-[9px] tracking-wider text-starlight/60">
            {entry.rowCount} rows
          </span>
          <span className="text-[9px] tracking-wider text-starlight/60">
            {entry.executionTime}ms
          </span>
          {entry.tags.map((tag) => (
            <span
              key={tag}
              className="text-[7px] tracking-wider px-1.5 py-0.5 bg-nebula-teal/10 text-nebula-teal/70 border border-nebula-teal/20 rounded-sm"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Hover preview */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.15 }}
              className="overflow-hidden"
            >
              <pre className="mt-2 text-[10px] text-starlight/60 font-mono leading-relaxed whitespace-pre-wrap">
                {truncateSql(entry.sql)}
              </pre>
              <div className="flex gap-1.5 mt-2">
                <button
                  onClick={() =>
                    dispatch({
                      type: "RESTORE_QUERY",
                      payload: {
                        naturalLanguage: entry.naturalLanguage,
                        sql: entry.sql,
                        results: entry.results,
                      },
                    })
                  }
                  className="text-[9px] tracking-wider px-2 py-1 border border-faint-line text-starlight/70 hover:text-starlight hover:border-starlight/50 transition-colors cursor-pointer bg-transparent"
                >
                  RESTORE
                </button>
                <button
                  onClick={() => {
                    const forked: HistoryEntry = {
                      ...entry,
                      id: `h-fork-${Date.now()}`,
                      parentId: entry.id,
                      timestamp: new Date(),
                      starred: false,
                      tags: [],
                    };
                    dispatch({ type: "ADD_TO_HISTORY", payload: forked });
                    dispatch({
                      type: "RESTORE_QUERY",
                      payload: {
                        naturalLanguage: entry.naturalLanguage,
                        sql: entry.sql,
                        results: entry.results,
                      },
                    });
                  }}
                  className="text-[9px] tracking-wider px-2 py-1 border border-faint-line text-starlight/70 hover:text-nebula-teal hover:border-nebula-teal/50 transition-colors cursor-pointer bg-transparent"
                >
                  FORK
                </button>
                <button
                  onClick={() => dispatch({ type: "STAR_HISTORY", payload: entry.id })}
                  className={`text-[8px] tracking-wider px-2 py-1 border border-faint-line transition-colors cursor-pointer bg-transparent ${
                    entry.starred
                      ? "text-mars-glow border-mars-glow/50"
                      : "text-starlight/70 hover:text-mars-glow hover:border-mars-glow/50 text-[9px] tracking-wider"
                  }`}
                >
                  {entry.starred ? "★" : "☆"}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export const QueryHistory = () => {
  const { state } = useQueryContext();
  const [filter, setFilter] = useState<Filter>("all");

  const filtered = useMemo(() => {
    switch (filter) {
      case "starred":
        return state.queryHistory.filter((h) => h.starred);
      case "tagged":
        return state.queryHistory.filter((h) => h.tags.length > 0);
      default:
        return state.queryHistory;
    }
  }, [state.queryHistory, filter]);

  // Group entries: roots first, then branches under their parent
  const organized = useMemo(() => {
    const roots = filtered.filter((h) => !h.parentId);
    const branches = filtered.filter((h) => h.parentId);

    const result: { entry: HistoryEntry; isBranch: boolean }[] = [];
    for (const root of roots) {
      result.push({ entry: root, isBranch: false });
      const children = branches.filter((b) => b.parentId === root.id);
      for (const child of children) {
        result.push({ entry: child, isBranch: true });
      }
    }

    // Orphan branches (parent not in filtered set)
    const placed = new Set(result.map((r) => r.entry.id));
    for (const b of branches) {
      if (!placed.has(b.id)) {
        result.push({ entry: b, isBranch: true });
      }
    }

    return result;
  }, [filtered]);

  const filters: { key: Filter; label: string }[] = [
    { key: "all", label: "ALL" },
    { key: "starred", label: "★" },
    { key: "tagged", label: "TAGGED" },
  ];

  return (
    <div className="flex flex-col flex-1 min-h-0">
      {/* Filters */}
      <div className="flex gap-1 mb-3">
        {filters.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className={`text-[9px] tracking-wider px-2 py-1 border bg-transparent cursor-pointer transition-colors ${
              filter === key
                ? "text-nebula-teal border-nebula-teal/50 bg-nebula-teal/10"
                : "text-starlight/65 border-faint-line hover:text-starlight"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Timeline */}
      <div className="flex-1 overflow-y-auto min-h-0 border-l border-starlight/15 ml-1 pl-0">
        {organized.length === 0 ? (
          <div className="flex flex-col items-center gap-2 py-8 opacity-50">
            <span className="text-xl">◇</span>
            <span className="text-xs">No history yet</span>
          </div>
        ) : (
          organized.map(({ entry, isBranch }) => (
            <HistoryEntryItem key={entry.id} entry={entry} isBranch={isBranch} />
          ))
        )}
      </div>
    </div>
  );
};
