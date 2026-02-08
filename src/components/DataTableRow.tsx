import { useState, useMemo } from "react";

interface TableRow {
  id: string;
  name: string;
  sector: string;
  amount: string;
}

export const DataTableRow = ({ row }: { row: TableRow }) => {
  const [isHovered, setIsHovered] = useState(false);

  const cells = useMemo(
    () => [row.id, row.name, row.sector, row.amount],
    [row],
  );

  return (
    <tr
      className="cursor-crosshair"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}>
      {cells.map((cell, i) => {
        const isId = i === 0;
        const isAmount = i === cells.length - 1;
        return (
          <td
            key={i}
            className={`
              py-4 border-b border-faint-line tracking-[0.05em] transition-all duration-200
              ${isAmount ? "text-right" : ""}
              ${isHovered ? "text-mars-glow text-glow-mars" : ""}
            `}>
            {isId ? (
              <span className="text-mars-glow">{cell}</span>
            ) : isAmount ? (
              <span className="text-nebula-teal">{cell}</span>
            ) : (
              cell
            )}
          </td>
        );
      })}
    </tr>
  );
};
