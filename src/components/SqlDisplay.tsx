import { LabelTechnical } from "@/components";

interface SqlDisplayProps {
  sql: string;
}

const SqlKeyword = ({ children }: { children: React.ReactNode }) => (
  <span className="sql-keyword">{children} </span>
);

const SqlFunction = ({ children }: { children: React.ReactNode }) => (
  <span className="sql-function">{children}</span>
);

const SqlNumber = ({ children }: { children: React.ReactNode }) => (
  <span className="sql-number">{children}</span>
);

const highlightSql = (sql: string): React.ReactNode[] => {
  const keywords = [
    "SELECT",
    "FROM",
    "WHERE",
    "GROUP BY",
    "ORDER BY",
    "HAVING",
    "JOIN",
    "LEFT",
    "RIGHT",
    "INNER",
    "ON",
    "AND",
    "OR",
    "AS",
    "LIMIT",
    "OFFSET",
    "ASC",
    "DESC",
    "DISTINCT",
    "COUNT",
    "SUM",
    "AVG",
    "MIN",
    "MAX",
  ];

  const parts: React.ReactNode[] = [];
  let remaining = sql;
  let key = 0;

  while (remaining.length > 0) {
    let matched = false;

    for (const kw of keywords) {
      const regex = new RegExp(`^(${kw})\\b`, "i");
      const match = remaining.match(regex);
      if (match) {
        if (["COUNT", "SUM", "AVG", "MIN", "MAX"].includes(kw)) {
          parts.push(<SqlFunction key={key++}>{match[1]}</SqlFunction>);
        } else {
          parts.push(<SqlKeyword key={key++}>{match[1]}</SqlKeyword>);
        }
        remaining = remaining.slice(match[1].length);
        matched = true;
        break;
      }
    }

    if (!matched) {
      const numMatch = remaining.match(/^(\d+(?:\.\d+)?)/);
      if (numMatch) {
        parts.push(<SqlNumber key={key++}>{numMatch[1]}</SqlNumber>);
        remaining = remaining.slice(numMatch[1].length);
        matched = true;
      }
    }

    if (!matched) {
      parts.push(remaining[0]);
      remaining = remaining.slice(1);
    }
  }

  return parts;
};

export const SqlDisplay = ({ sql }: SqlDisplayProps) => {
  return (
    <div className="sql-display">
      <LabelTechnical className="mb-4!">Generated SQL</LabelTechnical>

      <div className="sql-code">
        <pre>{highlightSql(sql)}</pre>
        <span className="sql-cursor" />
      </div>
    </div>
  );
};
