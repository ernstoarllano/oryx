import { apiClient } from '@/api/client';

import type { CreateUserRequest, UpdateUserRequest, User } from '@/types/api';

export const usersApi = {
  // Get all users
  async getUsers(signal?: AbortSignal): Promise<User[]> {
    const response = await apiClient.get<User[]>('/users', { signal });
    return response.data;
  },

  // Get a single user by ID
  async getUser(id: number, signal?: AbortSignal): Promise<User> {
    const response = await apiClient.get<User>(`/users/${id}`, { signal });
    return response.data;
  },

  // Create a new user
  async createUser(userData: CreateUserRequest, signal?: AbortSignal): Promise<User> {
    const response = await apiClient.post<User>('/users', userData, { signal });
    return response.data;
  },

  // Update an existing user
  async updateUser(userData: UpdateUserRequest, signal?: AbortSignal): Promise<User> {
    const response = await apiClient.put<User>(`/users/${userData.id}`, userData, { signal });
    return response.data;
  },

  // Delete a user
  async deleteUser(id: number, signal?: AbortSignal): Promise<void> {
    await apiClient.delete(`/users/${id}`, { signal });
  }
};
