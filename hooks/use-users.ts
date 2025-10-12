import { useMutation, useQueryClient, useSuspenseQuery } from '@tanstack/react-query';

import type { CreateUserRequest, UpdateUserRequest } from '@/types/api';

import { usersApi } from '@/api/users';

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
 * // Invalidate all user-related queries
 * queryClient.invalidateQueries({ queryKey: userKeys.all });
 *
 * // Invalidate only user lists
 * queryClient.invalidateQueries({ queryKey: userKeys.lists() });
 *
 * // Invalidate specific user detail
 * queryClient.invalidateQueries({ queryKey: userKeys.detail(123) });
 * ```
 */
export const userKeys = {
  /** Base key for all user-related queries: `['users']` */
  all: ['users'] as const,

  /** Key for user lists: `['users', 'list']` */
  lists: () => [...userKeys.all, 'list'] as const,

  /** Key for filtered user lists: `['users', 'list', { filters }]` */
  list: (filters: Record<string, unknown>) => [...userKeys.lists(), { filters }] as const,

  /** Base key for user details: `['users', 'detail']` */
  details: () => [...userKeys.all, 'detail'] as const,

  /** Key for specific user detail: `['users', 'detail', id]` */
  detail: (id: number) => [...userKeys.details(), id] as const
};

/**
 * Hook to fetch all users with automatic loading states.
 *
 * Uses `useSuspenseQuery` which means:
 * - Component will suspend while loading (show fallback)
 * - No need to handle loading states manually
 * - Automatically retries on error
 *
 * @returns Query result with user data
 * @example
 * ```typescript
 * function UsersList() {
 *   const { data: users } = useUsers();
 *   return <div>{users.map(user => <UserCard key={user.id} user={user} />)}</div>;
 * }
 * ```
 */
export function useUsers() {
  return useSuspenseQuery({
    queryKey: userKeys.lists(),
    queryFn: ({ signal }) => usersApi.getUsers(signal)
  });
}

/**
 * Hook to fetch a single user by ID with automatic loading states.
 *
 * @param id - The user ID to fetch
 * @returns Query result with user data
 * @example
 * ```typescript
 * function UserProfile({ userId }: { userId: number }) {
 *   const { data: user } = useUser(userId);
 *   return <div>{user.name} - {user.email}</div>;
 * }
 * ```
 */
export function useUser(id: number) {
  return useSuspenseQuery({
    queryKey: userKeys.detail(id),
    queryFn: ({ signal }) => usersApi.getUser(id, signal)
  });
}

/**
 * Hook to create a new user with automatic cache updates.
 *
 * Features:
 * - Optimistic updates (adds user to cache immediately)
 * - Automatic cache invalidation
 * - Toast notifications via meta messages
 *
 * @returns Mutation object with createUser function
 * @example
 * ```typescript
 * function CreateUserForm() {
 *   const { mutate: createUser, isPending } = useCreateUser();
 *
 *   const handleSubmit = (data) => {
 *     createUser(data);
 *   };
 * }
 * ```
 */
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

/**
 * Hook to update an existing user with automatic cache updates.
 *
 * Features:
 * - Updates user in cache immediately
 * - Invalidates user list to ensure consistency
 * - Toast notifications via meta messages
 *
 * @returns Mutation object with updateUser function
 * @example
 * ```typescript
 * function EditUserForm({ user }: { user: User }) {
 *   const { mutate: updateUser, isPending } = useUpdateUser();
 *
 *   const handleSubmit = (data) => {
 *     updateUser({ ...data, id: user.id });
 *   };
 * }
 * ```
 */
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

/**
 * Hook to delete a user with automatic cache cleanup.
 *
 * Features:
 * - Removes user from cache immediately
 * - Invalidates user list to ensure consistency
 * - Toast notifications via meta messages
 *
 * @returns Mutation object with deleteUser function
 * @example
 * ```typescript
 * function UserActions({ user }: { user: User }) {
 *   const { mutate: deleteUser } = useDeleteUser();
 *
 *   const handleDelete = () => {
 *     deleteUser(user.id);
 *   };
 * }
 * ```
 */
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
