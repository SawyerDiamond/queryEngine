import { useState, useMemo, useCallback, useEffect } from "react";
import { useQueryContext } from "../context/QueryContext";
import { LabelTechnical } from "./LabelTechnical";

type SortDir = "asc" | "desc" | null;

const PAGE_SIZE = 30;

export const ResultsTable = () => {
  const { state } = useQueryContext();
  const [sortCol, setSortCol] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<SortDir>(null);
  const [page, setPage] = useState(0);

  const data = state.results;

  useEffect(() => {
    setPage(0);
  }, [data]);

  const columns = useMemo(() => {
    if (data.length === 0) return [];
    return Object.keys(data[0]);
  }, [data]);

  const sortedData = useMemo(() => {
    if (!sortCol || !sortDir) return data;
    return [...data].sort((a, b) => {
      const aVal = a[sortCol];
      const bVal = b[sortCol];
      if (aVal === bVal) return 0;
      if (aVal === null || aVal === undefined) return 1;
      if (bVal === null || bVal === undefined) return -1;
      const cmp =
        typeof aVal === "number" && typeof bVal === "number"
          ? aVal - bVal
          : String(aVal).localeCompare(String(bVal));
      return sortDir === "desc" ? -cmp : cmp;
    });
  }, [data, sortCol, sortDir]);

  const totalPages = Math.max(1, Math.ceil(sortedData.length / PAGE_SIZE));
  const pagedData = sortedData.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  const handleSort = useCallback(
    (col: string) => {
      if (sortCol === col) {
        if (sortDir === "asc") {
          setSortDir("desc");
        } else {
          setSortCol(null);
          setSortDir(null);
        }
      } else {
        setSortCol(col);
        setSortDir("asc");
      }
      setPage(0);
    },
    [sortCol, sortDir]
  );

  const formatCell = (value: unknown, colIndex: number): React.ReactNode => {
    if (value === null || value === undefined) {
      return <span className="text-starlight/50">NULL</span>;
    }
    const strValue = String(value);
    if (colIndex === 0 && /^[\d-]+$/.test(strValue)) {
      return <span className="text-mars-glow">{strValue}</span>;
    }
    if (typeof value === "number") {
      return <span className="text-nebula-teal">{value.toLocaleString()}</span>;
    }
    return strValue;
  };

  const sortIndicator = (col: string) => {
    if (sortCol !== col)
      return <span className="text-starlight/35 ml-1">↕</span>;
    return (
      <span className="text-nebula-teal ml-1">
        {sortDir === "asc" ? "↑" : "↓"}
      </span>
    );
  };

  if (data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-2 opacity-40">
        <span className="text-2xl">◇</span>
        <span className="text-xs tracking-wider">NO RESULTS TO DISPLAY</span>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-4">
        <LabelTechnical className="m-0!">
          Results —{" "}
          <span className="text-nebula-teal">{data.length}</span> Records
          {state.executionTime !== null && (
            <span className="text-starlight/55 ml-2">
              · {state.executionTime}ms
            </span>
          )}
        </LabelTechnical>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-auto min-h-0">
        <table className="results-table">
          <thead>
            <tr>
              {columns.map((col) => (
                <th
                  key={col}
                  onClick={() => handleSort(col)}
                  className="cursor-pointer hover:text-starlight transition-colors select-none text-left"
                >
                  {col.toUpperCase().replace(/_/g, " ")}
                  {sortIndicator(col)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {pagedData.map((row, rowIndex) => (
              <tr key={rowIndex} className="results-row">
                {columns.map((col, colIndex) => (
                  <td
                    key={col}
                    className="text-left"
                  >
                    {formatCell(row[col], colIndex)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between pt-4 mt-4 border-t border-faint-line">
          <span className="text-[9px] tracking-wider text-starlight/55">
            {page * PAGE_SIZE + 1}–{Math.min((page + 1) * PAGE_SIZE, data.length)} of {data.length}
          </span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setPage(0)}
              disabled={page === 0}
              className="pagination-btn"
            >
              ⟨⟨
            </button>
            <button
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              disabled={page === 0}
              className="pagination-btn"
            >
              ⟨
            </button>
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                onClick={() => setPage(i)}
                className={`pagination-btn ${page === i ? "active" : ""}`}
              >
                {i + 1}
              </button>
            ))}
            <button
              onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
              disabled={page === totalPages - 1}
              className="pagination-btn"
            >
              ⟩
            </button>
            <button
              onClick={() => setPage(totalPages - 1)}
              disabled={page === totalPages - 1}
              className="pagination-btn"
            >
              ⟩⟩
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
