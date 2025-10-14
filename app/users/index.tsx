import { createFileRoute } from '@tanstack/react-router';
import { Plus } from 'lucide-react';
import { Suspense, useState } from 'react';

import type { UserFormData } from '@/lib/validations/user';
import type { User } from '@/types/users';

import { DataTable } from '@/components/data-table/data-table';
import { UserCreateDialog } from '@/components/dialogs/user-create-dialog';
import { UserEditDialog } from '@/components/dialogs/user-edit-dialog';
import { ErrorBoundary } from '@/components/errors/error-boundary';
import { PageLoading } from '@/components/loading/loading-spinner';
import { UsersDataTable } from '@/components/users/users-data-table';

import { Button } from '@/ui/button';

import { useCreateUser, useDeleteUser, useUpdateUser, useUsers } from '@/hooks/use-users';

function UsersContent() {
  const { data: users } = useUsers();
  const { mutate: createUser, isPending: isCreating } = useCreateUser();
  const { mutate: deleteUser } = useDeleteUser();
  const { mutate: updateUser, isPending: isUpdating } = useUpdateUser();

  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  const handleEdit = (user: User) => {
    setEditingUser(user);
  };

  const handleDelete = (userId: string) => {
    deleteUser(userId);
  };

  const handleCreate = () => {
    setIsCreateDialogOpen(true);
  };

  const handleCreateSubmit = (data: UserFormData) => {
    createUser(data);
    setIsCreateDialogOpen(false);
  };

  const handleEditSubmit = (data: UserFormData) => {
    if (editingUser?.id) {
      updateUser({ id: editingUser.id, input: data });
      setEditingUser(null);
    }
  };

  const { columns, DialogComponent } = UsersDataTable({
    onEdit: handleEdit,
    onDelete: handleDelete
  });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Users</h1>
          <p className="text-muted-foreground">Manage your users and their information.</p>
        </div>
        <Button onClick={handleCreate}>
          <Plus className="h-4 w-4" />
          Add User
        </Button>
      </div>

      <DataTable
        columns={columns}
        data={users?.data ?? []}
        searchPlaceholder="Search by name, email, or phone..."
      />
      {DialogComponent}

      <UserCreateDialog
        open={isCreateDialogOpen}
        onOpenChange={setIsCreateDialogOpen}
        onSubmit={handleCreateSubmit}
        isLoading={isCreating}
      />

      <UserEditDialog
        key={editingUser?.id}
        user={editingUser}
        open={!!editingUser}
        onOpenChange={(open) => !open && setEditingUser(null)}
        onSubmit={handleEditSubmit}
        isLoading={isUpdating}
      />
    </div>
  );
}

export const Route = createFileRoute('/users/')({
  component: () => (
    <ErrorBoundary>
      <Suspense fallback={<PageLoading />}>
        <UsersContent />
      </Suspense>
    </ErrorBoundary>
  )
});
