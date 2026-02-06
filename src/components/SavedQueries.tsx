import { LabelTechnical } from "./LabelTechnical";

const MOCK_SAVED_QUERIES = [
  { id: 1, name: "Top Customers by Region", date: "2024-02-08" },
  { id: 2, name: "Monthly Revenue Trend", date: "2024-02-07" },
  { id: 3, name: "Product Performance", date: "2024-02-05" },
];

export const SavedQueries = () => {
  return (
    <div className="saved-queries p-6 border border-faint-line bg-void/30 backdrop-blur-sm">
      <LabelTechnical>Saved Queries</LabelTechnical>

      <div className="space-y-2">
        {MOCK_SAVED_QUERIES.map((query) => (
          <div
            key={query.id}
            className="query-item p-3 border border-starlight/20 hover:border-nebula-teal/50 transition-colors cursor-pointer group">
            <div className="flex justify-between items-center">
              <span className="text-starlight font-mono text-sm group-hover:text-nebula-teal transition-colors">
                {query.name}
              </span>
              <span className="text-starlight/40 text-xs">{query.date}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
