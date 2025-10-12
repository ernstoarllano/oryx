import { apiClient } from '@/api/client';

import type { CreateTodoRequest, Todo, UpdateTodoRequest } from '@/types/api';

/**
 * Todos API service for CRUD operations.
 *
 * All methods support abort signals for request cancellation.
 * Uses JSONPlaceholder API for demonstration purposes.
 *
 * @example
 * ```typescript
 * // Fetch all todos
 * const todos = await todosApi.getTodos();
 *
 * // Fetch specific todo
 * const todo = await todosApi.getTodo(1);
 *
 * // Create new todo
 * const newTodo = await todosApi.createTodo({ userId: 1, title: 'Learn React', completed: false });
 * ```
 */
export const todosApi = {
  /**
   * Fetch all todos from the API.
   *
   * @param signal - Optional abort signal for request cancellation
   * @returns Promise resolving to array of todos
   */
  async getTodos(signal?: AbortSignal): Promise<Todo[]> {
    const response = await apiClient.get<Todo[]>('/todos', { signal });
    return response.data;
  },

  /**
   * Fetch a single todo by ID.
   *
   * @param id - The todo ID to fetch
   * @param signal - Optional abort signal for request cancellation
   * @returns Promise resolving to todo data
   */
  async getTodo(id: number, signal?: AbortSignal): Promise<Todo> {
    const response = await apiClient.get<Todo>(`/todos/${id}`, { signal });
    return response.data;
  },

  /**
   * Fetch todos for a specific user.
   *
   * @param userId - The user ID to fetch todos for
   * @param signal - Optional abort signal for request cancellation
   * @returns Promise resolving to array of todos for the user
   */
  async getTodosByUser(userId: number, signal?: AbortSignal): Promise<Todo[]> {
    const response = await apiClient.get<Todo[]>(`/todos?userId=${userId}`, {
      signal
    });
    return response.data;
  },

  /**
   * Create a new todo.
   *
   * @param todoData - Todo data to create
   * @param signal - Optional abort signal for request cancellation
   * @returns Promise resolving to created todo data
   */
  async createTodo(todoData: CreateTodoRequest, signal?: AbortSignal): Promise<Todo> {
    const response = await apiClient.post<Todo>('/todos', todoData, { signal });
    return response.data;
  },

  /**
   * Update an existing todo.
   *
   * @param todoData - Todo data to update (must include id)
   * @param signal - Optional abort signal for request cancellation
   * @returns Promise resolving to updated todo data
   */
  async updateTodo(todoData: UpdateTodoRequest, signal?: AbortSignal): Promise<Todo> {
    const response = await apiClient.put<Todo>(`/todos/${todoData.id}`, todoData, { signal });
    return response.data;
  },

  /**
   * Delete a todo by ID.
   *
   * @param id - The todo ID to delete
   * @param signal - Optional abort signal for request cancellation
   * @returns Promise resolving when deletion is complete
   */
  async deleteTodo(id: number, signal?: AbortSignal): Promise<void> {
    await apiClient.delete(`/todos/${id}`, { signal });
  }
};
