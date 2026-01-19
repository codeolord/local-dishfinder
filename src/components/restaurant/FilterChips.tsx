import { X } from 'lucide-react';
import { RestaurantFilter, PRICE_RANGE_LABELS } from '@/types/restaurant';
import { cn } from '@/lib/utils';

interface FilterChipsProps {
  filters: RestaurantFilter;
  onRemoveFilter: <K extends keyof RestaurantFilter>(key: K, value?: string | number) => void;
  onResetFilters: () => void;
}

interface FilterChip {
  label: string;
  key: keyof RestaurantFilter;
  value?: string | number;
}

export function FilterChips({ filters, onRemoveFilter, onResetFilters }: FilterChipsProps) {
  const chips: FilterChip[] = [];

  // Cuisine chips
  filters.cuisine.forEach(cuisine => {
    chips.push({ label: cuisine, key: 'cuisine', value: cuisine });
  });

  // Price range chips
  filters.priceRange.forEach(price => {
    chips.push({ 
      label: PRICE_RANGE_LABELS[price], 
      key: 'priceRange', 
      value: price 
    });
  });

  // Dietary chips
  filters.dietaryOptions.forEach(dietary => {
    chips.push({ label: dietary, key: 'dietaryOptions', value: dietary });
  });

  // Rating chip
  if (filters.minRating !== null) {
    chips.push({ 
      label: `${filters.minRating}+ Rating`, 
      key: 'minRating' 
    });
  }

  // Delivery time chip
  if (filters.maxDeliveryTime !== null) {
    chips.push({ 
      label: `Under ${filters.maxDeliveryTime} min`, 
      key: 'maxDeliveryTime' 
    });
  }

  // Open now chip
  if (filters.isOpenNow) {
    chips.push({ label: 'Open Now', key: 'isOpenNow' });
  }

  if (chips.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2 animate-fade-in">
      {chips.map((chip, index) => (
        <button
          key={`${chip.key}-${chip.value ?? index}`}
          onClick={() => onRemoveFilter(chip.key, chip.value)}
          className={cn(
            "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full",
            "bg-primary/10 text-primary text-sm font-medium",
            "hover:bg-primary/20 transition-colors group"
          )}
        >
          <span>{chip.label}</span>
          <X className="h-3.5 w-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
        </button>
      ))}

      {chips.length > 1 && (
        <button
          onClick={onResetFilters}
          className="text-sm text-muted-foreground hover:text-primary underline transition-colors"
        >
          Clear all
        </button>
      )}
    </div>
  );
}
