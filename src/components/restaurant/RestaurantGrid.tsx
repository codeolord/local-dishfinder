import { useEffect, useRef, useCallback } from 'react';
import { Loader2, RefreshCw, UtensilsCrossed } from 'lucide-react';
import { Restaurant } from '@/types/restaurant';
import { RestaurantCard } from './RestaurantCard';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface RestaurantGridProps {
  restaurants: Restaurant[];
  isLoading: boolean;
  isLoadingMore: boolean;
  hasMore: boolean;
  onLoadMore: () => void;
  onRefresh: () => Promise<void>;
  isRefreshing: boolean;
  searchQuery?: string;
}

export function RestaurantGrid({
  restaurants,
  isLoading,
  isLoadingMore,
  hasMore,
  onLoadMore,
  onRefresh,
  isRefreshing,
  searchQuery,
}: RestaurantGridProps) {
  const observerRef = useRef<IntersectionObserver | null>(null);
  const loadMoreRef = useRef<HTMLDivElement>(null);

  // Infinite scroll observer
  const handleObserver = useCallback((entries: IntersectionObserverEntry[]) => {
    const target = entries[0];
    if (target.isIntersecting && hasMore && !isLoadingMore) {
      onLoadMore();
    }
  }, [hasMore, isLoadingMore, onLoadMore]);

  useEffect(() => {
    const option = {
      root: null,
      rootMargin: '100px',
      threshold: 0,
    };

    observerRef.current = new IntersectionObserver(handleObserver, option);

    if (loadMoreRef.current) {
      observerRef.current.observe(loadMoreRef.current);
    }

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [handleObserver]);

  // Pull to refresh simulation (for touch devices)
  const handleRefresh = async () => {
    await onRefresh();
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <RestaurantCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (restaurants.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center animate-fade-in">
        <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mb-4">
          <UtensilsCrossed className="h-10 w-10 text-muted-foreground" />
        </div>
        <h3 className="text-xl font-semibold mb-2">No restaurants found</h3>
        <p className="text-muted-foreground max-w-sm">
          {searchQuery 
            ? `We couldn't find any restaurants matching "${searchQuery}". Try a different search or adjust your filters.`
            : "Try adjusting your filters to find more restaurants."}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Refresh Button (for mobile) */}
      <div className="flex justify-center md:hidden">
        <Button
          variant="outline"
          size="sm"
          onClick={handleRefresh}
          disabled={isRefreshing}
          className="gap-2"
        >
          <RefreshCw className={cn("h-4 w-4", isRefreshing && "animate-spin")} />
          {isRefreshing ? 'Refreshing...' : 'Refresh'}
        </Button>
      </div>

      {/* Results Count */}
      <p className="text-sm text-muted-foreground">
        {restaurants.length} restaurant{restaurants.length !== 1 ? 's' : ''} found
      </p>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {restaurants.map((restaurant, index) => (
          <div
            key={restaurant.id}
            className="animate-slide-up"
            style={{ animationDelay: `${Math.min(index * 50, 300)}ms` }}
          >
            <RestaurantCard
              restaurant={restaurant}
              onClick={() => console.log('Clicked:', restaurant.name)}
            />
          </div>
        ))}
      </div>

      {/* Load More Trigger */}
      <div ref={loadMoreRef} className="flex justify-center py-8">
        {isLoadingMore && (
          <div className="flex items-center gap-2 text-muted-foreground">
            <Loader2 className="h-5 w-5 animate-spin" />
            <span>Loading more restaurants...</span>
          </div>
        )}
        {!hasMore && restaurants.length > 0 && (
          <p className="text-sm text-muted-foreground">
            You've seen all restaurants 🎉
          </p>
        )}
      </div>
    </div>
  );
}

function RestaurantCardSkeleton() {
  return (
    <div className="bg-card rounded-2xl overflow-hidden shadow-card animate-pulse">
      <div className="aspect-[4/3] bg-muted" />
      <div className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="h-6 w-20 bg-muted rounded" />
          <div className="h-6 w-12 bg-muted rounded" />
        </div>
        <div className="flex items-center justify-between">
          <div className="h-4 w-24 bg-muted rounded" />
          <div className="h-4 w-20 bg-muted rounded" />
        </div>
        <div className="flex gap-2">
          <div className="h-5 w-16 bg-muted rounded-full" />
          <div className="h-5 w-14 bg-muted rounded-full" />
        </div>
      </div>
    </div>
  );
}
