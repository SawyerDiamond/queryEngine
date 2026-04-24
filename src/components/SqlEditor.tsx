import { useState, useCallback } from "react";
import { useQueryContext } from "../context/QueryContext";
import { LabelTechnical } from "./LabelTechnical";

const KEYWORDS = [
  "SELECT", "FROM", "WHERE", "GROUP BY", "ORDER BY", "HAVING",
  "JOIN", "LEFT", "RIGHT", "INNER", "OUTER", "CROSS", "ON",
  "AND", "OR", "NOT", "IN", "BETWEEN", "LIKE", "IS", "NULL",
  "AS", "LIMIT", "OFFSET", "ASC", "DESC", "DISTINCT",
  "INSERT", "INTO", "VALUES", "UPDATE", "SET", "DELETE",
  "CREATE", "TABLE", "DROP", "ALTER", "INDEX",
  "UNION", "ALL", "EXISTS", "CASE", "WHEN", "THEN", "ELSE", "END",
];

const FUNCTIONS = [
  "COUNT", "SUM", "AVG", "MIN", "MAX",
  "COALESCE", "NULLIF", "CAST",
  "DATE_TRUNC", "DATE_SUB", "NOW", "CURRENT_DATE",
  "UPPER", "LOWER", "TRIM", "LENGTH", "SUBSTRING",
  "ROW_NUMBER", "RANK", "DENSE_RANK", "OVER", "PARTITION BY",
];

interface Token {
  type: "keyword" | "function" | "number" | "string" | "comment" | "operator" | "identifier" | "text";
  value: string;
}

function tokenize(sql: string): Token[] {
  const tokens: Token[] = [];
  let remaining = sql;

  while (remaining.length > 0) {
    // Comments
    if (remaining.startsWith("--")) {
      const end = remaining.indexOf("\n");
      const comment = end === -1 ? remaining : remaining.slice(0, end);
      tokens.push({ type: "comment", value: comment });
      remaining = remaining.slice(comment.length);
      continue;
    }

    // String literals
    if (remaining[0] === "'") {
      const end = remaining.indexOf("'", 1);
      const str = end === -1 ? remaining : remaining.slice(0, end + 1);
      tokens.push({ type: "string", value: str });
      remaining = remaining.slice(str.length);
      continue;
    }

    // Operators
    if (/^(>=|<=|!=|<>|=|>|<|\+|-|\*|\/)/.test(remaining)) {
      const match = remaining.match(/^(>=|<=|!=|<>|=|>|<|\+|-|\*|\/)/);
      if (match) {
        tokens.push({ type: "operator", value: match[0] });
        remaining = remaining.slice(match[0].length);
        continue;
      }
    }

    // Keywords & functions (multi-word first)
    let matched = false;
    const allTerms = [...KEYWORDS, ...FUNCTIONS].sort((a, b) => b.length - a.length);
    for (const term of allTerms) {
      const regex = new RegExp(`^(${term.replace(/\s+/g, "\\s+")})\\b`, "i");
      const match = remaining.match(regex);
      if (match) {
        const isFn = FUNCTIONS.some((f) => f.toUpperCase() === term.toUpperCase());
        tokens.push({ type: isFn ? "function" : "keyword", value: match[1] });
        remaining = remaining.slice(match[1].length);
        matched = true;
        break;
      }
    }
    if (matched) continue;

    // Numbers
    const numMatch = remaining.match(/^(\d+(?:\.\d+)?)/);
    if (numMatch) {
      tokens.push({ type: "number", value: numMatch[1] });
      remaining = remaining.slice(numMatch[1].length);
      continue;
    }

    // Identifiers (after a dot or following certain keywords)
    const identMatch = remaining.match(/^([a-zA-Z_]\w*)/);
    if (identMatch) {
      tokens.push({ type: "identifier", value: identMatch[1] });
      remaining = remaining.slice(identMatch[1].length);
      continue;
    }

    // Everything else (whitespace, punctuation)
    tokens.push({ type: "text", value: remaining[0] });
    remaining = remaining.slice(1);
  }

  return tokens;
}

const TOKEN_STYLES: Record<Token["type"], string> = {
  keyword: "text-white/80 font-bold",
  function: "text-starlight",
  number: "text-nebula-teal",
  string: "text-starlight/70",
  comment: "text-starlight/60 italic",
  operator: "text-nebula-teal/70",
  identifier: "text-mars-glow/80",
  text: "",
};

function HighlightedSql({ sql }: { sql: string }) {
  const tokens = tokenize(sql);
  return (
    <>
      {tokens.map((token, i) => {
        const style = TOKEN_STYLES[token.type];
        if (!style) return <span key={i}>{token.value}</span>;
        return (
          <span key={i} className={style}>
            {token.value}
          </span>
        );
      })}
    </>
  );
}

export const SqlEditor = () => {
  const { state } = useQueryContext();
  const [copied, setCopied] = useState(false);

  const sql = state.generatedSQL || "SELECT customer,\n       region,\n       SUM(amount) AS total_spend,\n       COUNT(*) AS order_count\nFROM orders\nGROUP BY customer, region\nHAVING SUM(amount) > 5000\nORDER BY total_spend DESC\nLIMIT 25;";

  const lines = sql.split("\n");

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(sql);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [sql]);

  return (
    <div className="sql-display flex flex-col h-full">
      <LabelTechnical className="mb-4!">Generated SQL</LabelTechnical>

      <div className="sql-code flex-1">
        <div className="flex" style={{ lineHeight: "22px" }}>
          {/* Line numbers — same line-height as code so they stay in sync */}
          <div className="select-none pr-4 border-r border-faint-line mr-4 text-right shrink-0" style={{ minWidth: "28px" }}>
            {lines.map((_, i) => (
              <div key={i} className="text-[9px] text-starlight/55 font-mono" style={{ lineHeight: "22px" }}>
                {i + 1}
              </div>
            ))}
          </div>

          {/* Code */}
          <pre className="m-0 whitespace-pre-wrap flex-1 text-[11px]" style={{ lineHeight: "22px" }}>
            <HighlightedSql sql={sql} />
            <span className="sql-cursor" />
          </pre>
        </div>
      </div>

      {/* Stats */}
      {state.executionTime !== null && (
        <div className="sql-actions">
          <div className="stat-item">
            <span className="stat-label">EXECUTION TIME</span>
            <span className="stat-value text-nebula-teal">{state.executionTime}ms</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">ROWS RETURNED</span>
            <span className="stat-value">{state.rowCount}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">TABLES SCANNED</span>
            <span className="stat-value">2</span>
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-2 mt-4 pt-4 border-t border-faint-line">
        <button onClick={handleCopy} className="view-btn flex-1">
          {copied ? "✓ COPIED" : "COPY SQL"}
        </button>
        <button className="view-btn flex-1">FORMAT</button>
      </div>
    </div>
  );
};
