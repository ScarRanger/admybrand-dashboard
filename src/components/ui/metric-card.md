# MetricCard Component

A reusable React component for displaying key metrics with visual indicators, animations, and interactive features.

## Features

- **Animated Value Changes**: Smooth transitions when metric values update
- **Visual Change Indicators**: Up/down arrows with percentage changes
- **Gradient Backgrounds**: Soft gradients with hover effects and shadows
- **Dark Mode Support**: Full theme compatibility
- **Accessibility**: Screen reader friendly with proper ARIA labels
- **Responsive Design**: Works across all device sizes

## Props

### MetricCard

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `title` | `string` | ✅ | The title/label for the metric |
| `value` | `string \| number` | ✅ | The main metric value to display |
| `icon` | `LucideIcon` | ✅ | Icon component from lucide-react |
| `change` | `object` | ❌ | Change indicator with value and type |
| `change.value` | `number` | ❌ | Percentage change value |
| `change.type` | `"positive" \| "negative"` | ❌ | Type of change (affects color) |
| `description` | `string` | ❌ | Additional description text |
| `className` | `string` | ❌ | Additional CSS classes |

## Usage Examples

### Basic Usage

```tsx
import { MetricCard } from "@/components";
import { DollarSign } from "lucide-react";

<MetricCard
  title="Total Revenue"
  value="$45,231.89"
  icon={DollarSign}
  change={{ value: 20.1, type: "positive" }}
  description="Revenue generated this month"
/>
```

### With Dynamic Values

```tsx
import { MetricCard } from "@/components";
import { Users } from "lucide-react";
import { useState } from "react";

function Dashboard() {
  const [userCount, setUserCount] = useState(2350);

  return (
    <MetricCard
      title="Active Users"
      value={userCount}
      icon={Users}
      change={{ value: 15.2, type: "positive" }}
      description="Users active in the last 30 days"
    />
  );
}
```

### Pre-built Components

The package also includes pre-configured components for common metrics:

```tsx
import { RevenueCard, UsersCard, ConversionsCard, GrowthCard } from "@/components";

// Simple usage with pre-configured icons and descriptions
<RevenueCard value="$45,231.89" change={{ value: 20.1, type: "positive" }} />
<UsersCard value={2350} change={{ value: 15.2, type: "positive" }} />
<ConversionsCard value="12.5%" change={{ value: 3.2, type: "negative" }} />
<GrowthCard value="24.8%" change={{ value: 8.5, type: "positive" }} />
```

## Animation Behavior

- **Value Changes**: When the `value` prop changes, the component animates the transition
- **Scale Effect**: Brief scale animation during value updates
- **Hover Effects**: Smooth hover animations with shadow and transform effects
- **Theme Transitions**: Smooth transitions when switching between light/dark modes

## Styling

The component uses Tailwind CSS with:
- Gradient backgrounds (`from-white to-gray-50/80`)
- Hover effects (scale, shadow, translate)
- Dark mode variants
- Responsive design utilities

## Accessibility

- Proper heading hierarchy
- Screen reader compatible
- Focus indicators
- High contrast in dark mode
- Semantic HTML structure

## Examples in Action

Visit the dashboard page to see MetricCard components with:
- Real-time value updates
- Interactive "Refresh Data" button
- Different metric types (revenue, users, conversions, growth)
- Various change indicators (positive/negative)
