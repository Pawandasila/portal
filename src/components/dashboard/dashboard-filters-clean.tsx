'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';

import { CalendarIcon, Search } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { FilterOptions } from '@/types';
import { DateRange } from 'react-day-picker';
import { MultiSelect } from '../ui/multi-select';

interface DashboardFiltersProps {
  filters: FilterOptions;
  onFiltersChange: (filters: FilterOptions) => void;
}

export default function DashboardFilters({ filters, onFiltersChange }: DashboardFiltersProps) {
  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Date Range Picker */}
        <div className="flex-1">
          <label className="text-sm font-medium text-muted-foreground block mb-2">
            Date Range
          </label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                id="date"
                variant="outline"
                className={cn(
                  "w-full justify-start text-left font-normal",
                  !filters.dateRange.from && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {filters.dateRange.from ? (
                  filters.dateRange.to ? (
                    <>
                      {format(filters.dateRange.from, "LLL dd, y")} -{" "}
                      {format(filters.dateRange.to, "LLL dd, y")}
                    </>
                  ) : (
                    format(filters.dateRange.from, "LLL dd, y")
                  )
                ) : (
                  <span>Pick a date range</span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                initialFocus
                mode="range"
                defaultMonth={filters.dateRange.from || undefined}
                selected={{
                  from: filters.dateRange.from || undefined,
                  to: filters.dateRange.to || undefined
                }}
                onSelect={(range: DateRange | undefined) => 
                  onFiltersChange({ 
                    ...filters, 
                    dateRange: { 
                      from: range?.from || null, 
                      to: range?.to || null 
                    } 
                  })
                }
                numberOfMonths={2}
              />
            </PopoverContent>
          </Popover>
        </div>

        {/* Role Filter */}
        <div className="flex-1">
          <label className="text-sm font-medium text-muted-foreground block mb-2">
            User Roles
          </label>
          <MultiSelect
            options={[
              { label: 'Students', value: 'student' },
              { label: 'Teachers', value: 'teacher' },
              { label: 'Admins', value: 'admin' },
            ]}
            selected={filters.roles}
            onChange={(roles: string[]) => onFiltersChange({ ...filters, roles: roles as ('student' | 'teacher' | 'admin')[] })}
            placeholder="Select roles..."
            className="w-full"
          />
        </div>

        {/* Search */}
        <div className="flex-1">
          <label className="text-sm font-medium text-muted-foreground block mb-2">
            Search
          </label>
          <div className="relative">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search users..."
              value={filters.keyword}
              onChange={(e) => onFiltersChange({ ...filters, keyword: e.target.value })}
              className="pl-8"
            />
          </div>
        </div>
      </div>

      {/* Active Filters */}
      {(filters.roles.length > 0 || filters.keyword || filters.dateRange.from) && (
        <div className="flex items-center gap-2 pt-2 border-t">
          <span className="text-sm text-muted-foreground">Active filters:</span>
          {filters.roles.map((role) => (
            <Badge 
              key={role} 
              variant="secondary" 
              className="cursor-pointer hover:bg-destructive hover:text-destructive-foreground"
              onClick={() => onFiltersChange({
                ...filters, 
                roles: filters.roles.filter(r => r !== role)
              })}
            >
              {role} ×
            </Badge>
          ))}
          {filters.keyword && (
            <Badge 
              variant="secondary"
              className="cursor-pointer hover:bg-destructive hover:text-destructive-foreground"
              onClick={() => onFiltersChange({ ...filters, keyword: '' })}
            >
              &quot;{filters.keyword}&quot; ×
            </Badge>
          )}
          {filters.dateRange.from && (
            <Badge 
              variant="secondary"
              className="cursor-pointer hover:bg-destructive hover:text-destructive-foreground"
              onClick={() => onFiltersChange({ 
                ...filters, 
                dateRange: { from: null, to: null } 
              })}
            >
              Date range ×
            </Badge>
          )}
        </div>
      )}
    </div>
  );
}
