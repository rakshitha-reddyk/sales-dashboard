"use client";

import React, { useState } from "react";
import { Input } from "@/components/atoms/Input";
import { Button } from "@/components/atoms/Button";

interface FilterBarProps {
  onFilterChange: (threshold: number) => void;
  onReset: () => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  onFilterChange,
  onReset,
}) => {
  const [threshold, setThreshold] = useState<string>("");
  const [error, setError] = useState<string>("");

  const handleFilter = () => {
    if (threshold === "") {
      setError("Please enter a threshold value");
      return;
    }

    const value = parseFloat(threshold);
    if (isNaN(value) || value < 0) {
      setError("Please enter a valid positive number");
      return;
    }

    setError("");
    onFilterChange(value);
  };

  const handleReset = () => {
    setThreshold("");
    setError("");
    onReset();
  };

  return (
    <div className="flex flex-col md:flex-row gap-4 items-end">
      <Input
        label="Sales Threshold"
        type="number"
        value={threshold}
        onChange={(e) => setThreshold(e.target.value)}
        placeholder="Enter minimum sales value"
        error={error}
      />
      <Button onClick={handleFilter} variant="primary" size="md">
        Filter
      </Button>
      <Button onClick={handleReset} variant="outline" size="md">
        Reset
      </Button>
    </div>
  );
};
