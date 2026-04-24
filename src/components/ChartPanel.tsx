import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useQueryContext } from "../context/QueryContext";
import { LabelTechnical } from "./LabelTechnical";
import {
  BarChart,
  Bar,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

type ChartType = "bar" | "hbar" | "area" | "pie" | "scatter";

const C = {
  primary: "#3eb489",
  secondary: "#e06c2d",
  tertiary: "#c0b08e",
  accent: "#7b8fa1",
  grid: "rgba(192, 176, 142, 0.06)",
  axisLine: "rgba(192, 176, 142, 0.12)",
  tick: "rgba(192, 176, 142, 0.35)",
};

const LINE_COLORS = [C.primary, C.secondary, C.tertiary, C.accent, "#d4a574"];
const PIE_COLORS = [C.primary, C.secondary, C.tertiary, "#5a7d6f", C.accent, "#d4a574", "#4a9e7a", "#c97b4b"];

const TICK = {
  fill: C.tick,
  fontSize: 9,
  fontFamily: "Space Mono, monospace",
};

const CHART_TYPES: { type: ChartType; label: string }[] = [
  { type: "bar",     label: "BAR" },
  { type: "hbar",    label: "H·BAR" },
  { type: "area",    label: "AREA" },
  { type: "pie",     label: "PIE" },
  { type: "scatter", label: "SCATTER" },
];

const TOOLTIP_WRAPPER: React.CSSProperties = {
  backgroundColor: "rgba(8, 9, 11, 0.97)",
  border: "1px solid rgba(192, 176, 142, 0.2)",
  padding: "10px 14px",
  fontFamily: "Space Mono, monospace",
  boxShadow: "0 8px 32px rgba(0,0,0,0.6)",
  minWidth: "160px",
};

function CustomTooltip({ active, payload, label }: {
  active?: boolean;
  payload?: { name: string; value: unknown; color: string }[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div style={TOOLTIP_WRAPPER}>
      {label != null && (
        <div style={{
          color: "#c0b08e",
          fontSize: "9px",
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          fontWeight: "bold",
          marginBottom: "8px",
          paddingBottom: "6px",
          borderBottom: "1px solid rgba(192, 176, 142, 0.12)",
        }}>
          {label}
        </div>
      )}
      {payload.map((entry, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: i < payload.length - 1 ? "5px" : 0 }}>
          <div style={{ width: 8, height: 8, backgroundColor: entry.color, border: `1px solid ${entry.color}`, flexShrink: 0 }} />
          <span style={{ color: "rgba(192, 176, 142, 0.6)", fontSize: "9px", letterSpacing: "0.12em", textTransform: "uppercase" }}>
            {entry.name}
          </span>
          <span style={{ color: entry.color, fontSize: "10px", fontWeight: "bold", marginLeft: "auto", paddingLeft: "10px" }}>
            {typeof entry.value === "number" ? entry.value.toLocaleString() : String(entry.value)}
          </span>
        </div>
      ))}
    </div>
  );
}

function PieTooltip({ active, payload }: {
  active?: boolean;
  payload?: { name: string; value: unknown; payload: { fill: string } }[];
}) {
  if (!active || !payload?.length) return null;
  const entry = payload[0];
  const color = entry.payload.fill;
  return (
    <div style={TOOLTIP_WRAPPER}>
      <div style={{ color: "#c0b08e", fontSize: "9px", letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: "bold", marginBottom: "6px" }}>
        {entry.name}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <div style={{ width: 8, height: 8, backgroundColor: color, border: `1px solid ${color}`, flexShrink: 0 }} />
        <span style={{ color, fontSize: "11px", fontWeight: "bold" }}>
          {typeof entry.value === "number" ? entry.value.toLocaleString() : String(entry.value)}
        </span>
      </div>
    </div>
  );
}

function fmtAxis(v: unknown): string {
  if (typeof v === "number") {
    if (v >= 1000000) return `${(v / 1000000).toFixed(1)}M`;
    if (v >= 10000) return `${(v / 1000).toFixed(0)}K`;
    if (v >= 1000) return `${(v / 1000).toFixed(1)}K`;
    return v.toLocaleString();
  }
  const s = String(v);
  // For long strings, grab the first word or first 8 chars
  if (s.length > 9) {
    const first = s.split(" ")[0];
    return first.length <= 9 ? first : first.slice(0, 8) + "…";
  }
  return s;
}


export const ChartPanel = () => {
  const { state } = useQueryContext();
  const data = state.results;

  const [chartType, setChartType] = useState<ChartType>("bar");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [xKey, setXKey] = useState("");
  const [yKey, setYKey] = useState("");

  // Reset axis overrides when data source changes
  const dataFingerprint = data.length > 0 ? Object.keys(data[0]).join(",") : "";
  useEffect(() => { setXKey(""); setYKey(""); }, [dataFingerprint]);
  // Auto-switch to a compatible chart type when data changes
  useEffect(() => {
    if (data.length === 0) return;
    const nNum = keys.filter((k) => typeof data[0][k] === "number").length;
    const nStr = keys.filter((k) => typeof data[0][k] === "string").length;
    const ok = {
      bar: nNum >= 1, hbar: nNum >= 1,
      area: nNum >= 1 && data.length >= 3,
      pie: nNum >= 1 && nStr >= 1,
      scatter: nNum >= 2 && data.length >= 5,
    };
    if (!ok[chartType]) setChartType(ok.bar ? "bar" : ok.area ? "area" : "pie");
  }, [dataFingerprint]); // eslint-disable-line react-hooks/exhaustive-deps

  const keys = useMemo(() => (data.length > 0 ? Object.keys(data[0]) : []), [data]);
  const numericKeys = useMemo(
    () => keys.filter((k) => data.length > 0 && typeof data[0][k] === "number"),
    [keys, data]
  );
  const stringKeys = useMemo(
    () => keys.filter((k) => data.length > 0 && typeof data[0][k] === "string"),
    [keys, data]
  );

  // Pick x-axis: prefer the string key with the most unique values (highest cardinality)
  const preferredXKey = useMemo(() => {
    const candidates = stringKeys.filter((k) => !["id", "uuid"].includes(k.toLowerCase()));
    if (candidates.length === 0) return stringKeys[0] ?? keys[0] ?? "name";
    return candidates.reduce((best, k) => {
      const uBest = new Set(data.map((r) => r[best])).size;
      const uK = new Set(data.map((r) => r[k])).size;
      return uK > uBest ? k : best;
    }, candidates[0]);
  }, [stringKeys, keys, data]);

  const preferredYKey = numericKeys.find((k) => !["id", "rank", "index"].includes(k.toLowerCase())) ?? numericKeys[0] ?? keys[1] ?? "value";
  const effectiveXKey = xKey || preferredXKey;
  const effectiveYKey = yKey || preferredYKey;

  // Auto-aggregate rows that share the same x-axis value
  const chartData = useMemo(() => {
    if (data.length === 0) return data;
    const xVals = data.map((r) => r[effectiveXKey]);
    if (new Set(xVals).size === xVals.length) return data; // all unique, no need
    const grouped = new Map<unknown, Record<string, unknown>>();
    for (const row of data) {
      const key = row[effectiveXKey];
      if (!grouped.has(key)) grouped.set(key, { [effectiveXKey]: key });
      const agg = grouped.get(key)!;
      for (const k of numericKeys) {
        agg[k] = ((agg[k] as number) || 0) + ((row[k] as number) || 0);
      }
    }
    return Array.from(grouped.values());
  }, [data, effectiveXKey, numericKeys]);

  // Gate which chart types are valid for this data
  const compatible: Record<ChartType, boolean> = {
    bar:     numericKeys.length >= 1,
    hbar:    numericKeys.length >= 1,
    area:    numericKeys.length >= 1 && data.length >= 3,
    pie:     numericKeys.length >= 1 && stringKeys.length >= 1,
    scatter: numericKeys.length >= 2 && data.length >= 5,
  };

  const margin = { top: 15, right: 25, left: 5, bottom: 5 };

  const xAxisProps = {
    dataKey: effectiveXKey,
    stroke: "transparent",
    tick: { ...TICK, angle: -35, textAnchor: "end" as const },
    tickLine: { stroke: C.axisLine, strokeWidth: 1 },
    axisLine: { stroke: C.axisLine, strokeWidth: 1 },
    tickFormatter: fmtAxis,
    tickMargin: 6,
    height: 48,
  };

  const yAxisProps = {
    stroke: "transparent",
    tick: TICK,
    tickLine: { stroke: C.axisLine, strokeWidth: 1 },
    axisLine: { stroke: C.axisLine, strokeWidth: 1 },
    tickFormatter: fmtAxis,
    tickMargin: 8,
    width: 55,
    tickCount: 6,
  };

  const renderChart = () => {
    if (data.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center h-full gap-2 opacity-65">
          <span className="text-2xl">◇</span>
          <span className="text-[9px] tracking-wider uppercase">No data</span>
        </div>
      );
    }

    const grid = <CartesianGrid strokeDasharray="3 3" stroke={C.grid} vertical={false} />;
    const tip = <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(192, 176, 142, 0.04)" }} />;

    const legendFormatter = (v: string) => (
      <span style={{ color: "rgba(192, 176, 142, 0.7)", fontSize: "9px", fontFamily: "Space Mono, monospace", letterSpacing: "0.1em", textTransform: "uppercase" as const }}>{v}</span>
    );

    switch (chartType) {
      case "bar":
        return (
          <BarChart data={chartData} margin={margin}>
            {grid}
            <XAxis {...xAxisProps} />
            <YAxis {...yAxisProps} />
            {tip}
            {numericKeys.map((key, i) => {
              const color = LINE_COLORS[i % LINE_COLORS.length];
              return (
                <Bar
                  key={key}
                  dataKey={key}
                  fill={color}
                  fillOpacity={0.15}
                  stroke={color}
                  strokeOpacity={0.6}
                  strokeWidth={1}
                  radius={[2, 2, 0, 0]}
                  maxBarSize={32}
                />
              );
            })}
            {numericKeys.length > 1 && (
              <Legend iconType="square" iconSize={8} formatter={legendFormatter} />
            )}
          </BarChart>
        );

      case "hbar": {
        const hMargin = { top: 10, right: 25, left: 0, bottom: 10 };
        return (
          <BarChart data={chartData} layout="vertical" margin={hMargin}>
            <CartesianGrid strokeDasharray="3 3" stroke={C.grid} horizontal={false} />
            <XAxis
              type="number"
              stroke="transparent"
              tick={TICK}
              tickLine={{ stroke: C.axisLine, strokeWidth: 1 }}
              axisLine={{ stroke: C.axisLine, strokeWidth: 1 }}
              tickFormatter={fmtAxis}
              tickMargin={6}
            />
            <YAxis
              type="category"
              dataKey={effectiveXKey}
              stroke="transparent"
              tick={{ ...TICK, textAnchor: "end" }}
              tickLine={false}
              axisLine={false}
              tickFormatter={fmtAxis}
              width={72}
            />
            {tip}
            {numericKeys.map((key, i) => {
              const color = LINE_COLORS[i % LINE_COLORS.length];
              return (
                <Bar
                  key={key}
                  dataKey={key}
                  fill={color}
                  fillOpacity={0.15}
                  stroke={color}
                  strokeOpacity={0.6}
                  strokeWidth={1}
                  radius={[0, 2, 2, 0]}
                  maxBarSize={22}
                />
              );
            })}
            {numericKeys.length > 1 && (
              <Legend iconType="square" iconSize={8} formatter={legendFormatter} />
            )}
          </BarChart>
        );
      }

      case "area":
        return (
          <AreaChart data={chartData} margin={margin}>
            {grid}
            <XAxis {...xAxisProps} />
            <YAxis {...yAxisProps} />
            {tip}
            {numericKeys.map((key, i) => {
              const color = LINE_COLORS[i % LINE_COLORS.length];
              return (
                <Area
                  key={key}
                  type="monotone"
                  dataKey={key}
                  stroke={color}
                  strokeWidth={1.5}
                  strokeOpacity={0.7}
                  fill={color}
                  fillOpacity={0.12}
                />
              );
            })}
            <Legend iconType="square" iconSize={8} formatter={legendFormatter} />
          </AreaChart>
        );

      case "pie": {
        return (
          <PieChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
            <Pie
              data={data}
              dataKey={effectiveYKey}
              nameKey={effectiveXKey}
              cx="50%"
              cy="45%"
              innerRadius="55%"
              outerRadius="80%"
              paddingAngle={3}
              stroke="transparent"
              strokeWidth={0}
            >
              {data.map((_, index) => {
                const color = PIE_COLORS[index % PIE_COLORS.length];
                return (
                  <Cell
                    key={`cell-${index}`}
                    fill={color}
                    fillOpacity={0.18}
                    stroke={color}
                    strokeWidth={1.5}
                    strokeOpacity={0.65}
                  />
                );
              })}
            </Pie>
            <Tooltip content={<PieTooltip />} />
            <Legend iconType="square" iconSize={8} formatter={legendFormatter} />
          </PieChart>
        );
      }

      case "scatter":
        return (
          <ScatterChart margin={margin}>
            <CartesianGrid strokeDasharray="3 3" stroke={C.grid} />
            <XAxis
              dataKey={effectiveYKey}
              name={effectiveYKey}
              stroke="transparent"
              tick={TICK}
              tickLine={{ stroke: C.axisLine }}
              axisLine={{ stroke: C.axisLine }}
              tickFormatter={fmtAxis}
              tickMargin={10}
              type="number"
            />
            <YAxis
              dataKey={numericKeys.find((k) => k !== effectiveYKey) || effectiveYKey}
              name={numericKeys.find((k) => k !== effectiveYKey) || effectiveYKey}
              stroke="transparent"
              tick={TICK}
              tickLine={{ stroke: C.axisLine }}
              axisLine={{ stroke: C.axisLine }}
              tickFormatter={fmtAxis}
              tickMargin={8}
              width={55}
              type="number"
            />
            <Tooltip content={<CustomTooltip />} cursor={{ strokeDasharray: "3 3", stroke: C.tick }} />
            <Scatter
              data={data}
              fill={C.primary}
              shape={(props: any) => {
                const { cx, cy } = props as { cx: number; cy: number };
                return <circle cx={cx} cy={cy} r={5} fill={C.primary} fillOpacity={0.65} stroke={C.primary} strokeWidth={1.5} />;
              }}
            />
          </ScatterChart>
        );
    }
  };

  const chartHeight = isFullscreen ? "100%" : "100%";

  const inner = (
    <div className={`flex flex-col h-full`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <LabelTechnical className="m-0!">Visualization</LabelTechnical>
        <button
          onClick={() => setIsFullscreen(!isFullscreen)}
          className="view-btn !px-2 !py-1 text-[10px]"
        >
          {isFullscreen ? "✕ CLOSE" : "⤢ EXPAND"}
        </button>
      </div>

      {/* Type selector */}
      <div className="flex items-center gap-1 mb-4">
        {CHART_TYPES.filter(({ type }) => compatible[type]).map(({ type, label }) => (
          <button
            key={type}
            onClick={() => setChartType(type)}
            className={`chart-type-btn ${chartType === type ? "active" : ""}`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Axis selectors (not for pie) */}
      {data.length > 0 && chartType !== "pie" && (
        <div className="flex items-center gap-5 mb-4 flex-wrap">
          {/* X axis */}
          <div className="flex items-center gap-2">
            <span className="text-[8px] tracking-[0.28em] text-starlight/40 uppercase font-bold shrink-0">
              X·AXIS
            </span>
            <div className="flex">
              {keys.map((k) => (
                <button
                  key={k}
                  onClick={() => setXKey(k === xKey ? "" : k)}
                  className={`px-2.5 py-1 text-[9px] tracking-[0.1em] uppercase font-mono border-y border-r first:border-l cursor-pointer transition-all duration-150 ${
                    effectiveXKey === k
                      ? "border-nebula-teal/50 text-nebula-teal bg-nebula-teal/10"
                      : "border-faint-line text-starlight/40 hover:text-starlight/75 hover:border-starlight/30 bg-transparent"
                  }`}>
                  {k}
                </button>
              ))}
            </div>
          </div>
          {/* Y axis */}
          <div className="flex items-center gap-2">
            <span className="text-[8px] tracking-[0.28em] text-starlight/40 uppercase font-bold shrink-0">
              Y·AXIS
            </span>
            <div className="flex">
              {numericKeys.map((k) => (
                <button
                  key={k}
                  onClick={() => setYKey(k === yKey ? "" : k)}
                  className={`px-2.5 py-1 text-[9px] tracking-[0.1em] uppercase font-mono border-y border-r first:border-l cursor-pointer transition-all duration-150 ${
                    effectiveYKey === k
                      ? "border-mars-glow/50 text-mars-glow bg-mars-glow/10"
                      : "border-faint-line text-starlight/40 hover:text-starlight/75 hover:border-starlight/30 bg-transparent"
                  }`}>
                  {k}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Chart */}
      <div className="flex-1 min-h-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={chartType}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="h-full"
          >
            <ResponsiveContainer width="100%" height={chartHeight}>
              {renderChart()}
            </ResponsiveContainer>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );

  return (
    <>
      {!isFullscreen && <div className="chart-panel h-full">{inner}</div>}
      <AnimatePresence>
        {isFullscreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-void/95 backdrop-blur-md p-10 flex flex-col"
            onClick={(e) => { if (e.target === e.currentTarget) setIsFullscreen(false); }}
          >
            {inner}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
