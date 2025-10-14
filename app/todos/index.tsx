import { createFileRoute } from '@tanstack/react-router';
import { Suspense } from 'react';

import { ErrorBoundary } from '@/components/errors/error-boundary';
import { PageLoading } from '@/components/loading/loading-spinner';
import { TodoList } from '@/components/todos/todo-list';

import { useTodos } from '@/hooks/use-todos';

function TodosContent() {
  const { data: todos } = useTodos();

  return <TodoList todos={todos?.data ?? []} height={500} />;
}

export const Route = createFileRoute('/todos/')({
  component: () => (
    <ErrorBoundary>
      <Suspense fallback={<PageLoading />}>
        <TodosContent />
      </Suspense>
    </ErrorBoundary>
  )
});
