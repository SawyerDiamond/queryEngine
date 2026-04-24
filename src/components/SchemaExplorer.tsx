import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useQueryContext, type SchemaColumn } from "../context/QueryContext";

const TYPE_STYLES: Record<string, string> = {
  INTEGER: "bg-nebula-teal/15 text-nebula-teal border-nebula-teal/30",
  REAL: "bg-nebula-teal/15 text-nebula-teal border-nebula-teal/30",
  TEXT: "bg-starlight/10 text-starlight/60 border-starlight/20",
  BOOLEAN: "bg-mars-glow/15 text-mars-glow border-mars-glow/30",
  TIMESTAMP: "bg-purple-400/15 text-purple-300 border-purple-400/30",
  UUID: "bg-starlight/5 text-starlight/40 border-faint-line",
};

function TypeBadge({ type }: { type: SchemaColumn["type"] }) {
  return (
    <span
      className={`text-[9px] tracking-[0.05em] px-1.5 py-0.5 border rounded-sm font-mono ${TYPE_STYLES[type] || TYPE_STYLES.TEXT}`}
    >
      {type}
    </span>
  );
}

function formatRowCount(n: number): string {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
  return String(n);
}

export const SchemaExplorer = () => {
  const { state } = useQueryContext();
  const [expandedTables, setExpandedTables] = useState<Set<string>>(new Set(["customers"]));
  const [searchQuery, setSearchQuery] = useState("");

  const filteredSchema = useMemo(() => {
    if (!searchQuery.trim()) return state.schema;

    const q = searchQuery.toLowerCase();
    return state.schema
      .map((table) => {
        const tableMatches = table.name.toLowerCase().includes(q);
        const matchingColumns = table.columns.filter(
          (col) => col.name.toLowerCase().includes(q) || col.type.toLowerCase().includes(q)
        );
        if (tableMatches || matchingColumns.length > 0) {
          return { ...table, columns: tableMatches ? table.columns : matchingColumns };
        }
        return null;
      })
      .filter(Boolean) as typeof state.schema;
  }, [state.schema, searchQuery]);

  const totalColumns = state.schema.reduce((sum, t) => sum + t.columns.length, 0);
  const filteredColumns = filteredSchema.reduce((sum, t) => sum + t.columns.length, 0);

  const toggleTable = (name: string) => {
    setExpandedTables((prev) => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });
  };

  return (
    <div className="schema-explorer flex flex-col flex-1 min-h-0">
      {/* Search */}
      <div className="relative mb-4">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-starlight/30 text-xs">◇</span>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search schema..."
          className="w-full bg-void-depth/50 border border-faint-line rounded px-3 py-2 pl-7 text-starlight font-mono text-[11px] tracking-wider focus:outline-none focus:border-starlight/30 transition-colors placeholder:text-starlight/40"
        />
        {searchQuery && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[9px] tracking-wider text-starlight/60">
            {filteredColumns} / {totalColumns}
          </span>
        )}
      </div>

      {/* Tables */}
      <div className="flex flex-col gap-2 overflow-y-auto flex-1 min-h-0">
        {filteredSchema.map((table) => {
          const isExpanded = expandedTables.has(table.name);

          return (
            <div key={table.name} className="border border-faint-line rounded hover:border-starlight/30 transition-colors">
              {/* Table header */}
              <button
                onClick={() => toggleTable(table.name)}
                className="w-full flex items-center gap-2 p-3 bg-transparent text-left cursor-pointer"
              >
                <motion.span
                  animate={{ rotate: isExpanded ? 90 : 0 }}
                  transition={{ duration: 0.15 }}
                  className="text-starlight/60 text-[10px]"
                >
                  ▶
                </motion.span>
                <span className="text-mars-glow font-mono text-xs tracking-wider flex-1">
                  {table.name.toUpperCase()}
                </span>
                <span className="text-[9px] tracking-wider text-starlight/60 font-mono">
                  {formatRowCount(table.rowCount)} rows
                </span>
              </button>

              {/* Columns */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-3 pb-3 pt-1 border-t border-faint-line space-y-1.5">
                      {table.columns.map((col) => (
                        <div
                          key={col.name}
                          className="flex items-center gap-2 py-1 px-2 rounded hover:bg-starlight/5 transition-colors cursor-pointer group"
                        >
                          {/* Key indicators */}
                          <span className="w-5 text-[9px] tracking-wider font-mono shrink-0">
                            {col.isPrimaryKey && <span className="text-mars-glow font-bold">PK</span>}
                            {col.isForeignKey && <span className="text-nebula-teal">→</span>}
                          </span>

                          <span className="text-starlight/80 font-mono text-xs flex-1 group-hover:text-starlight transition-colors">
                            {col.name}
                          </span>

                          <TypeBadge type={col.type} />
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
};
