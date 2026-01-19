import { useState, useCallback, useEffect, useRef } from 'react';
import { Restaurant } from '@/types/restaurant';
import { generateMoreRestaurants } from '@/data/restaurants';

interface UseInfiniteRestaurantsResult {
  restaurants: Restaurant[];
  isLoading: boolean;
  isLoadingMore: boolean;
  hasMore: boolean;
  loadMore: () => void;
  refresh: () => Promise<void>;
  isRefreshing: boolean;
}

const PAGE_SIZE = 12;
const MAX_PAGES = 5;

export function useInfiniteRestaurants(
  initialRestaurants: Restaurant[]
): UseInfiniteRestaurantsResult {
  const [restaurants, setRestaurants] = useState<Restaurant[]>(initialRestaurants);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const loadingRef = useRef(false);

  // Simulate API call delay
  const simulateApiCall = useCallback((delay: number = 800) => {
    return new Promise<void>(resolve => setTimeout(resolve, delay));
  }, []);

  const loadMore = useCallback(async () => {
    if (loadingRef.current || !hasMore || page >= MAX_PAGES) return;
    
    loadingRef.current = true;
    setIsLoadingMore(true);

    await simulateApiCall();

    const newPage = page + 1;
    const newRestaurants = generateMoreRestaurants(newPage);
    
    setRestaurants(prev => [...prev, ...newRestaurants]);
    setPage(newPage);
    setHasMore(newPage < MAX_PAGES);
    setIsLoadingMore(false);
    loadingRef.current = false;
  }, [page, hasMore, simulateApiCall]);

  const refresh = useCallback(async () => {
    setIsRefreshing(true);
    await simulateApiCall(500);
    
    setRestaurants(initialRestaurants);
    setPage(1);
    setHasMore(true);
    setIsRefreshing(false);
  }, [initialRestaurants, simulateApiCall]);

  // Initial load effect
  useEffect(() => {
    setRestaurants(initialRestaurants);
  }, [initialRestaurants]);

  return {
    restaurants,
    isLoading,
    isLoadingMore,
    hasMore,
    loadMore,
    refresh,
    isRefreshing,
  };
}
