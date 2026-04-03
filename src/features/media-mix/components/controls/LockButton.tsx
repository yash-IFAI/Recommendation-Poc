"use client";

import { cn } from "@/lib/utils";

interface LockButtonProps {
  locked: boolean;
  onToggle: () => void;
}

export function LockButton({ locked, onToggle }: LockButtonProps) {
  return (
    <button
      onClick={onToggle}
      className={cn(
        "bg-transparent border-none text-muted cursor-pointer flex items-center p-0.5 rounded transition-all duration-200",
        "hover:text-white hover:bg-white/10",
        locked && "text-purple-400"
      )}
      title={locked ? "Unlock channel" : "Lock channel"}
    >
      <span className="material-icons-outlined text-base">
        {locked ? "lock" : "lock_open"}
      </span>
    </button>
  );
}
