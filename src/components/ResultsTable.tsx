import { useMemo } from "react";
import { LabelTechnical } from "@/components";

interface ResultsTableProps {
  data: Record<string, unknown>[];
  columns?: string[];
}

export const ResultsTable = ({ data, columns }: ResultsTableProps) => {
  const tableColumns = useMemo(() => {
    if (columns) return columns;
    if (data.length === 0) return [];
    return Object.keys(data[0]);
  }, [data, columns]);

  const formatCell = (value: unknown, colIndex: number): React.ReactNode => {
    if (value === null || value === undefined) {
      return <span className="text-starlight/30">NULL</span>;
    }

    const strValue = String(value);

    if (colIndex === 0 && /^[\d-]+$/.test(strValue)) {
      return <span className="text-mars-glow">{strValue}</span>;
    }

    if (/^\$?[\d,]+\.?\d*$/.test(strValue)) {
      return <span className="text-nebula-teal">{strValue}</span>;
    }

    return strValue;
  };

  if (data.length === 0) {
    return (
      <div className="results-empty">
        <span className="empty-icon">◇</span>
        <span className="empty-text">No results to display</span>
      </div>
    );
  }

  return (
    <div className="results-table-container">
      <div className="results-table-header">
        <LabelTechnical className="m-0!">
          Results // <span className="text-nebula-teal">{data.length}</span>{" "}
          Records
        </LabelTechnical>
      </div>

      <div className="results-table-wrapper">
        <table className="results-table">
          <thead>
            <tr>
              {tableColumns.map((col, i) => (
                <th
                  key={col}
                  className={i === tableColumns.length - 1 ? "text-right" : ""}>
                  {col.toUpperCase().replace(/_/g, " ")}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, rowIndex) => (
              <tr key={rowIndex} className="results-row">
                {tableColumns.map((col, colIndex) => (
                  <td
                    key={col}
                    className={
                      colIndex === tableColumns.length - 1 ? "text-right" : ""
                    }>
                    {formatCell(row[col], colIndex)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
