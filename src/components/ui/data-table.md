# DataTable Component

A comprehensive, responsive data table component with sorting, searching, pagination, and mobile-friendly features for displaying campaign performance data.

## Features

### ✅ Core Functionality
- **Column Sorting**: Click headers to sort ascending/descending/unsorted
- **Search Bar**: Real-time filtering across all data fields
- **Pagination**: Configurable page size with navigation controls
- **Mobile-Friendly**: Responsive design with stacked card view on mobile
- **Dark Mode Support**: Full theme compatibility

### ✅ Campaign Performance Data
- Campaign Name with start dates
- Click metrics with formatted numbers
- Conversion tracking
- Revenue display with currency formatting
- ROI percentage with trend indicators
- Status badges (Active, Paused, Completed)

### ✅ Interactive Features
- Visual sort indicators (up/down arrows)
- Hover effects on rows and buttons
- Status color coding
- ROI trend icons (up/down arrows)
- Action buttons for each row

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `data` | `CampaignData[]` | Sample data | Array of campaign performance data |
| `columns` | `Column[]` | Default columns | Column configuration array |
| `className` | `string` | - | Additional CSS classes |
| `pageSize` | `number` | `5` | Number of rows per page |
| `searchPlaceholder` | `string` | "Search campaigns..." | Search input placeholder text |

## Data Interface

```typescript
interface CampaignData {
  id: string;                           // Unique identifier
  campaignName: string;                 // Campaign title
  clicks: number;                       // Number of clicks
  conversions: number;                  // Number of conversions
  revenue: number;                      // Revenue generated
  roi: number;                          // Return on investment percentage
  status: "active" | "paused" | "completed"; // Campaign status
  startDate: string;                    // Campaign start date (ISO format)
}
```

## Column Configuration

```typescript
interface Column {
  key: keyof CampaignData;             // Data field key
  label: string;                       // Display header text
  sortable?: boolean;                  // Enable/disable sorting
  formatter?: (value, row) => ReactNode; // Custom cell rendering
}
```

## Usage Examples

### Basic Usage
```tsx
import { DataTable } from "@/components";

function CampaignDashboard() {
  return (
    <div className="space-y-6">
      <DataTable />
    </div>
  );
}
```

### Custom Data
```tsx
import { DataTable } from "@/components";

function CustomCampaignTable() {
  const campaignData = [
    {
      id: "1",
      campaignName: "Holiday Sale 2024",
      clicks: 15420,
      conversions: 1854,
      revenue: 87650,
      roi: 245.8,
      status: "active",
      startDate: "2024-12-01"
    },
    // ... more data
  ];

  return (
    <DataTable 
      data={campaignData}
      pageSize={10}
      searchPlaceholder="Search holiday campaigns..."
    />
  );
}
```

### Custom Columns
```tsx
import { DataTable } from "@/components";

function CustomColumnTable() {
  const customColumns = [
    {
      key: "campaignName",
      label: "Campaign",
      sortable: true,
      formatter: (value, row) => (
        <div>
          <div className="font-bold">{value}</div>
          <div className="text-sm text-gray-500">
            {row.status}
          </div>
        </div>
      )
    },
    {
      key: "revenue",
      label: "Revenue",
      sortable: true,
      formatter: (value) => (
        <span className="text-green-600 font-semibold">
          ${value.toLocaleString()}
        </span>
      )
    }
  ];

  return (
    <DataTable 
      columns={customColumns}
      pageSize={8}
    />
  );
}
```

## Responsive Behavior

### Desktop View (≥768px)
- Full table layout with all columns visible
- Sortable column headers with hover effects
- Action buttons in dedicated column
- Horizontal scrolling for wide tables

### Mobile View (<768px)
- Card-based stacked layout
- Campaign name and status in header
- Key metrics in 2x2 grid
- Inline action buttons
- Optimized touch targets

## Sorting Functionality

### Sort States
1. **Unsorted** (default): No sorting applied
2. **Ascending**: Data sorted A→Z or 0→9
3. **Descending**: Data sorted Z→A or 9→0

### Sort Indicators
- **No Icon**: Column not currently sorted
- **Up Arrow (Blue)**: Ascending sort active
- **Down Arrow (Blue)**: Descending sort active

### Sort Behavior
- Click header once: Sort ascending
- Click header twice: Sort descending  
- Click header third time: Remove sorting

## Search Functionality

### Search Features
- **Real-time filtering**: Results update as you type
- **Global search**: Searches across all data fields
- **Case-insensitive**: Matches regardless of case
- **Partial matching**: Finds substrings within data

### Searchable Fields
- Campaign Name
- Status
- All numeric values (converted to strings)
- Dates

## Pagination

### Features
- **Page size control**: Configurable items per page
- **Page navigation**: Previous/Next buttons
- **Page numbers**: Direct page access (shows first 5 pages)
- **Result count**: Shows current range and total
- **Ellipsis**: Indicates additional pages

### Navigation
- Previous/Next buttons disable appropriately
- Current page highlighted
- Last page always accessible when >5 pages
- Auto-reset to page 1 when searching

## Status Indicators

### Campaign Status
- **Active**: Green badge with "Active" text
- **Paused**: Yellow badge with "Paused" text  
- **Completed**: Gray badge with "Completed" text

### ROI Indicators
- **High ROI (≥200%)**: Green up arrow + green text
- **Lower ROI (<200%)**: Orange down arrow + orange text

## Styling & Themes

### Color Scheme
- **Primary**: Blue (`#3b82f6`) for interactive elements
- **Success**: Green (`#10b981`) for positive metrics
- **Warning**: Orange/Amber (`#f59e0b`) for neutral metrics
- **Muted**: Gray for secondary information

### Dark Mode
- Background: `gray-800`
- Text: `gray-100` for primary, `gray-400` for secondary
- Borders: `gray-700`
- Hover states: `gray-700/50`

## Performance Optimizations

- **Memoized filtering**: Search results cached with `useMemo`
- **Memoized sorting**: Sort operations optimized
- **Memoized pagination**: Page calculations cached
- **Efficient re-renders**: Only updates when necessary

## Accessibility Features

- **Keyboard navigation**: Full keyboard support
- **Screen reader friendly**: Proper ARIA labels
- **Focus management**: Clear focus indicators
- **High contrast**: Readable in all themes
- **Semantic HTML**: Proper table structure

## Mock Data

The component includes comprehensive mock data with 8 sample campaigns featuring:
- Diverse campaign names and date ranges
- Realistic click and conversion numbers
- Varied revenue amounts ($19K - $156K)
- ROI percentages ranging from 142% to 312%
- Mixed status types across all campaigns
- Authentic campaign start dates throughout the year

This provides an immediate working example and helps with development and testing.
