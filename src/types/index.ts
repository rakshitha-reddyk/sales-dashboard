export interface SalesData {
  month: string;
  sales: number;
  revenue: number;
}

export interface YearlySalesData {
  [key: string]: SalesData[];
}

export type ChartType = "bar" | "line" | "pie";
