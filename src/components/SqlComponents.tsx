export const SqlKeyword = ({ children }: { children: React.ReactNode }) => (
  <span className="text-white font-bold opacity-80">{children} </span>
);

export const SqlFunction = ({ children }: { children: React.ReactNode }) => (
  <span className="text-starlight">{children}</span>
);

export const BlinkingCursor = () => (
  <span className="inline-block w-2.5 h-[1.2em] bg-mars-glow align-text-bottom animate-blink" />
);

export const GeneratedSqlDisplay = () => (
  <div className="sql-output">
    <SqlKeyword>SELECT</SqlKeyword>
    customer_name, region, <SqlKeyword>SUM</SqlKeyword>(amount){" "}
    <SqlKeyword>as</SqlKeyword>total_spend{"\n"}
    <SqlKeyword>FROM</SqlKeyword>transactions{"\n"}
    <SqlKeyword>WHERE</SqlKeyword>date &gt; <SqlFunction>DATE_SUB</SqlFunction>
    (CURRENT_DATE, INTERVAL <span className="text-nebula-teal">3</span> MONTH)
    {"\n"}
    <SqlKeyword>GROUP BY</SqlKeyword>region, customer_name{"\n"}
    <SqlKeyword>HAVING</SqlKeyword>total_spend &gt;{" "}
    <span className="text-nebula-teal">5000</span>;{"\n"}
    <BlinkingCursor />
  </div>
);
