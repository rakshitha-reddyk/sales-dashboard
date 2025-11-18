"use client";

import React from "react";
import { Button } from "@/components/atoms/Button";
import { ChartType } from "@/types";

interface ChartSelectorProps {
  currentChart: ChartType;
  onChartChange: (type: ChartType) => void;
}

export const ChartSelector: React.FC<ChartSelectorProps> = ({
  currentChart,
  onChartChange,
}) => {
  const chartTypes: ChartType[] = ["bar", "line", "pie"];

  return (
    <div className="flex gap-2">
      {chartTypes.map((type) => (
        <Button
          key={type}
          variant={currentChart === type ? "primary" : "secondary"}
          size="sm"
          onClick={() => onChartChange(type)}
          className="capitalize"
        >
          {type}
        </Button>
      ))}
    </div>
  );
};
