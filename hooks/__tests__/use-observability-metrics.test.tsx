import { QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { observabilityMetricsApi } from '@/api/observability-metrics';
import { useDataQualityTrends } from '@/hooks/use-observability-metrics';
import { createTestQueryClient } from '@/test/setup';

vi.mock('@/api/observability-metrics', () => ({
  observabilityMetricsApi: {
    getDataQualityTrends: vi.fn(),
    getKPIMetrics: vi.fn()
  }
}));

const mockObservabilityMetricsApi = vi.mocked(observabilityMetricsApi);

const mockDataQualityTrends = [
  { date: '2024-04-01', dataQuality: 94.2, schemaDrift: 2.1 },
  { date: '2024-04-02', dataQuality: 96.8, schemaDrift: 1.8 }
];

function createWrapper() {
  const queryClient = createTestQueryClient();

  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}

describe('useObservabilityMetrics', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should fetch data successfully', async () => {
    mockObservabilityMetricsApi.getDataQualityTrends.mockResolvedValue(mockDataQualityTrends);

    const { result } = renderHook(() => useDataQualityTrends(), {
      wrapper: createWrapper()
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(result.current.data).toEqual(mockDataQualityTrends);
    expect(mockObservabilityMetricsApi.getDataQualityTrends).toHaveBeenCalledWith(
      expect.any(AbortSignal)
    );
  });

  it('should handle API errors', async () => {
    const error = new Error('API Error');
    mockObservabilityMetricsApi.getDataQualityTrends.mockRejectedValue(error);

    await expect(async () => {
      await act(async () => {
        renderHook(() => useDataQualityTrends(), {
          wrapper: createWrapper()
        });
      });
    }).rejects.toThrow('API Error');

    expect(mockObservabilityMetricsApi.getDataQualityTrends).toHaveBeenCalled();
  });
});
