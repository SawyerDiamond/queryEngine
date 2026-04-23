import { useState, useCallback, useRef as useReactRef } from "react";
import { useNavigate } from "react-router-dom";
import { Dithering } from "@paper-design/shaders-react";
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import {
  LabelTechnical,
  CornerBracket,
  DataTableRow,
  GeneratedSqlDisplay,
  RevenueBarChart,
  PromptCycler,
  NLToSQLSection,
  SQLEditorSection,
  DataVisualizationSection,
  AIAggregationSection,
  CTASection,
  PageFooter,
} from "../components";
import { useScrollContext } from "../context/ScrollContext";

interface TableRow {
  id: string;
  name: string;
  sector: string;
  amount: string;
}

const MOCK_TABLE_DATA: TableRow[] = [
  {
    id: "004-291",
    name: "Aether Dynamics",
    sector: "North_America",
    amount: "$12,450.00",
  },
  {
    id: "008-112",
    name: "Helios Mining Corp",
    sector: "Asia_Pacific",
    amount: "$9,230.50",
  },
  {
    id: "001-992",
    name: "Terraform Industries",
    sector: "Europe_West",
    amount: "$8,100.00",
  },
  {
    id: "003-441",
    name: "Orbital Logistics",
    sector: "North_America",
    amount: "$6,890.25",
  },
  {
    id: "005-119",
    name: "Void Walkers Ltd",
    sector: "Deep_Space",
    amount: "$5,002.00",
  },
];

const TABLE_HEADERS = ["ID_REF", "ENTITY NAME", "SECTOR", "AGGREGATE"] as const;

const AnimatedBackground = ({ progress }: { progress: any }) => {
  const leftWidth = useTransform(progress, [0, 0.15], ["50%", "100%"]);
  const rightOpacity = useTransform(progress, [0, 0.12], [1, 0]);
  const rightX = useTransform(progress, [0, 0.12], ["0%", "5%"]);

  const ditherOpacity = useTransform(progress, (p: number) => {
    if (p <= 0) return 0.4;
    if (p >= 0.04) return 0.16;
    // Exponential drop from 0.5 to 0.16
    return 0.16 + 0.34 * Math.pow(1 - p / 0.04, 4);
  });
  const ditherGrayscale = useTransform(progress, [0, 0.03], [0, 1]);
  const ditherFilter = useTransform(
    ditherGrayscale,
    (v: number) => `grayscale(${v})`,
  );
  const borderOpacity = useTransform(progress, [0, 0.05], [1, 0]);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none bg-void flex">
      {/* Left side: Dithering, expands */}
      <motion.div
        className="relative h-full overflow-hidden"
        style={{ width: leftWidth }}>
        <motion.div
          className="absolute right-0 top-0 bottom-0 w-px bg-faint-line"
          style={{ opacity: borderOpacity }}
        />

        <motion.div
          className="absolute inset-0 z-0"
          style={{
            opacity: ditherOpacity,
            filter: ditherFilter,
          }}>
          <Dithering
            width="100%"
            height="100%"
            colorBack="#08090b"
            colorFront="#3eb489"
            shape="warp"
            type="4x4"
            size={2.5}
            speed={0.3}
          />
        </motion.div>
      </motion.div>

      {/* Right side: Results Table Background */}
      <motion.div
        className="absolute top-0 right-0 h-full w-1/2"
        style={{ opacity: rightOpacity, x: rightX }}>
        <div
          className="absolute inset-0"
          style={{
            background:
              "repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255, 255, 255, 0.01) 10px, rgba(255, 255, 255, 0.01) 11px)",
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(212,136,74,0.1),transparent_50%)] opacity-40" />
      </motion.div>

      {/* Global overlay gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(62,180,137,0.15),transparent_70%)] opacity-60 pointer-events-none" />
    </div>
  );
};

/* ─── Feature Sections ─── */
const FeatureSections = () => (
  <div className="relative z-10">
    <NLToSQLSection />

    <div className="max-w-4xl mx-auto px-8">
      <div className="h-px bg-linear-to-r from-transparent via-faint-line to-transparent" />
    </div>

    <SQLEditorSection />

    <div className="max-w-4xl mx-auto px-8">
      <div className="h-px bg-linear-to-r from-transparent via-faint-line to-transparent" />
    </div>

    <DataVisualizationSection />

    <div className="max-w-4xl mx-auto px-8">
      <div className="h-px bg-linear-to-r from-transparent via-faint-line to-transparent" />
    </div>

    <AIAggregationSection />

    <div className="max-w-4xl mx-auto px-8">
      <div className="h-px bg-linear-to-r from-transparent via-faint-line to-transparent" />
    </div>

    <CTASection />

    <PageFooter />
  </div>
);

export const HomePage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"table" | "sql">("table");
  const { scrollRef } = useScrollContext();
  const heroRef = useReactRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({ container: scrollRef });

  const handleProcess = useCallback(() => {
    navigate("/auth");
  }, [navigate]);

  return (
    <div
      ref={scrollRef}
      className="home-page-scroll"
      style={{ scrollSnapType: "y mandatory" }}>
      {/* ─── Dynamic Animated Background ─── */}
      <AnimatedBackground progress={scrollYProgress} />

      {/* ─── Hero Section (unchanged, takes full viewport) ─── */}
      <div
        ref={heroRef}
        className="home-hero-viewport"
        style={{ scrollSnapAlign: "start" }}>
        <main className="home-page">
          <section className="input-panel">
            <div className="input-content">
              <LabelTechnical>Input</LabelTechnical>

              <PromptCycler />

              <div className="action-bar">
                <button
                  onClick={handleProcess}
                  className="px-8 py-4 font-mono text-[11px] tracking-wide uppercase cursor-pointer bg-starlight text-void border border-starlight transition-all duration-300 hover:shadow-[0_0_20px_rgba(192,176,142,0.3)]">
                  Sign In ↵
                </button>
                <button
                  onClick={() => navigate("/auth")}
                  className="px-8 py-4 font-mono text-[11px] tracking-wide uppercase cursor-pointer bg-transparent text-starlight border border-starlight/40 transition-all duration-300 hover:border-starlight hover:shadow-[0_0_20px_rgba(192,176,142,0.15)]">
                  Sign Up
                </button>
              </div>
            </div>
          </section>

          <section className="results-panel">
            <CornerBracket position="top-left" />
            <CornerBracket position="top-right" />
            <CornerBracket position="bottom-left" />
            <CornerBracket position="bottom-right" />

            <div className="flex items-center gap-4 mb-8 z-10 relative border-b border-faint-line pb-4">
              <button
                onClick={() => setActiveTab("table")}
                className={`view-btn ${activeTab === "table" ? "active" : ""}`}>
                Data View
              </button>
              <button
                onClick={() => setActiveTab("sql")}
                className={`view-btn ${activeTab === "sql" ? "active" : ""}`}>
                SQL Logic
              </button>
            </div>

            <div className="flex-1 overflow-auto min-h-0 relative mb-4">
              <AnimatePresence mode="wait">
                {activeTab === "table" ? (
                  <motion.div
                    key="table"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}>
                    <div className="results-header">
                      <LabelTechnical className="m-0!">
                        Data Sample ·{" "}
                        <span className="text-nebula-teal">5</span> Records
                        Found
                      </LabelTechnical>
                    </div>

                    <table className="data-table">
                      <thead>
                        <tr>
                          {TABLE_HEADERS.map((header, i) => (
                            <th
                              key={header}
                              className={`pb-3 font-mono text-[10px] tracking-wider text-starlight/50 font-normal ${
                                i === TABLE_HEADERS.length - 1
                                  ? "text-right! pr-0"
                                  : "text-left"
                              }`}>
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {MOCK_TABLE_DATA.map((row) => (
                          <DataTableRow key={row.id} row={row} />
                        ))}
                      </tbody>
                    </table>
                  </motion.div>
                ) : (
                  <motion.div
                    key="sql"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}>
                    <div className="results-header">
                      <LabelTechnical className="m-0!">
                        Generated Syntax
                      </LabelTechnical>
                    </div>
                    <GeneratedSqlDisplay />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <RevenueBarChart data={MOCK_TABLE_DATA} />
          </section>
        </main>
      </div>

      {/* ─── Feature Sections ─── */}
      <div style={{ scrollSnapAlign: "start" }}>
        <FeatureSections />
      </div>
    </div>
  );
};
