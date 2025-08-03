"use client";

import React, { useState, useMemo } from "react";
import { 
  ChevronUp, 
  ChevronDown, 
  Search, 
  ChevronLeft, 
  ChevronRight,
  TrendingUp,
  TrendingDown,
  Eye,
  Download
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DataTableSkeleton, FadeIn } from "./skeleton";
import { cn } from "@/lib/utils";
import { exportToCSV, formatDataForExport } from "@/lib/export-utils";

interface CampaignData {
  id: string;
  campaignName: string;
  clicks: number;
  conversions: number;
  revenue: number;
  roi: number;
  status: "active" | "paused" | "completed";
  startDate: string;
}

interface Column {
  key: keyof CampaignData;
  label: string;
  sortable?: boolean;
  formatter?: (value: CampaignData[keyof CampaignData], row: CampaignData) => React.ReactNode;
}

interface DataTableProps {
  data?: CampaignData[];
  columns?: Column[];
  className?: string;
  pageSize?: number;
  searchPlaceholder?: string;
  isUpdating?: boolean;
}

// Mock campaign performance data
const defaultData: CampaignData[] = [
  {
    id: "1",
    campaignName: "Summer Sale 2024",
    clicks: 15420,
    conversions: 1854,
    revenue: 87650,
    roi: 245.8,
    status: "active",
    startDate: "2024-06-01"
  },
  {
    id: "2",
    campaignName: "Black Friday Mega Sale",
    clicks: 28350,
    conversions: 3247,
    revenue: 156780,
    roi: 312.4,
    status: "completed",
    startDate: "2024-11-25"
  },
  {
    id: "3",
    campaignName: "Holiday Gift Guide",
    clicks: 9870,
    conversions: 892,
    revenue: 34560,
    roi: 187.3,
    status: "active",
    startDate: "2024-12-01"
  },
  {
    id: "4",
    campaignName: "New Year Fitness",
    clicks: 12450,
    conversions: 967,
    revenue: 28750,
    roi: 156.2,
    status: "paused",
    startDate: "2024-01-02"
  },
  {
    id: "5",
    campaignName: "Valentine's Day Special",
    clicks: 6780,
    conversions: 543,
    revenue: 19850,
    roi: 142.7,
    status: "completed",
    startDate: "2024-02-10"
  },
  {
    id: "6",
    campaignName: "Spring Collection Launch",
    clicks: 18920,
    conversions: 2156,
    revenue: 72340,
    roi: 298.5,
    status: "active",
    startDate: "2024-03-15"
  },
  {
    id: "7",
    campaignName: "Back to School Essentials",
    clicks: 11230,
    conversions: 1098,
    revenue: 41250,
    roi: 201.8,
    status: "completed",
    startDate: "2024-08-01"
  },
  {
    id: "8",
    campaignName: "Tech Week Deals",
    clicks: 22150,
    conversions: 1876,
    revenue: 89420,
    roi: 267.9,
    status: "active",
    startDate: "2024-07-20"
  }
];

// Default columns configuration
const defaultColumns: Column[] = [
  {
    key: "campaignName",
    label: "Campaign Name",
    sortable: true,
    formatter: (value, row) => (
      <div className="flex flex-col">
        <span className="font-medium text-gray-900 dark:text-gray-100">{value}</span>
        <span className="text-xs text-gray-500 dark:text-gray-400">
          Started: {new Date(row.startDate).toLocaleDateString()}
        </span>
      </div>
    )
  },
  {
    key: "clicks",
    label: "Clicks",
    sortable: true,
    formatter: (value) => (
      <span className="font-medium text-gray-900 dark:text-gray-100">
        {value.toLocaleString()}
      </span>
    )
  },
  {
    key: "conversions",
    label: "Conversions",
    sortable: true,
    formatter: (value) => (
      <span className="font-medium text-gray-900 dark:text-gray-100">
        {value.toLocaleString()}
      </span>
    )
  },
  {
    key: "revenue",
    label: "Revenue",
    sortable: true,
    formatter: (value) => (
      <span className="font-medium text-green-600 dark:text-green-400">
        ${value.toLocaleString()}
      </span>
    )
  },
  {
    key: "roi",
    label: "ROI%",
    sortable: true,
    formatter: (value) => {
      const roiValue = value as number;
      return (
        <div className="flex items-center space-x-1">
          {roiValue >= 200 ? (
            <TrendingUp className="h-4 w-4 text-green-500" />
          ) : (
            <TrendingDown className="h-4 w-4 text-orange-500" />
          )}
          <span className={cn(
            "font-medium",
            roiValue >= 200 
              ? "text-green-600 dark:text-green-400" 
              : "text-orange-600 dark:text-orange-400"
          )}>
            {roiValue.toFixed(2)}%
          </span>
        </div>
      );
    }
  },
  {
    key: "status",
    label: "Status",
    sortable: true,
    formatter: (value) => {
      const statusValue = value as string;
      return (
        <span className={cn(
          "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
          {
            "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400": statusValue === "active",
            "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400": statusValue === "paused",
            "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400": statusValue === "completed"
          }
        )}>
          {statusValue.charAt(0).toUpperCase() + statusValue.slice(1)}
        </span>
      );
    }
  }
];

type SortDirection = "asc" | "desc" | null;

export function DataTable({
  data = defaultData,
  columns = defaultColumns,
  className,
  pageSize = 5,
  searchPlaceholder = "Search campaigns...",
  isUpdating = false
}: DataTableProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortColumn, setSortColumn] = useState<keyof CampaignData | null>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Filter data based on search term
  const filteredData = useMemo(() => {
    if (!searchTerm) return data;
    
    return data.filter(row =>
      Object.values(row).some(value =>
        value.toString().toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
  }, [data, searchTerm]);

  // Sort filtered data
  const sortedData = useMemo(() => {
    if (!sortColumn || !sortDirection) return filteredData;
    
    return [...filteredData].sort((a, b) => {
      const aValue = a[sortColumn];
      const bValue = b[sortColumn];
      
      if (typeof aValue === "string" && typeof bValue === "string") {
        return sortDirection === "asc" 
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }
      
      if (typeof aValue === "number" && typeof bValue === "number") {
        return sortDirection === "asc" ? aValue - bValue : bValue - aValue;
      }
      
      return 0;
    });
  }, [filteredData, sortColumn, sortDirection]);

  // Paginate sorted data
  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return sortedData.slice(startIndex, startIndex + pageSize);
  }, [sortedData, currentPage, pageSize]);

  const totalPages = Math.ceil(sortedData.length / pageSize);

  const handleSort = (column: keyof CampaignData) => {
    if (sortColumn === column) {
      setSortDirection(prev => 
        prev === "asc" ? "desc" : prev === "desc" ? null : "asc"
      );
      if (sortDirection === "desc") {
        setSortColumn(null);
      }
    } else {
      setSortColumn(column);
      setSortDirection("asc");
    }
  };

  const handleSearch = (value: string) => {
    setSearchTerm(value);
    setCurrentPage(1); // Reset to first page when searching
  };

  const getSortIcon = (column: keyof CampaignData) => {
    if (sortColumn !== column) return <ChevronUp className="h-4 w-4 opacity-0" />;
    if (sortDirection === "asc") return <ChevronUp className="h-4 w-4 text-blue-600" />;
    if (sortDirection === "desc") return <ChevronDown className="h-4 w-4 text-blue-600" />;
    return <ChevronUp className="h-4 w-4 opacity-0" />;
  };

  const handleExportCSV = () => {
    const exportData = formatDataForExport(sortedData);
    exportToCSV(exportData, 'campaign-performance');
  };

  return (
    <FadeIn
      isLoading={isUpdating}
      skeleton={<DataTableSkeleton rows={pageSize} />}
      className="w-full"
    >
      <div className={cn(
        "w-full bg-gradient-to-br from-white via-white to-gray-50/50 dark:from-gray-800 dark:via-gray-800 dark:to-gray-900/50",
        "rounded-2xl border border-gray-200/50 dark:border-gray-700/50",
        "shadow-sm hover:shadow-xl hover:shadow-gray-200/20 dark:hover:shadow-gray-900/20",
        "transition-all duration-300 ease-out backdrop-blur-sm",
        className
      )}>
      {/* Header */}
      <div className="p-6 border-b border-gray-200/30 dark:border-gray-700/30 bg-gradient-to-r from-transparent via-white/10 to-transparent dark:from-transparent dark:via-gray-800/10 dark:to-transparent backdrop-blur-sm rounded-t-2xl">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              Campaign Performance
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Monitor and analyze your marketing campaign results
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            {/* Export Buttons */}
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleExportCSV}
                className="hover:bg-gradient-to-r hover:from-green-50 hover:to-emerald-50 hover:border-green-300/60 hover:text-green-700 dark:hover:from-green-900/30 dark:hover:to-emerald-900/30 dark:hover:border-green-600/60 dark:hover:text-green-400 transition-all duration-300 shadow-sm hover:shadow-lg hover:shadow-green-200/30 dark:hover:shadow-green-900/20 rounded-xl backdrop-blur-sm"
                title="Export as CSV file"
              >
                <Download className="h-4 w-4 mr-2" />
                CSV
              </Button>
            </div>
            
            {/* Search */}
            <div className="relative max-w-sm">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder={searchPlaceholder}
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value)}
                className="pl-10 rounded-xl bg-gradient-to-r from-white via-white to-gray-50/50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800/50 border-gray-200/60 dark:border-gray-700/60 focus:border-blue-300/60 dark:focus:border-blue-600/60 transition-all duration-300 shadow-sm hover:shadow-md focus:shadow-lg backdrop-blur-sm"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gradient-to-r from-gray-50 via-gray-50 to-white/50 dark:from-gray-700/80 dark:via-gray-700/80 dark:to-gray-800/50 backdrop-blur-sm rounded-t-xl">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  className={cn(
                    "px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider",
                    column.sortable && "cursor-pointer hover:bg-gradient-to-r hover:from-gray-100 hover:to-white dark:hover:from-gray-600 dark:hover:to-gray-700 transition-all duration-200 rounded-lg"
                  )}
                  onClick={() => column.sortable && handleSort(column.key)}
                >
                  <div className="flex items-center space-x-1">
                    <span>{column.label}</span>
                    {column.sortable && getSortIcon(column.key)}
                  </div>
                </th>
              ))}
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-gradient-to-b from-white via-white to-gray-50/30 dark:from-gray-800 dark:via-gray-800 dark:to-gray-900/30 divide-y divide-gray-200/50 dark:divide-gray-700/50">
            {paginatedData.map((row) => (
              <tr key={row.id} className="hover:bg-gradient-to-r hover:from-gray-50 hover:to-white dark:hover:from-gray-700/50 dark:hover:to-gray-800/50 transition-all duration-200 hover:shadow-sm">
                {columns.map((column) => (
                  <td key={column.key} className="px-6 py-4 whitespace-nowrap">
                    {column.formatter 
                      ? column.formatter(row[column.key], row)
                      : row[column.key]
                    }
                  </td>
                ))}
                <td className="px-6 py-4 whitespace-nowrap text-right">
                  <Button variant="ghost" size="sm">
                    <Eye className="h-4 w-4" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Stacked View */}
      <div className="md:hidden divide-y divide-gray-200/50 dark:divide-gray-700/50">
        {paginatedData.map((row) => (
          <div key={row.id} className="p-4 space-y-3 hover:bg-gradient-to-r hover:from-gray-50 hover:to-white dark:hover:from-gray-700/30 dark:hover:to-gray-800/30 transition-all duration-200 rounded-xl mx-2 hover:shadow-sm">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-medium text-gray-900 dark:text-gray-100">
                  {row.campaignName}
                </h4>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Started: {new Date(row.startDate).toLocaleDateString()}
                </p>
              </div>
              <div className="flex items-center space-x-2">
                {defaultColumns[5].formatter?.(row.status, row)}
                <Button variant="ghost" size="sm">
                  <Eye className="h-4 w-4" />
                </Button>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-500 dark:text-gray-400">Clicks:</span>
                <span className="ml-1 font-medium text-gray-900 dark:text-gray-100">
                  {row.clicks.toLocaleString()}
                </span>
              </div>
              <div>
                <span className="text-gray-500 dark:text-gray-400">Conversions:</span>
                <span className="ml-1 font-medium text-gray-900 dark:text-gray-100">
                  {row.conversions.toLocaleString()}
                </span>
              </div>
              <div>
                <span className="text-gray-500 dark:text-gray-400">Revenue:</span>
                <span className="ml-1 font-medium text-green-600 dark:text-green-400">
                  ${row.revenue.toLocaleString()}
                </span>
              </div>
              <div className="flex items-center">
                <span className="text-gray-500 dark:text-gray-400">ROI:</span>
                <div className="ml-1 flex items-center space-x-1">
                  {row.roi >= 200 ? (
                    <TrendingUp className="h-3 w-3 text-green-500" />
                  ) : (
                    <TrendingDown className="h-3 w-3 text-orange-500" />
                  )}
                  <span className={cn(
                    "font-medium",
                    row.roi >= 200 
                      ? "text-green-600 dark:text-green-400" 
                      : "text-orange-600 dark:text-orange-400"
                  )}>
                    {row.roi.toFixed(2)}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="px-6 py-4 border-t border-gray-200/30 dark:border-gray-700/30 bg-gradient-to-r from-transparent via-gray-50/20 to-transparent dark:from-transparent dark:via-gray-800/20 dark:to-transparent backdrop-blur-sm rounded-b-2xl">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Showing {((currentPage - 1) * pageSize) + 1} to {Math.min(currentPage * pageSize, sortedData.length)} of {sortedData.length} results
            </div>
            
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeft className="h-4 w-4" />
                Previous
              </Button>
              
              <div className="flex items-center space-x-1">
                {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                  const page = i + 1;
                  return (
                    <Button
                      key={page}
                      variant={currentPage === page ? "default" : "ghost"}
                      size="sm"
                      onClick={() => setCurrentPage(page)}
                      className="w-8 h-8 p-0"
                    >
                      {page}
                    </Button>
                  );
                })}
                {totalPages > 5 && (
                  <>
                    <span className="text-gray-400">...</span>
                    <Button
                      variant={currentPage === totalPages ? "default" : "ghost"}
                      size="sm"
                      onClick={() => setCurrentPage(totalPages)}
                      className="w-8 h-8 p-0"
                    >
                      {totalPages}
                    </Button>
                  </>
                )}
              </div>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
      </div>
    </FadeIn>
  );
}
