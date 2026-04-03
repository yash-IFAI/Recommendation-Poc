"use client";

import { useRef, useCallback } from "react";

interface BudgetSliderProps {
  value: number;
  optimalValue: number;
  historicalValue: number;
  color: string;
  onChange: (value: number) => void;
}

export function BudgetSlider({
  value,
  optimalValue,
  historicalValue,
  color,
  onChange,
}: BudgetSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const handleDrag = useCallback(
    (clientX: number) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      let newPercent = (x / rect.width) * 100;
      newPercent = Math.max(0, Math.min(100, newPercent));
      onChange(newPercent);
    },
    [onChange]
  );

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      isDragging.current = true;
      handleDrag(e.clientX);

      const handleMouseMove = (e: MouseEvent) => {
        if (isDragging.current) {
          handleDrag(e.clientX);
        }
      };

      const handleMouseUp = () => {
        isDragging.current = false;
        document.removeEventListener("mousemove", handleMouseMove);
        document.removeEventListener("mouseup", handleMouseUp);
      };

      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
    },
    [handleDrag]
  );

  return (
    <div
      ref={containerRef}
      className="h-3 bg-black/60 rounded-full relative cursor-ew-resize w-full flex items-center shadow-[inset_0_2px_5px_rgba(0,0,0,0.5)] border border-white/5"
      onMouseDown={handleMouseDown}
    >
      {/* Current allocation bar */}
      <div
        className="h-full rounded-full relative pointer-events-none"
        style={{
          background: color,
          width: `${value}%`,
          boxShadow: `0 0 10px ${color}`,
        }}
      >
        {/* Drag handle */}
        <div
          className="absolute right-[-8px] top-1/2 -translate-y-1/2 w-4 h-6 bg-white rounded pointer-events-none shadow-[0_2px_8px_rgba(0,0,0,0.5)] border-2 border-card-bg transition-transform hover:scale-110"
        />
      </div>

      {/* Optimal marker (diamond) */}
      <div
        className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rotate-45 w-2.5 h-2.5 bg-amber-400 border-[1.5px] border-card-bg pointer-events-none z-[2] shadow-[0_0_6px_rgba(16,185,129,0.5)]"
        style={{ left: `${optimalValue}%` }}
        title={`Optimal: ${optimalValue.toFixed(1)}%`}
      />

      {/* Historical marker (circle) */}
      <div
        className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-red-500 border-[1.5px] border-card-bg rounded-full pointer-events-none z-[1] opacity-80"
        style={{ left: `${historicalValue}%` }}
        title={`Historical: ${historicalValue.toFixed(1)}%`}
      />
    </div>
  );
}
