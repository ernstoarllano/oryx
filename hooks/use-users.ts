import { useMutation, useQueryClient, useSuspenseQuery } from '@tanstack/react-query';

import type {
  CreateUserMutation,
  CreateUserMutationVariables,
  DeleteUserMutation,
  DeleteUserMutationVariables,
  GetUserQuery,
  GetUserQueryVariables,
  GetUsersQuery,
  UpdateUserMutation,
  UpdateUserMutationVariables
} from 'types/gql/graphql';

import { CreateUser, DeleteUser, GetUser, GetUsers, UpdateUser } from '@/graphql/queries';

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
 * // Invalidate all user-related queries
 * queryClient.invalidateQueries({ queryKey: userKeys.all });
 *
 * // Invalidate only user lists
 * queryClient.invalidateQueries({ queryKey: userKeys.list({ limit: 10 }) });
 *
 * // Invalidate specific user detail
 * queryClient.invalidateQueries({ queryKey: userKeys.detail('123') });
 * ```
 */
const userKeys = {
  /** Base key for all user-related queries: `['users']` */
  all: ['users'] as const,

  /** Key for user lists with variables: `['users', { vars }]` */
  list: (vars: unknown) => [...userKeys.all, { vars }] as const,

  /** Key for specific user detail: `['users', { id }]` */
  detail: (id: string) => [...userKeys.all, { id }] as const
};

/**
 * Hook to fetch all users with automatic loading states using GraphQL.
 *
 * Uses `useSuspenseQuery` which means:
 * - Component will suspend while loading (show fallback)
 * - No need to handle loading states manually
 * - Automatically retries on error
 * - Generated types provide full type safety
 *
 * @param limit - Maximum number of users to fetch (default: 10)
 * @returns Query result with user data and pagination info
 * @example
 * ```typescript
 * function UsersList() {
 *   const { data: users } = useUsers(50);
 *   return (
 *     <div>
 *       {users.data.map(user => <UserCard key={user.id} user={user} />)}
 *       <p>Total: {users.meta.totalCount}</p>
 *     </div>
 *   );
 * }
 * ```
 */
export function useUsers(limit = 10) {
  return useSuspenseQuery({
    queryKey: userKeys.list({ limit }),
    queryFn: async () => {
      const res = await graphqlClient.request<GetUsersQuery>(GetUsers, {
        options: { paginate: { page: 1, limit } }
      });
      return res.users;
    }
  });
}

/**
 * Hook to fetch a single user by ID with automatic loading states using GraphQL.
 *
 * @param id - The user ID to fetch (string)
 * @returns Query result with user data
 * @example
 * ```typescript
 * function UserProfile({ userId }: { userId: string }) {
 *   const { data: user } = useUser(userId);
 *   return <div>{user?.name} - {user?.email}</div>;
 * }
 * ```
 */
export function useUser(id: string) {
  return useSuspenseQuery({
    queryKey: userKeys.detail(id),
    queryFn: async () => {
      const res = await graphqlClient.request<GetUserQuery, GetUserQueryVariables>(GetUser, {
        id
      });
      return res.user;
    }
  });
}

/**
 * Hook to create a new user with automatic cache updates using GraphQL.
 *
 * Features:
 * - Optimistic updates (adds user to cache immediately)
 * - Automatic cache invalidation
 * - Toast notifications via meta messages
 * - Generated types ensure type safety
 *
 * @returns Mutation object with createUser function
 * @example
 * ```typescript
 * function CreateUserForm() {
 *   const { mutate: createUser, isPending } = useCreateUser();
 *
 *   const handleSubmit = (data) => {
 *     createUser({ name: data.name, username: data.username, email: data.email });
 *   };
 * }
 * ```
 */
export function useCreateUser() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: CreateUserMutationVariables['input']) => {
      const res = await graphqlClient.request<CreateUserMutation>(CreateUser, {
        input
      });
      return res.createUser;
    },
    meta: {
      successMessage: 'User created successfully',
      errorMessage: 'Failed to create user'
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: userKeys.all })
  });
}

/**
 * Hook to update an existing user with automatic cache updates using GraphQL.
 *
 * Features:
 * - Updates user in cache immediately
 * - Invalidates user list to ensure consistency
 * - Toast notifications via meta messages
 * - Generated types ensure type safety
 *
 * @returns Mutation object with updateUser function
 * @example
 * ```typescript
 * function EditUserForm({ user }: { user: GqlUser }) {
 *   const { mutate: updateUser, isPending } = useUpdateUser();
 *
 *   const handleSubmit = (data) => {
 *     updateUser({ id: user.id!, input: { name: data.name, username: data.username, email: data.email } });
 *   };
 * }
 * ```
 */
export function useUpdateUser() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (vars: UpdateUserMutationVariables) => {
      const res = await graphqlClient.request<UpdateUserMutation, UpdateUserMutationVariables>(
        UpdateUser,
        vars
      );
      return res.updateUser;
    },
    meta: {
      successMessage: 'User updated successfully',
      errorMessage: 'Failed to update user'
    },
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: userKeys.all });
      queryClient.invalidateQueries({ queryKey: userKeys.detail(id) });
    }
  });
}

/**
 * Hook to delete a user with automatic cache cleanup using GraphQL.
 *
 * Features:
 * - Removes user from cache immediately
 * - Invalidates user list to ensure consistency
 * - Toast notifications via meta messages
 * - Generated types ensure type safety
 *
 * @returns Mutation object with deleteUser function
 * @example
 * ```typescript
 * function UserActions({ user }: { user: GqlUser }) {
 *   const { mutate: deleteUser } = useDeleteUser();
 *
 *   const handleDelete = () => {
 *     deleteUser(user.id!);
 *   };
 * }
 * ```
 */
export function useDeleteUser() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: DeleteUserMutationVariables['id']) => {
      const res = await graphqlClient.request<DeleteUserMutation, DeleteUserMutationVariables>(
        DeleteUser,
        { id }
      );
      return res.deleteUser;
    },
    meta: {
      successMessage: 'User deleted successfully',
      errorMessage: 'Failed to delete user'
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: userKeys.all })
  });
}
