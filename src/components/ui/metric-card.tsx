"use client";

import React from "react";
import { LucideIcon, TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { AnimatedNumber } from "./animated-number";
import { MetricCardSkeleton, FadeIn } from "./skeleton";

interface MetricCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  change?: {
    value: number;
    type: "positive" | "negative";
  };
  description?: string;
  className?: string;
  isUpdating?: boolean;
}

export function MetricCard({
  title,
  value,
  icon: Icon,
  change,
  description,
  className,
  isUpdating = false,
}: MetricCardProps) {
  const changeIcon = change?.type === "positive" ? TrendingUp : TrendingDown;
  const ChangeIcon = changeIcon;

  return (
    <FadeIn
      isLoading={isUpdating}
      skeleton={<MetricCardSkeleton />}
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-2xl bg-gradient-to-br from-white via-white to-gray-50/80 dark:from-gray-800 dark:via-gray-800 dark:to-gray-900/80",
          "border border-gray-200/40 dark:border-gray-700/40",
          "p-6 transition-all duration-300 ease-out",
          "hover:shadow-2xl hover:shadow-gray-200/30 dark:hover:shadow-gray-900/30",
          "hover:scale-[1.02] hover:-translate-y-1",
          "group backdrop-blur-sm",
          className
        )}
      >
        {/* Background decoration */}
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-gray-100/30 dark:to-gray-800/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Content */}
        <div className="relative">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/10 via-blue-400/10 to-purple-500/10 dark:from-blue-400/15 dark:via-blue-300/15 dark:to-purple-400/15 backdrop-blur-sm">
                <Icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">
                {title}
              </h3>
            </div>
            
            {/* Change indicator */}
            {change && (
              <div
                className={cn(
                  "flex items-center space-x-1 rounded-2xl px-3 py-1.5 text-xs font-medium backdrop-blur-sm",
                  change.type === "positive"
                    ? "bg-gradient-to-r from-green-100 via-green-50 to-emerald-100 text-green-700 dark:from-green-900/40 dark:via-green-900/30 dark:to-emerald-900/40 dark:text-green-400"
                    : "bg-gradient-to-r from-red-100 via-red-50 to-rose-100 text-red-700 dark:from-red-900/40 dark:via-red-900/30 dark:to-rose-900/40 dark:text-red-400"
                )}
              >
                <ChangeIcon className="h-3 w-3" />
                <span>
                  {change.type === "positive" ? "+" : ""}
                  <AnimatedNumber value={change.value} suffix="%" />
                </span>
              </div>
            )}
          </div>

          {/* Value */}
          <div className="mb-2">
            <div className="text-3xl font-bold text-gray-900 dark:text-gray-100 transition-all duration-300">
              {typeof value === "string" && value.includes("$") ? (
                <AnimatedNumber 
                  value={parseFloat(value.replace(/[$,]/g, ""))} 
                  format="currency" 
                  prefix="$" 
                />
              ) : typeof value === "string" && value.includes("%") ? (
                <AnimatedNumber 
                  value={parseFloat(value.replace("%", ""))} 
                  format="percentage" 
                  suffix="%" 
                />
              ) : (
                <AnimatedNumber value={value} />
              )}
            </div>
          </div>

          {/* Description */}
          {description && (
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
              {description}
            </p>
          )}

          {/* Subtle glow effect on hover */}
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/0 via-purple-500/0 to-blue-500/0 group-hover:from-blue-500/10 group-hover:via-purple-500/10 group-hover:to-blue-500/10 rounded-2xl transition-all duration-300 -z-10" />
        </div>
      </div>
    </FadeIn>
  );
}

// Example usage components for different metric types
export function RevenueCard({ value, change }: { value: string | number; change?: MetricCardProps["change"] }) {
  return (
    <MetricCard
      title="Total Revenue"
      value={value}
      icon={TrendingUp}
      change={change}
      description="Revenue generated this month"
    />
  );
}

export function UsersCard({ value, change }: { value: string | number; change?: MetricCardProps["change"] }) {
  return (
    <MetricCard
      title="Active Users"
      value={value}
      icon={TrendingUp}
      change={change}
      description="Users active in the last 30 days"
    />
  );
}

export function ConversionsCard({ value, change }: { value: string | number; change?: MetricCardProps["change"] }) {
  return (
    <MetricCard
      title="Conversion Rate"
      value={value}
      icon={TrendingUp}
      change={change}
      description="Percentage of visitors who convert"
    />
  );
}

export function GrowthCard({ value, change }: { value: string | number; change?: MetricCardProps["change"] }) {
  return (
    <MetricCard
      title="Growth Rate"
      value={value}
      icon={TrendingUp}
      change={change}
      description="Month-over-month growth percentage"
    />
  );
}
