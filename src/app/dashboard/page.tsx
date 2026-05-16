"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Dashboard } from "@/components/organisms/Dashboard";
import { mockSalesData } from "@/data/mockSalesData";
import { Button } from "@/components/atoms/Button";

export default function DashboardPage() {
  const [selectedYear, setSelectedYear] = useState<string>("2024");
  const years = Object.keys(mockSalesData).sort().reverse();

  return (
    <main className="min-h-screen bg-linear-to-br from-slate-900 via-blue-900 to-slate-900 relative overflow-hidden">
      {/* Animated background blobs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      <div
        className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"
        style={{ animationDelay: "2s" }}
      ></div>
      <div
        className="absolute top-1/2 left-1/2 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"
        style={{ animationDelay: "4s" }}
      ></div>

      <div className="max-w-7xl mx-auto px-4 py-8 relative z-10">
        {/* Header with back button */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <Link href="/">
              <Button variant="secondary" size="sm" className="mb-4">
                ← Back
              </Button>
            </Link>
            <h1 className="text-4xl font-bold text-white mb-2">
              Sales Dashboard
            </h1>
            <p className="text-blue-100">Real-time analytics and insights</p>
          </div>
        </div>

        {/* Year Selector */}
        <div className="mb-8 flex flex-wrap gap-6 p-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl w-full">
          {years.map((year) => (
            <Button
              key={year}
              variant={selectedYear === year ? "primary" : "secondary"}
              onClick={() => setSelectedYear(year)}
              size="md"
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
