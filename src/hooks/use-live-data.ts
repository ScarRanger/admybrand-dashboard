"use client";

import { useState, useEffect, useCallback } from "react";
import { DateRange } from "@/components/ui/date-range-filter";
import { generateMockData, MockData } from "@/lib/mock-data";

interface UseLiveDataOptions {
  dateRange: DateRange;
  updateInterval?: number; // in milliseconds
  enabled?: boolean;
}

export function useLiveData({ 
  dateRange, 
  updateInterval = 30000, // 30 seconds
  enabled = true 
}: UseLiveDataOptions) {
  const [data, setData] = useState<MockData>(() => generateMockData(dateRange));
  const [isUpdating, setIsUpdating] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

  const refreshData = useCallback(() => {
    if (!enabled) return;
    
    setIsUpdating(true);
    
    // Simulate API delay
    setTimeout(() => {
      const newData = generateMockData(dateRange);
      
      // Add some randomization to make it feel more live
      const variation = 0.1; // ±10% variation
      
      newData.revenue = `$${(
        parseFloat(newData.revenue.replace(/[$,]/g, '')) * 
        (1 + (Math.random() - 0.5) * variation)
      ).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
      
      newData.users = Math.floor(
        newData.users * (1 + (Math.random() - 0.5) * variation)
      );
      
      const conversionValue = parseFloat(newData.conversionRate.replace('%', ''));
      newData.conversionRate = `${(
        conversionValue * (1 + (Math.random() - 0.5) * variation)
      ).toFixed(2)}%`;
      
      newData.growth = Math.floor(
        newData.growth * (1 + (Math.random() - 0.5) * variation)
      );

      // Update chart data with variations
      newData.revenueData = newData.revenueData.map(item => ({
        ...item,
        current: Math.floor(item.current * (1 + (Math.random() - 0.5) * variation)),
        previous: Math.floor(item.previous * (1 + (Math.random() - 0.5) * variation))
      }));

      newData.userAcquisitionData = newData.userAcquisitionData.map(item => ({
        ...item,
        users: Math.floor(item.users * (1 + (Math.random() - 0.5) * variation)),
        growth: parseFloat((item.growth * (1 + (Math.random() - 0.5) * variation)).toFixed(2))
      }));

      // Update table data with variations and ensure ROI is properly rounded
      newData.tableData = newData.tableData.map(item => ({
        ...item,
        clicks: Math.floor(item.clicks * (1 + (Math.random() - 0.5) * variation)),
        conversions: Math.floor(item.conversions * (1 + (Math.random() - 0.5) * variation)),
        revenue: Math.floor(item.revenue * (1 + (Math.random() - 0.5) * variation)),
        roi: parseFloat((item.roi * (1 + (Math.random() - 0.5) * variation)).toFixed(2))
      }));

      setData(newData);
      setLastUpdated(new Date());
      setIsUpdating(false);
    }, 1000); // 1 second delay to show updating state
  }, [dateRange, enabled]);

  // Auto-refresh effect
  useEffect(() => {
    if (!enabled) return;

    const interval = setInterval(refreshData, updateInterval);
    return () => clearInterval(interval);
  }, [refreshData, updateInterval, enabled]);

  // Update data when date range changes
  useEffect(() => {
    setData(generateMockData(dateRange));
    setLastUpdated(new Date());
  }, [dateRange]);

  return {
    data,
    isUpdating,
    lastUpdated,
    refreshData
  };
}
