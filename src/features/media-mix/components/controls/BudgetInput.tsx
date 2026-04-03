"use client";

import { useState, useEffect } from "react";

interface BudgetInputProps {
  value: number;
  onChange: (value: number) => void;
  step?: number;
}

export function BudgetInput({ value, onChange, step = 0.5 }: BudgetInputProps) {
  const [localValue, setLocalValue] = useState(value.toFixed(1));

  useEffect(() => {
    setLocalValue(value.toFixed(1));
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setLocalValue(newValue);
    
    const parsed = parseFloat(newValue);
    if (!isNaN(parsed)) {
      onChange(parsed);
    }
  };

  const handleBlur = () => {
    const parsed = parseFloat(localValue);
    if (isNaN(parsed)) {
      setLocalValue(value.toFixed(1));
    } else {
      setLocalValue(parsed.toFixed(1));
    }
  };

  return (
    <input
      type="number"
      value={localValue}
      onChange={handleChange}
      onBlur={handleBlur}
      step={step}
      className="bg-transparent border-none text-white font-sans text-sm font-bold w-full outline-none text-right [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
    />
  );
}
