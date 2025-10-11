import { Card, CardContent, CardHeader, CardTitle } from '@/ui/card';

import type { AIModelAccuracy as AIModelAccuracyType } from '@/types/api';

interface AIModelAccuracyProps {
  accuracy: AIModelAccuracyType['accuracy'];
  drift: AIModelAccuracyType['drift'];
}

export function AIModelAccuracy({ accuracy, drift }: AIModelAccuracyProps) {
  return (
    <Card className="border-border">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">AI Model Accuracy</CardTitle>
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
            d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
          />
        </svg>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{accuracy}%</div>
        <p className="text-xs text-muted-foreground">
          <span className="inline-flex items-center text-yellow-600">
            <svg
              className="mr-1 h-3 w-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
            </svg>
            -{drift}%
          </span>{' '}
          drift detected
        </p>
      </CardContent>
    </Card>
  );
}
