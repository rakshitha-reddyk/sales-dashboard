"use client";

import React from "react";
import { Button } from "@/components/atoms/Button";
import { ChartType } from "@/types";

interface ChartSelectorProps {
  currentChart: ChartType;
  onChartChange: (type: ChartType) => void;
}

const chartIcons: Record<ChartType, string> = {
  bar: "📊",
  line: "📈",
  pie: "🥧",
};

export const ChartSelector: React.FC<ChartSelectorProps> = ({
  currentChart,
  onChartChange,
}) => {
  const chartTypes: ChartType[] = ["bar", "line", "pie"];

  return (
    <div className="flex gap-3">
      {chartTypes.map((type) => (
        <Button
          key={type}
          variant={currentChart === type ? "primary" : "secondary"}
          size="md"
          onClick={() => onChartChange(type)}
          className="capitalize font-semibold"
        >
          {chartIcons[type]} {type}
        </Button>
      ))}
    </div>
  );
};
