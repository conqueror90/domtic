"use client";

import { ChevronRight, type LucideIcon } from "lucide-react";

interface ServicesLeftItemProps {
  icon: LucideIcon;
  title: string;
  smallDescription: string;
  isSelected: boolean;
  onClick: () => void;
}

export default function ServicesLeftItem({
  icon: Icon,
  title,
  smallDescription,
  isSelected,
  onClick,
}: ServicesLeftItemProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`text-left w-full rounded-lg border px-3.5 py-3 flex justify-between items-center shadow-xs cursor-pointer transition-colors ${
        isSelected
          ? "bg-foreground/95 border-foreground/95"
          : "bg-slate-50 border-slate-200 hover:bg-slate-100"
      }`}
    >
      <div className="flex items-center gap-x-3 min-w-0">
        <span
          className={`${
            isSelected
              ? "bg-primary border-primary text-white"
              : "bg-white border-slate-200 text-primary"
          } rounded-lg border size-8 aspect-square flex items-center justify-center shrink-0`}
        >
          <Icon className="size-4" />
        </span>

        <div className="flex flex-col gap-y-0 min-w-0">
          <span
            className={`font-bold text-sm truncate ${
              isSelected ? "text-white" : "text-slate-900"
            }`}
          >
            {title}
          </span>
          <span
            className={`${
              isSelected ? "text-slate-400" : "text-slate-500"
            } text-xs truncate`}
          >
            {smallDescription}
          </span>
        </div>
      </div>

      <ChevronRight
        className={`size-4 shrink-0 ml-2 ${
          isSelected ? "text-primary" : "text-slate-400"
        }`}
      />
    </button>
  );
}
