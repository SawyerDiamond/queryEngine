import { LabelTechnical } from "./LabelTechnical";

const MOCK_SCHEMA = [
  { table: "customers", columns: ["id", "name", "email", "region"] },
  { table: "orders", columns: ["id", "customer_id", "amount", "date"] },
  { table: "products", columns: ["id", "name", "price", "category"] },
];

export const SchemaExplorer = () => {
  return (
    <div className="schema-explorer p-6 border border-faint-line bg-void/30 backdrop-blur-sm">
      <LabelTechnical>Database Schema</LabelTechnical>

      <div className="space-y-4">
        {MOCK_SCHEMA.map((table) => (
          <div key={table.table} className="schema-table">
            <div className="text-mars-glow font-mono text-sm mb-2 tracking-wider">
              {table.table.toUpperCase()}
            </div>
            <div className="pl-4 space-y-1">
              {table.columns.map((col) => (
                <div
                  key={col}
                  className="text-starlight/70 font-mono text-xs hover:text-nebula-teal transition-colors cursor-pointer">
                  • {col}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
