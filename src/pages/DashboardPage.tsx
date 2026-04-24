import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Dithering } from "@paper-design/shaders-react";
import { QueryProvider, useQueryContext, MOCK_DATA_BY_TABLE } from "../context/QueryContext";
import { QueryInput } from "../components/QueryInput";
import { SchemaExplorer } from "../components/SchemaExplorer";
import { ResultsTable } from "../components/ResultsTable";
import { SqlEditor } from "../components/SqlEditor";
import { ChartPanel } from "../components/ChartPanel";
import { QueryHistory } from "../components/QueryHistory";
import { CommandPalette } from "../components/CommandPalette";

function SlidePanel({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-void/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-[60px] right-0 bottom-0 w-[360px] z-50 bg-void border-l border-faint-line p-6 overflow-y-auto"
          >
            <div className="flex justify-between items-center mb-5">
              <span className="text-[9px] tracking-[0.2em] text-starlight/75 uppercase font-bold">
                {title}
              </span>
              <button
                onClick={onClose}
                className="bg-transparent border border-faint-line px-2 py-1 text-[9px] text-starlight/65 hover:text-starlight cursor-pointer transition-colors"
              >
                ✕
              </button>
            </div>
            {children}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function QueryLoadingOverlay() {
  const { state } = useQueryContext();
  const active = state.isGenerating || state.isExecuting;

  const phaseLabel = state.isGenerating ? "GENERATING SQL" : "EXECUTING QUERY";

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          key="loading-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
          className="absolute inset-0 z-20 overflow-hidden pointer-events-none"
        >
          {/* Dithering base */}
          <div className="absolute inset-0" style={{ opacity: 0.72 }}>
            <Dithering
              width="100%"
              height="100%"
              colorBack="#08090b"
              colorFront="#e06c2d"
              shape="warp"
              type="4x4"
              size={2.2}
              speed={0.55}
            />
          </div>

          {/* Darkening vignette */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 50% 50%, rgba(8,9,11,0.1) 0%, rgba(8,9,11,0.55) 100%)",
            }}
          />

          {/* Center status */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
            <motion.span
              animate={{ opacity: [0.55, 1, 0.55] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
              className="text-[10px] tracking-[0.35em] font-mono font-bold"
              style={{ color: "#e06c2d", textShadow: "0 0 12px rgba(224,108,45,0.6)" }}
            >
              {phaseLabel}
            </motion.span>

            {/* Dot pulse */}
            <div className="flex gap-1.5 items-center">
              {[0, 1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  className="w-1 h-1"
                  style={{ background: "#e06c2d" }}
                  animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1, 0.8] }}
                  transition={{
                    duration: 0.9,
                    repeat: Infinity,
                    delay: i * 0.18,
                    ease: "easeInOut",
                  }}
                />
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function TableSelector() {
  const { state, dispatch } = useQueryContext();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleSelect = (name: string) => {
    dispatch({ type: "SET_ACTIVE_TABLE", payload: name });
    const rows = MOCK_DATA_BY_TABLE[name];
    if (rows) dispatch({ type: "SET_RESULTS", payload: { results: rows, executionTime: 40 + Math.floor(Math.random() * 80) } });
    setOpen(false);
  };

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="px-4 py-2 text-[10px] tracking-[0.15em] uppercase font-mono border border-mars-glow/50 text-mars-glow bg-mars-glow/10 hover:bg-mars-glow/20 transition-colors cursor-pointer flex items-center gap-2.5"
      >
        {state.activeTable?.toUpperCase() ?? "TABLE"}
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.15, ease: "easeInOut" }}
          className="text-[10px] leading-none"
          style={{ display: "inline-block" }}
        >
          ▾
        </motion.span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="absolute top-[calc(100%+4px)] left-0 z-50 bg-void border border-mars-glow/25 min-w-full"
          >
            {state.schema.map((t) => (
              <button
                key={t.name}
                onClick={() => handleSelect(t.name)}
                className={`w-full text-left px-4 py-2 text-[10px] tracking-[0.15em] uppercase font-mono cursor-pointer transition-colors ${
                  state.activeTable === t.name
                    ? "text-mars-glow bg-mars-glow/10"
                    : "text-starlight/65 hover:text-mars-glow hover:bg-mars-glow/5"
                }`}
              >
                {t.name.toUpperCase()}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function DashboardContent() {
  const { state, dispatch } = useQueryContext();
  const [schemaOpen, setSchemaOpen] = useState(false);

  // Wire header buttons
  useEffect(() => {
    const historyBtn = document.getElementById("history-trigger");
    const schemaBtn = document.getElementById("schema-trigger");

    const toggleHistory = () => dispatch({ type: "TOGGLE_HISTORY" });
    const toggleSchema = () => setSchemaOpen((prev) => !prev);

    historyBtn?.addEventListener("click", toggleHistory);
    schemaBtn?.addEventListener("click", toggleSchema);

    return () => {
      historyBtn?.removeEventListener("click", toggleHistory);
      schemaBtn?.removeEventListener("click", toggleSchema);
    };
  }, [dispatch]);

  return (
    <div className="dashboard-page">
      <CommandPalette />

      {/* Left Panel — AI Query Input (full height) */}
      <div className="dashboard-sidebar">
        <QueryInput />
      </div>

      {/* Main Content */}
      <div className="dashboard-main">
        <div className="dashboard-results">
          {/* View Toggle: TABLE | CHART | SQL */}
          <div className="view-toggle">
            <button
              onClick={() => dispatch({ type: "SET_ACTIVE_VIEW", payload: "table" })}
              className={`view-btn ${state.activeView === "table" ? "active" : ""}`}
            >
              <span className="opacity-60 text-[11px]">⊟</span> TABLE
            </button>
            <button
              onClick={() => dispatch({ type: "SET_ACTIVE_VIEW", payload: "chart" })}
              className={`view-btn ${state.activeView === "chart" ? "active" : ""}`}
            >
              <span className="opacity-60 text-[11px]">◈</span> CHART
            </button>
            <button
              onClick={() => dispatch({ type: "SET_ACTIVE_VIEW", payload: "sql" })}
              className={`view-btn ${state.activeView === "sql" ? "active" : ""}`}
            >
              <span className="opacity-60 text-[11px]">⌥</span> SQL
            </button>

            <div className="view-divider" />

            <TableSelector />

            <div className="view-divider" />

            {state.executionTime !== null && (
              <span className="text-[9px] tracking-wider text-starlight/60">
                {state.rowCount} rows · {state.executionTime}ms
              </span>
            )}
          </div>

          {/* Results Area */}
          <div className="results-content relative">
            <QueryLoadingOverlay />
            <AnimatePresence mode="wait">
              {state.activeView === "table" && (
                <motion.div
                  key="table"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="h-full"
                >
                  <ResultsTable />
                </motion.div>
              )}
              {state.activeView === "chart" && (
                <motion.div
                  key="chart"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="h-full"
                >
                  <ChartPanel />
                </motion.div>
              )}
              {state.activeView === "sql" && (
                <motion.div
                  key="sql"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="h-full"
                >
                  <SqlEditor />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Slide-out panels */}
      <SlidePanel
        open={state.historyOpen}
        onClose={() => dispatch({ type: "SET_HISTORY_OPEN", payload: false })}
        title="Query History"
      >
        <QueryHistory />
      </SlidePanel>

      <SlidePanel
        open={schemaOpen}
        onClose={() => setSchemaOpen(false)}
        title="Database Schema"
      >
        <SchemaExplorer />
      </SlidePanel>
    </div>
  );
}

export const DashboardPage = () => (
  <QueryProvider>
    <DashboardContent />
  </QueryProvider>
);
