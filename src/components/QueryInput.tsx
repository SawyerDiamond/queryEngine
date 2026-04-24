import { useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useQueryContext } from "../context/QueryContext";

const MOCK_SQL_RESPONSES: Record<string, string> = {
  default: `SELECT customer,
       region,
       SUM(amount) AS total_spend,
       COUNT(*) AS order_count
FROM orders
GROUP BY customer, region
HAVING SUM(amount) > 5000
ORDER BY total_spend DESC
LIMIT 25;`,
  revenue: `SELECT DATE_TRUNC('month', created_at) AS month,
       region,
       SUM(amount) AS revenue,
       COUNT(DISTINCT customer_id) AS unique_customers
FROM transactions t
JOIN customers c ON c.id = t.customer_id
WHERE t.processed_at >= '2026-01-01'
GROUP BY month, region
ORDER BY month, revenue DESC;`,
  product: `SELECT p.name AS product,
       p.category,
       COUNT(o.id) AS order_count,
       SUM(o.amount) AS total_revenue,
       AVG(o.amount) AS avg_order_value
FROM products p
LEFT JOIN orders o ON o.product_id = p.id
GROUP BY p.name, p.category
ORDER BY total_revenue DESC;`,
};

function pickSqlResponse(query: string): string {
  const q = query.toLowerCase();
  if (q.includes("revenue") || q.includes("month")) return MOCK_SQL_RESPONSES.revenue;
  if (q.includes("product")) return MOCK_SQL_RESPONSES.product;
  return MOCK_SQL_RESPONSES.default;
}

const SUGGESTIONS = [
  "Top customers by spend",
  "Monthly revenue trend",
  "Products with most orders",
  "Regional breakdown",
  "Average order value",
];


export const QueryInput = () => {
  const { state, dispatch } = useQueryContext();
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleExecute = useCallback(() => {
    if (!state.naturalLanguageQuery.trim() || state.isGenerating) return;

    dispatch({ type: "SET_GENERATING", payload: true });
    dispatch({ type: "SET_EXECUTING", payload: true });

    setTimeout(() => {
      const sql = pickSqlResponse(state.naturalLanguageQuery);
      dispatch({ type: "SET_SQL", payload: sql });
      dispatch({ type: "SET_GENERATING", payload: false });

      setTimeout(() => {
        const executionTime = 80 + Math.floor(Math.random() * 200);
        dispatch({
          type: "SET_RESULTS",
          payload: {
            results: [
              { customer: "Aether Dynamics",      region: "North", revenue: 124500, orders: 340, avg_order: 366 },
              { customer: "Helios Mining Corp",   region: "West",  revenue: 92300,  orders: 281, avg_order: 328 },
              { customer: "Terraform Industries", region: "East",  revenue: 81000,  orders: 220, avg_order: 368 },
              { customer: "Nexus Biotech",        region: "North", revenue: 76500,  orders: 194, avg_order: 394 },
              { customer: "Orbital Dynamics",     region: "South", revenue: 68900,  orders: 158, avg_order: 436 },
              { customer: "Quantum Systems",      region: "West",  revenue: 54300,  orders: 122, avg_order: 445 },
              { customer: "Stellar Logistics",    region: "East",  revenue: 42100,  orders: 91,  avg_order: 463 },
              { customer: "Void Technologies",    region: "North", revenue: 38700,  orders: 80,  avg_order: 484 },
            ],
            executionTime,
          },
        });

        dispatch({ type: "SET_ACTIVE_VIEW", payload: "table" });

        dispatch({
          type: "ADD_TO_HISTORY",
          payload: {
            id: `h-${Date.now()}`,
            naturalLanguage: state.naturalLanguageQuery,
            sql,
            results: [],
            timestamp: new Date(),
            executionTime,
            rowCount: 8,

            tags: [],
            starred: false,
            parentId: null,
          },
        });
      }, 400 + Math.random() * 300);
    }, 600 + Math.random() * 400);
  }, [state.naturalLanguageQuery, state.isGenerating, dispatch]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      handleExecute();
    }
  };

  const isProcessing = state.isGenerating || state.isExecuting;

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center gap-2 px-5 py-3 border-b border-faint-line relative overflow-hidden">
        {/* Processing glow bar */}
        <AnimatePresence>
          {isProcessing && (
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              exit={{ scaleX: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="absolute bottom-0 left-0 right-0 h-[1px] origin-left"
              style={{
                background:
                  "linear-gradient(90deg, transparent, #e06c2d 40%, #e06c2d 60%, transparent)",
              }}
            />
          )}
        </AnimatePresence>

        <motion.div
          animate={isProcessing ? { scale: [1, 1.4, 1] } : { scale: 1 }}
          transition={{ duration: 0.9, repeat: isProcessing ? Infinity : 0, ease: "easeInOut" }}
          className={`w-1.5 h-1.5 rounded-full shrink-0 ${isProcessing ? "bg-mars-glow" : "bg-nebula-teal"}`}
        />
        <AnimatePresence mode="wait">
          <motion.span
            key={isProcessing ? "processing" : "idle"}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className={`text-[9px] tracking-[0.2em] uppercase font-bold ${isProcessing ? "text-mars-glow" : "text-starlight/75"}`}
          >
            {isProcessing
              ? state.isGenerating
                ? "Generating SQL..."
                : "Executing Query..."
              : "AI Query Engine"}
          </motion.span>
        </AnimatePresence>
      </div>

      {/* Textarea — fills available space */}
      <div className="flex-1 p-5 min-h-0">
        <textarea
          ref={textareaRef}
          value={state.naturalLanguageQuery}
          onChange={(e) => dispatch({ type: "SET_NL_QUERY", payload: e.target.value })}
          onKeyDown={handleKeyDown}
          placeholder="Ask anything about your data..."
          className="w-full h-full bg-transparent border-none text-starlight font-mono text-sm leading-relaxed focus:outline-none resize-none placeholder:text-starlight/20"
        />
      </div>



      {/* Suggestions */}
      <div className="px-5 pb-4 border-t border-faint-line pt-3">
        <div className="text-[9px] tracking-[0.2em] text-starlight/60 uppercase mb-2">Suggestions</div>
        <div className="flex flex-col gap-1">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              onClick={() => {
                dispatch({ type: "SET_NL_QUERY", payload: s });
                textareaRef.current?.focus();
              }}
              className="text-left bg-transparent border-none px-0 py-1 text-[10px] tracking-wider text-starlight/60 hover:text-starlight transition-colors cursor-pointer font-mono"
            >
              → {s}
            </button>
          ))}
        </div>
      </div>

      {/* Execute bar */}
      <div className="flex items-center justify-between px-5 py-3 border-t border-faint-line">
        <AnimatePresence mode="wait">
          {isProcessing ? (
            <motion.div
              key="processing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2"
            >
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="w-1 h-1 bg-mars-glow"
                  animate={{ opacity: [0.25, 1, 0.25] }}
                  transition={{ duration: 0.75, repeat: Infinity, delay: i * 0.2, ease: "easeInOut" }}
                />
              ))}
              <span className="text-[9px] tracking-[0.18em] text-mars-glow/80">
                {state.isGenerating ? "SQL" : "RUN"}
              </span>
            </motion.div>
          ) : (
            <motion.span
              key="idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-[9px] tracking-wider text-starlight/50"
            >
              ⌘ + ENTER
            </motion.span>
          )}
        </AnimatePresence>
        <button
          onClick={handleExecute}
          disabled={!state.naturalLanguageQuery.trim() || isProcessing}
          className="px-5 py-2 bg-nebula-teal/15 text-nebula-teal border border-nebula-teal/40 font-mono text-[10px] tracking-wider hover:bg-nebula-teal hover:text-void transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          EXECUTE →
        </button>
      </div>
    </div>
  );
};
