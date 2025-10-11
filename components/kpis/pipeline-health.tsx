import { Card, CardContent, CardHeader, CardTitle } from '@/ui/card';

import type { PipelineHealth as PipelineHealthType } from '@/types/api';

interface PipelineHealthProps {
  successRate: PipelineHealthType['successRate'];
  uptime: PipelineHealthType['uptime'];
}

export function PipelineHealth({ successRate, uptime }: PipelineHealthProps) {
  return (
    <Card className="border-border">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">Pipeline Health</CardTitle>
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
            d="M13 10V3L4 14h7v7l9-11h-7z"
          />
        </svg>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{successRate}%</div>
        <p className="text-xs text-muted-foreground">
          <span className="inline-flex items-center text-green-600">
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
                d="M7 17l9.2-9.2M17 17V7H7"
              />
            </svg>
            +{uptime}%
          </span>{' '}
          uptime this month
        </p>
      </CardContent>
    </Card>
  );
}
