import { useState, useEffect, useCallback, useRef, useMemo } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useQueryContext } from "../context/QueryContext";

interface CommandResult {
  id: string;
  type: "action" | "saved-query" | "history" | "schema-table" | "schema-column";
  label: string;
  description?: string;
  icon: string;
  group: string;
  action: () => void;
}

function fuzzyMatch(query: string, target: string): number {
  const q = query.toLowerCase();
  const t = target.toLowerCase();
  if (!q) return 1;

  let score = 0;
  let qi = 0;
  let consecutive = 0;

  for (let ti = 0; ti < t.length && qi < q.length; ti++) {
    if (t[ti] === q[qi]) {
      score += 1 + consecutive;
      consecutive++;
      qi++;
    } else {
      consecutive = 0;
    }
  }

  return qi === q.length ? score / q.length : 0;
}

export const CommandPalette = () => {
  const { state, dispatch } = useQueryContext();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const isOpen = state.commandPaletteOpen;

  // Global keyboard shortcut
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        dispatch({ type: "TOGGLE_COMMAND_PALETTE" });
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [dispatch]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  const close = useCallback(() => {
    dispatch({ type: "SET_COMMAND_PALETTE", payload: false });
  }, [dispatch]);

  // Build result items
  const allItems: CommandResult[] = useMemo(() => {
    const items: CommandResult[] = [];

    // Actions
    items.push({
      id: "action-new-query",
      type: "action",
      label: "New Query",
      description: "Clear and start a new query",
      icon: "▶",
      group: "ACTIONS",
      action: () => {
        dispatch({ type: "CLEAR_RESULTS" });
        dispatch({ type: "SET_NL_QUERY", payload: "" });
      },
    });
    items.push({
      id: "action-toggle-view",
      type: "action",
      label: "Toggle Table / Chart",
      description: "Switch between table and chart view",
      icon: "◈",
      group: "ACTIONS",
      action: () => {
        dispatch({
          type: "SET_ACTIVE_VIEW",
          payload: state.activeView === "table" ? "chart" : "table",
        });
      },
    });
    items.push({
      id: "action-sql-panel",
      type: "action",
      label: "Show SQL Panel",
      icon: "⊞",
      group: "ACTIONS",
      action: () => dispatch({ type: "SET_ACTIVE_PANEL", payload: "sql" }),
    });

    // Saved queries
    for (const sq of state.savedQueries) {
      items.push({
        id: `sq-${sq.id}`,
        type: "saved-query",
        label: sq.name,
        description: sq.sql.slice(0, 60) + "...",
        icon: "□",
        group: "SAVED QUERIES",
        action: () => {
          dispatch({
            type: "RESTORE_QUERY",
            payload: { naturalLanguage: sq.naturalLanguage, sql: sq.sql, results: [] },
          });
        },
      });
    }

    // Schema tables
    for (const table of state.schema) {
      items.push({
        id: `schema-${table.name}`,
        type: "schema-table",
        label: table.name,
        description: `${table.columns.length} columns · ${table.rowCount.toLocaleString()} rows`,
        icon: "⊞",
        group: "SCHEMA",
        action: () => dispatch({ type: "SET_ACTIVE_TABLE", payload: table.name }),
      });

      for (const col of table.columns) {
        items.push({
          id: `schema-${table.name}-${col.name}`,
          type: "schema-column",
          label: `${table.name}.${col.name}`,
          description: col.type,
          icon: "—",
          group: "SCHEMA",
          action: () => dispatch({ type: "SET_ACTIVE_TABLE", payload: table.name }),
        });
      }
    }

    // Recent history
    for (const h of state.queryHistory.slice(0, 10)) {
      items.push({
        id: `history-${h.id}`,
        type: "history",
        label: h.naturalLanguage,
        description: `${h.rowCount} rows · ${h.executionTime}ms`,
        icon: "●",
        group: "HISTORY",
        action: () => {
          dispatch({
            type: "RESTORE_QUERY",
            payload: { naturalLanguage: h.naturalLanguage, sql: h.sql, results: h.results },
          });
        },
      });
    }

    return items;
  }, [state.savedQueries, state.schema, state.queryHistory, state.activeView, dispatch]);

  // Filter and score
  const results = useMemo(() => {
    if (!query.trim()) {
      // Show top items from each group
      const actions = allItems.filter((i) => i.type === "action");
      const saved = allItems.filter((i) => i.type === "saved-query").slice(0, 3);
      const schema = allItems.filter((i) => i.type === "schema-table").slice(0, 3);
      return [...actions, ...saved, ...schema];
    }

    return allItems
      .map((item) => ({
        item,
        score: Math.max(fuzzyMatch(query, item.label), fuzzyMatch(query, item.description || "") * 0.5),
      }))
      .filter(({ score }) => score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 15)
      .map(({ item }) => item);
  }, [query, allItems]);

  // Group results
  const groupedResults = useMemo(() => {
    const groups: { label: string; items: CommandResult[] }[] = [];
    const seen = new Set<string>();

    for (const item of results) {
      if (!seen.has(item.group)) {
        seen.add(item.group);
        groups.push({ label: item.group, items: [] });
      }
      groups.find((g) => g.label === item.group)!.items.push(item);
    }

    return groups;
  }, [results]);

  // Keyboard navigation
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      switch (e.key) {
        case "ArrowDown":
          e.preventDefault();
          setSelectedIndex((prev) => Math.min(prev + 1, results.length - 1));
          break;
        case "ArrowUp":
          e.preventDefault();
          setSelectedIndex((prev) => Math.max(prev - 1, 0));
          break;
        case "Enter":
          e.preventDefault();
          if (results[selectedIndex]) {
            results[selectedIndex].action();
            close();
          }
          break;
        case "Escape":
          e.preventDefault();
          close();
          break;
      }
    },
    [results, selectedIndex, close]
  );

  // Scroll selected item into view
  useEffect(() => {
    if (listRef.current) {
      const el = listRef.current.querySelector(`[data-index="${selectedIndex}"]`);
      el?.scrollIntoView({ block: "nearest" });
    }
  }, [selectedIndex]);

  // Reset selection when query changes
  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  if (!isOpen) return null;

  let flatIndex = -1;

  return createPortal(
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.15 }}
        className="fixed inset-0 z-[100] bg-void/80 backdrop-blur-md flex items-start justify-center pt-[15vh]"
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: -20 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-lg border border-starlight/20 bg-void rounded-lg shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center gap-3 px-4 py-3 border-b border-faint-line">
            <span className="text-[9px] tracking-wider text-starlight/30 shrink-0">⌘K</span>
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Search queries, schemas, actions..."
              className="flex-1 bg-transparent border-none text-starlight font-mono text-sm focus:outline-none placeholder:text-starlight/25"
            />
          </div>

          {/* Results */}
          <div ref={listRef} className="max-h-[50vh] overflow-y-auto py-2">
            {groupedResults.length === 0 ? (
              <div className="py-8 text-center text-starlight/30 text-xs">No results found</div>
            ) : (
              groupedResults.map((group) => (
                <div key={group.label}>
                  <div className="px-4 py-1.5 text-[8px] tracking-[0.15em] text-starlight/30 font-bold">
                    {group.label}
                  </div>
                  {group.items.map((item) => {
                    flatIndex++;
                    const idx = flatIndex;
                    const isSelected = idx === selectedIndex;

                    return (
                      <button
                        key={item.id}
                        data-index={idx}
                        onClick={() => {
                          item.action();
                          close();
                        }}
                        onMouseEnter={() => setSelectedIndex(idx)}
                        className={`w-full flex items-center gap-3 px-4 py-2 text-left bg-transparent border-none cursor-pointer transition-colors ${
                          isSelected ? "bg-starlight/10" : "hover:bg-starlight/5"
                        }`}
                      >
                        <span className="text-starlight/30 text-xs w-4 text-center shrink-0">
                          {item.icon}
                        </span>
                        <div className="flex-1 min-w-0">
                          <div className={`text-xs font-mono truncate ${isSelected ? "text-starlight" : "text-starlight/70"}`}>
                            {item.label}
                          </div>
                          {item.description && (
                            <div className="text-[9px] text-starlight/30 truncate">{item.description}</div>
                          )}
                        </div>
                        {isSelected && (
                          <span className="text-[9px] text-starlight/30 shrink-0">⏎</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center gap-4 px-4 py-2 border-t border-faint-line text-[8px] tracking-wider text-starlight/25">
            <span>↑↓ navigate</span>
            <span>⏎ select</span>
            <span>⎋ close</span>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>,
    document.body
  );
};
