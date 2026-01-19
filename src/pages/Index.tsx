import { useState, useCallback } from 'react';
import { HeroBanner } from '@/components/restaurant/HeroBanner';
import { SearchHeader } from '@/components/restaurant/SearchHeader';
import { FilterBar } from '@/components/restaurant/FilterBar';
import { FilterChips } from '@/components/restaurant/FilterChips';
import { FilterModal } from '@/components/restaurant/FilterModal';
import { RestaurantGrid } from '@/components/restaurant/RestaurantGrid';
import { useRestaurantSearch } from '@/hooks/useRestaurantSearch';
import { useInfiniteRestaurants } from '@/hooks/useInfiniteRestaurants';
import { mockRestaurants } from '@/data/restaurants';
import { RestaurantFilter } from '@/types/restaurant';

export default function Index() {
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);

  const {
    searchQuery,
    setSearchQuery,
    debouncedSearchQuery,
    filters,
    setFilters,
    updateFilter,
    resetFilters,
    filteredRestaurants,
    activeFilterCount,
    recentSearches,
    addToRecentSearches,
    clearRecentSearches,
  } = useRestaurantSearch(mockRestaurants);

  const {
    restaurants,
    isLoading,
    isLoadingMore,
    hasMore,
    loadMore,
    refresh,
    isRefreshing,
  } = useInfiniteRestaurants(filteredRestaurants);

  const handleSearch = useCallback((query: string) => {
    addToRecentSearches(query);
  }, [addToRecentSearches]);

  const handleSortChange = useCallback((sortBy: RestaurantFilter['sortBy']) => {
    updateFilter('sortBy', sortBy);
  }, [updateFilter]);

  const handleQuickFilter = useCallback((cuisine: string) => {
    const currentCuisines = filters.cuisine;
    const newCuisines = currentCuisines.includes(cuisine)
      ? currentCuisines.filter(c => c !== cuisine)
      : [...currentCuisines, cuisine];
    updateFilter('cuisine', newCuisines);
  }, [filters.cuisine, updateFilter]);

  const handleRemoveFilter = useCallback(<K extends keyof RestaurantFilter>(
    key: K,
    value?: string | number
  ) => {
    if (key === 'cuisine' && typeof value === 'string') {
      updateFilter('cuisine', filters.cuisine.filter(c => c !== value));
    } else if (key === 'priceRange' && typeof value === 'number') {
      updateFilter('priceRange', filters.priceRange.filter(p => p !== value) as RestaurantFilter['priceRange']);
    } else if (key === 'dietaryOptions' && typeof value === 'string') {
      updateFilter('dietaryOptions', filters.dietaryOptions.filter(d => d !== value));
    } else if (key === 'minRating') {
      updateFilter('minRating', null);
    } else if (key === 'maxDeliveryTime') {
      updateFilter('maxDeliveryTime', null);
    } else if (key === 'isOpenNow') {
      updateFilter('isOpenNow', false);
    }
  }, [filters, updateFilter]);

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-6 space-y-6">
        {/* Hero Banner */}
        <HeroBanner />

        {/* Search Header */}
        <SearchHeader
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          recentSearches={recentSearches}
          onSelectRecentSearch={handleSearch}
          onClearRecentSearches={clearRecentSearches}
          onSearch={handleSearch}
        />

        {/* Filter Bar */}
        <FilterBar
          filters={filters}
          onOpenFilterModal={() => setIsFilterModalOpen(true)}
          onSortChange={handleSortChange}
          onQuickFilter={handleQuickFilter}
          activeFilterCount={activeFilterCount}
        />

        {/* Active Filter Chips */}
        <FilterChips
          filters={filters}
          onRemoveFilter={handleRemoveFilter}
          onResetFilters={resetFilters}
        />

        {/* Restaurant Grid */}
        <RestaurantGrid
          restaurants={restaurants}
          isLoading={isLoading}
          isLoadingMore={isLoadingMore}
          hasMore={hasMore}
          onLoadMore={loadMore}
          onRefresh={refresh}
          isRefreshing={isRefreshing}
          searchQuery={debouncedSearchQuery}
        />

        {/* Filter Modal */}
        <FilterModal
          open={isFilterModalOpen}
          onOpenChange={setIsFilterModalOpen}
          filters={filters}
          onApplyFilters={setFilters}
        />
      </div>
    </div>
  );
}
