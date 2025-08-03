"use client";

import { cn } from "@/lib/utils";

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
}

export function Skeleton({ className, ...props }: SkeletonProps) {
  return (
    <div
      className={cn(
        "animate-skeleton rounded-md bg-gray-200 dark:bg-gray-700",
        className
      )}
      {...props}
    />
  );
}

// Metric Card Skeleton
export function MetricCardSkeleton() {
  return (
    <div className="bg-gradient-to-br from-white via-white to-gray-50/80 dark:from-gray-800 dark:via-gray-800 dark:to-gray-900/80 rounded-2xl p-6 border border-gray-200/40 dark:border-gray-700/40 backdrop-blur-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="space-y-2">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-8 w-32" />
        </div>
        <Skeleton className="h-12 w-12 rounded-2xl" />
      </div>
      
      <div className="flex items-center space-x-2">
        <Skeleton className="h-4 w-4 rounded" />
        <Skeleton className="h-4 w-16" />
        <Skeleton className="h-3 w-20" />
      </div>
    </div>
  );
}

// Chart Skeleton
export function ChartSkeleton({ height = "h-80" }: { height?: string }) {
  return (
    <div className="bg-gradient-to-br from-white via-white to-gray-50/50 dark:from-gray-800 dark:via-gray-800 dark:to-gray-900/50 rounded-2xl p-6 border border-gray-200/40 dark:border-gray-700/40 backdrop-blur-sm">
      <div className="space-y-4">
        {/* Chart Header */}
        <div className="space-y-2">
          <Skeleton className="h-6 w-48" />
          <Skeleton className="h-4 w-64" />
        </div>
        
        {/* Chart Area */}
        <div className={cn("relative", height)}>
          <div className="absolute inset-0 flex items-end justify-between px-4 pb-4">
            {/* Skeleton bars for bar chart */}
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className="flex flex-col items-center space-y-2">
                <Skeleton 
                  className="w-8 rounded-t-xl"
                  style={{ height: `${Math.random() * 60 + 20}%` }}
                />
                <Skeleton className="h-3 w-6" />
              </div>
            ))}
          </div>
          
          {/* Chart overlay with shimmer effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 animate-pulse" />
        </div>
        
        {/* Chart Legend */}
        <div className="flex justify-center space-x-4">
          {Array.from({ length: 3 }, (_, i) => (
            <div key={i} className="flex items-center space-x-2">
              <Skeleton className="h-3 w-3 rounded-full" />
              <Skeleton className="h-3 w-16" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Donut Chart Skeleton
export function DonutChartSkeleton() {
  return (
    <div className="bg-gradient-to-br from-white via-white to-gray-50/50 dark:from-gray-800 dark:via-gray-800 dark:to-gray-900/50 rounded-2xl p-6 border border-gray-200/40 dark:border-gray-700/40 backdrop-blur-sm">
      <div className="space-y-4">
        {/* Chart Header */}
        <div className="space-y-2">
          <Skeleton className="h-6 w-40" />
          <Skeleton className="h-4 w-56" />
        </div>
        
        {/* Donut Chart */}
        <div className="relative h-80 flex items-center justify-center">
          {/* Outer circle */}
          <div className="relative">
            <Skeleton className="h-40 w-40 rounded-full" />
            {/* Inner circle (donut hole) */}
            <div className="absolute inset-6 bg-gradient-to-br from-white via-white to-gray-50/50 dark:from-gray-800 dark:via-gray-800 dark:to-gray-900/50 rounded-full flex items-center justify-center backdrop-blur-sm">
              <div className="text-center space-y-1">
                <Skeleton className="h-6 w-12 mx-auto" />
                <Skeleton className="h-3 w-16 mx-auto" />
              </div>
            </div>
          </div>
        </div>
        
        {/* Legend Grid */}
        <div className="grid grid-cols-2 gap-4">
          {Array.from({ length: 4 }, (_, i) => (
            <div key={i} className="text-center p-3 rounded-2xl bg-gradient-to-br from-gray-50 via-gray-50 to-white dark:from-gray-700/50 dark:via-gray-700/50 dark:to-gray-800/50 backdrop-blur-sm">
              <div className="flex items-center justify-center mb-2">
                <Skeleton className="w-4 h-4 rounded-full" />
              </div>
              <Skeleton className="h-5 w-16 mx-auto mb-1" />
              <Skeleton className="h-3 w-12 mx-auto mb-1" />
              <Skeleton className="h-4 w-10 mx-auto" />
            </div>
          ))}
        </div>
        
        {/* Total Users */}
        <div className="text-center p-3 rounded-2xl bg-gradient-to-r from-blue-50 via-blue-50 to-blue-100 dark:from-blue-900/30 dark:via-blue-900/20 dark:to-blue-800/30 border border-blue-200/60 dark:border-blue-800/60 backdrop-blur-sm">
          <Skeleton className="h-4 w-32 mx-auto" />
        </div>
      </div>
    </div>
  );
}

// Data Table Skeleton
export function DataTableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="bg-gradient-to-br from-white via-white to-gray-50/50 dark:from-gray-800 dark:via-gray-800 dark:to-gray-900/50 rounded-2xl border border-gray-200/40 dark:border-gray-700/40 backdrop-blur-sm">
      {/* Header */}
      <div className="p-6 border-b border-gray-200/30 dark:border-gray-700/30 bg-gradient-to-r from-transparent via-white/10 to-transparent dark:from-transparent dark:via-gray-800/10 dark:to-transparent backdrop-blur-sm rounded-t-2xl">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-2">
            <Skeleton className="h-6 w-48" />
            <Skeleton className="h-4 w-64" />
          </div>
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            {/* Export Buttons */}
            <div className="flex items-center space-x-2">
              <Skeleton className="h-8 w-16 rounded-xl" />
              <Skeleton className="h-8 w-16 rounded-xl" />
            </div>
            
            {/* Search */}
            <Skeleton className="h-10 w-64 rounded-xl" />
          </div>
        </div>
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gradient-to-r from-gray-50 via-gray-50 to-white/50 dark:from-gray-700/80 dark:via-gray-700/80 dark:to-gray-800/50 backdrop-blur-sm rounded-t-xl">
            <tr>
              {Array.from({ length: 6 }, (_, i) => (
                <th key={i} className="px-6 py-3">
                  <Skeleton className="h-4 w-20" />
                </th>
              ))}
              <th className="px-6 py-3">
                <Skeleton className="h-4 w-16 ml-auto" />
              </th>
            </tr>
          </thead>
          <tbody className="bg-gradient-to-b from-white via-white to-gray-50/30 dark:from-gray-800 dark:via-gray-800 dark:to-gray-900/30 divide-y divide-gray-200/50 dark:divide-gray-700/50">
            {Array.from({ length: rows }, (_, rowIndex) => (
              <tr key={rowIndex} className="hover:bg-gradient-to-r hover:from-gray-50 hover:to-white dark:hover:from-gray-700/50 dark:hover:to-gray-800/50 transition-all duration-200">
                {Array.from({ length: 6 }, (_, colIndex) => (
                  <td key={colIndex} className="px-6 py-4 whitespace-nowrap">
                    {colIndex === 0 ? (
                      <div className="space-y-1">
                        <Skeleton className="h-4 w-32" />
                        <Skeleton className="h-3 w-24" />
                      </div>
                    ) : colIndex === 4 ? (
                      <div className="flex items-center space-x-1">
                        <Skeleton className="h-4 w-4" />
                        <Skeleton className="h-4 w-12" />
                      </div>
                    ) : colIndex === 5 ? (
                      <Skeleton className="h-6 w-16 rounded-2xl" />
                    ) : (
                      <Skeleton className="h-4 w-16" />
                    )}
                  </td>
                ))}
                <td className="px-6 py-4 whitespace-nowrap text-right">
                  <Skeleton className="h-8 w-8 rounded-xl ml-auto" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Stacked View */}
      <div className="md:hidden divide-y divide-gray-200/50 dark:divide-gray-700/50">
        {Array.from({ length: rows }, (_, i) => (
          <div key={i} className="p-4 space-y-3 hover:bg-gradient-to-r hover:from-gray-50 hover:to-white dark:hover:from-gray-700/30 dark:hover:to-gray-800/30 transition-all duration-200 rounded-2xl mx-2">
            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <Skeleton className="h-5 w-48" />
                <Skeleton className="h-4 w-32" />
              </div>
              <div className="flex items-center space-x-2">
                <Skeleton className="h-6 w-16 rounded-2xl" />
                <Skeleton className="h-8 w-8 rounded-xl" />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {Array.from({ length: 4 }, (_, j) => (
                <div key={j} className="flex items-center">
                  <Skeleton className="h-4 w-16" />
                  <Skeleton className="h-4 w-12 ml-2" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="px-6 py-4 border-t border-gray-200/30 dark:border-gray-700/30 bg-gradient-to-r from-transparent via-gray-50/20 to-transparent dark:from-transparent dark:via-gray-800/20 dark:to-transparent backdrop-blur-sm rounded-b-2xl">
        <div className="flex items-center justify-between">
          <Skeleton className="h-4 w-48" />
          
          <div className="flex items-center space-x-2">
            <Skeleton className="h-8 w-20 rounded-xl" />
            <div className="flex items-center space-x-1">
              {Array.from({ length: 3 }, (_, i) => (
                <Skeleton key={i} className="h-8 w-8 rounded-xl" />
              ))}
            </div>
            <Skeleton className="h-8 w-16 rounded-xl" />
          </div>
        </div>
      </div>
    </div>
  );
}

// Fade-in wrapper component
interface FadeInProps {
  children: React.ReactNode;
  isLoading: boolean;
  skeleton: React.ReactNode;
  className?: string;
  delay?: number;
}

export function FadeIn({ 
  children, 
  isLoading, 
  skeleton, 
  className,
  delay = 0 
}: FadeInProps) {
  return (
    <div className={cn("transition-all duration-500 ease-in-out", className)}>
      {isLoading ? (
        <div 
          className="animate-in fade-in duration-300"
          style={{ animationDelay: `${delay}ms` }}
        >
          {skeleton}
        </div>
      ) : (
        <div 
          className="animate-in fade-in duration-500"
          style={{ animationDelay: `${delay}ms` }}
        >
          {children}
        </div>
      )}
    </div>
  );
}
