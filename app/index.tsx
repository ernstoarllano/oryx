import { createFileRoute } from '@tanstack/react-router';

import { AreaChartInteractive } from '@/components/charts/area-chart';

export const Route = createFileRoute('/')({
  component: () => (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome to your analytics dashboard. Here's an overview of your data.
        </p>
      </div>

      <div className="grid gap-6">
        <AreaChartInteractive />
      </div>
    </div>
  )
});
