import { createFileRoute } from '@tanstack/react-router';
import { Plus } from 'lucide-react';
import { Suspense } from 'react';

import type { User } from '@/types/api';

import { DataTable } from '@/components/data-table';
import { ErrorBoundary } from '@/components/error-boundary';
import { PageLoading } from '@/components/loading-spinner';
import { UsersDataTable } from '@/components/users-data-table';

import { Button } from '@/ui/button';

import { useDeleteUser, useUsers } from '@/hooks/use-users';

function UsersContent() {
  const { data: users } = useUsers();
  const { mutate: deleteUser } = useDeleteUser();

  const handleEdit = (user: User) => {
    console.log('Edit user:', user);
    // TODO: Open edit modal
  };

  const handleDelete = (userId: number) => {
    deleteUser(userId);
  };

  const handleCreate = () => {
    console.log('Create new user');
    // TODO: Open create modal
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
          <Plus className="mr-2 h-4 w-4" />
          Add User
        </Button>
      </div>

      <DataTable columns={columns} data={users} />
      {DialogComponent}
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
