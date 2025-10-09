import { QueryClient } from '@tanstack/react-query';

/**
 * TanStack Query client configuration
 * Optimized for the application's needs with proper caching and error handling
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Cache data for 5 minutes
      staleTime: 5 * 60 * 1000,
      // Keep unused data in cache for 10 minutes
      gcTime: 10 * 60 * 1000,
      // Retry failed requests 3 times with exponential backoff
      retry: 3,
      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
      // Refetch on window focus for fresh data
      refetchOnWindowFocus: true
    },
    mutations: {
      // Retry failed mutations once
      retry: 1
    }
  }
});
