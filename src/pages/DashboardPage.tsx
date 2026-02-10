import {
  FileUpload,
  QueryInput,
  SchemaExplorer,
  ResultsTable,
  SqlDisplay,
  SavedQueries,
  ChartPanel,
} from "../components";

export const DashboardPage = () => {
  const mockData = [
    { id: "001", customer: "Acme Corp", region: "North", amount: 12450 },
    { id: "002", customer: "TechStart", region: "West", amount: 9230 },
    { id: "003", customer: "GlobalTrade", region: "East", amount: 8100 },
  ];

  return (
    <div className="dashboard-page min-h-screen bg-void text-starlight p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <QueryInput />
          </div>
          <div>
            <FileUpload />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1">
            <SchemaExplorer />
          </div>
          <div className="lg:col-span-3 space-y-6">
            <ResultsTable data={mockData} />
            <SqlDisplay sql="SELECT * FROM customers WHERE region = 'North' ORDER BY amount DESC;" />
            <ChartPanel data={mockData} xKey="customer" yKey="amount" />
          </div>
        </div>

        <SavedQueries />
      </div>
    </div>
  );
};
