'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Search, Filter, X, Users, CalendarDays } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { FilterOptions } from '@/types';
import { format, subDays } from 'date-fns';

interface DashboardFiltersProps {
  filters: FilterOptions;
  onFiltersChange: (filters: FilterOptions) => void;
}

export default function DashboardFilters({ filters, onFiltersChange }: DashboardFiltersProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const datePresets = [
    { value: 'last7days', label: 'Last 7 days', days: 7 },
    { value: 'last30days', label: 'Last 30 days', days: 30 },
    { value: 'custom', label: 'Custom range', days: 0 },
  ];

  const roleOptions = [
    { value: 'admin', label: 'Admin' },
    { value: 'teacher', label: 'Teacher' },
    { value: 'student', label: 'Student' },
  ];

  const handleDatePresetChange = (preset: string) => {
    const today = new Date();
    let from: Date | null = null;
    let to: Date | null = null;

    if (preset === 'last7days') {
      from = subDays(today, 7);
      to = today;
    } else if (preset === 'last30days') {
      from = subDays(today, 30);
      to = today;
    }

    onFiltersChange({
      ...filters,
      dateRange: {
        from,
        to,
        preset: preset as FilterOptions['dateRange']['preset'],
      },
    });
  };

  const handleRoleToggle = (role: 'admin' | 'teacher' | 'student') => {
    const newRoles = filters.roles.includes(role)
      ? filters.roles.filter(r => r !== role)
      : [...filters.roles, role];

    onFiltersChange({
      ...filters,
      roles: newRoles,
    });
  };

  const clearFilters = () => {
    onFiltersChange({
      dateRange: { from: null, to: null },
      roles: [],
      keyword: '',
    });
  };

  const hasActiveFilters = filters.keyword || filters.roles.length > 0 || filters.dateRange.from || filters.dateRange.to;

  return (
    <div className="space-y-4">
      {/* Filter Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Filter className="h-5 w-5 text-primary" />
          <h3 className="text-lg font-medium">Active Filters</h3>
          {hasActiveFilters && (
            <Badge variant="secondary" className="ml-2">
              {[
                filters.keyword && 'Keyword',
                filters.roles.length > 0 && `${filters.roles.length} Role${filters.roles.length > 1 ? 's' : ''}`,
                filters.dateRange.preset && 'Date Range',
              ].filter(Boolean).length} active
            </Badge>
          )}
        </div>
        <div className="flex items-center space-x-2">
          {hasActiveFilters && (
            <Button
              variant="outline"
              size="sm"
              onClick={clearFilters}
              className="h-8"
            >
              <X className="h-3 w-3 mr-1" />
              Clear
            </Button>
          )}
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            className="h-8"
          >
            {isExpanded ? 'Collapse' : 'Expand'}
          </Button>
        </div>
      </div>
      
      {/* Filter Description */}
      <p className="text-sm text-muted-foreground">
        Filter and search through your dashboard data
      </p>
      
      <AnimatePresence>
        <div className="space-y-4">
          {/* Search Input - Always visible */}
          <div className="space-y-2">
            <Label htmlFor="search" className="flex items-center space-x-2">
              <Search className="h-4 w-4" />
              <span>Search</span>
            </Label>
            <Input
              id="search"
              type="text"
              placeholder="Search users, courses, or activities..."
              value={filters.keyword}
              onChange={(e) => onFiltersChange({ ...filters, keyword: e.target.value })}
              className="max-w-md"
            />
          </div>

          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="space-y-4"
            >
              {/* Date Range Filter */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="flex items-center space-x-2">
                    <CalendarDays className="h-4 w-4" />
                    <span>Date Range</span>
                  </Label>
                  <Select 
                    value={filters.dateRange.preset || ''} 
                    onValueChange={handleDatePresetChange}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select date range" />
                    </SelectTrigger>
                    <SelectContent>
                      {datePresets.map((preset) => (
                        <SelectItem key={preset.value} value={preset.value}>
                          {preset.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {filters.dateRange.from && filters.dateRange.to && (
                    <div className="text-sm text-muted-foreground">
                      {format(filters.dateRange.from, 'MMM dd, yyyy')} - {format(filters.dateRange.to, 'MMM dd, yyyy')}
                    </div>
                  )}
                </div>

                {/* Role Filter */}
                <div className="space-y-2">
                  <Label className="flex items-center space-x-2">
                    <Users className="h-4 w-4" />
                    <span>User Roles</span>
                  </Label>
                  <div className="space-y-2">
                    {roleOptions.map((role) => (
                      <div key={role.value} className="flex items-center space-x-2">
                        <Checkbox
                          id={role.value}
                          checked={filters.roles.includes(role.value as 'admin' | 'teacher' | 'student')}
                          onCheckedChange={() => handleRoleToggle(role.value as 'admin' | 'teacher' | 'student')}
                        />
                        <Label htmlFor={role.value} className="text-sm font-normal cursor-pointer">
                          {role.label}
                        </Label>
                      </div>
                    ))}
                  </div>
                  {filters.roles.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2">
                      {filters.roles.map((role) => (
                        <Badge key={role} variant="secondary" className="text-xs">
                          {role}
                          <X
                            className="h-3 w-3 ml-1 cursor-pointer"
                            onClick={() => handleRoleToggle(role)}
                          />
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </AnimatePresence>
    </div>
  );
}
