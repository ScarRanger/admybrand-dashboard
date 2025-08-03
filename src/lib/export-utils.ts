// Extend jsPDF interface for autoTable
declare module 'jspdf' {
  interface jsPDF {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    autoTable: (options: any) => jsPDF;
  }
}

export interface ExportData {
  id: string;
  campaignName: string;
  clicks: number;
  conversions: number;
  revenue: number;
  roi: number;
  status: string;
  startDate: string;
}

// CSV Export Function
export function exportToCSV(data: ExportData[], filename: string = 'campaign-data') {
  // Create CSV headers
  const headers = [
    'Campaign Name',
    'Clicks', 
    'Conversions',
    'Revenue',
    'ROI',
    'Status',
    'Start Date'
  ];
  
  // Convert data to CSV rows
  const csvRows = [
    headers.join(','), // Header row
    ...data.map(row => [
      `"${row.campaignName}"`, // Wrap in quotes to handle commas
      row.clicks,
      row.conversions,
      row.revenue,
      row.roi.toFixed(2),
      row.status,
      row.startDate
    ].join(','))
  ];
  
  // Create CSV content
  const csvContent = csvRows.join('\n');
  
  // Create blob and download
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  
  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `${filename}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}

// PDF Export Function (using dynamic import for Next.js compatibility)
export async function exportToPDF(data: ExportData[], filename: string = 'campaign-data') {
  try {
    // Dynamic import for client-side only
    const jsPDFModule = await import('jspdf');
    await import('jspdf-autotable');
    
    const doc = new jsPDFModule.jsPDF();
    
    // Add title
    doc.setFontSize(20);
    doc.text('Campaign Performance Report', 14, 22);
    
    // Add generation date
    doc.setFontSize(12);
    doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 32);
    
    // Prepare table data
    const tableHeaders = [
      'Campaign Name',
      'Clicks', 
      'Conversions',
      'Revenue',
      'ROI',
      'Status',
      'Start Date'
    ];
    
    const tableData = data.map(row => [
      row.campaignName,
      row.clicks.toLocaleString(),
      row.conversions.toLocaleString(),
      `$${row.revenue.toLocaleString()}`,
      `${row.roi.toFixed(2)}%`,
      row.status.charAt(0).toUpperCase() + row.status.slice(1),
      new Date(row.startDate).toLocaleDateString()
    ]);

    // Generate table using autoTable
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (doc as any).autoTable({
      head: [tableHeaders],
      body: tableData,
      startY: 40,
      styles: {
        fontSize: 10,
        cellPadding: 3,
      },
      headStyles: {
        fillColor: [59, 130, 246], // Blue color
        textColor: [255, 255, 255],
        fontStyle: 'bold',
      },
      alternateRowStyles: {
        fillColor: [245, 247, 250], // Light gray
      },
      margin: { top: 40 },
    });

    // Add summary statistics
    const totalRevenue = data.reduce((sum, item) => sum + item.revenue, 0);
    const totalClicks = data.reduce((sum, item) => sum + item.clicks, 0);
    const totalConversions = data.reduce((sum, item) => sum + item.conversions, 0);
    const avgROI = data.reduce((sum, item) => sum + item.roi, 0) / data.length;

    // Get position after table
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const finalY = (doc as any).lastAutoTable.finalY + 20;
    
    doc.setFontSize(12);
    doc.text('Summary Statistics:', 14, finalY);
    doc.setFontSize(10);
    doc.text(`Total Campaigns: ${data.length}`, 14, finalY + 10);
    doc.text(`Total Revenue: $${totalRevenue.toLocaleString()}`, 14, finalY + 20);
    doc.text(`Total Clicks: ${totalClicks.toLocaleString()}`, 14, finalY + 30);
    doc.text(`Total Conversions: ${totalConversions.toLocaleString()}`, 14, finalY + 40);
    doc.text(`Average ROI: ${avgROI.toFixed(1)}%`, 14, finalY + 50);

    // Save the PDF
    doc.save(`${filename}.pdf`);
  } catch (error) {
    console.error('Error generating PDF:', error);
    alert('Failed to generate PDF. Please try again.');
  }
}

// Format data for export (removes complex objects)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function formatDataForExport(data: any[]): ExportData[] {
  return data.map(item => ({
    id: item.id,
    campaignName: item.campaignName,
    clicks: item.clicks,
    conversions: item.conversions,
    revenue: item.revenue,
    roi: item.roi,
    status: item.status,
    startDate: item.startDate
  }));
}
