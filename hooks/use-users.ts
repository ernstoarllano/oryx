import { useMutation, useQueryClient, useSuspenseQuery } from '@tanstack/react-query';

import { usersApi } from '@/api/users';
import type { CreateUserRequest, UpdateUserRequest } from '@/types/api';

// Query keys for consistent cache management
export const userKeys = {
  all: ['users'] as const,
  lists: () => [...userKeys.all, 'list'] as const,
  list: (filters: Record<string, unknown>) => [...userKeys.lists(), { filters }] as const,
  details: () => [...userKeys.all, 'detail'] as const,
  detail: (id: number) => [...userKeys.details(), id] as const
};

// Hook to fetch all users
export function useUsers() {
  return useSuspenseQuery({
    queryKey: userKeys.lists(),
    queryFn: ({ signal }) => usersApi.getUsers(signal)
  });
}

// Hook to fetch a single user
export function useUser(id: number) {
  return useSuspenseQuery({
    queryKey: userKeys.detail(id),
    queryFn: ({ signal }) => usersApi.getUser(id, signal)
  });
}

// Hook to create a new user
export function useCreateUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (userData: CreateUserRequest) => usersApi.createUser(userData),
    meta: {
      successMessage: 'User created successfully',
      errorMessage: 'Failed to create user'
    },
    onSuccess: (newUser) => {
      // Invalidate and refetch users list
      queryClient.invalidateQueries({ queryKey: userKeys.lists() });

      // Optionally add the new user to the cache
      queryClient.setQueryData(userKeys.detail(newUser.id), newUser);
    }
  });
}

// Hook to update a user
export function useUpdateUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (userData: UpdateUserRequest) => usersApi.updateUser(userData),
    meta: {
      successMessage: 'User updated successfully',
      errorMessage: 'Failed to update user'
    },
    onSuccess: (updatedUser) => {
      // Update the specific user in cache
      queryClient.setQueryData(userKeys.detail(updatedUser.id), updatedUser);

      // Invalidate users list to ensure consistency
      queryClient.invalidateQueries({ queryKey: userKeys.lists() });
    }
  });
}

// Hook to delete a user
export function useDeleteUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => usersApi.deleteUser(id),
    meta: {
      successMessage: 'User deleted successfully',
      errorMessage: 'Failed to delete user'
    },
    onSuccess: (_, deletedId) => {
      // Remove the user from cache
      queryClient.removeQueries({ queryKey: userKeys.detail(deletedId) });

      // Invalidate users list
      queryClient.invalidateQueries({ queryKey: userKeys.lists() });
    }
  });
}
