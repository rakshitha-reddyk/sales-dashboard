"use client";

import React from "react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { SalesData, ChartType } from "@/types";
import { Card } from "@/components/atoms/Card";

interface SalesChartProps {
  data: SalesData[];
  chartType: ChartType;
  title?: string;
}

const COLORS = [
  "#3B82F6",
  "#10B981",
  "#F59E0B",
  "#EF4444",
  "#8B5CF6",
  "#EC4899",
];

export const SalesChart: React.FC<SalesChartProps> = ({
  data,
  chartType,
  title = "Sales Chart",
}) => {
  const chartHeight = chartType === "pie" ? 400 : 300;

  return (
    <Card title={title} className="w-full">
      <ResponsiveContainer width="100%" height={chartHeight}>
        {chartType === "bar" && (
          <BarChart
            data={data}
            margin={{ top: 20, right: 30, left: 0, bottom: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(255, 255, 255, 0.2)"
            />
            <XAxis dataKey="month" tick={{ fill: "#f0f4f8", fontSize: 12 }} />
            <YAxis tick={{ fill: "#f0f4f8", fontSize: 12 }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(15, 23, 42, 0.95)",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                borderRadius: "8px",
              }}
              labelStyle={{ color: "#f0f4f8" }}
              itemStyle={{ color: "#f0f4f8" }}
            />
            <Legend wrapperStyle={{ paddingTop: "20px" }} />
            <Bar dataKey="sales" fill="#3B82F6" name="Sales Units" />
            <Bar dataKey="revenue" fill="#10B981" name="Revenue ($)" />
          </BarChart>
        )}

        {chartType === "line" && (
          <LineChart
            data={data}
            margin={{ top: 20, right: 30, left: 0, bottom: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(255, 255, 255, 0.2)"
            />
            <XAxis dataKey="month" tick={{ fill: "#f0f4f8", fontSize: 12 }} />
            <YAxis tick={{ fill: "#f0f4f8", fontSize: 12 }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(15, 23, 42, 0.95)",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                borderRadius: "8px",
              }}
              labelStyle={{ color: "#f0f4f8" }}
              itemStyle={{ color: "#f0f4f8" }}
            />
            <Legend wrapperStyle={{ paddingTop: "20px" }} />
            <Line
              type="monotone"
              dataKey="sales"
              stroke="#3B82F6"
              name="Sales Units"
              strokeWidth={2}
            />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#10B981"
              name="Revenue ($)"
              strokeWidth={2}
            />
          </LineChart>
        )}

        {chartType === "pie" && (
          <PieChart>
            <Pie
              data={data as any}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ payload }: any) =>
                `${payload.month}: $${payload.sales}`
              }
              outerRadius={100}
              fill="#8884d8"
              dataKey="sales"
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(15, 23, 42, 0.95)",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                borderRadius: "8px",
              }}
              labelStyle={{ color: "#f0f4f8" }}
              itemStyle={{ color: "#f0f4f8" }}
              formatter={(value: any) => `$${value}`}
              labelFormatter={(label: any) => `${label}`}
            />
          </PieChart>
        )}
      </ResponsiveContainer>
    </Card>
  );
};
