import { SlidersHorizontal, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { RestaurantFilter, SORT_OPTIONS, CUISINE_OPTIONS } from '@/types/restaurant';
import { cn } from '@/lib/utils';

interface FilterBarProps {
  filters: RestaurantFilter;
  onOpenFilterModal: () => void;
  onSortChange: (sortBy: RestaurantFilter['sortBy']) => void;
  onQuickFilter: (cuisine: string) => void;
  activeFilterCount: number;
}

export function FilterBar({
  filters,
  onOpenFilterModal,
  onSortChange,
  onQuickFilter,
  activeFilterCount,
}: FilterBarProps) {
  const currentSort = SORT_OPTIONS.find(s => s.value === filters.sortBy);

  return (
    <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide">
      {/* All Filters Button */}
      <Button
        variant="outline"
        onClick={onOpenFilterModal}
        className={cn(
          "shrink-0 gap-2 rounded-full border-2",
          activeFilterCount > 0 && "border-primary bg-primary/5"
        )}
      >
        <SlidersHorizontal className="h-4 w-4" />
        Filters
        {activeFilterCount > 0 && (
          <span className="flex items-center justify-center w-5 h-5 bg-primary text-primary-foreground text-xs font-bold rounded-full">
            {activeFilterCount}
          </span>
        )}
      </Button>

      {/* Sort Dropdown */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" className="shrink-0 gap-2 rounded-full">
            {currentSort?.label || 'Sort'}
            <ChevronDown className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-48">
          {SORT_OPTIONS.map(option => (
            <DropdownMenuItem
              key={option.value}
              onClick={() => onSortChange(option.value)}
              className={cn(
                "cursor-pointer",
                filters.sortBy === option.value && "bg-primary/10 text-primary"
              )}
            >
              {option.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Quick Cuisine Filters */}
      {CUISINE_OPTIONS.slice(0, 6).map(cuisine => (
        <Button
          key={cuisine}
          variant="outline"
          size="sm"
          onClick={() => onQuickFilter(cuisine)}
          className={cn(
            "shrink-0 rounded-full",
            filters.cuisine.includes(cuisine) && "bg-primary text-primary-foreground hover:bg-primary/90"
          )}
        >
          {cuisine}
        </Button>
      ))}
    </div>
  );
}
