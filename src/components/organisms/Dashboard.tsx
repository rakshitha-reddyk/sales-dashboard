"use client";

import React, { useState, useMemo } from "react";
import { SalesData, ChartType } from "@/types";
import { SalesChart } from "./SalesChart";
import { FilterBar } from "@/components/molecules/FilterBar";
import { ChartSelector } from "@/components/molecules/ChartSelector";
import { Card } from "@/components/atoms/Card";

interface DashboardProps {
  data: SalesData[];
  year: string;
}

export const Dashboard: React.FC<DashboardProps> = ({ data, year }) => {
  const [chartType, setChartType] = useState<ChartType>("bar");
  const [threshold, setThreshold] = useState<number | null>(null);

  const filteredData = useMemo(() => {
    if (threshold === null) {
      return data;
    }
    return data.filter((item) => item.sales >= threshold);
  }, [data, threshold]);

  const stats = useMemo(() => {
    const totalSales = filteredData.reduce((sum, item) => sum + item.sales, 0);
    const totalRevenue = filteredData.reduce(
      (sum, item) => sum + item.revenue,
      0
    );
    const avgSales = Math.round(totalSales / filteredData.length);
    const avgRevenue = Math.round(totalRevenue / filteredData.length);

    return { totalSales, totalRevenue, avgSales, avgRevenue };
  }, [filteredData]);

  const handleReset = () => {
    setThreshold(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Sales Dashboard {year}
        </h1>
        <p className="text-gray-600">Track and analyze sales performance</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100">
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-2">Total Sales</p>
            <p className="text-2xl font-bold text-blue-600">
              {stats.totalSales}
            </p>
          </div>
        </Card>
        <Card className="bg-gradient-to-br from-green-50 to-green-100">
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-2">Total Revenue</p>
            <p className="text-2xl font-bold text-green-600">
              ${stats.totalRevenue.toLocaleString()}
            </p>
          </div>
        </Card>
        <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100">
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-2">Avg Sales</p>
            <p className="text-2xl font-bold text-yellow-600">
              {stats.avgSales}
            </p>
          </div>
        </Card>
        <Card className="bg-gradient-to-br from-purple-50 to-purple-100">
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-2">Avg Revenue</p>
            <p className="text-2xl font-bold text-purple-600">
              ${stats.avgRevenue.toLocaleString()}
            </p>
          </div>
        </Card>
      </div>

      {/* Controls */}
      <Card>
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              Filters
            </h3>
            <FilterBar onFilterChange={setThreshold} onReset={handleReset} />
          </div>
        </div>
      </Card>

      {/* Chart Type Selector */}
      <Card>
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">Chart Type</h3>
          <ChartSelector
            currentChart={chartType}
            onChartChange={setChartType}
          />
        </div>
      </Card>

      {/* Chart */}
      <SalesChart
        data={filteredData}
        chartType={chartType}
        title={`${year} Sales Analytics ${
          threshold ? `(Threshold: ${threshold})` : ""
        }`}
      />

      {/* Data Info */}
      {filteredData.length === 0 && (
        <Card className="bg-yellow-50 border-2 border-yellow-200">
          <p className="text-yellow-800">
            No data matches your filter criteria.
          </p>
        </Card>
      )}
    </div>
  );
};
