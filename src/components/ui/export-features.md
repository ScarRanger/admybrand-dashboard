# Export Features

The DataTable component now includes powerful export capabilities for campaign performance data.

## Export Options

### CSV Export
- **Icon**: Download icon
- **Format**: Comma-separated values (.csv)
- **Features**: 
  - Compatible with Excel, Google Sheets, and other spreadsheet applications
  - Includes all campaign data with proper formatting
  - Headers are automatically included
  - Preserves data integrity for numerical values

### PDF Export  
- **Icon**: FileText icon
- **Format**: Portable Document Format (.pdf)
- **Features**:
  - Professional report layout with title and generation date
  - Formatted table with proper column alignment
  - Color-coded headers and alternating row styles
  - Summary statistics section including:
    - Total campaigns count
    - Total revenue across all campaigns
    - Total clicks and conversions
    - Average ROI percentage
  - Optimized for printing and sharing

## Export Functionality

### Data Processing
- Only currently filtered and sorted data is exported
- Search filters are applied to export data
- Column sorting is preserved in export
- Pagination does not affect export (all filtered data is included)

### File Naming
- Default filename: `campaign-performance`
- Automatic file extension appending (.csv or .pdf)
- Browser handles download location based on user settings

### Styling & UX
- **CSV Button**: Green hover effect indicating spreadsheet association
- **PDF Button**: Red hover effect indicating document format
- Responsive design - buttons stack on mobile devices
- Icons provide clear visual indication of export format
- Hover animations for better user feedback

## Technical Implementation

### Dependencies
- **jsPDF**: Core PDF generation library
- **jsPDF-AutoTable**: Table formatting and layout for PDFs
- **Native Browser APIs**: For CSV download functionality

### Export Processing
1. **Data Formatting**: Complex objects are flattened for export compatibility
2. **Date Formatting**: Dates are converted to locale-appropriate format
3. **Number Formatting**: Currency and percentage values are properly formatted
4. **Status Formatting**: Status values are capitalized for readability

### Error Handling
- Graceful fallback if export libraries fail to load
- Browser compatibility checks for download functionality
- User feedback for export completion

## Usage Examples

### Basic Export
```typescript
// CSV Export
const handleExportCSV = () => {
  const exportData = formatDataForExport(sortedData);
  exportToCSV(exportData, 'campaign-performance');
};

// PDF Export  
const handleExportPDF = () => {
  const exportData = formatDataForExport(sortedData);
  exportToPDF(exportData, 'campaign-performance');
};
```

### Custom Filename
```typescript
// Export with custom filename
exportToCSV(data, 'q4-campaign-results');
exportToPDF(data, 'monthly-performance-report');
```

## Browser Compatibility
- **Modern Browsers**: Full support (Chrome, Firefox, Safari, Edge)
- **Download Location**: Follows browser download settings
- **File Security**: Generated client-side, no server upload required

## Performance Notes
- Export processing happens client-side for security
- Large datasets (1000+ rows) may take a few seconds to process
- PDF generation is more resource-intensive than CSV
- Memory usage scales with data size - consider pagination for very large datasets
