# Chart Components

A collection of interactive chart components built with Recharts for displaying various data visualizations with smooth animations, responsive design, and dark mode support.

## Components

### 1. RevenueLineChart

A line chart component for displaying revenue growth over time with comparison to previous year data.

#### Features
- **Smooth animations**: 1.5-second load animation with ease-in-out easing
- **Dual line comparison**: Current year vs previous year revenue
- **Interactive tooltips**: Hover to see detailed revenue information
- **Responsive design**: Adapts to mobile and desktop screens
- **Dark mode support**: Automatic theme switching
- **Gradient fills**: Subtle gradients under the lines

#### Props
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `data` | `RevenueData[]` | Sample data | Array of monthly revenue data |
| `className` | `string` | - | Additional CSS classes |
| `showPreviousYear` | `boolean` | `true` | Show/hide previous year comparison |

#### Data Format
```typescript
interface RevenueData {
  month: string;        // "Jan", "Feb", etc.
  revenue: number;      // Current year revenue
  previousYear?: number; // Previous year revenue (optional)
}
```

#### Usage
```tsx
import { RevenueLineChart } from "@/components";

<RevenueLineChart 
  showPreviousYear={true}
  className="col-span-2"
/>
```

### 2. UserBarChart

A bar chart component for displaying user acquisition across different marketing channels.

#### Features
- **Animated bars**: 1.2-second load animation with ease-out easing
- **Gradient bars**: Each channel has a unique gradient color
- **Growth indicators**: Shows percentage change for each channel
- **Responsive labels**: Rotated labels for mobile optimization
- **Interactive tooltips**: Shows user count and growth percentage

#### Props
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `data` | `UserData[]` | Sample data | Array of user acquisition data |
| `className` | `string` | - | Additional CSS classes |

#### Data Format
```typescript
interface UserData {
  channel: string;  // "Organic Search", "Social Media", etc.
  users: number;    // Number of users acquired
  growth: number;   // Growth percentage (can be negative)
}
```

#### Usage
```tsx
import { UserBarChart } from "@/components";

const userData = [
  { channel: "Organic Search", users: 3420, growth: 12.5 },
  { channel: "Social Media", users: 2150, growth: 8.2 },
  // ... more data
];

<UserBarChart data={userData} />
```

### 3. ConversionDonutChart

A donut chart component for visualizing conversion funnel stages and rates.

#### Features
- **Donut design**: Center displays overall conversion rate
- **Smooth animations**: 1-second load animation with ease-out easing
- **Color-coded segments**: Different colors for each conversion stage
- **Center statistics**: Shows main conversion rate in the center
- **Summary cards**: Individual stats for each funnel stage
- **Interactive tooltips**: Detailed breakdown on hover

#### Props
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `data` | `ConversionData[]` | Sample data | Array of conversion stage data |
| `className` | `string` | - | Additional CSS classes |

#### Data Format
```typescript
interface ConversionData {
  name: string;       // "Converted", "In Progress", etc.
  value: number;      // Number of users in this stage
  percentage: number; // Percentage of total users
}
```

#### Usage
```tsx
import { ConversionDonutChart } from "@/components";

const conversionData = [
  { name: "Converted", value: 1250, percentage: 12.5 },
  { name: "In Progress", value: 2100, percentage: 21.0 },
  // ... more stages
];

<ConversionDonutChart data={conversionData} />
```

## Color Scheme

### Chart Colors
- **Blue**: `#3b82f6` - Primary data, revenue
- **Purple**: `#8b5cf6` - Secondary data
- **Cyan**: `#06b6d4` - Accent data
- **Green**: `#10b981` - Positive metrics, conversions
- **Amber**: `#f59e0b` - Warning, in-progress
- **Red**: `#ef4444` - Negative metrics, abandoned

### Dark Mode Support
All charts automatically adapt to dark mode with:
- Darker backgrounds (`gray-800`)
- Lighter text colors
- Adjusted grid and axis colors
- Consistent tooltip styling

## Responsive Design

### Breakpoints
- **Mobile**: Single column layout, rotated labels
- **Tablet**: 2-column grid for smaller charts
- **Desktop**: Full grid layout with optimal spacing

### Mobile Optimizations
- Rotated X-axis labels at -45 degrees
- Increased touch target sizes
- Condensed legends
- Optimized tooltip positioning

## Animation Details

### Load Animations
- **Line Chart**: 1500ms ease-in-out, staggered line appearance
- **Bar Chart**: 1200ms ease-out, bars grow from bottom
- **Donut Chart**: 1000ms ease-out, segments animate in sequence

### Hover Effects
- Smooth color transitions
- Scale effects on active elements
- Shadow enhancements
- Tooltip fade-in/out

## Usage Examples

### Complete Dashboard Layout
```tsx
import { 
  RevenueLineChart, 
  UserBarChart, 
  ConversionDonutChart 
} from "@/components";

function Dashboard() {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
      {/* Full-width revenue chart */}
      <div className="xl:col-span-2">
        <RevenueLineChart showPreviousYear={true} />
      </div>
      
      {/* Side-by-side charts */}
      <UserBarChart />
      <ConversionDonutChart />
    </div>
  );
}
```

### Custom Data Integration
```tsx
import { useEffect, useState } from 'react';
import { RevenueLineChart } from "@/components";

function CustomDashboard() {
  const [revenueData, setRevenueData] = useState([]);
  
  useEffect(() => {
    // Fetch data from API
    fetchRevenueData().then(setRevenueData);
  }, []);
  
  return (
    <RevenueLineChart 
      data={revenueData}
      showPreviousYear={true}
      className="my-custom-chart"
    />
  );
}
```

## Dependencies

- **Recharts**: Core charting library
- **Lucide React**: Icons (if needed)
- **Tailwind CSS**: Styling and responsive design
- **React**: Component framework
