import { useState, useEffect } from 'react';
import { X, Star, Clock, Check } from 'lucide-react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { 
  RestaurantFilter, 
  CUISINE_OPTIONS, 
  DIETARY_OPTIONS,
  PRICE_RANGE_LABELS,
  SORT_OPTIONS,
  DEFAULT_FILTER,
} from '@/types/restaurant';
import { cn } from '@/lib/utils';

interface FilterModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  filters: RestaurantFilter;
  onApplyFilters: (filters: RestaurantFilter) => void;
}

export function FilterModal({ 
  open, 
  onOpenChange, 
  filters, 
  onApplyFilters 
}: FilterModalProps) {
  const [localFilters, setLocalFilters] = useState<RestaurantFilter>(filters);

  useEffect(() => {
    if (open) {
      setLocalFilters(filters);
    }
  }, [open, filters]);

  const handleApply = () => {
    onApplyFilters(localFilters);
    onOpenChange(false);
  };

  const handleReset = () => {
    setLocalFilters(DEFAULT_FILTER);
  };

  const toggleArrayFilter = <K extends 'cuisine' | 'priceRange' | 'dietaryOptions'>(
    key: K,
    value: RestaurantFilter[K][number]
  ) => {
    setLocalFilters(prev => {
      const current = prev[key] as Array<typeof value>;
      const updated = current.includes(value)
        ? current.filter(v => v !== value)
        : [...current, value];
      return { ...prev, [key]: updated };
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">Filters</DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Sort By */}
          <div className="space-y-3">
            <Label className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Sort By
            </Label>
            <div className="grid grid-cols-2 gap-2">
              {SORT_OPTIONS.map(option => (
                <button
                  key={option.value}
                  onClick={() => setLocalFilters(prev => ({ ...prev, sortBy: option.value }))}
                  className={cn(
                    "px-4 py-2.5 rounded-lg text-sm font-medium transition-all",
                    localFilters.sortBy === option.value
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Cuisine */}
          <div className="space-y-3">
            <Label className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Cuisine
            </Label>
            <div className="flex flex-wrap gap-2">
              {CUISINE_OPTIONS.map(cuisine => (
                <button
                  key={cuisine}
                  onClick={() => toggleArrayFilter('cuisine', cuisine)}
                  className={cn(
                    "px-3 py-1.5 rounded-full text-sm font-medium transition-all",
                    localFilters.cuisine.includes(cuisine)
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  )}
                >
                  {cuisine}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div className="space-y-3">
            <Label className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Price Range
            </Label>
            <div className="grid grid-cols-2 gap-2">
              {([1, 2, 3, 4] as const).map(price => (
                <button
                  key={price}
                  onClick={() => toggleArrayFilter('priceRange', price)}
                  className={cn(
                    "flex items-center justify-between px-4 py-3 rounded-lg text-sm transition-all",
                    localFilters.priceRange.includes(price)
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  )}
                >
                  <span className="font-medium">{'₦'.repeat(price)}</span>
                  <span className="text-xs opacity-80">{PRICE_RANGE_LABELS[price]}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Minimum Rating */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                Minimum Rating
              </Label>
              <span className="text-sm font-medium text-primary">
                {localFilters.minRating ? `${localFilters.minRating}+` : 'Any'}
              </span>
            </div>
            <div className="flex items-center gap-2">
              {[null, 3.5, 4.0, 4.5].map(rating => (
                <button
                  key={rating ?? 'any'}
                  onClick={() => setLocalFilters(prev => ({ ...prev, minRating: rating }))}
                  className={cn(
                    "flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-all",
                    localFilters.minRating === rating
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  )}
                >
                  {rating ? (
                    <>
                      <Star className="h-4 w-4 fill-current" />
                      {rating}+
                    </>
                  ) : (
                    'Any'
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Delivery Time */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                Max Delivery Time
              </Label>
              <span className="text-sm font-medium text-primary">
                {localFilters.maxDeliveryTime ? `Under ${localFilters.maxDeliveryTime} min` : 'Any'}
              </span>
            </div>
            <div className="flex items-center gap-2">
              {[null, 30, 45, 60].map(time => (
                <button
                  key={time ?? 'any'}
                  onClick={() => setLocalFilters(prev => ({ ...prev, maxDeliveryTime: time }))}
                  className={cn(
                    "flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-all",
                    localFilters.maxDeliveryTime === time
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  )}
                >
                  {time ? (
                    <>
                      <Clock className="h-4 w-4" />
                      {time}m
                    </>
                  ) : (
                    'Any'
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Dietary Options */}
          <div className="space-y-3">
            <Label className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Dietary Preferences
            </Label>
            <div className="flex flex-wrap gap-2">
              {DIETARY_OPTIONS.map(option => (
                <button
                  key={option}
                  onClick={() => toggleArrayFilter('dietaryOptions', option)}
                  className={cn(
                    "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all",
                    localFilters.dietaryOptions.includes(option)
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  )}
                >
                  {localFilters.dietaryOptions.includes(option) && (
                    <Check className="h-3.5 w-3.5" />
                  )}
                  {option}
                </button>
              ))}
            </div>
          </div>

          {/* Open Now Toggle */}
          <div className="flex items-center justify-between p-4 bg-secondary rounded-xl">
            <div>
              <Label className="text-sm font-semibold">Open Now</Label>
              <p className="text-xs text-muted-foreground">
                Only show restaurants currently open
              </p>
            </div>
            <Switch
              checked={localFilters.isOpenNow}
              onCheckedChange={(checked) => 
                setLocalFilters(prev => ({ ...prev, isOpenNow: checked }))
              }
            />
          </div>
        </div>

        <DialogFooter className="flex gap-3">
          <Button variant="outline" onClick={handleReset} className="flex-1">
            Reset
          </Button>
          <Button onClick={handleApply} className="flex-1">
            Apply Filters
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
