"use client";

import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { cn } from "@/lib/utils";
import { ChartSkeleton, FadeIn } from "./skeleton";

interface RevenueData {
  name: string;
  current: number;
  previous?: number;
}

interface RevenueLineChartProps {
  data?: RevenueData[];
  className?: string;
  showPrevious?: boolean;
  isUpdating?: boolean;
}

// Sample data for demonstration
const defaultData: RevenueData[] = [
  { name: "Jan", current: 45000, previous: 38000 },
  { name: "Feb", current: 52000, previous: 42000 },
  { name: "Mar", current: 48000, previous: 44000 },
  { name: "Apr", current: 61000, previous: 47000 },
  { name: "May", current: 55000, previous: 49000 },
  { name: "Jun", current: 67000, previous: 52000 },
  { name: "Jul", current: 69000, previous: 55000 },
  { name: "Aug", current: 74000, previous: 58000 },
  { name: "Sep", current: 71000, previous: 61000 },
  { name: "Oct", current: 78000, previous: 64000 },
  { name: "Nov", current: 82000, previous: 67000 },
  { name: "Dec", current: 85000, previous: 70000 },
];

// Custom tooltip component
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-gray-800 p-3 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
        <p className="text-sm font-medium text-gray-900 dark:text-gray-100 mb-2">
          {label}
        </p>
        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center space-x-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-sm text-gray-600 dark:text-gray-400">
              {entry.dataKey === "current" ? "Current Period" : "Previous Period"}:
            </span>
            <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">
              ${entry.value?.toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export function RevenueLineChart({
  data = defaultData,
  className,
  showPrevious = true,
  isUpdating = false,
}: RevenueLineChartProps) {
  return (
    <FadeIn
      isLoading={isUpdating}
      skeleton={<ChartSkeleton height="h-96" />}
    >
      <div
        className={cn(
          "w-full bg-gradient-to-br from-white via-white to-gray-50/50 dark:from-gray-800 dark:via-gray-800 dark:to-gray-900/50",
          "rounded-2xl border border-gray-200/40 dark:border-gray-700/40 p-6",
          "shadow-sm hover:shadow-xl hover:shadow-gray-200/20 dark:hover:shadow-gray-900/20",
          "transition-all duration-300 ease-out backdrop-blur-sm",
          className
        )}
      >
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          Revenue Growth
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Monthly revenue comparison over time
        </p>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <defs>
              <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="previousYearGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6b7280" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#6b7280" stopOpacity={0} />
              </linearGradient>
            </defs>
            
            <CartesianGrid
              strokeDasharray="3 3"
              className="stroke-gray-200 dark:stroke-gray-700"
              opacity={0.5}
            />
            
            <XAxis
              dataKey="name"
              className="text-gray-600 dark:text-gray-400"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            
            <YAxis
              className="text-gray-600 dark:text-gray-400"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
            />
            
            <Tooltip content={<CustomTooltip />} />
            
            <Line
              type="monotone"
              dataKey="current"
              stroke="#3b82f6"
              strokeWidth={3}
              dot={{
                fill: "#3b82f6",
                strokeWidth: 2,
                stroke: "#ffffff",
                r: 4,
              }}
              activeDot={{
                r: 6,
                stroke: "#3b82f6",
                strokeWidth: 2,
                fill: "#ffffff",
              }}
              animationDuration={1500}
              animationEasing="ease-in-out"
            />
            
            {showPrevious && (
              <Line
                type="monotone"
                dataKey="previous"
                stroke="#6b7280"
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={{
                  fill: "#6b7280",
                  strokeWidth: 2,
                  stroke: "#ffffff",
                  r: 3,
                }}
                activeDot={{
                  r: 5,
                  stroke: "#6b7280",
                  strokeWidth: 2,
                  fill: "#ffffff",
                }}
                animationDuration={1500}
                animationEasing="ease-in-out"
              />
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center space-x-6 mt-4">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-blue-500 rounded-full" />
          <span className="text-sm text-gray-600 dark:text-gray-400">Current Period</span>
        </div>
        {showPrevious && (
          <div className="flex items-center space-x-2">
            <div className="w-3 h-0.5 bg-gray-500" style={{ borderTop: "2px dashed" }} />
            <span className="text-sm text-gray-600 dark:text-gray-400">Previous Period</span>
          </div>
        )}
      </div>
      </div>
    </FadeIn>
  );
}
