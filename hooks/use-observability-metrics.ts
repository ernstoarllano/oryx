import { useSuspenseQuery } from '@tanstack/react-query';

import { observabilityMetricsApi } from '@/api/observability-metrics';

/**
 * Query keys for consistent cache management with TanStack Query.
 *
 * Uses `as const` to ensure:
 * - Immutable arrays that can't be accidentally modified
 * - Precise TypeScript types for better IntelliSense
 * - Reliable cache key matching in TanStack Query
 *
 * @example
 * ```typescript
 * // Invalidate all observability-related queries
 * queryClient.invalidateQueries({ queryKey: observabilityKeys.all });
 *
 * // Invalidate only data quality trends
 * queryClient.invalidateQueries({ queryKey: observabilityKeys.dataQualityTrends });
 *
 * // Invalidate only KPI metrics
 * queryClient.invalidateQueries({ queryKey: observabilityKeys.kpiMetrics });
 * ```
 */
export const observabilityKeys = {
  /** Base key for all observability-related queries: `['observability']` */
  all: ['observability'] as const,

  /** Key for data quality trends: `['observability', 'dataQualityTrends']` */
  dataQualityTrends: () => [...observabilityKeys.all, 'dataQualityTrends'] as const,

  /** Key for KPI metrics: `['observability', 'kpiMetrics']` */
  kpiMetrics: () => [...observabilityKeys.all, 'kpiMetrics'] as const
};

/**
 * Hook to fetch data quality trends with automatic loading states.
 *
 * Uses `useSuspenseQuery` which means:
 * - Component will suspend while loading (show fallback)
 * - No need to handle loading states manually
 * - Automatically retries on error
 *
 * @returns Query result with data quality trends
 * @example
 * ```typescript
 * function DataQualityChart() {
 *   const { data: trends } = useDataQualityTrends();
 *   return <AreaChart data={trends} />;
 * }
 * ```
 */
export function useDataQualityTrends() {
  return useSuspenseQuery({
    queryKey: observabilityKeys.dataQualityTrends(),
    queryFn: ({ signal }) => observabilityMetricsApi.getDataQualityTrends(signal)
  });
}

/**
 * Hook to fetch KPI metrics with automatic loading states.
 *
 * Uses `useSuspenseQuery` which means:
 * - Component will suspend while loading (show fallback)
 * - No need to handle loading states manually
 * - Automatically retries on error
 *
 * @returns Query result with KPI metrics
 * @example
 * ```typescript
 * function KPIDashboard() {
 *   const { data: metrics } = useKPIMetrics();
 *   return (
 *     <div>
 *       <DataQualityScore {...metrics.dataQualityScore} />
 *       <SchemaDriftAlerts {...metrics.schemaDriftAlerts} />
 *     </div>
 *   );
 * }
 * ```
 */
export function useKPIMetrics() {
  return useSuspenseQuery({
    queryKey: observabilityKeys.kpiMetrics(),
    queryFn: ({ signal }) => observabilityMetricsApi.getKPIMetrics(signal)
  });
}
