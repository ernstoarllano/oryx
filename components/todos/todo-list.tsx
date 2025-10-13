import { useVirtualizer } from '@tanstack/react-virtual';
import { Plus } from 'lucide-react';
import { useRef, useState } from 'react';

import type { Todo } from '@/types/api';

import { TodoItem } from '@/components/todos/toda-item';

import { Button } from '@/ui/button';
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from '@/ui/card';

import { useCreateTodo } from '@/hooks/use-todos';

import { cn } from '@/lib/utils';

interface TodoListProps {
  todos: Todo[];
  height?: number;
  className?: string;
}

export function TodoList({ todos, height = 400, className = '' }: TodoListProps) {
  const parentRef = useRef<HTMLDivElement>(null);
  const [newTodoTitle, setNewTodoTitle] = useState('');
  const [newTodoUserId, setNewTodoUserId] = useState(1);
  const [showCreateForm, setShowCreateForm] = useState(false);

  const { mutate: createTodo, isPending: isCreating } = useCreateTodo();

  const virtualizer = useVirtualizer({
    count: todos.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 80,
    overscan: 5
  });

  const handleCreateTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTodoTitle.trim()) {
      createTodo({
        userId: newTodoUserId,
        title: newTodoTitle.trim(),
        completed: false
      });
      setNewTodoTitle('');
      setShowCreateForm(false);
    }
  };

  return (
    <Card className={cn('border-border', className)}>
      <CardHeader>
        <CardTitle>Virtualized Todos</CardTitle>
        <CardDescription>{todos.length} todos loaded with smooth virtualization</CardDescription>
        <CardAction>
          <Button onClick={() => setShowCreateForm(!showCreateForm)} variant="default">
            <Plus className="h-4 w-4" />
            Add Todo
          </Button>
        </CardAction>
      </CardHeader>

      {showCreateForm && (
        <CardContent>
          <form onSubmit={handleCreateTodo}>
            <div className="flex gap-2">
              <input
                type="text"
                value={newTodoTitle}
                onChange={(e) => setNewTodoTitle(e.target.value)}
                placeholder="Enter todo title..."
                className="flex-1 px-3 py-2 text-sm border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <select
                value={newTodoUserId}
                onChange={(e) => setNewTodoUserId(Number(e.target.value))}
                className="px-3 py-2 text-sm border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {Array.from({ length: 10 }, (_, i) => (
                  <option key={`user-${i + 1}`} value={i + 1}>
                    User {i + 1}
                  </option>
                ))}
              </select>
              <Button type="submit" disabled={!newTodoTitle.trim() || isCreating} variant="default">
                {isCreating ? 'Creating...' : 'Create'}
              </Button>
              <Button
                onClick={() => {
                  setShowCreateForm(false);
                  setNewTodoTitle('');
                }}
                variant="destructive"
              >
                Cancel
              </Button>
            </div>
          </form>
        </CardContent>
      )}

      <CardContent className="p-0">
        <div ref={parentRef} className="overflow-auto" style={{ height }}>
          <div
            style={{
              height: virtualizer.getTotalSize(), // Total height of the todos based on the estimated size
              width: '100%',
              position: 'relative'
            }}
          >
            {virtualizer.getVirtualItems().map((virtualItem) => {
              const todo = todos[virtualItem.index];
              return (
                <div
                  key={virtualItem.key}
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: `${virtualItem.size}px`,
                    transform: `translateY(${virtualItem.start}px)`
                  }}
                >
                  <TodoItem todo={todo} />
                </div>
              );
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
