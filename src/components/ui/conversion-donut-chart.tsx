"use client";

import React from "react";
import {
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    Tooltip,
    Legend,
} from "recharts";
import { cn } from "@/lib/utils";
import { DonutChartSkeleton, FadeIn } from "./skeleton";

interface ConversionData {
    name: string;
    value: number;
    fill?: string;
    percentage?: number;
}

interface ConversionDonutChartProps {
    data?: ConversionData[];
    className?: string;
    isUpdating?: boolean;
}

const defaultData: ConversionData[] = [
    { name: "Converted", value: 1250, percentage: 12.5 },
    { name: "In Progress", value: 2100, percentage: 21.0 },
    { name: "Abandoned", value: 3150, percentage: 31.5 },
    { name: "New Visitors", value: 3500, percentage: 35.0 },
];

const colors = ["#10b981", "#f59e0b", "#ef4444", "#6b7280"];
const darkModeColors = ["#059669", "#d97706", "#dc2626", "#4b5563"];

const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
        const data = payload[0].payload;
        return (
            <div className="bg-white dark:bg-gray-800 p-3 rounded-lg shadow-xl border border-gray-200 dark:border-gray-600 z-50 min-w-[140px]">
                <div className="space-y-2">
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                        {data.name}
                    </p>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                        <div>
                            <span className="text-gray-600 dark:text-gray-400">Count:</span>
                            <div className="font-semibold text-gray-900 dark:text-gray-100">
                                {data.value.toLocaleString()}
                            </div>
                        </div>
                        <div>
                            <span className="text-gray-600 dark:text-gray-400">Percent:</span>
                            <div className="font-semibold text-gray-900 dark:text-gray-100">
                                {data.percentage.toFixed(1)}%
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }
    return null;
};

const CustomLegend = ({ payload }: any) => (
    <div className="flex flex-wrap justify-center gap-4 mt-4">
        {payload.map((entry: any, index: number) => (
            <div key={index} className="flex items-center space-x-2">
                <div
                    className="w-3 h-3 rounded-full"
                    style={{
                        backgroundColor: entry.color,
                        filter: 'brightness(1) dark:brightness(0.8)'
                    }}
                />
                <span className="text-sm text-gray-600 dark:text-gray-400">
                    {entry.value} ({entry.payload.percentage.toFixed(1)}%)
                </span>
            </div>
        ))}
    </div>
);

export function ConversionDonutChart({
    data = defaultData,
    className,
    isUpdating = false,
}: ConversionDonutChartProps) {
    const [activeIndex, setActiveIndex] = React.useState<number>(-1);

    const isDarkMode = typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches;

    const totalUsers = data.reduce((sum, item) => sum + item.value, 0);

    const dataWithPercentages = data.map((item, index) => ({
        ...item,
        percentage: item.percentage || (item.value / totalUsers) * 100,
        fill: item.fill || colors[index % colors.length],
        darkFill: darkModeColors[index % darkModeColors.length]
    }));

    const conversionRate = dataWithPercentages.find((item) => item.name === "Converted")?.percentage || 0;

    return (
        <FadeIn
            isLoading={isUpdating}
            skeleton={<DonutChartSkeleton />}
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
                        Conversion Funnel
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                        User journey and conversion breakdown
                    </p>
                </div>

                <div className="relative h-80 px-4">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                            <defs>
                                {colors.map((color, index) => (
                                    <linearGradient
                                        key={index}
                                        id={`donutGradient${index}`}
                                        x1="0"
                                        y1="0"
                                        x2="1"
                                        y2="1"
                                    >
                                        <stop offset="5%" stopColor={color} stopOpacity={1} />
                                        <stop offset="95%" stopColor={color} stopOpacity={0.85} />
                                    </linearGradient>
                                ))}
                                {darkModeColors.map((color, index) => (
                                    <linearGradient
                                        key={`dark-${index}`}
                                        id={`donutGradientDark${index}`}
                                        x1="0"
                                        y1="0"
                                        x2="1"
                                        y2="1"
                                    >
                                        <stop offset="5%" stopColor={color} stopOpacity={1} />
                                        <stop offset="95%" stopColor={color} stopOpacity={0.85} />
                                    </linearGradient>
                                ))}
                            </defs>

                            <Pie
                                data={dataWithPercentages}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                outerRadius={80}
                                innerRadius={50}
                                fill="#8884d8"
                                dataKey="value"
                                activeIndex={activeIndex}
                                onMouseEnter={(_, index) => setActiveIndex(index)}
                                onMouseLeave={() => setActiveIndex(-1)}
                                animationBegin={0}
                                animationDuration={1000}
                                animationEasing="ease-out"
                            >
                                {dataWithPercentages.map((entry, index) => (
                                    <Cell
                                        key={`cell-${index}`}
                                        fill={`url(#${isDarkMode ? 'donutGradientDark' : 'donutGradient'}${index % colors.length})`}
                                        opacity={activeIndex === index ? 1 : 0.7}
                                        style={{
                                            transition: 'opacity 0.3s ease',
                                        }}
                                    />
                                ))}
                            </Pie>

                            <Tooltip
                                content={<CustomTooltip />}
                                cursor={{ fill: 'transparent' }}
                                wrapperStyle={{
                                    zIndex: 1000,
                                    overflow: 'visible',
                                    pointerEvents: 'auto',
                                    transform: 'translateX(120px)'  // Shift tooltip outside right
                                }}
                            />
                            <Legend content={<CustomLegend />} />
                        </PieChart>
                    </ResponsiveContainer>

                    {/* Center Text Box - Fixed Size */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-50">
                        <div className="flex flex-col items-center justify-center px-2 py-1 bg-white/90 dark:bg-gray-800/90 rounded-md backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 max-w-[70px] sm:max-w-[90px]">
                            <div className="text-base sm:text-lg font-bold text-gray-900 dark:text-gray-100 leading-none truncate">
                                {conversionRate.toFixed(2)}%
                            </div>
                            <div className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 mt-0.5 leading-tight text-center">
                                Conversion Rate
                            </div>
                        </div>
                    </div>
                </div>

                {/* Summary Stats */}
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {data.map((item, index) => {
                        const colorIndex = index % colors.length;
                        return (
                            <div
                                key={item.name}
                                className="text-center p-4 rounded-2xl bg-gradient-to-br from-gray-50 via-gray-50 to-white dark:from-gray-700/50 dark:via-gray-700/50 dark:to-gray-800/50 backdrop-blur-sm border border-gray-200/30 dark:border-gray-600/30 hover:shadow-sm transition-all duration-200 min-w-0"
                            >
                                <div className="flex items-center justify-center mb-2">
                                    <div
                                        className="w-4 h-4 rounded-full"
                                        style={{
                                            backgroundColor: colors[colorIndex],
                                            filter: 'brightness(1) dark:brightness(0.8)'
                                        }}
                                    />
                                </div>
                                <div className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">
                                    {item.value.toLocaleString()}
                                </div>
                                <div className="text-xs text-gray-500 dark:text-gray-400 text-center px-1 leading-tight">
                                    {item.name} {item.percentage?.toFixed(1) || ((item.value / totalUsers) * 100).toFixed(1)}%
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Total Users */}
                <div className="mt-4 text-center p-3 rounded-2xl bg-gradient-to-r from-blue-50 via-blue-50 to-blue-100 dark:from-blue-900/30 dark:via-blue-900/20 dark:to-blue-800/30 border border-blue-200/60 dark:border-blue-800/60 backdrop-blur-sm">
                    <div className="text-sm text-blue-600 dark:text-blue-400">
                        Total Users: <span className="font-semibold">{totalUsers.toLocaleString()}</span>
                    </div>
                </div>
            </div>
        </FadeIn>
    );
}
