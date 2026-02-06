import { useState } from "react";
import { LabelTechnical } from "@/components";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type ChartType = "bar" | "line" | "area" | "pie";

interface ChartPanelProps {
  data: Record<string, unknown>[];
  xKey?: string;
  yKey?: string;
}

const CHART_COLORS = {
  primary: "#3eb489",
  secondary: "#e06c2d",
  tertiary: "#c0b08e",
  grid: "rgba(192, 176, 142, 0.1)",
  axis: "rgba(192, 176, 142, 0.5)",
};

const PIE_COLORS = ["#3eb489", "#e06c2d", "#c0b08e", "#5a7d6f", "#d4a574"];

export const ChartPanel = ({ data, xKey, yKey }: ChartPanelProps) => {
  const [chartType, setChartType] = useState<ChartType>("bar");

  const keys = data.length > 0 ? Object.keys(data[0]) : [];
  const effectiveXKey = xKey || keys[0] || "name";
  const effectiveYKey =
    yKey ||
    keys.find((k) => typeof data[0]?.[k] === "number") ||
    keys[1] ||
    "value";

  const chartTypes: { type: ChartType; label: string }[] = [
    { type: "bar", label: "BAR" },
    { type: "line", label: "LINE" },
    { type: "area", label: "AREA" },
    { type: "pie", label: "PIE" },
  ];

  const renderChart = () => {
    if (data.length === 0) {
      return (
        <div className="chart-empty">
          <span className="empty-icon">◇</span>
          <span className="empty-text">No data to visualize</span>
        </div>
      );
    }

    const commonProps = {
      data,
      margin: { top: 20, right: 30, left: 20, bottom: 20 },
    };

    switch (chartType) {
      case "bar":
        return (
          <BarChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} />
            <XAxis
              dataKey={effectiveXKey}
              stroke={CHART_COLORS.axis}
              tick={{ fill: CHART_COLORS.axis }}
            />
            <YAxis
              stroke={CHART_COLORS.axis}
              tick={{ fill: CHART_COLORS.axis }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#08090b",
                border: "1px solid rgba(192, 176, 142, 0.3)",
                borderRadius: "4px",
                color: "#c0b08e",
              }}
            />
            <Bar
              dataKey={effectiveYKey}
              fill={CHART_COLORS.primary}
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        );

      case "line":
        return (
          <LineChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} />
            <XAxis
              dataKey={effectiveXKey}
              stroke={CHART_COLORS.axis}
              tick={{ fill: CHART_COLORS.axis }}
            />
            <YAxis
              stroke={CHART_COLORS.axis}
              tick={{ fill: CHART_COLORS.axis }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#08090b",
                border: "1px solid rgba(192, 176, 142, 0.3)",
                borderRadius: "4px",
                color: "#c0b08e",
              }}
            />
            <Line
              type="monotone"
              dataKey={effectiveYKey}
              stroke={CHART_COLORS.primary}
              strokeWidth={2}
              dot={{ fill: CHART_COLORS.primary, strokeWidth: 0 }}
              activeDot={{ fill: CHART_COLORS.secondary, strokeWidth: 0, r: 6 }}
            />
          </LineChart>
        );

      case "area":
        return (
          <AreaChart {...commonProps}>
            <defs>
              <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor={CHART_COLORS.primary}
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor={CHART_COLORS.primary}
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} />
            <XAxis
              dataKey={effectiveXKey}
              stroke={CHART_COLORS.axis}
              tick={{ fill: CHART_COLORS.axis }}
            />
            <YAxis
              stroke={CHART_COLORS.axis}
              tick={{ fill: CHART_COLORS.axis }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#08090b",
                border: "1px solid rgba(192, 176, 142, 0.3)",
                borderRadius: "4px",
                color: "#c0b08e",
              }}
            />
            <Area
              type="monotone"
              dataKey={effectiveYKey}
              stroke={CHART_COLORS.primary}
              fillOpacity={1}
              fill="url(#areaGradient)"
            />
          </AreaChart>
        );

      case "pie":
        return (
          <PieChart>
            <Pie
              data={data}
              dataKey={effectiveYKey}
              nameKey={effectiveXKey}
              cx="50%"
              cy="50%"
              outerRadius={80}
              label={(entry) => entry[effectiveXKey]}
              labelLine={{ stroke: CHART_COLORS.axis }}>
              {data.map((_, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={PIE_COLORS[index % PIE_COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: "#08090b",
                border: "1px solid rgba(192, 176, 142, 0.3)",
                borderRadius: "4px",
                color: "#c0b08e",
              }}
            />
          </PieChart>
        );
    }
  };

  return (
    <div className="chart-panel">
      <div className="chart-header">
        <LabelTechnical className="m-0!">Visualization</LabelTechnical>

        <div className="chart-type-selector">
          {chartTypes.map(({ type, label }) => (
            <button
              key={type}
              onClick={() => setChartType(type)}
              className={`chart-type-btn ${chartType === type ? "active" : ""}`}>
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="chart-content">
        <ResponsiveContainer width="100%" height={300}>
          {renderChart()}
        </ResponsiveContainer>
      </div>
    </div>
  );
};
