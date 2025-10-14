import { useMutation, useQueryClient, useSuspenseQuery } from '@tanstack/react-query';

import type {
  CreateTodoMutation,
  CreateTodoMutationVariables,
  DeleteTodoMutation,
  DeleteTodoMutationVariables,
  GetTodosQuery,
  UpdateTodoMutation,
  UpdateTodoMutationVariables
} from 'types/gql/graphql';

import { CreateTodo, DeleteTodo, GetTodos, UpdateTodo } from '@/graphql/queries';

import { graphqlClient } from '@/lib/graphql-client';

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
 * queryClient.invalidateQueries({ queryKey: todoKeys.lists({ limit: 10 }) });
 *
 * // Invalidate specific todo detail
 * queryClient.invalidateQueries({ queryKey: todoKeys.detail('123') });
 * ```
 */
export const todoKeys = {
  /** Base key for all todo-related queries: `['todos']` */
  all: ['todos'] as const,

  /** Key for todo lists with variables: `['todos', { vars }]` */
  lists: (vars: unknown) => [...todoKeys.all, { vars }] as const,

  /** Key for specific todo detail: `['todos', { id }]` */
  detail: (id: string) => [...todoKeys.all, { id }] as const
};

/**
 * Hook to fetch all todos with automatic loading states.
 *
 * Uses `useSuspenseQuery` which means:
 * - Component will suspend while loading (show fallback)
 * - No need to handle loading states manually
 * - Automatically retries on error
 *
 * @param limit - Maximum number of todos to fetch (default: 10)
 * @returns Query result with todos data
 * @example
 * ```typescript
 * function TodosList() {
 *   const { data: todos } = useTodos(50);
 *   return <div>{todos.data.map(todo => <TodoCard key={todo.id} todo={todo} />)}</div>;
 * }
 * ```
 */
export function useTodos(limit = 10) {
  return useSuspenseQuery({
    queryKey: todoKeys.lists({ limit }),
    queryFn: async () => {
      const res = await graphqlClient.request<GetTodosQuery>(GetTodos, {
        options: { paginate: { page: 1, limit } }
      });
      return res.todos;
    },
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
 *     createTodo({ title: data.title });
 *   };
 * }
 * ```
 */
export function useCreateTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: CreateTodoMutationVariables['input']) => {
      const res = await graphqlClient.request<CreateTodoMutation>(CreateTodo, {
        input
      });
      return res.createTodo;
    },
    meta: {
      successMessage: 'Todo created successfully',
      errorMessage: 'Failed to create todo'
    },
    onSuccess: (newTodo) => {
      // Invalidate and refetch todos list
      queryClient.invalidateQueries({ queryKey: todoKeys.all });

      // Optionally add the new todo to the cache
      if (newTodo?.id) {
        queryClient.setQueryData(todoKeys.detail(newTodo.id), newTodo);
      }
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
 * function EditTodoForm({ todo }: { todo: GqlTodo }) {
 *   const { mutate: updateTodo, isPending } = useUpdateTodo();
 *
 *   const handleSubmit = (data) => {
 *     updateTodo({ id: todo.id!, input: { title: data.title } });
 *   };
 * }
 * ```
 */
export function useUpdateTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (vars: UpdateTodoMutationVariables) => {
      const res = await graphqlClient.request<UpdateTodoMutation, UpdateTodoMutationVariables>(
        UpdateTodo,
        vars
      );
      return res.updateTodo;
    },
    meta: {
      successMessage: 'Todo updated successfully',
      errorMessage: 'Failed to update todo'
    },
    onSuccess: (updatedTodo) => {
      // Update the specific todo in cache
      queryClient.invalidateQueries({ queryKey: todoKeys.all });

      // Optionally add the new todo to the cache
      if (updatedTodo?.id) {
        queryClient.setQueryData(todoKeys.detail(updatedTodo.id), updatedTodo);
      }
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
 * function TodoActions({ todo }: { todo: GqlTodo }) {
 *   const { mutate: deleteTodo } = useDeleteTodo();
 *
 *   const handleDelete = () => {
 *     deleteTodo(todo.id!);
 *   };
 * }
 * ```
 */
export function useDeleteTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: DeleteTodoMutationVariables['id']) => {
      const res = await graphqlClient.request<DeleteTodoMutation, DeleteTodoMutationVariables>(
        DeleteTodo,
        { id }
      );
      return res.deleteTodo;
    },
    meta: {
      successMessage: 'Todo deleted successfully',
      errorMessage: 'Failed to delete todo'
    },
    onSuccess: (_, deletedId) => {
      // Remove the todo from cache
      queryClient.removeQueries({ queryKey: todoKeys.detail(deletedId) });

      // Invalidate todos list
      queryClient.invalidateQueries({ queryKey: todoKeys.all });
    }
  });
}
