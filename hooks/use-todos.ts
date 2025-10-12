import { useMutation, useQueryClient, useSuspenseQuery } from '@tanstack/react-query';

import { todosApi } from '@/api/todos';
import type { CreateTodoRequest, UpdateTodoRequest } from '@/types/api';

/**
 * Query keys for consistent cache management with TanStack Query.
 *
 * Uses `as const` to ensure:
 * - Immutable arrays that can't be accidentally modified
 * - Precise TypeScript types for better IntelliSense
 * - Reliable cache key matching in TanStack Query
 *
 * @example
 * ```typescript
 * // Invalidate all todo-related queries
 * queryClient.invalidateQueries({ queryKey: todoKeys.all });
 *
 * // Invalidate only todo lists
 * queryClient.invalidateQueries({ queryKey: todoKeys.lists() });
 *
 * // Invalidate specific todo detail
 * queryClient.invalidateQueries({ queryKey: todoKeys.detail(123) });
 * ```
 */
export const todoKeys = {
  /** Base key for all todo-related queries: `['todos']` */
  all: ['todos'] as const,

  /** Key for todo lists: `['todos', 'list']` */
  lists: () => [...todoKeys.all, 'list'] as const,

  /** Key for specific todo detail: `['todos', 'detail', id]` */
  detail: (id: number) => [...todoKeys.all, 'detail', id] as const
};

/**
 * Hook to fetch all todos with automatic loading states.
 *
 * Uses `useSuspenseQuery` which means:
 * - Component will suspend while loading (show fallback)
 * - No need to handle loading states manually
 * - Automatically retries on error
 *
 * @returns Query result with todos data
 * @example
 * ```typescript
 * function TodosList() {
 *   const { data: todos } = useTodos();
 *   return <div>{todos.map(todo => <TodoCard key={todo.id} todo={todo} />)}</div>;
 * }
 * ```
 */
export function useTodos() {
  return useSuspenseQuery({
    queryKey: todoKeys.lists(),
    queryFn: ({ signal }) => todosApi.getTodos(signal),
    staleTime: 5 * 60 * 1000 // 5 minutes
  });
}

/**
 * Hook to create a new todo with automatic cache updates.
 *
 * Features:
 * - Automatic cache invalidation
 * - Optimistic updates for better UX
 *
 * @returns Mutation object with createTodo function
 * @example
 * ```typescript
 * function CreateTodoForm() {
 *   const { mutate: createTodo, isPending } = useCreateTodo();
 *
 *   const handleSubmit = (data) => {
 *     createTodo(data);
 *   };
 * }
 * ```
 */
export function useCreateTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (todoData: CreateTodoRequest) => todosApi.createTodo(todoData),
    meta: {
      successMessage: 'Todo created successfully',
      errorMessage: 'Failed to create todo'
    },
    onSuccess: (newTodo) => {
      // Invalidate and refetch todos list
      queryClient.invalidateQueries({ queryKey: todoKeys.lists() });

      // Optionally add the new todo to the cache
      queryClient.setQueryData(todoKeys.detail(newTodo.id), newTodo);
    }
  });
}

/**
 * Hook to update an existing todo with automatic cache updates.
 *
 * Features:
 * - Updates todo in cache immediately
 * - Invalidates todo list to ensure consistency
 *
 * @returns Mutation object with updateTodo function
 * @example
 * ```typescript
 * function EditTodoForm({ todo }: { todo: Todo }) {
 *   const { mutate: updateTodo, isPending } = useUpdateTodo();
 *
 *   const handleSubmit = (data) => {
 *     updateTodo({ ...data, id: todo.id });
 *   };
 * }
 * ```
 */
export function useUpdateTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (todoData: UpdateTodoRequest) => todosApi.updateTodo(todoData),
    meta: {
      successMessage: 'Todo updated successfully',
      errorMessage: 'Failed to update todo'
    },
    onSuccess: (updatedTodo) => {
      // Update the specific todo in cache
      queryClient.invalidateQueries({ queryKey: todoKeys.lists() });

      // Optionally add the new todo to the cache
      queryClient.setQueryData(todoKeys.detail(updatedTodo.id), updatedTodo);
    }
  });
}

/**
 * Hook to delete a todo with automatic cache cleanup.
 *
 * Features:
 * - Removes todo from cache immediately
 * - Invalidates todo list to ensure consistency
 *
 * @returns Mutation object with deleteTodo function
 * @example
 * ```typescript
 * function TodoActions({ todo }: { todo: Todo }) {
 *   const { mutate: deleteTodo } = useDeleteTodo();
 *
 *   const handleDelete = () => {
 *     deleteTodo(todo.id);
 *   };
 * }
 * ```
 */
export function useDeleteTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => todosApi.deleteTodo(id),
    meta: {
      successMessage: 'Todo deleted successfully',
      errorMessage: 'Failed to delete todo'
    },
    onSuccess: (_, deletedId) => {
      // Remove the todo from cache
      queryClient.removeQueries({ queryKey: todoKeys.detail(deletedId) });

      // Invalidate todos list
      queryClient.invalidateQueries({ queryKey: todoKeys.lists() });
    }
  });
}
