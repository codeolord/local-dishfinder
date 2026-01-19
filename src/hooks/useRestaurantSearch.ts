import { useState, useMemo, useCallback } from 'react';
import { Restaurant, RestaurantFilter, DEFAULT_FILTER } from '@/types/restaurant';
import { useDebounce } from './useDebounce';

interface UseRestaurantSearchResult {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  debouncedSearchQuery: string;
  filters: RestaurantFilter;
  setFilters: (filters: RestaurantFilter) => void;
  updateFilter: <K extends keyof RestaurantFilter>(key: K, value: RestaurantFilter[K]) => void;
  resetFilters: () => void;
  filteredRestaurants: Restaurant[];
  activeFilterCount: number;
  recentSearches: string[];
  addToRecentSearches: (query: string) => void;
  clearRecentSearches: () => void;
}

const RECENT_SEARCHES_KEY = 'localbuka_recent_searches';
const MAX_RECENT_SEARCHES = 5;

export function useRestaurantSearch(restaurants: Restaurant[]): UseRestaurantSearchResult {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<RestaurantFilter>(DEFAULT_FILTER);
  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem(RECENT_SEARCHES_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const debouncedSearchQuery = useDebounce(searchQuery, 300);

  const updateFilter = useCallback(<K extends keyof RestaurantFilter>(
    key: K,
    value: RestaurantFilter[K]
  ) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTER);
  }, []);

  const addToRecentSearches = useCallback((query: string) => {
    if (!query.trim()) return;
    
    setRecentSearches(prev => {
      const filtered = prev.filter(s => s.toLowerCase() !== query.toLowerCase());
      const updated = [query, ...filtered].slice(0, MAX_RECENT_SEARCHES);
      localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const clearRecentSearches = useCallback(() => {
    setRecentSearches([]);
    localStorage.removeItem(RECENT_SEARCHES_KEY);
  }, []);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.cuisine.length > 0) count++;
    if (filters.maxDeliveryTime !== null) count++;
    if (filters.minRating !== null) count++;
    if (filters.priceRange.length > 0) count++;
    if (filters.dietaryOptions.length > 0) count++;
    if (filters.isOpenNow) count++;
    return count;
  }, [filters]);

  const filteredRestaurants = useMemo(() => {
    let result = [...restaurants];

    // Search filter
    if (debouncedSearchQuery) {
      const query = debouncedSearchQuery.toLowerCase();
      result = result.filter(restaurant =>
        restaurant.name.toLowerCase().includes(query) ||
        restaurant.cuisine.some(c => c.toLowerCase().includes(query)) ||
        restaurant.location.address.toLowerCase().includes(query)
      );
    }

    // Cuisine filter
    if (filters.cuisine.length > 0) {
      result = result.filter(restaurant =>
        filters.cuisine.some(c => restaurant.cuisine.includes(c))
      );
    }

    // Delivery time filter
    if (filters.maxDeliveryTime !== null) {
      result = result.filter(restaurant =>
        restaurant.deliveryTime.max <= filters.maxDeliveryTime!
      );
    }

    // Rating filter
    if (filters.minRating !== null) {
      result = result.filter(restaurant =>
        restaurant.rating >= filters.minRating!
      );
    }

    // Price range filter
    if (filters.priceRange.length > 0) {
      result = result.filter(restaurant =>
        filters.priceRange.includes(restaurant.priceRange)
      );
    }

    // Dietary options filter
    if (filters.dietaryOptions.length > 0) {
      result = result.filter(restaurant =>
        filters.dietaryOptions.some(d => restaurant.dietaryOptions.includes(d))
      );
    }

    // Open now filter
    if (filters.isOpenNow) {
      result = result.filter(restaurant => restaurant.isOpen);
    }

    // Sorting
    switch (filters.sortBy) {
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'deliveryTime':
        result.sort((a, b) => a.deliveryTime.min - b.deliveryTime.min);
        break;
      case 'priceAsc':
        result.sort((a, b) => a.priceRange - b.priceRange);
        break;
      case 'priceDesc':
        result.sort((a, b) => b.priceRange - a.priceRange);
        break;
    }

    return result;
  }, [restaurants, debouncedSearchQuery, filters]);

  return {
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
  };
}
