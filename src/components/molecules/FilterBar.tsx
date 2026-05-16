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

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleFilter();
    }
  };

  return (
    <div className="flex flex-col md:flex-row gap-6 items-end w-full">
      <div className="flex-1 min-w-72">
        <Input
          label="Sales Threshold"
          type="number"
          value={threshold}
          onChange={(e) => setThreshold(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Enter minimum sales value"
          error={error}
        />
      </div>
      <div className="flex gap-4">
        <Button onClick={handleFilter} variant="primary" size="md">
          🔍 Filter
        </Button>
        <Button onClick={handleReset} variant="secondary" size="md">
          ⟲ Reset
        </Button>
      </div>
    </div>
  );
};
