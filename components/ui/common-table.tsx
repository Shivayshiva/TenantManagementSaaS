"use client";

import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Filter,
  Loader2,
} from "lucide-react";
import { TableFilterModal, type FilterField } from "./table-filter-modal";
import { cn } from "@/lib/utils";

export interface Column<T> {
  header: string;
  accessor: keyof T | ((data: T) => React.ReactNode);
  className?: string;
  filterable?: boolean;
}

interface CommonTableProps<T> {
  columns: Column<T>[];
  data: T[];
  className?: string;
  filterFields?: FilterField[];
  isLoading?: boolean;
  title?: string;
  subtitle?: string;
  selectable?: boolean;
  selectedRows?: T[];
  onSelectionChange?: (selectedItems: T[]) => void;
  getRowId?: (row: T) => string | number;
  pagination?: {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
    totalItems?: number;
    itemsPerPage?: number;
    onItemsPerPageChange?: (limit: number) => void;
    limitOptions?: number[];
  };
  onFiltersChange?: (filters: Record<string, any>) => void;
}

export function CommonTable<T>({
  columns,
  data,
  className,
  filterFields,
  isLoading,
  title,
  subtitle,
  selectable = false,
  selectedRows = [],
  onSelectionChange,
  getRowId = (row: T) => JSON.stringify(row),
  pagination,
  onFiltersChange,
}: CommonTableProps<T>) {
  const [filterOpen, setFilterOpen] = React.useState(false);
  const [currentFilters, setCurrentFilters] = React.useState<
    Record<string, any>
  >({});

  const handleSelectAll = React.useCallback(() => {
    if (selectedRows.length === data.length) {
      onSelectionChange?.([]);
    } else {
      onSelectionChange?.(data);
    }
  }, [data, selectedRows.length, onSelectionChange]);

  const handleSelectRow = React.useCallback((row: T) => {
    const rowId = getRowId(row);
    const isSelected = selectedRows.some((selected) => getRowId(selected) === rowId);
    
    if (isSelected) {
      onSelectionChange?.(selectedRows.filter((selected) => getRowId(selected) !== rowId));
    } else {
      onSelectionChange?.([...selectedRows, row]);
    }
  }, [selectedRows, onSelectionChange, getRowId]);

  const handleFiltersChange = (filters: Record<string, any>) => {
    setCurrentFilters(filters);
    onFiltersChange?.(filters);
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div>
          {title && (
            <h2 className="text-lg font-semibold text-foreground">{title}</h2>
          )}
          {subtitle && (
            <p className="text-sm text-muted-foreground">{subtitle}</p>
          )}
        </div>
        {filterFields && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => setFilterOpen(true)}
            className="flex items-center gap-2"
          >
            <Filter className="h-4 w-4" />
            Filters
            {Object.keys(currentFilters).some((key) => currentFilters[key]) && (
              <span className="ml-1 rounded-full bg-primary w-2 h-2" />
            )}
          </Button>
        )}
      </div>

      <Card className="bg-background border-border p-0 m-0">
        <CardContent className="p-0 relative">
          <Table className={cn("", className)}>
            <TableHeader>
              <TableRow className="bg-primary/5">
                {selectable && (
                  <TableHead className="w-12">
                    <div className="flex items-center justify-center">
                      <input
                        type="checkbox"
                        className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                        checked={data.length > 0 && selectedRows.length === data.length}
                        ref={(input) => {
                          if (input) {
                            input.indeterminate = selectedRows.length > 0 && selectedRows.length < data.length;
                          }
                        }}
                        onChange={handleSelectAll}
                        disabled={isLoading || data.length === 0}
                      />
                    </div>
                  </TableHead>
                )}
                {columns.map((column, index) => (
                  <TableHead
                    key={index}
                    className={cn("font-semibold py-3", column.className)}
                  >
                    {column.header}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell
                    colSpan={columns.length}
                    className="h-24 text-center"
                  >
                    <div className="flex items-center justify-center">
                      <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                    </div>
                  </TableCell>
                </TableRow>
              ) : data.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={columns.length}
                    className="h-24 text-center"
                  >
                    No results found
                  </TableCell>
                </TableRow>
              ) : (
                data.map((row, rowIndex) => (
                  <TableRow key={rowIndex} className="hover:bg-muted/5">
                    {selectable && (
                      <TableCell className="w-12">
                        <div className="flex items-center justify-center">
                          <input
                            type="checkbox"
                            className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                            checked={selectedRows.some(
                              (selected) => getRowId(selected) === getRowId(row)
                            )}
                            onChange={() => handleSelectRow(row)}
                          />
                        </div>
                      </TableCell>
                    )}
                    {columns.map((column, colIndex) => (
                      <TableCell
                        key={colIndex}
                        className={cn("py-2", column.className)}
                        style={{ position: 'relative' }}
                      >
                        {typeof column.accessor === "function"
                          ? column.accessor(row)
                          : (row[column.accessor] as React.ReactNode)}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <div className="pt-5">
        {pagination && (
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-4">
              <div className="text-sm text-muted-foreground">
                {pagination.totalItems && pagination.itemsPerPage && (
                  <>
                    {(pagination.currentPage - 1) * pagination.itemsPerPage + 1}{" "}
                    -
                    {Math.min(
                      pagination.currentPage * pagination.itemsPerPage,
                      pagination.totalItems
                    )}{" "}
                    of {pagination.totalItems} entries
                  </>
                )}
              </div>
              {pagination.onItemsPerPageChange && (
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">Show</span>
                  <select
                    className="h-8 w-20 rounded-md border border-input bg-background px-3 py-1 text-sm ring-offset-background"
                    value={pagination.itemsPerPage}
                    onChange={(e) => pagination.onItemsPerPageChange?.(Number(e.target.value))}
                  >
                    {(pagination.limitOptions || [10, 20, 30, 40, 50]).map((limit) => (
                      <option key={limit} value={limit}>
                        {limit}
                      </option>
                    ))}
                  </select>
                  <span className="text-sm text-muted-foreground">per page</span>
                </div>
              )}
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => pagination.onPageChange(1)}
                disabled={pagination.currentPage === 1}
              >
                <ChevronsLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  pagination.onPageChange(pagination.currentPage - 1)
                }
                disabled={pagination.currentPage === 1}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <div className="text-sm font-medium">
                Page {pagination.currentPage} of {pagination.totalPages}
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  pagination.onPageChange(pagination.currentPage + 1)
                }
                disabled={pagination.currentPage === pagination.totalPages}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => pagination.onPageChange(pagination.totalPages)}
                disabled={pagination.currentPage === pagination.totalPages}
              >
                <ChevronsRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

        {filterFields && (
          <TableFilterModal
            open={filterOpen}
            onOpenChange={setFilterOpen}
            fields={filterFields}
            onApplyFilters={handleFiltersChange}
            currentFilters={currentFilters}
          />
        )}
      </div>
    </div>
  );
}
