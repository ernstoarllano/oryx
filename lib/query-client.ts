import { MutationCache, QueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

const mutationCache = new MutationCache({
  onSuccess: (_data, _variables, _context, mutation) => {
    const meta = mutation.options.meta as { successMessage?: string };
    if (meta?.successMessage) {
      toast.success(meta.successMessage);
    }
  },
  onError: (_error, _variables, _context, mutation) => {
    const meta = mutation.options.meta as { errorMessage?: string };
    if (meta?.errorMessage) {
      toast.error(meta.errorMessage);
    }
  }
});

export const queryClient = new QueryClient({
  mutationCache,
  defaultOptions: {
    queries: {
      // Stale time - how long data is considered fresh
      staleTime: 5 * 60 * 1000, // 5 minutes
      // Cache time - how long data stays in cache when unused
      gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
      // Retry failed requests
      retry: (failureCount, error) => {
        // Don't retry on 4xx errors (client errors)
        if (error instanceof Error && 'status' in error) {
          const status = (error as any).status;
          if (status >= 400 && status < 500) {
            return false;
          }
        }
        // Retry up to 3 times for other errors
        return failureCount < 3;
      },
      // Refetch on window focus
      refetchOnWindowFocus: false
    },
    mutations: {
      // Retry mutations once on failure
      retry: 1
    }
  }
});
