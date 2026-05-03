import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  LabelTechnical,
  SqlKeyword,
  SqlFunction,
  BlinkingCursor,
} from "../components";

/* ─── Feature Card Icons ─── */
const IconOptimize = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8 13V4M5 7l3-3 3 3" />
    <line x1="4" y1="12" x2="12" y2="12" />
  </svg>
);

const IconSyntax = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 3.5L2.5 7 5 10.5M11 3.5L13.5 7 11 10.5" />
    <line x1="6.5" y1="13" x2="9.5" y2="13" />
  </svg>
);

const IconPlan = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
    <rect x="6" y="1.5" width="4" height="3" />
    <rect x="1" y="11.5" width="4" height="3" />
    <rect x="11" y="11.5" width="4" height="3" />
    <line x1="8" y1="4.5" x2="3" y2="11.5" />
    <line x1="8" y1="4.5" x2="13" y2="11.5" />
  </svg>
);

const IconBranch = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
    <circle cx="4.5" cy="4" r="1.5" />
    <circle cx="4.5" cy="12" r="1.5" />
    <circle cx="11.5" cy="7.5" r="1.5" />
    <line x1="4.5" y1="5.5" x2="4.5" y2="10.5" />
    <path d="M4.5 6.5C4.5 7.5 7.5 7.5 11.5 7.5" />
  </svg>
);

/* ─── Animated Section Wrapper ─── */
const FeatureSection = ({
  children,
  className = "",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.section
      id={id}
      ref={ref}
      initial={{ opacity: 0, scale: 0.92, y: 60 }}
      animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{ duration: 0.9, ease: EASE }}
      className={`relative min-h-screen flex items-center justify-center px-8 md:px-20 py-24 ${className}`}>
      {children}
    </motion.section>
  );
};

/* ─── Stagger Children Container ─── */
const StaggerContainer = ({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.12,
            delayChildren: delay,
          },
        },
      }}
      className={className}>
      {children}
    </motion.div>
  );
};

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE },
  },
};

const scaleFade = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.8, ease: EASE },
  },
};

/* ─── Floating Metric Card ─── */
const MetricCard = ({
  label,
  value,
  accent = "nebula-teal",
}: {
  label: string;
  value: string;
  accent?: string;
  delay?: number;
}) => {
  return (
    <div className="border border-faint-line bg-void/80 backdrop-blur-md p-6 flex flex-col gap-2 group hover:border-starlight/40 transition-all duration-500">
      <span className="text-[9px] uppercase tracking-wider text-starlight/50 font-bold">
        {label}
      </span>
      <span
        className={`text-2xl font-mono font-bold tracking-tight text-${accent}`}>
        {value}
      </span>
    </div>
  );
};

/* ─── Animated Bar ─── */
const AnimatedBar = ({
  height,
  label,
  delay = 0,
  color = "nebula-teal",
}: {
  height: number;
  label: string;
  delay?: number;
  color?: string;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <div
      ref={ref}
      className="flex-1 flex flex-col justify-end items-center gap-2 h-full">
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={isInView ? { height: `${height}%`, opacity: 1 } : {}}
        transition={{
          duration: 1.2,
          delay,
          ease: EASE,
        }}
        className={`w-full bg-linear-to-t from-${color}/60 to-${color}/10 relative group cursor-crosshair`}>
        <div
          className={`absolute -top-7 left-1/2 -translate-x-1/2 text-[9px] font-mono text-${color} opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap bg-void/90 px-2 py-1 border border-${color}/20 z-10 pointer-events-none`}>
          {label}
        </div>
      </motion.div>
      <span className="text-[8px] text-starlight/30 font-mono tracking-wider">
        {label.split(" ")[0]}
      </span>
    </div>
  );
};

/* ═══════════════════════════════════════════════════════════════════════════
   Section 1: Natural Language → SQL
   ═══════════════════════════════════════════════════════════════════════════ */
export const NLToSQLSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <FeatureSection id="feature-nl">
      <div className="max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left: text content */}
        <StaggerContainer className="flex flex-col gap-6">
          <motion.div variants={fadeUp}>
            <LabelTechnical>Feature // 01</LabelTechnical>
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="text-4xl md:text-5xl font-mono leading-tight tracking-tight text-starlight">
            Natural Language <span className="text-nebula-teal">to SQL</span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="text-sm md:text-base text-starlight/75 leading-relaxed max-w-lg font-mono">
            Describe what you need in plain English. Our AI translates your
            intent into optimized SQL queries in real-time — no syntax knowledge
            required.
          </motion.p>

          <motion.div variants={fadeUp} className="flex gap-4 mt-4 flex-wrap">
            {["GPT-4 Powered", "Context Aware", "Multi-Dialect"].map((tag) => (
              <span
                key={tag}
                className="text-[10px] tracking-wide uppercase px-4 py-2 border border-nebula-teal/30 text-nebula-teal bg-nebula-teal/5 font-bold">
                {tag}
              </span>
            ))}
          </motion.div>
        </StaggerContainer>

        {/* Right: interactive demo */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, x: 80, scale: 0.9 }}
          animate={isInView ? { opacity: 1, x: 0, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.3, ease: EASE }}
          className="relative">
          {/* Glow effect behind the card */}
          <div className="absolute -inset-4 bg-nebula-teal/5 blur-3xl rounded-3xl" />

          <div className="relative border border-faint-line bg-void/90 backdrop-blur-lg overflow-hidden">
            {/* Terminal header */}
            <div className="flex items-center gap-2 px-5 py-3 border-b border-faint-line bg-void-depth/50">
              <div className="w-2.5 h-2.5 rounded-full bg-mars-glow/70" />
              <div className="w-2.5 h-2.5 rounded-full bg-starlight/30" />
              <div className="w-2.5 h-2.5 rounded-full bg-nebula-teal/50" />
              <span className="ml-3 text-[9px] tracking-wide text-starlight/40 uppercase">
                nl-query
              </span>
            </div>

            {/* Input area */}
            <div className="p-6 border-b border-faint-line">
              <div className="text-[9px] uppercase tracking-wider text-starlight/40 mb-3 font-bold">
                Natural Language Input
              </div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.8 }}
                className="text-base md:text-lg font-mono text-starlight leading-relaxed">
                Show me revenue by region for{" "}
                <span className="text-mars-glow">Q4 2024</span>, excluding
                regions below <span className="text-mars-glow">$10,000</span>
                <BlinkingCursor />
              </motion.div>
            </div>

            {/* Output area */}
            <div className="p-6 bg-void-depth/30">
              <div className="text-[9px] uppercase tracking-wider text-nebula-teal/60 mb-3 font-bold">
                Generated SQL
              </div>
              <StaggerContainer
                delay={1.2}
                className="font-mono text-sm leading-loose">
                <motion.div variants={fadeUp} className="text-mars-glow/80">
                  <SqlKeyword>SELECT</SqlKeyword>
                  <span className="text-starlight">
                    region, <SqlFunction>SUM</SqlFunction>(revenue){" "}
                  </span>
                  <SqlKeyword>AS</SqlKeyword>
                  <span className="text-starlight"> total</span>
                </motion.div>
                <motion.div variants={fadeUp} className="text-mars-glow/80">
                  <SqlKeyword>FROM</SqlKeyword>
                  <span className="text-starlight"> transactions</span>
                </motion.div>
                <motion.div variants={fadeUp} className="text-mars-glow/80">
                  <SqlKeyword>WHERE</SqlKeyword>
                  <span className="text-starlight">
                    {" "}
                    quarter ={" "}
                    <span className="text-nebula-teal">'Q4-2024'</span>
                  </span>
                </motion.div>
                <motion.div variants={fadeUp} className="text-mars-glow/80">
                  <SqlKeyword>GROUP BY</SqlKeyword>
                  <span className="text-starlight"> region</span>
                </motion.div>
                <motion.div variants={fadeUp} className="text-mars-glow/80">
                  <SqlKeyword>HAVING</SqlKeyword>
                  <span className="text-starlight">
                    {" "}
                    total &gt; <span className="text-nebula-teal">10000</span>;
                  </span>
                </motion.div>
              </StaggerContainer>
            </div>
          </div>
        </motion.div>
      </div>
    </FeatureSection>
  );
};

/* ═══════════════════════════════════════════════════════════════════════════
   Section 2: SQL Editing & Optimization
   ═══════════════════════════════════════════════════════════════════════════ */
export const SQLEditorSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const features = [
    {
      icon: <IconOptimize />,
      title: "Auto-Optimize",
      desc: "Queries are automatically optimized for performance with intelligent indexing suggestions.",
    },
    {
      icon: <IconSyntax />,
      title: "Syntax Highlighting",
      desc: "Real-time syntax validation with context-aware SQL highlighting across dialects.",
    },
    {
      icon: <IconPlan />,
      title: "Explain Plans",
      desc: "Visual query execution plans with cost analysis and bottleneck identification.",
    },
    {
      icon: <IconBranch />,
      title: "Version Control",
      desc: "Track query history, compare changes, and roll back to previous versions instantly.",
    },
  ];

  return (
    <FeatureSection id="feature-sql">
      <div className="max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left: SQL editor mockup */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, x: -80, scale: 0.9 }}
          animate={isInView ? { opacity: 1, x: 0, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.2, ease: EASE }}
          className="relative order-2 lg:order-1">
          <div className="absolute -inset-4 bg-mars-glow/5 blur-3xl rounded-3xl" />

          <div className="relative border border-faint-line bg-void/90 backdrop-blur-lg overflow-hidden">
            {/* Editor header */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-faint-line bg-void-depth/50">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-mars-glow/70" />
                <div className="w-2.5 h-2.5 rounded-full bg-starlight/30" />
                <div className="w-2.5 h-2.5 rounded-full bg-nebula-teal/50" />
                <span className="ml-3 text-[9px] tracking-wide text-starlight/40 uppercase">
                  sql://editor
                </span>
              </div>
              <div className="flex gap-3">
                <span className="text-[8px] tracking-[0.15em] text-nebula-teal/60 uppercase px-2 py-1 border border-nebula-teal/20 bg-nebula-teal/5">
                  optimized
                </span>
                <span className="text-[8px] tracking-[0.15em] text-starlight/40 uppercase px-2 py-1 border border-faint-line">
                  postgresql
                </span>
              </div>
            </div>

            {/* Editor body */}
            <div className="p-6">
              <StaggerContainer
                delay={0.5}
                className="font-mono text-sm leading-[2.2]">
                <motion.div variants={fadeUp} className="flex gap-4">
                  <span className="text-starlight/20 select-none w-6 text-right">
                    1
                  </span>
                  <span>
                    <SqlKeyword>WITH</SqlKeyword>
                    <span className="text-starlight"> regional_sales </span>
                    <SqlKeyword>AS</SqlKeyword>
                    <span className="text-starlight"> (</span>
                  </span>
                </motion.div>
                <motion.div variants={fadeUp} className="flex gap-4">
                  <span className="text-starlight/20 select-none w-6 text-right">
                    2
                  </span>
                  <span className="pl-6">
                    <SqlKeyword>SELECT</SqlKeyword>
                    <span className="text-starlight"> r.name, </span>
                    <SqlFunction>SUM</SqlFunction>
                    <span className="text-starlight">(t.amount)</span>
                  </span>
                </motion.div>
                <motion.div variants={fadeUp} className="flex gap-4">
                  <span className="text-starlight/20 select-none w-6 text-right">
                    3
                  </span>
                  <span className="pl-6">
                    <SqlKeyword>FROM</SqlKeyword>
                    <span className="text-starlight"> regions r</span>
                  </span>
                </motion.div>
                <motion.div variants={fadeUp} className="flex gap-4">
                  <span className="text-starlight/20 select-none w-6 text-right">
                    4
                  </span>
                  <span className="pl-6">
                    <SqlKeyword>JOIN</SqlKeyword>
                    <span className="text-starlight"> transactions t </span>
                    <SqlKeyword>ON</SqlKeyword>
                    <span className="text-starlight"> r.id = t.region_id</span>
                  </span>
                </motion.div>
                <motion.div variants={fadeUp} className="flex gap-4">
                  <span className="text-starlight/20 select-none w-6 text-right">
                    5
                  </span>
                  <span className="pl-6">
                    <SqlKeyword>GROUP BY</SqlKeyword>
                    <span className="text-starlight"> r.name</span>
                  </span>
                </motion.div>
                <motion.div variants={fadeUp} className="flex gap-4">
                  <span className="text-starlight/20 select-none w-6 text-right">
                    6
                  </span>
                  <span>
                    <span className="text-starlight">)</span>
                  </span>
                </motion.div>
                <motion.div variants={fadeUp} className="flex gap-4">
                  <span className="text-starlight/20 select-none w-6 text-right">
                    7
                  </span>
                  <span>
                    <SqlKeyword>SELECT</SqlKeyword>
                    <span className="text-starlight"> * </span>
                    <SqlKeyword>FROM</SqlKeyword>
                    <span className="text-starlight"> regional_sales</span>
                  </span>
                </motion.div>
                <motion.div variants={fadeUp} className="flex gap-4">
                  <span className="text-starlight/20 select-none w-6 text-right">
                    8
                  </span>
                  <span>
                    <SqlKeyword>ORDER BY</SqlKeyword>
                    <span className="text-starlight"> total </span>
                    <SqlKeyword>DESC</SqlKeyword>
                    <span className="text-starlight">;</span>
                    <BlinkingCursor />
                  </span>
                </motion.div>
              </StaggerContainer>
            </div>

            {/* Performance bar */}
            <div className="px-6 py-3 border-t border-faint-line bg-void-depth/30 flex items-center justify-between">
              <div className="flex gap-6">
                <span className="text-[9px] tracking-[0.15em] text-starlight/40">
                  Exec: <span className="text-nebula-teal">12ms</span>
                </span>
                <span className="text-[9px] tracking-[0.15em] text-starlight/40">
                  Rows: <span className="text-nebula-teal">2,847</span>
                </span>
                <span className="text-[9px] tracking-[0.15em] text-starlight/40">
                  Cost: <span className="text-nebula-teal">0.042</span>
                </span>
              </div>
              <span className="text-[8px] tracking-[0.15em] text-nebula-teal/50 uppercase">
                ● connected
              </span>
            </div>
          </div>
        </motion.div>

        {/* Right: feature grid */}
        <motion.div
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.12, delayChildren: 0.4 },
            },
          }}
          className="flex flex-col gap-6 order-1 lg:order-2">
          <motion.div variants={fadeUp}>
            <LabelTechnical>Feature // 02</LabelTechnical>
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="text-4xl md:text-5xl font-mono leading-tight tracking-tight text-starlight">
            Intelligent <span className="text-mars-glow">SQL Editor</span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="text-sm md:text-base text-starlight/75 leading-relaxed max-w-lg font-mono">
            A full-featured SQL editor with real-time optimization,
            multi-dialect support, and intelligent autocomplete that understands
            your schema.
          </motion.p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            {features.map((f) => (
              <motion.div
                key={f.title}
                variants={scaleFade}
                className="border border-faint-line bg-void/60 backdrop-blur-sm p-5 flex flex-col gap-2 group hover:border-mars-glow/40 transition-all duration-500 cursor-default">
                <div className="flex items-center gap-3">
                  <span className="text-mars-glow/70 shrink-0">{f.icon}</span>
                  <span className="text-xs tracking-[0.15em] uppercase text-starlight font-bold">
                    {f.title}
                  </span>
                </div>
                <p className="text-[11px] text-starlight/65 leading-relaxed font-mono">
                  {f.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </FeatureSection>
  );
};

/* ═══════════════════════════════════════════════════════════════════════════
   Section 3: Data Visualization & Analytics
   ═══════════════════════════════════════════════════════════════════════════ */
export const DataVisualizationSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const bars = [
    { height: 85, label: "North America", color: "nebula-teal" },
    { height: 72, label: "Europe West", color: "nebula-teal" },
    { height: 65, label: "Asia Pacific", color: "nebula-teal" },
    { height: 48, label: "South America", color: "nebula-teal" },
    { height: 90, label: "Middle East", color: "nebula-teal" },
    { height: 55, label: "Deep Space", color: "nebula-teal" },
    { height: 38, label: "Oceania", color: "nebula-teal" },
    { height: 78, label: "Africa", color: "nebula-teal" },
  ];

  return (
    <FeatureSection id="feature-viz">
      <div className="max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left: text */}
        <StaggerContainer className="flex flex-col gap-6">
          <motion.div variants={fadeUp}>
            <LabelTechnical>Feature // 03</LabelTechnical>
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="text-4xl md:text-5xl font-mono leading-tight tracking-tight text-starlight">
            Dynamic <span className="text-nebula-teal">Visualizations</span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="text-sm md:text-base text-starlight/75 leading-relaxed max-w-lg font-mono">
            Transform raw query results into interactive charts, graphs, and
            dashboards. Explore your data with bar charts, line graphs, area
            plots, and custom compositions.
          </motion.p>

          {/* Stats row */}
          <motion.div variants={fadeUp} className="grid grid-cols-3 gap-4 mt-4">
            <MetricCard
              label="Chart Types"
              value="12+"
              accent="nebula-teal"
              delay={0.2}
            />
            <MetricCard
              label="Real-Time"
              value="<50ms"
              accent="mars-glow"
              delay={0.4}
            />
            <MetricCard
              label="Exportable"
              value="SVG/PNG"
              accent="starlight"
              delay={0.6}
            />
          </motion.div>

          <motion.div variants={fadeUp} className="flex gap-4 mt-2 flex-wrap">
            {["Bar", "Line", "Area", "Pie", "Scatter", "Heatmap"].map((t) => (
              <span
                key={t}
                className="text-[10px] tracking-wide uppercase px-3 py-1.5 border border-faint-line text-starlight/65 hover:text-nebula-teal hover:border-nebula-teal/30 transition-all duration-300 cursor-default">
                {t}
              </span>
            ))}
          </motion.div>
        </StaggerContainer>

        {/* Right: chart visualization */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, x: 80, scale: 0.9 }}
          animate={isInView ? { opacity: 1, x: 0, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.3, ease: EASE }}
          className="relative">
          <div className="absolute -inset-4 bg-nebula-teal/5 blur-3xl rounded-3xl" />

          <div className="relative border border-faint-line bg-void/90 backdrop-blur-lg overflow-hidden">
            {/* Chart header */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-faint-line bg-void-depth/50">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-mars-glow/70" />
                <div className="w-2.5 h-2.5 rounded-full bg-starlight/30" />
                <div className="w-2.5 h-2.5 rounded-full bg-nebula-teal/50" />
                <span className="ml-3 text-[9px] tracking-wide text-starlight/40 uppercase">
                  viz://dashboard
                </span>
              </div>
              <div className="flex gap-2">
                {["BAR", "LINE", "PIE"].map((t, i) => (
                  <span
                    key={t}
                    className={`text-[8px] tracking-[0.15em] uppercase px-2 py-1 border ${
                      i === 0
                        ? "border-nebula-teal/40 text-nebula-teal bg-nebula-teal/10"
                        : "border-faint-line text-starlight/30"
                    }`}>
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Chart area */}
            <div className="px-6 pt-6 pb-4">
              <div className="text-[9px] uppercase tracking-wider text-starlight/40 mb-4 font-bold">
                Revenue Distribution by Region
              </div>

              {/* Bar chart */}
              <div className="pl-10 pr-4">
                <div className="flex items-end gap-2 h-48 w-full border-b border-faint-line border-l relative">
                  {/* Y-axis labels */}
                  <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-[7px] text-starlight/20 font-mono -translate-x-full pr-2">
                    <span>100%</span>
                    <span>50%</span>
                    <span>0%</span>
                  </div>
                  {/* Grid lines */}
                  <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                    <div className="border-b border-starlight/5 w-full" />
                    <div className="border-b border-starlight/5 w-full" />
                    <div />
                  </div>
                  {bars.map((bar, i) => (
                    <AnimatedBar
                      key={bar.label}
                      height={bar.height}
                      label={bar.label}
                      delay={0.6 + i * 0.1}
                      color={bar.color}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Stats footer */}
            <div className="px-6 py-3 border-t border-faint-line bg-void-depth/30 flex items-center justify-between">
              <div className="flex gap-6">
                <span className="text-[9px] tracking-[0.15em] text-starlight/40">
                  Records: <span className="text-nebula-teal">14,291</span>
                </span>
                <span className="text-[9px] tracking-[0.15em] text-starlight/40">
                  Render: <span className="text-nebula-teal">8ms</span>
                </span>
              </div>
              <span className="text-[8px] tracking-[0.15em] text-nebula-teal/50 uppercase">
                ● live
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </FeatureSection>
  );
};

/* ═══════════════════════════════════════════════════════════════════════════
   Section 4: AI Aggregation & Intelligence
   ═══════════════════════════════════════════════════════════════════════════ */
export const AIAggregationSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const capabilities = [
    {
      title: "Anomaly Detection",
      desc: "Automatically identifies outliers and unusual patterns in your data streams.",
      status: "active",
    },
    {
      title: "Predictive Analytics",
      desc: "ML-powered forecasting based on historical data trends and seasonal patterns.",
      status: "active",
    },
    {
      title: "Smart Joins",
      desc: "AI suggests optimal table joins based on schema analysis and query context.",
      status: "active",
    },
    {
      title: "Cost Estimation",
      desc: "Pre-execution cost analysis prevents expensive queries from running unchecked.",
      status: "beta",
    },
  ];

  return (
    <FeatureSection id="feature-ai">
      <div className="max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left: AI visualization */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, x: -80, scale: 0.9 }}
          animate={isInView ? { opacity: 1, x: 0, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative order-2 lg:order-1">
          <div className="absolute -inset-4 bg-mars-glow/5 blur-3xl rounded-3xl" />

          <div className="relative border border-faint-line bg-void/90 backdrop-blur-lg overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-faint-line bg-void-depth/50">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-mars-glow/70" />
                <div className="w-2.5 h-2.5 rounded-full bg-starlight/30" />
                <div className="w-2.5 h-2.5 rounded-full bg-nebula-teal/50" />
                <span className="ml-3 text-[9px] tracking-wide text-starlight/40 uppercase">
                  ai://aggregator
                </span>
              </div>
              <span className="text-[8px] tracking-[0.15em] text-mars-glow/70 uppercase px-2 py-1 border border-mars-glow/20 bg-mars-glow/5">
                processing
              </span>
            </div>

            {/* AI Process visualization */}
            <div className="p-6">
              <StaggerContainer delay={0.4} className="flex flex-col gap-4">
                {/* Input node */}
                <motion.div
                  variants={fadeUp}
                  className="border border-faint-line p-4 bg-void-depth/30">
                  <div className="text-[9px] uppercase tracking-wider text-starlight/40 mb-2 font-bold">
                    Input Query
                  </div>
                  <div className="font-mono text-sm text-starlight/80">
                    "Aggregate sales data with{" "}
                    <span className="text-mars-glow">anomaly detection</span>{" "}
                    for the last{" "}
                    <span className="text-nebula-teal">90 days</span>"
                  </div>
                </motion.div>

                {/* Processing steps */}
                <motion.div
                  variants={fadeUp}
                  className="flex items-center gap-3 px-4">
                  <div className="h-px flex-1 bg-liner-to-r from-transparent via-mars-glow/30 to-transparent" />
                  <span className="text-[8px] tracking-wide text-mars-glow/60 uppercase whitespace-nowrap">
                    ai pipeline
                  </span>
                  <div className="h-px flex-1 bg-liner-to-r from-transparent via-mars-glow/30 to-transparent" />
                </motion.div>

                {/* Pipeline steps */}
                <motion.div
                  variants={fadeUp}
                  className="grid grid-cols-3 gap-3">
                  {["Parse Intent", "Schema Match", "Optimize"].map(
                    (step, i) => (
                      <div
                        key={step}
                        className="border border-faint-line p-3 text-center bg-void-depth/20 relative overflow-hidden group">
                        <div className="absolute bottom-0 left-0 h-0.5 bg-liner-to-r from-mars-glow to-nebula-teal w-full transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />
                        <span className="text-[8px] tracking-wide text-starlight/40 uppercase block mb-1">
                          Step {i + 1}
                        </span>
                        <span className="text-[10px] tracking-[0.15em] text-starlight/70 uppercase font-bold">
                          {step}
                        </span>
                      </div>
                    ),
                  )}
                </motion.div>

                <motion.div
                  variants={fadeUp}
                  className="flex items-center gap-3 px-4">
                  <div className="h-px flex-1 bg-liner-to-r from-transparent via-nebula-teal/30 to-transparent" />
                  <span className="text-[8px] tracking-wide text-nebula-teal/60 uppercase whitespace-nowrap">
                    output
                  </span>
                  <div className="h-px flex-1 bg-liner-to-r from-transparent via-nebula-teal/30 to-transparent" />
                </motion.div>

                {/* Output */}
                <motion.div
                  variants={fadeUp}
                  className="border border-nebula-teal/20 p-4 bg-nebula-teal/5">
                  <div className="text-[9px] uppercase tracking-wider text-nebula-teal/60 mb-2 font-bold">
                    Result
                  </div>
                  <div className="font-mono text-xs text-starlight/75 leading-relaxed">
                    <span className="text-nebula-teal">3</span> anomalies
                    detected across <span className="text-nebula-teal">12</span>{" "}
                    regions. Confidence:{" "}
                    <span className="text-nebula-teal">94.7%</span>. Suggested
                    action:{" "}
                    <span className="text-mars-glow">investigate Q3 spike</span>
                    .
                  </div>
                </motion.div>
              </StaggerContainer>
            </div>
          </div>
        </motion.div>

        {/* Right: capabilities */}
        <StaggerContainer
          delay={0.3}
          className="flex flex-col gap-6 order-1 lg:order-2">
          <motion.div variants={fadeUp}>
            <LabelTechnical>Feature // 04</LabelTechnical>
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="text-4xl md:text-5xl font-mono leading-tight tracking-tight text-starlight">
            AI-Powered <span className="text-mars-glow">Intelligence</span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="text-sm md:text-base text-starlight/75 leading-relaxed max-w-lg font-mono">
            Go beyond simple queries. Our AI engine performs anomaly detection,
            predictive analytics, and intelligent data aggregation to surface
            insights you'd otherwise miss.
          </motion.p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-10 mt-8">
            {capabilities.map((cap) => (
              <motion.div
                key={cap.title}
                variants={fadeUp}
                className="flex flex-col gap-3 group cursor-default">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-1.5 h-1.5 rounded-full ${
                      cap.status === "active"
                        ? "bg-nebula-teal shadow-[0_0_8px_rgba(62,180,137,0.5)]"
                        : "bg-mars-glow shadow-[0_0_8px_rgba(224,108,45,0.5)]"
                    }`}
                  />
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] tracking-[0.15em] uppercase text-starlight font-bold">
                      {cap.title}
                    </span>
                    {cap.status === "beta" && (
                      <span className="text-[7px] tracking-wide uppercase px-1.5 py-0.5 border border-mars-glow/30 text-mars-glow bg-mars-glow/5">
                        beta
                      </span>
                    )}
                  </div>
                </div>
                <p className="text-[11px] text-starlight/65 leading-relaxed font-mono pl-4 border-l border-faint-line/50 group-hover:border-mars-glow/30 transition-colors duration-500">
                  {cap.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </StaggerContainer>
      </div>
    </FeatureSection>
  );
};

/* ═══════════════════════════════════════════════════════════════════════════
   Bottom CTA Section
   ═══════════════════════════════════════════════════════════════════════════ */
export const CTASection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section className="relative min-h-[70vh] flex items-center justify-center px-8 py-32">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-7xl mx-auto relative">
        {/* Terminal-style container */}
        <div className="border border-faint-line bg-void/90 backdrop-blur-md overflow-hidden relative">
          {/* Terminal header bar */}
          <div className="flex items-center justify-between px-6 py-3 border-b border-faint-line bg-void-depth/50">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-mars-glow/70" />
              <div className="w-2.5 h-2.5 rounded-full bg-starlight/30" />
              <div className="w-2.5 h-2.5 rounded-full bg-nebula-teal/50" />
              <span className="ml-3 text-[9px] tracking-wide text-starlight/40 uppercase">
                system://ready
              </span>
            </div>
            <span className="text-[8px] tracking-[0.15em] text-nebula-teal/60 uppercase px-2 py-1 border border-nebula-teal/20 bg-nebula-teal/5">
              all systems nominal
            </span>
          </div>

          {/* Main content area */}
          <div className="px-10 md:px-16 py-16 md:py-20 flex flex-col gap-10">
            {/* Command prompt line */}
            <div className="font-mono text-[11px] text-starlight/30 tracking-wide">
              <span className="text-nebula-teal/60">$</span> query-engine{" "}
              <span className="text-starlight/50">--init</span>{" "}
              <span className="text-mars-glow/50">--mode=production</span>
            </div>

            {/* The headline */}
            <div className="flex flex-col gap-4">
              <h2 className="text-3xl md:text-5xl font-mono tracking-tight text-starlight leading-[1.15]">
                Your data has a <span className="text-nebula-teal">story</span>.
                <br />
                <span className="text-starlight/40">We help you </span>
                <span className="text-mars-glow">read it</span>.
              </h2>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-px border border-faint-line">
              {[
                {
                  label: "Avg. Response",
                  value: "12ms",
                  accent: "text-nebula-teal",
                },
                { label: "Accuracy", value: "99.7%", accent: "text-starlight" },
                {
                  label: "Queries/sec",
                  value: "4,200+",
                  accent: "text-mars-glow",
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-void-depth/30 p-6 flex flex-col gap-2">
                  <span className="text-[8px] uppercase tracking-wider text-starlight/30 font-bold">
                    {stat.label}
                  </span>
                  <span
                    className={`text-xl md:text-2xl font-mono font-bold tracking-tight ${stat.accent}`}>
                    {stat.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
              <button className="px-10 py-4 font-mono text-[11px] tracking-wide uppercase cursor-pointer bg-starlight text-void border border-starlight transition-all duration-300 hover:shadow-[0_0_20px_rgba(192,176,142,0.4)] hover:scale-[1.02] active:scale-[0.98]">
                Deploy Now ↵
              </button>
              <button className="px-10 py-4 font-mono text-[11px] tracking-wide uppercase cursor-pointer bg-transparent text-starlight/70 border border-faint-line transition-all duration-300 hover:border-starlight/50 hover:text-starlight hover:bg-starlight/5">
                Read Documentation →
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

/* ═══════════════════════════════════════════════════════════════════════════
   True Page Footer (Unique texture)
   ═══════════════════════════════════════════════════════════════════════════ */
export const PageFooter = () => {
  return (
    <footer className="relative bg-void-depth pt-32 pb-24 flex flex-col items-center justify-center overflow-hidden">
      {/* === Layered texture background === */}

      {/* Diagonal stripes (45deg) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(224, 108, 45, 0.04) 10px, rgba(224, 108, 45, 0.04) 11px)",
        }}
      />

      {/* Cross-hatch (-45deg) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "repeating-linear-gradient(-45deg, transparent, transparent 14px, rgba(224, 108, 45, 0.03) 14px, rgba(224, 108, 45, 0.03) 15px)",
        }}
      />

      {/* Animated horizontal scanlines */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          background:
            "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(224, 108, 45, 0.8) 3px, rgba(224, 108, 45, 0.8) 4px)",
        }}
      />

      {/* Large warm central glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(224,108,45,0.12),transparent_60%)]" />

      {/* Bottom warm bleed */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,rgba(224,108,45,0.2),transparent_50%)]" />

      {/* Corner accent glows */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_90%,rgba(224,108,45,0.06),transparent_40%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_90%_90%,rgba(224,108,45,0.06),transparent_40%)]" />

      {/* Circuit trace lines */}
      <div className="absolute top-12 left-16 w-48 h-px bg-linear-to-r from-mars-glow/30 to-transparent" />
      <div className="absolute top-12 left-16 w-px h-24 bg-linear-to-b from-mars-glow/30 to-transparent" />
      <div className="absolute top-12 right-16 w-48 h-px bg-linear-to-l from-mars-glow/30 to-transparent" />
      <div className="absolute top-12 right-16 w-px h-24 bg-linear-to-b from-mars-glow/30 to-transparent" />

      {/* Ember particles */}
      <div className="absolute bottom-20 left-[20%] w-1 h-1 rounded-full bg-mars-glow/50 shadow-[0_0_12px_rgba(224,108,45,0.6)] animate-pulse" />
      <div className="absolute bottom-28 right-[25%] w-0.5 h-0.5 rounded-full bg-mars-glow/40 shadow-[0_0_8px_rgba(224,108,45,0.4)]" />
      <div
        className="absolute top-24 left-[60%] w-1.5 h-1.5 rounded-full bg-mars-glow/20 shadow-[0_0_16px_rgba(224,108,45,0.5)] animate-pulse"
        style={{ animationDelay: "1s" }}
      />
      <div className="absolute bottom-36 left-[40%] w-0.5 h-0.5 rounded-full bg-mars-glow/30 shadow-[0_0_6px_rgba(224,108,45,0.3)]" />
      <div
        className="absolute top-32 right-[30%] w-1 h-1 rounded-full bg-mars-glow/25 shadow-[0_0_10px_rgba(224,108,45,0.4)] animate-pulse"
        style={{ animationDelay: "2s" }}
      />

      {/* Top border glow */}
      <div className="absolute top-0 w-full h-px bg-linear-to-r from-transparent via-mars-glow/60 to-transparent" />
      <div className="absolute top-0 w-full h-16 bg-linear-to-b from-mars-glow/8 to-transparent" />

      {/* === Content === */}
      <div className="relative z-10 flex flex-col items-center gap-16 text-center px-8 max-w-4xl w-full">

        {/* Brand lockup */}
        <div className="flex flex-col items-center gap-5">
          <img
            src="/QE.svg"
            alt="Query Engine"
            className="w-12 h-12 opacity-80"
            style={{ filter: "drop-shadow(0 0 20px rgba(224,108,45,0.35))" }}
          />
          <h3
            className="text-[52px] leading-none text-starlight/50"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 500,
            }}>
            Query Engine
          </h3>
          <p className="text-[11px] tracking-[0.12em] text-starlight/40 max-w-xs leading-relaxed font-mono">
            Natural language to SQL.<br />Instant insights from your data.
          </p>
        </div>

        {/* Nav links */}
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-3">
          {["Documentation", "API Reference", "Changelog", "Terms", "Privacy", "Status"].map((label) => (
            <a
              key={label}
              href="#"
              className="text-[9px] tracking-[0.18em] uppercase text-starlight/35 hover:text-mars-glow transition-colors duration-200 font-mono">
              {label}
            </a>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="w-full border-t border-starlight/8 pt-8">
          <div className="flex items-center justify-between text-[8px] tracking-[0.16em] uppercase text-starlight/25 font-mono">
            <span>© 2026 Query Engine</span>
            <span>By Sawyer Diamond</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
