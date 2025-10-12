import type { SchemaDriftAlerts as SchemaDriftAlertsType } from '@/types/api';

import { Card, CardContent, CardHeader, CardTitle } from '@/ui/card';

interface SchemaDriftAlertsProps {
  alerts: SchemaDriftAlertsType['alerts'];
}

export function SchemaDriftAlerts({ alerts }: SchemaDriftAlertsProps) {
  return (
    <Card className="border-border">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">Schema Drift Alerts</CardTitle>
        <svg
          className="h-4 w-4 text-muted-foreground"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
          />
        </svg>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{alerts}</div>
        <p className="text-xs text-muted-foreground">
          <span className="inline-flex items-center text-red-600">
            <svg
              className="mr-1 h-3 w-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
            +{alerts}
          </span>{' '}
          this week
        </p>
      </CardContent>
    </Card>
  );
}
