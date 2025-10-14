import {
  type ColumnDef,
  type ColumnFiltersState,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  type InitialTableState,
  type SortingState,
  useReactTable,
  type VisibilityState
} from '@tanstack/react-table';
import { useState } from 'react';

import { DataTableFilters } from '@/components/data-table/data-table-filters';
import { DataTableLayout } from '@/components/data-table/data-table-layout';
import { DataTablePagination } from '@/components/data-table/data-table-pagination';

interface DataTableProps<TData> {
  columns: ColumnDef<TData>[];
  data: TData[];
  initialState?: InitialTableState;
  searchPlaceholder?: string;
}

export function DataTable<TData>({
  columns,
  data,
  initialState,
  searchPlaceholder = 'Search...'
}: DataTableProps<TData>) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = useState({});

  const table = useReactTable({
    data,
    columns,
    initialState,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    globalFilterFn: (row, _columnId, filterValue) => {
      const searchValue = filterValue.toLowerCase();

      const name = String(row.getValue('name')).toLowerCase();
      if (name.includes(searchValue)) return true;

      const email = String(row.getValue('email')).toLowerCase();
      if (email.includes(searchValue)) return true;

      const username = String(row.getValue('username')).toLowerCase();
      if (username.includes(searchValue)) return true;

      return false;
    },
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection
    }
  });

  return (
    <div className="w-full">
      <DataTableFilters table={table} searchPlaceholder={searchPlaceholder} />
      <DataTableLayout table={table} columns={columns} />
      <DataTablePagination table={table} />
    </div>
  );
}
