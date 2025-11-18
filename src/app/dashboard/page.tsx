"use client";

import React, { useState } from "react";
import { Dashboard } from "@/components/organisms/Dashboard";
import { mockSalesData } from "@/data/mockSalesData";
import { Button } from "@/components/atoms/Button";

export default function DashboardPage() {
  const [selectedYear, setSelectedYear] = useState<string>("2024");
  const years = Object.keys(mockSalesData).sort().reverse();

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Year Selector */}
        <div className="mb-8 flex flex-wrap gap-3">
          {years.map((year) => (
            <Button
              key={year}
              variant={selectedYear === year ? "primary" : "outline"}
              onClick={() => setSelectedYear(year)}
            >
              {year}
            </Button>
          ))}
        </div>

        {/* Dashboard Component */}
        <Dashboard data={mockSalesData[selectedYear]} year={selectedYear} />
      </div>
    </main>
  );
}
