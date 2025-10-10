import { apiClient } from '@/api/client';

import type { CreateUserRequest, UpdateUserRequest, User } from '@/types/api';

/**
 * Users API service for CRUD operations.
 *
 * All methods support abort signals for request cancellation.
 * Uses JSONPlaceholder API for demonstration purposes.
 *
 * @example
 * ```typescript
 * // Fetch all users
 * const users = await usersApi.getUsers();
 *
 * // Fetch specific user
 * const user = await usersApi.getUser(1);
 *
 * // Create new user
 * const newUser = await usersApi.createUser({ name: 'John', email: 'john@example.com' });
 * ```
 */
export const usersApi = {
  /**
   * Fetch all users from the API.
   *
   * @param signal - Optional abort signal for request cancellation
   * @returns Promise resolving to array of users
   */
  async getUsers(signal?: AbortSignal): Promise<User[]> {
    const response = await apiClient.get<User[]>('/users', { signal });
    return response.data;
  },

  /**
   * Fetch a single user by ID.
   *
   * @param id - The user ID to fetch
   * @param signal - Optional abort signal for request cancellation
   * @returns Promise resolving to user data
   */
  async getUser(id: number, signal?: AbortSignal): Promise<User> {
    const response = await apiClient.get<User>(`/users/${id}`, { signal });
    return response.data;
  },

  /**
   * Create a new user.
   *
   * @param userData - User data to create
   * @param signal - Optional abort signal for request cancellation
   * @returns Promise resolving to created user data
   */
  async createUser(userData: CreateUserRequest, signal?: AbortSignal): Promise<User> {
    const response = await apiClient.post<User>('/users', userData, { signal });
    return response.data;
  },

  /**
   * Update an existing user.
   *
   * @param userData - User data to update (must include id)
   * @param signal - Optional abort signal for request cancellation
   * @returns Promise resolving to updated user data
   */
  async updateUser(userData: UpdateUserRequest, signal?: AbortSignal): Promise<User> {
    const response = await apiClient.put<User>(`/users/${userData.id}`, userData, { signal });
    return response.data;
  },

  /**
   * Delete a user by ID.
   *
   * @param id - The user ID to delete
   * @param signal - Optional abort signal for request cancellation
   * @returns Promise resolving when deletion is complete
   */
  async deleteUser(id: number, signal?: AbortSignal): Promise<void> {
    await apiClient.delete(`/users/${id}`, { signal });
  }
};
