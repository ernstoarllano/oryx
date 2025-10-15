import type { Table } from '@tanstack/react-table';
import { Search, Settings2, X } from 'lucide-react';
import { useState } from 'react';
import { useDebounceCallback } from 'usehooks-ts';

import { Button } from '@/ui/button';
import { Checkbox } from '@/ui/checkbox';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/ui/dropdown-menu';
import { Input } from '@/ui/input';

interface DataTableFiltersProps<TData> {
  table: Table<TData>;
  searchPlaceholder?: string;
}

export function DataTableFilters<TData>({
  table,
  searchPlaceholder
}: DataTableFiltersProps<TData>) {
  const [searchValue, setSearchValue] = useState((table.getState().globalFilter as string) ?? '');

  const debouncedSetGlobalFilter = useDebounceCallback((value: string) => {
    table.setGlobalFilter(value);
  }, 300);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setSearchValue(value);
    debouncedSetGlobalFilter(value);
  };

  const handleClearSearch = () => {
    setSearchValue('');
    table.setGlobalFilter('');
  };

  return (
    <div className="flex items-center justify-between py-4">
      <div className="relative flex-1 max-w-sm">
        <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder={searchPlaceholder}
          value={searchValue}
          onChange={handleSearchChange}
          className="pl-8 pr-8"
        />
        {searchValue.length > 0 && (
          <Button
            variant="ghost"
            onClick={handleClearSearch}
            className="absolute right-1 top-1/2 h-6 w-6 -translate-y-1/2 p-1 hover:bg-transparent"
          >
            <X className="h-4 w-4 text-muted-foreground" />
            <span className="sr-only">Clear search</span>
          </Button>
        )}
      </div>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button size="sm" className="ml-auto">
            <Settings2 className="h-4 w-4" />
            View
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-[150px] bg-white">
          <DropdownMenuLabel>Toggle columns</DropdownMenuLabel>
          <DropdownMenuSeparator />
          {table
            .getAllColumns()
            .filter((column) => column.getCanHide())
            .map((column) => {
              return (
                <DropdownMenuItem
                  key={column.id}
                  className="capitalize"
                  onSelect={(e) => e.preventDefault()}
                >
                  <Checkbox
                    checked={column.getIsVisible()}
                    onCheckedChange={(value) => column.toggleVisibility(!!value)}
                    aria-label={`Toggle ${column.id}`}
                  />
                  <span className="ml-2">{column.id}</span>
                </DropdownMenuItem>
              );
            })}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
