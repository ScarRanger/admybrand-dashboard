"use client";

import { 
  DashboardLayout, 
  MetricCard, 
  Button, 
  RevenueLineChart, 
  UserBarChart, 
  ConversionDonutChart,
  DataTable,
  DateRangeFilter
} from "@/components";
import { DollarSign, Users, TrendingUp, Target, RefreshCw } from "lucide-react";
import { useState } from "react";
import { DateRange } from "@/components/ui/date-range-filter";
import { useLiveData } from "@/hooks/use-live-data";

export default function Home() {
  const [dateRange, setDateRange] = useState<DateRange>("30days");
  
  const { 
    data: mockData, 
    isUpdating, 
    lastUpdated, 
    refreshData 
  } = useLiveData({ 
    dateRange, 
    updateInterval: 30000, // 30 seconds
    enabled: true 
  });

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Dashboard</h2>
            <div className="flex items-center space-x-2">
              <p className="text-gray-600 dark:text-gray-400">Welcome to ADmyBRAND Insights</p>
              {lastUpdated && (
                <span className="text-xs text-gray-500 dark:text-gray-500">
                  • Last updated: {lastUpdated.toLocaleTimeString()}
                </span>
              )}
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <DateRangeFilter 
              value={dateRange} 
              onValueChange={setDateRange} 
            />
            <Button 
              onClick={refreshData} 
              variant="outline"
              disabled={isUpdating}
              className="relative rounded-xl bg-gradient-to-r from-white via-white to-gray-50/50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800/50 border-gray-200/60 dark:border-gray-700/60 hover:border-blue-300/60 dark:hover:border-blue-600/60 hover:shadow-lg transition-all duration-300 backdrop-blur-sm"
            >
              {isUpdating ? (
                <>
                  <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                  Updating...
                </>
              ) : (
                <>
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Refresh Data
                </>
              )}
            </Button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {/* Metric Cards */}
          <MetricCard
            title="Total Revenue"
            value={mockData.revenue}
            icon={DollarSign}
            change={{ value: 20.1, type: "positive" }}
            description="Revenue generated this period"
            isUpdating={isUpdating}
          />
          
          <MetricCard
            title="Active Users"
            value={mockData.users}
            icon={Users}
            change={{ value: 180.1, type: "positive" }}
            description="Users active in the selected period"
            isUpdating={isUpdating}
          />
          
          <MetricCard
            title="Conversion Rate"
            value={mockData.conversionRate}
            icon={Target}
            change={{ value: 19, type: "negative" }}
            description="Percentage of visitors who convert"
            isUpdating={isUpdating}
          />
          
          <MetricCard
            title="Growth Rate"
            value={mockData.growth}
            icon={TrendingUp}
            change={{ value: 201, type: "positive" }}
            description="Growth in the selected period"
            isUpdating={isUpdating}
          />
        </div>
        
        {/* Charts Section */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 md:gap-6">
          {/* Revenue Line Chart */}
          <div className="xl:col-span-2">
            <RevenueLineChart data={mockData.revenueData} isUpdating={isUpdating} />
          </div>
          
          {/* User Bar Chart */}
          <UserBarChart data={mockData.userAcquisitionData} isUpdating={isUpdating} />
          
          {/* Conversion Donut Chart */}
          <ConversionDonutChart data={mockData.conversionData} isUpdating={isUpdating} />
        </div>
        
        {/* Data Table Section */}
        <div>
          <DataTable data={mockData.tableData} isUpdating={isUpdating} />
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
          <div className="bg-gradient-to-br from-white via-white to-gray-50/50 dark:from-gray-800 dark:via-gray-800 dark:to-gray-900/50 p-6 rounded-2xl shadow-sm hover:shadow-xl hover:shadow-gray-200/20 dark:hover:shadow-gray-900/20 border border-gray-200/40 dark:border-gray-700/40 transition-all duration-300 backdrop-blur-sm">
            <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-4">Recent Activity</h3>
            <div className="space-y-3">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full mr-3 shadow-sm"></div>
                <p className="text-sm text-gray-600 dark:text-gray-400">New user registered</p>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-gradient-to-r from-green-500 to-green-600 rounded-full mr-3 shadow-sm"></div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Campaign completed successfully</p>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full mr-3 shadow-sm"></div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Report generated</p>
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-white via-white to-gray-50/50 dark:from-gray-800 dark:via-gray-800 dark:to-gray-900/50 p-6 rounded-2xl shadow-sm hover:shadow-xl hover:shadow-gray-200/20 dark:hover:shadow-gray-900/20 border border-gray-200/40 dark:border-gray-700/40 transition-all duration-300 backdrop-blur-sm">
            <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <button 
                onClick={() => alert('Create New Campaign functionality would go here')}
                className="w-full text-left px-4 py-3 text-sm text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/30 dark:hover:to-purple-900/30 rounded-xl transition-all duration-200 backdrop-blur-sm hover:shadow-md"
              >
                Create New Campaign
              </button>
              <button 
                onClick={() => alert('Generate Report functionality would go here')}
                className="w-full text-left px-4 py-3 text-sm text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/30 dark:hover:to-purple-900/30 rounded-xl transition-all duration-200 backdrop-blur-sm hover:shadow-md"
              >
                Generate Report
              </button>
              <button 
                onClick={() => alert('View Analytics functionality would go here')}
                className="w-full text-left px-4 py-3 text-sm text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/30 dark:hover:to-purple-900/30 rounded-xl transition-all duration-200 backdrop-blur-sm hover:shadow-md"
              >
                View Analytics
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
