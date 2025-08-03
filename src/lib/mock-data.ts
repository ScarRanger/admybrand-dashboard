import { DateRange } from "@/components/ui/date-range-filter";

// Mock data generators based on date range
export interface MockData {
  revenue: string;
  users: number;
  conversionRate: string;
  growth: number;
  revenueData: Array<{ name: string; current: number; previous: number }>;
  userAcquisitionData: Array<{ channel: string; users: number; growth: number }>;
  conversionData: Array<{ name: string; value: number; fill: string }>;
  tableData: Array<{
    id: string;
    campaignName: string;
    clicks: number;
    conversions: number;
    revenue: number;
    roi: number;
    status: "active" | "paused" | "completed";
    startDate: string;
  }>;
}

export function generateMockData(dateRange: DateRange): MockData {
  const now = new Date();
  
  switch (dateRange) {
    case "today":
      return {
        revenue: "$12,847.32",
        users: 523,
        conversionRate: "15.2%",
        growth: 127,
        revenueData: [
          { name: "00:00", current: 1200, previous: 980 },
          { name: "04:00", current: 2100, previous: 1800 },
          { name: "08:00", current: 4500, previous: 3200 },
          { name: "12:00", current: 8900, previous: 6800 },
          { name: "16:00", current: 11200, previous: 8900 },
          { name: "20:00", current: 12847, previous: 10200 },
          { name: "23:59", current: 12847, previous: 10500 }
        ],
        userAcquisitionData: [
          { channel: "Social Media", users: 189, growth: 18.2 },
          { channel: "Search", users: 154, growth: 12.1 },
          { channel: "Direct", users: 98, growth: 8.7 },
          { channel: "Email", users: 82, growth: 15.3 }
        ],
        conversionData: [
          { name: "Converted", value: 79, fill: "#10b981" },
          { name: "In Progress", value: 156, fill: "#f59e0b" },
          { name: "Not Converted", value: 288, fill: "#ef4444" }
        ],
        tableData: [
          {
            id: "1",
            campaignName: "Morning Flash Sale",
            clicks: 1240,
            conversions: 89,
            revenue: 4250,
            roi: 187.5,
            status: "active",
            startDate: now.toISOString().split('T')[0]
          },
          {
            id: "2", 
            campaignName: "Afternoon Boost",
            clicks: 980,
            conversions: 67,
            revenue: 3150,
            roi: 156.2,
            status: "active",
            startDate: now.toISOString().split('T')[0]
          }
        ]
      };

    case "7days":
      return {
        revenue: "$89,543.21",
        users: 4267,
        conversionRate: "13.8%",
        growth: 892,
        revenueData: [
          { name: "Mon", current: 8200, previous: 7100 },
          { name: "Tue", current: 12400, previous: 10800 },
          { name: "Wed", current: 15600, previous: 13200 },
          { name: "Thu", current: 18900, previous: 16500 },
          { name: "Fri", current: 22100, previous: 19800 },
          { name: "Sat", current: 19800, previous: 17600 },
          { name: "Sun", current: 16200, previous: 14200 }
        ],
        userAcquisitionData: [
          { channel: "Social Media", users: 1456, growth: 22.5 },
          { channel: "Search", users: 1189, growth: 18.9 },
          { channel: "Direct", users: 876, growth: 14.2 },
          { channel: "Email", users: 746, growth: 19.7 }
        ],
        conversionData: [
          { name: "Converted", value: 589, fill: "#10b981" },
          { name: "In Progress", value: 1124, fill: "#f59e0b" },
          { name: "Not Converted", value: 2554, fill: "#ef4444" }
        ],
        tableData: [
          {
            id: "1",
            campaignName: "Weekly Flash Sale",
            clicks: 8920,
            conversions: 756,
            revenue: 34580,
            roi: 245.8,
            status: "active",
            startDate: "2024-12-25"
          },
          {
            id: "2",
            campaignName: "New Year Prep",
            clicks: 12450,
            conversions: 1024,
            revenue: 48720,
            roi: 198.5,
            status: "active", 
            startDate: "2024-12-26"
          },
          {
            id: "3",
            campaignName: "Winter Clearance",
            clicks: 6780,
            conversions: 432,
            revenue: 18960,
            roi: 167.3,
            status: "paused",
            startDate: "2024-12-28"
          }
        ]
      };

    case "30days":
      return {
        revenue: "$345,231.89",
        users: 18420,
        conversionRate: "12.5%",
        growth: 3847,
        revenueData: [
          { name: "Week 1", current: 78200, previous: 68100 },
          { name: "Week 2", current: 89400, previous: 76800 },
          { name: "Week 3", current: 92600, previous: 84200 },
          { name: "Week 4", current: 95000, previous: 87500 }
        ],
        userAcquisitionData: [
          { channel: "Social Media", users: 6842, growth: 28.4 },
          { channel: "Search", users: 5678, growth: 22.1 },
          { channel: "Direct", users: 3456, growth: 18.7 },
          { channel: "Email", users: 2444, growth: 25.9 }
        ],
        conversionData: [
          { name: "Converted", value: 2302, fill: "#10b981" },
          { name: "In Progress", value: 4567, fill: "#f59e0b" },
          { name: "Not Converted", value: 11551, fill: "#ef4444" }
        ],
        tableData: [
          {
            id: "1",
            campaignName: "Holiday Mega Sale",
            clicks: 34520,
            conversions: 4267,
            revenue: 189650,
            roi: 312.4,
            status: "completed",
            startDate: "2024-12-01"
          },
          {
            id: "2",
            campaignName: "Black Friday Extended",
            clicks: 28350,
            conversions: 3247,
            revenue: 156780,
            roi: 287.6,
            status: "completed",
            startDate: "2024-11-28"
          },
          {
            id: "3",
            campaignName: "December Deals",
            clicks: 22150,
            conversions: 2156,
            revenue: 98420,
            roi: 245.8,
            status: "active",
            startDate: "2024-12-10"
          },
          {
            id: "4",
            campaignName: "Winter Collection",
            clicks: 18920,
            conversions: 1876,
            revenue: 72340,
            roi: 198.5,
            status: "active",
            startDate: "2024-12-15"
          }
        ]
      };

    case "custom":
    default:
      // For custom, return the original default data
      return {
        revenue: "$45,231.89",
        users: 2350,
        conversionRate: "12.5%",
        growth: 573,
        revenueData: [
          { name: "Jan", current: 4000, previous: 2400 },
          { name: "Feb", current: 3000, previous: 1398 },
          { name: "Mar", current: 2000, previous: 9800 },
          { name: "Apr", current: 2780, previous: 3908 },
          { name: "May", current: 1890, previous: 4800 },
          { name: "Jun", current: 2390, previous: 3800 },
          { name: "Jul", current: 3490, previous: 4300 }
        ],
        userAcquisitionData: [
          { channel: "Social Media", users: 2400, growth: 20.1 },
          { channel: "Search", users: 1398, growth: 12.5 },
          { channel: "Direct", users: 980, growth: 8.7 },
          { channel: "Email", users: 1208, growth: 15.3 },
          { channel: "Referral", users: 800, growth: 18.9 }
        ],
        conversionData: [
          { name: "Converted", value: 1200, fill: "#10b981" },
          { name: "In Progress", value: 800, fill: "#f59e0b" },
          { name: "Not Converted", value: 2400, fill: "#ef4444" }
        ],
        tableData: [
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
          }
        ]
      };
  }
}
