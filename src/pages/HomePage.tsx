import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Dithering } from "@paper-design/shaders-react";
import {
  LabelTechnical,
  CornerBracket,
  DataTableRow,
  GeneratedSqlDisplay,
  RevenueBarChart,
  PromptCycler,
} from "../components";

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

export const HomePage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"table" | "sql">("table");

  const handleProcess = useCallback(() => {
    navigate("/dashboard");
  }, [navigate]);

  return (
    <main className="home-page">
      <section className="input-panel">
        <div className="absolute inset-0 z-0 opacity-50">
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
        </div>
        <div className="input-content">
          <LabelTechnical>Input</LabelTechnical>

          <PromptCycler />

          <div className="action-bar">
            <button
              onClick={handleProcess}
              className="px-8 py-4 font-mono text-[11px] tracking-[0.2em] uppercase cursor-pointer bg-starlight text-void border border-starlight  transition-all duration-300 hover:shadow-[0_0_20px_rgba(192,176,142,0.3)]">
              Sign In ↵
            </button>
            <span className="text-[10px] tracking-[0.2em] text-starlight opacity-80 font-bold">
              [ENTER TO EXECUTE]
            </span>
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
          {activeTab === "table" ? (
            <>
              <div className="results-header">
                <LabelTechnical className="m-0!">
                  Data Sample // <span className="text-nebula-teal">5</span>{" "}
                  Records Found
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
                            ? "!text-right pr-0"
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
            </>
          ) : (
            <div className="p-4">
              <LabelTechnical className="mb-6!">
                Generated Syntax
              </LabelTechnical>
              <GeneratedSqlDisplay />
            </div>
          )}
        </div>

        <RevenueBarChart data={MOCK_TABLE_DATA} />
      </section>
    </main>
  );
};
