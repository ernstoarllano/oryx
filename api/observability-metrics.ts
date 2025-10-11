import type { DataPoint, KPIMetrics } from '@/types/api';

const chartData: DataPoint[] = [
  { date: '2024-04-01', dataQuality: 94.2, schemaDrift: 2.1 },
  { date: '2024-04-02', dataQuality: 96.8, schemaDrift: 1.8 },
  { date: '2024-04-03', dataQuality: 93.5, schemaDrift: 3.2 },
  { date: '2024-04-04', dataQuality: 97.1, schemaDrift: 1.5 },
  { date: '2024-04-05', dataQuality: 95.3, schemaDrift: 2.8 },
  { date: '2024-04-06', dataQuality: 98.7, schemaDrift: 0.9 },
  { date: '2024-04-07', dataQuality: 92.4, schemaDrift: 4.1 },
  { date: '2024-04-08', dataQuality: 96.9, schemaDrift: 1.7 },
  { date: '2024-04-09', dataQuality: 89.2, schemaDrift: 6.3 },
  { date: '2024-04-10', dataQuality: 95.8, schemaDrift: 2.4 },
  { date: '2024-04-11', dataQuality: 97.3, schemaDrift: 1.2 },
  { date: '2024-04-12', dataQuality: 94.6, schemaDrift: 3.1 },
  { date: '2024-04-13', dataQuality: 98.1, schemaDrift: 0.8 },
  { date: '2024-04-14', dataQuality: 91.7, schemaDrift: 4.9 },
  { date: '2024-04-15', dataQuality: 93.4, schemaDrift: 3.8 },
  { date: '2024-04-16', dataQuality: 96.2, schemaDrift: 2.1 },
  { date: '2024-04-17', dataQuality: 97.8, schemaDrift: 1.1 },
  { date: '2024-04-18', dataQuality: 95.5, schemaDrift: 2.6 },
  { date: '2024-04-19', dataQuality: 94.1, schemaDrift: 3.4 },
  { date: '2024-04-20', dataQuality: 88.9, schemaDrift: 7.2 },
  { date: '2024-04-21', dataQuality: 96.7, schemaDrift: 1.9 },
  { date: '2024-04-22', dataQuality: 97.2, schemaDrift: 1.3 },
  { date: '2024-04-23', dataQuality: 93.8, schemaDrift: 3.7 },
  { date: '2024-04-24', dataQuality: 98.4, schemaDrift: 0.6 },
  { date: '2024-04-25', dataQuality: 95.9, schemaDrift: 2.3 },
  { date: '2024-04-26', dataQuality: 87.3, schemaDrift: 8.1 },
  { date: '2024-04-27', dataQuality: 96.5, schemaDrift: 1.8 },
  { date: '2024-04-28', dataQuality: 94.7, schemaDrift: 2.9 },
  { date: '2024-04-29', dataQuality: 97.6, schemaDrift: 1.0 },
  { date: '2024-04-30', dataQuality: 98.2, schemaDrift: 0.7 },
  { date: '2024-05-01', dataQuality: 92.8, schemaDrift: 4.2 },
  { date: '2024-05-02', dataQuality: 96.1, schemaDrift: 2.0 },
  { date: '2024-05-03', dataQuality: 94.3, schemaDrift: 3.1 },
  { date: '2024-05-04', dataQuality: 97.9, schemaDrift: 0.9 },
  { date: '2024-05-05', dataQuality: 98.5, schemaDrift: 0.5 },
  { date: '2024-05-06', dataQuality: 99.1, schemaDrift: 0.2 },
  { date: '2024-05-07', dataQuality: 97.4, schemaDrift: 1.3 },
  { date: '2024-05-08', dataQuality: 91.6, schemaDrift: 5.1 },
  { date: '2024-05-09', dataQuality: 95.2, schemaDrift: 2.7 },
  { date: '2024-05-10', dataQuality: 96.8, schemaDrift: 1.9 },
  { date: '2024-05-11', dataQuality: 98.0, schemaDrift: 1.1 },
  { date: '2024-05-12', dataQuality: 93.7, schemaDrift: 3.8 },
  { date: '2024-05-13', dataQuality: 94.5, schemaDrift: 3.2 },
  { date: '2024-05-14', dataQuality: 98.8, schemaDrift: 0.4 },
  { date: '2024-05-15', dataQuality: 99.0, schemaDrift: 0.3 },
  { date: '2024-05-16', dataQuality: 97.2, schemaDrift: 1.5 },
  { date: '2024-05-17', dataQuality: 99.3, schemaDrift: 0.1 },
  { date: '2024-05-18', dataQuality: 96.4, schemaDrift: 2.2 },
  { date: '2024-05-19', dataQuality: 94.8, schemaDrift: 3.0 },
  { date: '2024-05-20', dataQuality: 92.1, schemaDrift: 4.6 },
  { date: '2024-05-21', dataQuality: 89.4, schemaDrift: 6.8 },
  { date: '2024-05-22', dataQuality: 88.7, schemaDrift: 7.1 },
  { date: '2024-05-23', dataQuality: 95.6, schemaDrift: 2.4 },
  { date: '2024-05-24', dataQuality: 97.1, schemaDrift: 1.6 },
  { date: '2024-05-25', dataQuality: 93.9, schemaDrift: 3.5 },
  { date: '2024-05-26', dataQuality: 94.2, schemaDrift: 3.2 },
  { date: '2024-05-27', dataQuality: 98.6, schemaDrift: 0.7 },
  { date: '2024-05-28', dataQuality: 95.3, schemaDrift: 2.8 },
  { date: '2024-05-29', dataQuality: 87.9, schemaDrift: 8.4 },
  { date: '2024-05-30', dataQuality: 97.7, schemaDrift: 1.4 },
  { date: '2024-05-31', dataQuality: 92.4, schemaDrift: 4.3 },
  { date: '2024-06-01', dataQuality: 93.1, schemaDrift: 3.9 },
  { date: '2024-06-02', dataQuality: 98.9, schemaDrift: 0.3 },
  { date: '2024-06-03', dataQuality: 90.2, schemaDrift: 6.1 },
  { date: '2024-06-04', dataQuality: 98.1, schemaDrift: 0.8 },
  { date: '2024-06-05', dataQuality: 86.8, schemaDrift: 8.9 },
  { date: '2024-06-06', dataQuality: 96.3, schemaDrift: 2.1 },
  { date: '2024-06-07', dataQuality: 97.5, schemaDrift: 1.2 },
  { date: '2024-06-08', dataQuality: 98.0, schemaDrift: 1.0 },
  { date: '2024-06-09', dataQuality: 99.2, schemaDrift: 0.2 },
  { date: '2024-06-10', dataQuality: 91.8, schemaDrift: 5.0 },
  { date: '2024-06-11', dataQuality: 89.1, schemaDrift: 7.2 },
  { date: '2024-06-12', dataQuality: 99.4, schemaDrift: 0.1 },
  { date: '2024-06-13', dataQuality: 86.3, schemaDrift: 9.1 },
  { date: '2024-06-14', dataQuality: 98.7, schemaDrift: 0.6 },
  { date: '2024-06-15', dataQuality: 96.9, schemaDrift: 1.8 },
  { date: '2024-06-16', dataQuality: 97.8, schemaDrift: 1.1 },
  { date: '2024-06-17', dataQuality: 99.5, schemaDrift: 0.1 },
  { date: '2024-06-18', dataQuality: 90.4, schemaDrift: 6.3 },
  { date: '2024-06-19', dataQuality: 97.3, schemaDrift: 1.4 },
  { date: '2024-06-20', dataQuality: 98.4, schemaDrift: 0.8 },
  { date: '2024-06-21', dataQuality: 93.6, schemaDrift: 3.7 },
  { date: '2024-06-22', dataQuality: 96.7, schemaDrift: 1.9 },
  { date: '2024-06-23', dataQuality: 99.1, schemaDrift: 0.3 },
  { date: '2024-06-24', dataQuality: 89.7, schemaDrift: 6.6 },
  { date: '2024-06-25', dataQuality: 90.8, schemaDrift: 5.9 },
  { date: '2024-06-26', dataQuality: 98.3, schemaDrift: 0.9 },
  { date: '2024-06-27', dataQuality: 98.9, schemaDrift: 0.4 },
  { date: '2024-06-28', dataQuality: 91.5, schemaDrift: 5.2 },
  { date: '2024-06-29', dataQuality: 89.8, schemaDrift: 6.7 },
  { date: '2024-06-30', dataQuality: 98.6, schemaDrift: 0.7 }
];

/**
 * Data observability metrics API service.
 *
 * Provides static data for demonstration purposes.
 * In a real application, this would fetch from actual APIs.
 */
export const observabilityMetricsApi = {
  /**
   * Fetch data quality trends and schema drift metrics.
   *
   * @param signal - Optional abort signal for request cancellation
   * @returns Promise resolving to array of data points
   */
  async getDataQualityTrends(signal?: AbortSignal): Promise<DataPoint[]> {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    if (signal?.aborted) {
      throw new Error('Request cancelled');
    }

    return chartData;
  },

  /**
   * Get current KPI metrics for the dashboard.
   *
   * @param signal - Optional abort signal for request cancellation
   * @returns Promise resolving to KPI metrics
   */
  async getKPIMetrics(signal?: AbortSignal): Promise<KPIMetrics> {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    if (signal?.aborted) {
      throw new Error('Request cancelled');
    }

    return {
      dataQualityScore: { score: 98.6, change: 2.1 },
      schemaDriftAlerts: { alerts: 3 },
      pipelineHealth: { successRate: 99.2, uptime: 0.8 },
      aiModelAccuracy: { accuracy: 94.7, drift: 1.2 }
    };
  }
};
