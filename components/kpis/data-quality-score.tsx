import type { DataQualityScore as DataQualityScoreType } from '@/types/api';

import { Card, CardContent, CardHeader, CardTitle } from '@/ui/card';

interface DataQualityScoreProps {
  score: DataQualityScoreType['score'];
  change: DataQualityScoreType['change'];
}

export function DataQualityScore({ score, change }: DataQualityScoreProps) {
  return (
    <Card className="border-border">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">Data Quality Score</CardTitle>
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
            d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
          />
        </svg>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{score}%</div>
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
            +{change}%
          </span>{' '}
          from last week
        </p>
      </CardContent>
    </Card>
  );
}
