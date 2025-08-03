"use client";

import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { cn } from "@/lib/utils";
import { ChartSkeleton, FadeIn } from "./skeleton";

interface UserData {
  channel: string;
  users: number;
  growth: number;
}

interface UserBarChartProps {
  data?: UserData[];
  className?: string;
  isUpdating?: boolean;
}

// Sample data for demonstration
const defaultData: UserData[] = [
  { channel: "Organic Search", users: 3420, growth: 12.5 },
  { channel: "Social Media", users: 2150, growth: 8.2 },
  { channel: "Direct", users: 1850, growth: -2.1 },
  { channel: "Email", users: 1200, growth: 15.3 },
  { channel: "Referral", users: 980, growth: 5.7 },
  { channel: "Paid Ads", users: 750, growth: 22.4 },
];

// Color palette for different channels
const colors = [
  "#3b82f6", // Blue
  "#8b5cf6", // Purple
  "#06b6d4", // Cyan
  "#10b981", // Green
  "#f59e0b", // Amber
  "#ef4444", // Red
];

// Custom tooltip component
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-white dark:bg-gray-800 p-3 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
        <p className="text-sm font-medium text-gray-900 dark:text-gray-100 mb-2">
          {label}
        </p>
        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600 dark:text-gray-400">Users:</span>
            <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">
              {data.users.toLocaleString()}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600 dark:text-gray-400">Growth:</span>
            <span
              className={cn(
                "text-sm font-semibold",
                data.growth >= 0
                  ? "text-green-600 dark:text-green-400"
                  : "text-red-600 dark:text-red-400"
              )}
            >
              {data.growth >= 0 ? "+" : ""}{data.growth.toFixed(2)}%
            </span>
          </div>
        </div>
      </div>
    );
  }
  return null;
};

export function UserBarChart({ data = defaultData, className, isUpdating = false }: UserBarChartProps) {
  return (
    <FadeIn
      isLoading={isUpdating}
      skeleton={<ChartSkeleton />}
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
          User Acquisition by Channel
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Number of users acquired through different channels
        </p>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
            barCategoryGap="20%"
          >
            <defs>
              {colors.map((color, index) => (
                <linearGradient
                  key={index}
                  id={`barGradient${index}`}
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="5%" stopColor={color} stopOpacity={0.8} />
                  <stop offset="95%" stopColor={color} stopOpacity={0.4} />
                </linearGradient>
              ))}
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              className="stroke-gray-200 dark:stroke-gray-700"
              opacity={0.5}
            />

            <XAxis
              dataKey="channel"
              className="text-gray-600 dark:text-gray-400"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              angle={-45}
              textAnchor="end"
              height={80}
              interval={0}
            />

            <YAxis
              className="text-gray-600 dark:text-gray-400"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `${(value / 1000).toFixed(1)}k`}
            />

            <Tooltip content={<CustomTooltip />} />

            <Bar
              dataKey="users"
              radius={[4, 4, 0, 0]}
              animationDuration={1200}
              animationEasing="ease-out"
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={`url(#barGradient${index % colors.length})`}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Growth indicators */}
      <div className="mt-4 grid grid-cols-2 lg:grid-cols-3 gap-3">
        {data.slice(0, 6).map((item, index) => (
          <div
            key={item.channel}
            className="flex items-center justify-between p-2 rounded-lg bg-gray-50 dark:bg-gray-700/50"
          >
            <div className="flex items-center space-x-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: colors[index % colors.length] }}
              />
              <span className="text-xs text-gray-600 dark:text-gray-400 truncate">
                {item.channel}
              </span>
            </div>
            <span
              className={cn(
                "text-xs font-medium",
                item.growth >= 0
                  ? "text-green-600 dark:text-green-400"
                  : "text-red-600 dark:text-red-400"
              )}
            >
              {item.growth >= 0 ? "+" : ""}{item.growth.toFixed(2)}%
            </span>
          </div>
        ))}
      </div>
    </div>
    </FadeIn>
  );
}
