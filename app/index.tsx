import { createFileRoute } from '@tanstack/react-router';
import { Suspense } from 'react';

import { AreaChartInteractive } from '@/components/charts/area-chart';
import { ErrorBoundary } from '@/components/errors/error-boundary';
import { AIModelAccuracy } from '@/components/kpis/ai-model-accuracy';
import { DataQualityScore } from '@/components/kpis/data-quality-score';
import { PipelineHealth } from '@/components/kpis/pipeline-health';
import { SchemaDriftAlerts } from '@/components/kpis/schema-drift-alerts';
import { DashboardSkeleton } from '@/components/loading/dashboard-skeleton';

import { useDataQualityTrends, useKPIMetrics } from '@/hooks/use-observability-metrics';

function Dashboard() {
  const { data: trends } = useDataQualityTrends();
  const { data: metrics } = useKPIMetrics();

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <DataQualityScore
          score={metrics.dataQualityScore.score}
          change={metrics.dataQualityScore.change}
        />
        <SchemaDriftAlerts alerts={metrics.schemaDriftAlerts.alerts} />
        <PipelineHealth
          successRate={metrics.pipelineHealth.successRate}
          uptime={metrics.pipelineHealth.uptime}
        />
        <AIModelAccuracy
          accuracy={metrics.aiModelAccuracy.accuracy}
          drift={metrics.aiModelAccuracy.drift}
        />
      </div>
      <AreaChartInteractive data={trends} />
    </div>
  );
}

export const Route = createFileRoute('/')({
  component: () => (
    <ErrorBoundary>
      <Suspense fallback={<DashboardSkeleton />}>
        <Dashboard />
      </Suspense>
    </ErrorBoundary>
  )
});
