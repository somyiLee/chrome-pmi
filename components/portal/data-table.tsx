"use client"

import React from "react"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { ChevronRight } from "lucide-react"
import Link from "next/link"

interface Column<T> {
  key: keyof T | string
  header: string
  render?: (item: T) => React.ReactNode
  align?: "left" | "center" | "right"
}

interface DataTableProps<T> {
  columns: Column<T>[]
  data: T[]
  onRowClick?: (item: T) => void
  rowHref?: (item: T) => string
}

export function DataTable<T extends { id: string | number }>({
  columns,
  data,
  onRowClick,
  rowHref,
}: DataTableProps<T>) {
  const renderCell = (item: T, column: Column<T>) => {
    if (column.render) {
      return column.render(item)
    }
    const value = item[column.key as keyof T]
    return String(value ?? "")
  }

  const RowWrapper = rowHref
    ? ({ children, item }: { children: React.ReactNode; item: T }) => (
        <Link href={rowHref(item)} className="contents">
          {children}
        </Link>
      )
    : ({ children }: { children: React.ReactNode }) => <>{children}</>

  return (
    <div className="border border-border rounded-md overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-secondary/50 hover:bg-secondary/50">
            {columns.map((column) => (
              <TableHead
                key={String(column.key)}
                className={cn(
                  "text-xs uppercase tracking-wider text-muted-foreground font-medium",
                  column.align === "right" && "text-right",
                  column.align === "center" && "text-center"
                )}
              >
                {column.header}
              </TableHead>
            ))}
            {(rowHref || onRowClick) && <TableHead className="w-8" />}
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((item) => (
            <TableRow
              key={item.id}
              onClick={() => onRowClick?.(item)}
              className={cn(
                "cursor-pointer hover:bg-secondary/30 transition-colors",
                rowHref && "hover:bg-secondary/30"
              )}
            >
              {columns.map((column) => (
                <TableCell
                  key={String(column.key)}
                  className={cn(
                    "text-sm",
                    column.align === "right" && "text-right",
                    column.align === "center" && "text-center"
                  )}
                >
                  {renderCell(item, column)}
                </TableCell>
              ))}
              {(rowHref || onRowClick) && (
                <TableCell className="w-8">
                  <ChevronRight className="w-4 h-4 text-muted-foreground" />
                </TableCell>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

// Helper components for common cell types
export function StatusBadge({ status }: { status: string }) {
  const config: Record<string, string> = {
    active: "bg-[var(--color-positive)]/10 text-[var(--color-positive)] border-[var(--color-positive)]/20",
    inactive: "bg-secondary text-muted-foreground border-border",
    warning: "bg-[var(--color-warning)]/10 text-[var(--color-warning)] border-[var(--color-warning)]/20",
    critical: "bg-[var(--color-negative)]/10 text-[var(--color-negative)] border-[var(--color-negative)]/20",
  }

  return (
    <Badge variant="outline" className={cn("text-[10px] capitalize", config[status] || config.inactive)}>
      {status}
    </Badge>
  )
}

export function ChangeIndicator({ value }: { value: number }) {
  const isPositive = value >= 0
  return (
    <span
      className={cn(
        "text-xs font-mono",
        isPositive ? "text-[var(--color-positive)]" : "text-[var(--color-negative)]"
      )}
    >
      {isPositive ? "+" : ""}
      {value.toFixed(1)}%
    </span>
  )
}
