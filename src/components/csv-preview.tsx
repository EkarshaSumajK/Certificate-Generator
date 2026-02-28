"use client";

import React, { useMemo } from 'react';
import { ChevronLeft, ChevronRight, Download, Eye, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '@/components/ui/table';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useCSVStore, useCSVData, useCSVCurrentPage, useCSVRowsPerPage, useCSVTotalPages } from '@/stores/csv-store';
import { CSVParserService } from '@/lib/services/csv-parser.service';

interface CSVPreviewProps {
  className?: string;
  showStats?: boolean;
  maxDisplayColumns?: number;
}

export function CSVPreview({
  className = "",
  showStats = true,
  maxDisplayColumns = 8
}: CSVPreviewProps) {
  const csvData = useCSVData();
  const currentPage = useCSVCurrentPage();
  const rowsPerPage = useCSVRowsPerPage();
  const totalPages = useCSVTotalPages();
  const { setPagination } = useCSVStore();

  const currentPageData = useMemo(() => {
    if (!csvData) return [];
    const startIndex = (currentPage - 1) * rowsPerPage;
    const endIndex = startIndex + rowsPerPage;
    return csvData.rows.slice(startIndex, endIndex);
  }, [csvData, currentPage, rowsPerPage]);

  if (!csvData) {
    return (
      <div className={`flex items-center justify-center p-10 border-2 border-dashed border-border/40 rounded-2xl ${className}`}>
        <div className="text-center space-y-2">
          <Eye className="w-7 h-7 mx-auto text-muted-foreground/50" />
          <p className="text-muted-foreground font-sans text-sm">No CSV data to preview</p>
          <p className="text-xs text-muted-foreground/60">Upload a CSV file to see the preview here</p>
        </div>
      </div>
    );
  }

  const stats = showStats ? CSVParserService.generateStats(csvData) : null;
  const displayHeaders = csvData.headers.slice(0, maxDisplayColumns);
  const hasMoreColumns = csvData.headers.length > maxDisplayColumns;

  const handlePageChange = (newPage: number) => setPagination(newPage, rowsPerPage);
  const handleRowsPerPageChange = (newRowsPerPage: number) => setPagination(1, newRowsPerPage);

  const handleExport = () => {
    const csvContent = CSVParserService.exportToCSV(csvData);
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    if (link.download !== undefined) {
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', csvData.fileName.replace(/\.[^/.]+$/, '_processed.csv'));
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className={`space-y-5 ${className}`}>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <h3 className="text-lg font-bold font-sans">CSV Preview</h3>
          <div className="flex flex-wrap gap-3 text-xs text-muted-foreground font-sans">
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-muted/50">📄 {csvData.fileName}</span>
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-muted/50">📊 {csvData.totalRows} rows</span>
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-muted/50">📋 {csvData.headers.length} cols</span>
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-muted/50">📦 {(csvData.fileSize / 1024).toFixed(1)} KB</span>
          </div>
        </div>
        <Button variant="outline" size="sm" onClick={handleExport} className="rounded-lg border-border/40">
          <Download className="w-3.5 h-3.5 mr-2" />
          Export
        </Button>
      </div>

      {/* Stats */}
      {stats && showStats && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Total Rows', value: stats.totalRows },
            { label: 'Columns', value: stats.totalColumns },
            { label: 'Empty Rows', value: stats.emptyRows },
            { label: 'Duplicates', value: stats.duplicateRows },
          ].map(stat => (
            <div key={stat.label} className="p-3 rounded-xl border border-border/40 bg-card/60 text-center">
              <p className="text-lg font-bold font-sans">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      )}

      {hasMoreColumns && (
        <Alert className="border-border bg-muted/40">
          <AlertDescription className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">
              Showing {maxDisplayColumns} of {csvData.headers.length} columns
            </span>
          </AlertDescription>
        </Alert>
      )}

      {/* Data Table */}
      <div className="border border-border/40 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/30 hover:bg-muted/30">
                <TableHead className="w-12 text-center text-xs font-semibold">#</TableHead>
                {displayHeaders.map((header, index) => (
                  <TableHead key={index} className="font-semibold text-xs">
                    <div className="flex flex-col gap-0.5">
                      <span>{header}</span>
                      {stats && (
                        <span className="text-[10px] text-muted-foreground/60 font-normal">
                          {stats.columnStats[header]?.dataType}
                        </span>
                      )}
                    </div>
                  </TableHead>
                ))}
                {hasMoreColumns && (
                  <TableHead className="text-muted-foreground/60 text-xs">
                    +{csvData.headers.length - maxDisplayColumns} more
                  </TableHead>
                )}
              </TableRow>
            </TableHeader>
            <TableBody>
              {currentPageData.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={displayHeaders.length + 1 + (hasMoreColumns ? 1 : 0)} className="text-center py-10 text-muted-foreground text-sm">
                    No data to display
                  </TableCell>
                </TableRow>
              ) : (
                currentPageData.map((row, rowIndex) => (
                  <TableRow key={`row-${rowIndex}`} className="hover:bg-muted/40">
                    <TableCell className="text-center text-xs text-muted-foreground/60">
                      {(currentPage - 1) * rowsPerPage + rowIndex + 1}
                    </TableCell>
                    {displayHeaders.map((header, colIndex) => (
                      <TableCell key={colIndex} className="max-w-xs text-sm">
                        <div className="truncate" title={String(row[header] || '')}>
                          {String(row[header] || '')}
                        </div>
                      </TableCell>
                    ))}
                    {hasMoreColumns && (
                      <TableCell className="text-muted-foreground/40 text-xs">…</TableCell>
                    )}
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>Rows per page:</span>
            <select
              value={rowsPerPage}
              onChange={(e) => handleRowsPerPageChange(Number(e.target.value))}
              className="border border-border/40 rounded-lg px-2 py-1 bg-background text-xs"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">
              Page {currentPage} of {totalPages}
            </span>
            <div className="flex gap-1">
              <Button variant="outline" size="sm" onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage <= 1} className="h-7 w-7 p-0 rounded-lg">
                <ChevronLeft className="w-3.5 h-3.5" />
              </Button>
              <Button variant="outline" size="sm" onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage >= totalPages} className="h-7 w-7 p-0 rounded-lg">
                <ChevronRight className="w-3.5 h-3.5" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
