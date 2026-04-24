import {
  createContext,
  useContext,
  useReducer,
  type ReactNode,
  type Dispatch,
} from "react";

export interface SchemaColumn {
  name: string;
  type: "INTEGER" | "TEXT" | "REAL" | "BOOLEAN" | "TIMESTAMP" | "UUID";
  isPrimaryKey: boolean;
  isForeignKey: boolean;
  nullable: boolean;
  sampleValues?: string[];
}

export interface SchemaTable {
  name: string;
  rowCount: number;
  columns: SchemaColumn[];
}

export interface HistoryEntry {
  id: string;
  naturalLanguage: string;
  sql: string;
  results: Record<string, unknown>[];
  timestamp: Date;
  executionTime: number;
  rowCount: number;
  tags: string[];
  starred: boolean;
  parentId: string | null;
}

export interface SavedQuery {
  id: string;
  name: string;
  naturalLanguage: string;
  sql: string;
  createdAt: Date;
}

export interface QueryState {
  naturalLanguageQuery: string;
  generatedSQL: string;
  isGenerating: boolean;
  results: Record<string, unknown>[];
  columns: string[];
  isExecuting: boolean;
  executionTime: number | null;
  rowCount: number | null;
  schema: SchemaTable[];
  activeTable: string | null;
  queryHistory: HistoryEntry[];
  savedQueries: SavedQuery[];
  activeView: "table" | "chart" | "sql";
  activePanel: "sql" | "ai-assistant" | "insights";
  commandPaletteOpen: boolean;
  historyOpen: boolean;
  onboardingComplete: boolean;
  settingsOpen: boolean;
}

export type QueryAction =
  | { type: "SET_NL_QUERY"; payload: string }
  | { type: "SET_SQL"; payload: string }
  | { type: "SET_GENERATING"; payload: boolean }
  | { type: "SET_EXECUTING"; payload: boolean }
  | {
      type: "SET_RESULTS";
      payload: {
        results: Record<string, unknown>[];
        executionTime: number;
      };
    }
  | { type: "SET_SCHEMA"; payload: SchemaTable[] }
  | { type: "SET_ACTIVE_TABLE"; payload: string | null }
  | { type: "SET_ACTIVE_VIEW"; payload: "table" | "chart" | "sql" }
  | { type: "SET_ACTIVE_PANEL"; payload: "sql" | "ai-assistant" | "insights" }
  | { type: "TOGGLE_COMMAND_PALETTE" }
  | { type: "SET_COMMAND_PALETTE"; payload: boolean }
  | { type: "TOGGLE_HISTORY" }
  | { type: "SET_HISTORY_OPEN"; payload: boolean }
  | { type: "SET_SETTINGS_OPEN"; payload: boolean }
  | { type: "SET_ONBOARDING_COMPLETE"; payload: boolean }
  | { type: "ADD_TO_HISTORY"; payload: HistoryEntry }
  | { type: "STAR_HISTORY"; payload: string }
  | { type: "TAG_HISTORY"; payload: { id: string; tag: string } }
  | { type: "SAVE_QUERY"; payload: SavedQuery }
  | { type: "DELETE_SAVED_QUERY"; payload: string }
  | {
      type: "RESTORE_QUERY";
      payload: {
        naturalLanguage: string;
        sql: string;
        results: Record<string, unknown>[];
      };
    }
  | { type: "CLEAR_RESULTS" };

const MOCK_SCHEMA: SchemaTable[] = [
  {
    name: "customers",
    rowCount: 14829,
    columns: [
      { name: "id", type: "UUID", isPrimaryKey: true, isForeignKey: false, nullable: false, sampleValues: ["c-001", "c-002", "c-003"] },
      { name: "name", type: "TEXT", isPrimaryKey: false, isForeignKey: false, nullable: false, sampleValues: ["Aether Dynamics", "Helios Mining"] },
      { name: "email", type: "TEXT", isPrimaryKey: false, isForeignKey: false, nullable: true, sampleValues: ["contact@aether.io", "info@helios.com"] },
      { name: "region", type: "TEXT", isPrimaryKey: false, isForeignKey: false, nullable: false, sampleValues: ["North", "West", "East"] },
      { name: "created_at", type: "TIMESTAMP", isPrimaryKey: false, isForeignKey: false, nullable: false },
    ],
  },
  {
    name: "orders",
    rowCount: 89421,
    columns: [
      { name: "id", type: "UUID", isPrimaryKey: true, isForeignKey: false, nullable: false, sampleValues: ["o-001", "o-002"] },
      { name: "customer_id", type: "UUID", isPrimaryKey: false, isForeignKey: true, nullable: false },
      { name: "amount", type: "REAL", isPrimaryKey: false, isForeignKey: false, nullable: false, sampleValues: ["12450.00", "9230.50"] },
      { name: "status", type: "TEXT", isPrimaryKey: false, isForeignKey: false, nullable: false, sampleValues: ["completed", "pending", "cancelled"] },
      { name: "created_at", type: "TIMESTAMP", isPrimaryKey: false, isForeignKey: false, nullable: false },
    ],
  },
  {
    name: "products",
    rowCount: 2341,
    columns: [
      { name: "id", type: "UUID", isPrimaryKey: true, isForeignKey: false, nullable: false },
      { name: "name", type: "TEXT", isPrimaryKey: false, isForeignKey: false, nullable: false, sampleValues: ["Neural Processor", "Quantum Drive"] },
      { name: "price", type: "REAL", isPrimaryKey: false, isForeignKey: false, nullable: false, sampleValues: ["299.99", "1249.00"] },
      { name: "category", type: "TEXT", isPrimaryKey: false, isForeignKey: false, nullable: false, sampleValues: ["hardware", "software", "services"] },
      { name: "in_stock", type: "BOOLEAN", isPrimaryKey: false, isForeignKey: false, nullable: false },
    ],
  },
  {
    name: "transactions",
    rowCount: 245103,
    columns: [
      { name: "id", type: "INTEGER", isPrimaryKey: true, isForeignKey: false, nullable: false },
      { name: "order_id", type: "UUID", isPrimaryKey: false, isForeignKey: true, nullable: false },
      { name: "amount", type: "REAL", isPrimaryKey: false, isForeignKey: false, nullable: false },
      { name: "type", type: "TEXT", isPrimaryKey: false, isForeignKey: false, nullable: false, sampleValues: ["credit", "debit", "refund"] },
      { name: "processed_at", type: "TIMESTAMP", isPrimaryKey: false, isForeignKey: false, nullable: false },
    ],
  },
];

// Curated mock data per table — each designed to chart well
export const MOCK_DATA_BY_TABLE: Record<string, Record<string, unknown>[]> = {
  orders: [
    { customer: "Aether Dynamics",      revenue: 124500, orders: 340, avg_order: 366 },
    { customer: "Helios Mining",        revenue:  92300, orders: 281, avg_order: 328 },
    { customer: "Terraform Ind.",       revenue:  81000, orders: 220, avg_order: 368 },
    { customer: "Nexus Biotech",        revenue:  76500, orders: 194, avg_order: 394 },
    { customer: "Orbital Dynamics",     revenue:  68900, orders: 158, avg_order: 436 },
    { customer: "Quantum Systems",      revenue:  54300, orders: 122, avg_order: 445 },
    { customer: "Stellar Logistics",    revenue:  42100, orders:  91, avg_order: 463 },
    { customer: "Void Technologies",    revenue:  38700, orders:  80, avg_order: 484 },
    { customer: "Meridian Labs",        revenue:  31200, orders:  64, avg_order: 488 },
    { customer: "Apex Constructs",      revenue:  27800, orders:  55, avg_order: 505 },
    { customer: "Crestline Systems",    revenue:  24100, orders:  48, avg_order: 502 },
    { customer: "Ironfield Corp",       revenue:  21600, orders:  42, avg_order: 514 },
    { customer: "Solaris Group",        revenue:  19400, orders:  37, avg_order: 524 },
    { customer: "Vantage Point LLC",    revenue:  17200, orders:  32, avg_order: 538 },
    { customer: "Deepcore Analytics",   revenue:  15800, orders:  29, avg_order: 545 },
    { customer: "Axiom Precision",      revenue:  14300, orders:  26, avg_order: 550 },
    { customer: "Perihelion Tech",      revenue:  12900, orders:  23, avg_order: 561 },
    { customer: "Strata Ventures",      revenue:  11500, orders:  20, avg_order: 575 },
    { customer: "Cognex Industries",    revenue:  10200, orders:  18, avg_order: 567 },
    { customer: "Luminary Systems",     revenue:   9100, orders:  16, avg_order: 569 },
    { customer: "Threshold Labs",       revenue:   8200, orders:  14, avg_order: 586 },
    { customer: "Vertex Partners",      revenue:   7400, orders:  13, avg_order: 569 },
    { customer: "Novum Engineering",    revenue:   6700, orders:  11, avg_order: 609 },
    { customer: "Arclight Co.",         revenue:   6100, orders:  10, avg_order: 610 },
    { customer: "Pinnacle Data",        revenue:   5500, orders:   9, avg_order: 611 },
    { customer: "Helix Robotics",       revenue:   4900, orders:   8, avg_order: 613 },
    { customer: "Driftwood Capital",    revenue:   4400, orders:   7, avg_order: 629 },
    { customer: "Blackmoor Solutions",  revenue:   3900, orders:   6, avg_order: 650 },
    { customer: "Kestrel Networks",     revenue:   3400, orders:   6, avg_order: 567 },
    { customer: "Tidewater Systems",    revenue:   2900, orders:   5, avg_order: 580 },
    { customer: "Cedarwood Analytics",  revenue:   2500, orders:   4, avg_order: 625 },
    { customer: "Ravenforge Inc.",      revenue:   2100, orders:   4, avg_order: 525 },
  ],
  customers: [
    { region: "North", total: 4210, active: 3840, churned:  370 },
    { region: "West",  total: 3890, active: 3210, churned:  680 },
    { region: "East",  total: 3420, active: 2890, churned:  530 },
    { region: "South", total: 3309, active: 2710, churned:  599 },
  ],
  transactions: [
    { month: "Nov '25", credits: 68400, debits: 52100, refunds:  3200 },
    { month: "Dec '25", credits: 84200, debits: 61800, refunds:  4100 },
    { month: "Jan '26", credits: 71300, debits: 55200, refunds:  2800 },
    { month: "Feb '26", credits: 78900, debits: 59400, refunds:  3600 },
    { month: "Mar '26", credits: 92100, debits: 68700, refunds:  4900 },
    { month: "Apr '26", credits: 105400, debits: 77200, refunds: 5800 },
  ],
  products: [
    { category: "Hardware",  skus: 421, avg_price: 849, revenue: 357129, in_stock: 380 },
    { category: "Software",  skus: 892, avg_price: 299, revenue: 266708, in_stock: 892 },
    { category: "Services",  skus: 134, avg_price: 1200, revenue: 160800, in_stock: 134 },
    { category: "Components",skus: 680, avg_price: 124, revenue:  84320, in_stock: 541 },
    { category: "Peripherals",skus: 214, avg_price: 189, revenue:  40446, in_stock: 198 },
  ],
};

const MOCK_RESULTS = MOCK_DATA_BY_TABLE.orders;

const MOCK_SAVED: SavedQuery[] = [
  { id: "sq-1", name: "Top Customers by Region", naturalLanguage: "Show me top customers grouped by region", sql: "SELECT region, customer, SUM(amount) FROM orders GROUP BY region ORDER BY amount DESC;", createdAt: new Date("2026-04-12") },
  { id: "sq-2", name: "Monthly Revenue Trend", naturalLanguage: "Show monthly revenue for the last 6 months", sql: "SELECT DATE_TRUNC('month', created_at) AS month, SUM(amount) FROM transactions GROUP BY month ORDER BY month;", createdAt: new Date("2026-04-11") },
  { id: "sq-3", name: "Product Performance", naturalLanguage: "Which products generated the most revenue", sql: "SELECT p.name, COUNT(o.id), SUM(o.amount) FROM products p JOIN orders o ON o.product_id = p.id GROUP BY p.name ORDER BY SUM(o.amount) DESC;", createdAt: new Date("2026-04-09") },
];

const initialState: QueryState = {
  naturalLanguageQuery: "",
  generatedSQL: "",
  isGenerating: false,
  results: MOCK_RESULTS,
  columns: [],
  isExecuting: false,
  executionTime: 142,
  rowCount: MOCK_RESULTS.length,
  schema: MOCK_SCHEMA,
  activeTable: "orders",
  historyOpen: false,
  queryHistory: [
    {
      id: "h-1",
      naturalLanguage: "Show top customers by total spend",
      sql: "SELECT customer, SUM(amount) AS total_spend FROM orders GROUP BY customer ORDER BY total_spend DESC LIMIT 10;",
      results: MOCK_RESULTS,
      timestamp: new Date("2026-04-14T14:32:00"),
      executionTime: 142,
      rowCount: 32,
      tags: ["analysis"],
      starred: true,
      parentId: null,
    },
    {
      id: "h-2",
      naturalLanguage: "Revenue by region this quarter",
      sql: "SELECT region, SUM(amount) AS revenue FROM orders WHERE created_at >= '2026-01-01' GROUP BY region;",
      results: [],
      timestamp: new Date("2026-04-14T14:28:00"),
      executionTime: 89,
      rowCount: 4,
      tags: [],
      starred: false,
      parentId: null,
    },
    {
      id: "h-3",
      naturalLanguage: "Product performance analysis",
      sql: "SELECT p.name, COUNT(*) AS order_count, SUM(o.amount) AS total FROM products p JOIN orders o ON o.product_id = p.id GROUP BY p.name;",
      results: [],
      timestamp: new Date("2026-04-14T14:15:00"),
      executionTime: 231,
      rowCount: 12,
      tags: ["analysis"],
      starred: false,
      parentId: null,
    },
    {
      id: "h-4",
      naturalLanguage: "Top customers with JOIN variant",
      sql: "SELECT c.name, SUM(o.amount) FROM customers c JOIN orders o ON o.customer_id = c.id GROUP BY c.name ORDER BY SUM(o.amount) DESC;",
      results: [],
      timestamp: new Date("2026-04-14T14:10:00"),
      executionTime: 178,
      rowCount: 8,
      tags: [],
      starred: false,
      parentId: "h-1",
    },
    {
      id: "h-5",
      naturalLanguage: "Initial data exploration",
      sql: "SELECT * FROM customers LIMIT 25;",
      results: [],
      timestamp: new Date("2026-04-14T14:05:00"),
      executionTime: 34,
      rowCount: 25,
      tags: [],
      starred: false,
      parentId: null,
    },
  ],
  savedQueries: MOCK_SAVED,
  activeView: "table",
  activePanel: "sql",
  commandPaletteOpen: false,
  onboardingComplete: true,
  settingsOpen: false,
};

function queryReducer(state: QueryState, action: QueryAction): QueryState {
  switch (action.type) {
    case "SET_NL_QUERY":
      return { ...state, naturalLanguageQuery: action.payload };
    case "SET_SQL":
      return { ...state, generatedSQL: action.payload };
    case "SET_GENERATING":
      return { ...state, isGenerating: action.payload };
    case "SET_EXECUTING":
      return { ...state, isExecuting: action.payload };
    case "SET_RESULTS":
      return {
        ...state,
        results: action.payload.results,
        columns: action.payload.results.length > 0 ? Object.keys(action.payload.results[0]) : [],
        executionTime: action.payload.executionTime,
        rowCount: action.payload.results.length,
        isExecuting: false,
      };
    case "SET_SCHEMA":
      return { ...state, schema: action.payload };
    case "SET_ACTIVE_TABLE":
      return { ...state, activeTable: action.payload };
    case "SET_ACTIVE_VIEW":
      return { ...state, activeView: action.payload };
    case "SET_ACTIVE_PANEL":
      return { ...state, activePanel: action.payload };
    case "TOGGLE_COMMAND_PALETTE":
      return { ...state, commandPaletteOpen: !state.commandPaletteOpen };
    case "SET_COMMAND_PALETTE":
      return { ...state, commandPaletteOpen: action.payload };
    case "TOGGLE_HISTORY":
      return { ...state, historyOpen: !state.historyOpen };
    case "SET_HISTORY_OPEN":
      return { ...state, historyOpen: action.payload };
    case "SET_SETTINGS_OPEN":
      return { ...state, settingsOpen: action.payload };
    case "SET_ONBOARDING_COMPLETE":
      return { ...state, onboardingComplete: action.payload };
    case "ADD_TO_HISTORY":
      return { ...state, queryHistory: [action.payload, ...state.queryHistory] };
    case "STAR_HISTORY":
      return {
        ...state,
        queryHistory: state.queryHistory.map((h) =>
          h.id === action.payload ? { ...h, starred: !h.starred } : h
        ),
      };
    case "TAG_HISTORY":
      return {
        ...state,
        queryHistory: state.queryHistory.map((h) =>
          h.id === action.payload.id
            ? { ...h, tags: [...h.tags, action.payload.tag] }
            : h
        ),
      };
    case "SAVE_QUERY":
      return { ...state, savedQueries: [action.payload, ...state.savedQueries] };
    case "DELETE_SAVED_QUERY":
      return {
        ...state,
        savedQueries: state.savedQueries.filter((q) => q.id !== action.payload),
      };
    case "RESTORE_QUERY":
      return {
        ...state,
        naturalLanguageQuery: action.payload.naturalLanguage,
        generatedSQL: action.payload.sql,
        results: action.payload.results,
        columns: action.payload.results.length > 0 ? Object.keys(action.payload.results[0]) : [],
        rowCount: action.payload.results.length,
      };
    case "CLEAR_RESULTS":
      return {
        ...state,
        results: [],
        columns: [],
        executionTime: null,
        rowCount: null,
        generatedSQL: "",
      };
    default:
      return state;
  }
}

interface QueryContextType {
  state: QueryState;
  dispatch: Dispatch<QueryAction>;
}

const QueryContext = createContext<QueryContextType | null>(null);

export function QueryProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(queryReducer, initialState);
  return (
    <QueryContext.Provider value={{ state, dispatch }}>
      {children}
    </QueryContext.Provider>
  );
}

export function useQueryContext() {
  const ctx = useContext(QueryContext);
  if (!ctx) throw new Error("useQueryContext must be used within QueryProvider");
  return ctx;
}
