import { LabelTechnical } from "./LabelTechnical";

interface TableRow {
  id: string;
  name: string;
  sector: string;
  amount: string;
}

const parseAmount = (amount: string) =>
  parseFloat(amount.replace(/[^0-9.]/g, ""));

export const RevenueBarChart = ({ data }: { data: TableRow[] }) => {
  const maxVal = Math.max(...data.map((d) => parseAmount(d.amount)));

  return (
    <div className="chart-container group/chart">
      <LabelTechnical className="absolute top-2.5 left-2.5 m-0!">
        Visual // Revenue Distribution
      </LabelTechnical>

      <div className="flex items-end gap-1 w-full h-full pt-6 pb-0 px-0">
        {data.map((row) => {
          const val = parseAmount(row.amount);
          const pct = (val / maxVal) * 100;

          return (
            <div
              key={row.id}
              className="flex-1 flex flex-col justify-end h-full gap-2 group/bar cursor-crosshair">
              <div
                className="w-full bg-linear-to-t from-nebula-teal/50 to-nebula-teal/10 transition-all duration-500 relative group-hover/bar:from-nebula-teal group-hover/bar:to-nebula-teal/30"
                style={{ height: `${pct}%` }}>
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[9px] font-mono text-nebula-teal opacity-0 group-hover/bar:opacity-100 transition-opacity whitespace-nowrap bg-void/90 px-1.5 py-0.5 rounded border border-nebula-teal/20 z-10 pointer-events-none">
                  {row.amount}
                </div>
              </div>
              <div className="text-[8px] text-center text-starlight/30 font-mono tracking-wider opacity-50 group-hover/bar:opacity-100 transition-opacity">
                {row.id.split("-")[1]}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
