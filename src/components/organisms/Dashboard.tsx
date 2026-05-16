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
      0,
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
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-linear-to-br from-blue-500/20 to-blue-600/20 border border-blue-400/30 hover:border-blue-400/60 transition-all duration-300 group">
          <div className="text-center">
            <p className="text-sm text-blue-200 mb-2">📊 Total Sales</p>
            <p className="text-3xl font-bold text-blue-300 group-hover:text-blue-200 transition-colors">
              {stats.totalSales}
            </p>
          </div>
        </Card>
        <Card className="bg-linear-to-br from-green-500/20 to-green-600/20 border border-green-400/30 hover:border-green-400/60 transition-all duration-300 group">
          <div className="text-center">
            <p className="text-sm text-green-200 mb-2">💰 Total Revenue</p>
            <p className="text-3xl font-bold text-green-300 group-hover:text-green-200 transition-colors">
              ${stats.totalRevenue.toLocaleString()}
            </p>
          </div>
        </Card>
        <Card className="bg-linear-to-br from-yellow-500/20 to-yellow-600/20 border border-yellow-400/30 hover:border-yellow-400/60 transition-all duration-300 group">
          <div className="text-center">
            <p className="text-sm text-yellow-200 mb-2">📈 Avg Sales</p>
            <p className="text-3xl font-bold text-yellow-300 group-hover:text-yellow-200 transition-colors">
              {stats.avgSales}
            </p>
          </div>
        </Card>
        <Card className="bg-linear-to-br from-purple-500/20 to-purple-600/20 border border-purple-400/30 hover:border-purple-400/60 transition-all duration-300 group">
          <div className="text-center">
            <p className="text-sm text-purple-200 mb-2">💎 Avg Revenue</p>
            <p className="text-3xl font-bold text-purple-300 group-hover:text-purple-200 transition-colors">
              ${stats.avgRevenue.toLocaleString()}
            </p>
          </div>
        </Card>
      </div>

      {/* Controls */}
      <Card className="bg-white/5 backdrop-blur-xl border border-white/10">
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">
              🎯 Filter Sales Data
            </h3>
            <FilterBar onFilterChange={setThreshold} onReset={handleReset} />
          </div>
        </div>
      </Card>

      {/* Chart Type Selector */}
      <Card className="bg-white/5 backdrop-blur-xl border border-white/10">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white">📊 Chart Type</h3>
          <ChartSelector
            currentChart={chartType}
            onChartChange={setChartType}
          />
        </div>
      </Card>

      {/* Chart */}
      <Card className="bg-white/5 backdrop-blur-xl border border-white/10 p-6">
        <SalesChart
          data={filteredData}
          chartType={chartType}
          title={`${year} Sales Analytics ${
            threshold ? `(Threshold: ${threshold})` : ""
          }`}
        />
      </Card>

      {/* Data Info */}
      {filteredData.length === 0 && (
        <Card className="bg-orange-500/20 border-2 border-orange-400/60">
          <p className="text-orange-200 text-center font-semibold">
            ⚠️ No data matches your filter criteria. Try adjusting your
            threshold.
          </p>
        </Card>
      )}
    </div>
  );
};
