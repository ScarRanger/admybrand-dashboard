"use client";

import React from "react";
import { CalendarDays } from "lucide-react";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";

export type DateRange = "today" | "7days" | "30days" | "custom";

interface DateRangeFilterProps {
  value: DateRange;
  onValueChange: (value: DateRange) => void;
  className?: string;
}

const dateRangeOptions = [
  { value: "today" as const, label: "Today" },
  { value: "7days" as const, label: "Last 7 Days" },
  { value: "30days" as const, label: "Last 30 Days" },
  { value: "custom" as const, label: "Custom Range" }
];

export function DateRangeFilter({ 
  value, 
  onValueChange, 
  className 
}: DateRangeFilterProps) {
  return (
    <div className={className}>
      <Select value={value} onValueChange={onValueChange}>
        <SelectTrigger className="w-[160px]">
          <div className="flex items-center space-x-2">
            <CalendarDays className="h-4 w-4 text-gray-500" />
            <SelectValue placeholder="Select period" />
          </div>
        </SelectTrigger>
        <SelectContent>
          {dateRangeOptions.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
