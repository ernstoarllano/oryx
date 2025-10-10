import { apiClient } from '@/api/client';

import type { CreateUserRequest, UpdateUserRequest, User } from '@/types/api';

export const usersApi = {
  // Get all users
  async getUsers(): Promise<User[]> {
    const response = await apiClient.get<User[]>('/users');
    return response.data;
  },

  // Get a single user by ID
  async getUser(id: number): Promise<User> {
    const response = await apiClient.get<User>(`/users/${id}`);
    return response.data;
  },

  // Create a new user
  async createUser(userData: CreateUserRequest): Promise<User> {
    const response = await apiClient.post<User>('/users', userData);
    return response.data;
  },

  // Update an existing user
  async updateUser(userData: UpdateUserRequest): Promise<User> {
    const response = await apiClient.put<User>(`/users/${userData.id}`, userData);
    return response.data;
  },

  // Delete a user
  async deleteUser(id: number): Promise<void> {
    await apiClient.delete(`/users/${id}`);
  }
};
