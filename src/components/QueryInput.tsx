import { useState } from "react";
import { LabelTechnical } from "./LabelTechnical";

export const QueryInput = () => {
  const [query, setQuery] = useState("");

  return (
    <div className="query-input-container p-6 border border-faint-line bg-void/30 backdrop-blur-sm">
      <LabelTechnical>Natural Language Query</LabelTechnical>

      <textarea
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Describe what data you want to retrieve..."
        className="w-full h-32 bg-void/50 border border-starlight/20 rounded px-4 py-3 text-starlight font-mono text-sm focus:outline-none focus:border-nebula-teal/50 transition-colors resize-none"
      />

      <div className="mt-4 flex justify-between items-center">
        <span className="text-[10px] text-starlight/50 tracking-wider">
          PRESS ENTER TO EXECUTE
        </span>
        <button className="px-6 py-2 bg-nebula-teal text-void font-mono text-xs tracking-wider hover:bg-nebula-teal/80 transition-colors">
          PROCESS →
        </button>
      </div>
    </div>
  );
};
