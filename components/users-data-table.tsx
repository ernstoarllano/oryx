import type { ColumnDef } from '@tanstack/react-table';
import { MoreHorizontal } from 'lucide-react';
import { toast } from 'sonner';

import { useConfirmationDialog } from '@/hooks/use-confirmation-dialog.tsx';
import type { User } from '@/types/api';
import { Button } from '@/ui/button';
import { Checkbox } from '@/ui/checkbox';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/ui/dropdown-menu';

type UsersDataTableProps = {
  onEdit: (user: User) => void;
  onDelete: (userId: number) => void;
};

export function UsersDataTable({ onEdit, onDelete }: UsersDataTableProps) {
  const { showDialog, DialogComponent } = useConfirmationDialog();

  const columns: ColumnDef<User>[] = [
    {
      id: 'select',
      header: ({ table }) => (
        <Checkbox
          checked={
            table.getIsAllPageRowsSelected() ||
            (table.getIsSomePageRowsSelected() && 'indeterminate')
          }
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label="Select all"
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label="Select row"
        />
      ),
      enableSorting: false,
      enableHiding: false
    },
    {
      accessorKey: 'name',
      header: 'Name',
      cell: ({ row }) => <div className="font-medium">{row.getValue('name')}</div>
    },
    {
      accessorKey: 'email',
      header: 'Email',
      cell: ({ row }) => <div className="lowercase">{row.getValue('email')}</div>
    },
    {
      accessorKey: 'phone',
      header: 'Phone',
      cell: ({ row }) => <div>{row.getValue('phone')}</div>
    },
    {
      accessorKey: 'website',
      header: 'Website',
      cell: ({ row }) => {
        const website = row.getValue('website') as string;
        return website ? (
          <a
            href={`https://${website}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            {website}
          </a>
        ) : (
          <span className="text-muted-foreground">—</span>
        );
      }
    },
    {
      id: 'actions',
      enableHiding: false,
      cell: ({ row }) => {
        const user = row.original;

        return (
          <div className="text-right">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-8 w-8 p-0">
                  <span className="sr-only">Open menu</span>
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="bg-zinc-50 border shadow-lg p-2 space-y-1"
              >
                <DropdownMenuItem
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(user.email);
                      toast.success('Email copied to clipboard', {
                        description: `${user.email} has been copied to your clipboard.`
                      });
                    } catch (_error) {
                      toast.error('Failed to copy email', {
                        description: 'Unable to copy email to clipboard.'
                      });
                    }
                  }}
                  className="rounded-md px-3 py-2.5 text-sm hover:bg-primary/10 hover:text-primary cursor-pointer transition-colors w-full"
                >
                  Copy email
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={() => onEdit(user)}
                  className="rounded-md px-3 py-2.5 text-sm hover:bg-primary/10 hover:text-primary cursor-pointer transition-colors w-full"
                >
                  Edit user
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() =>
                    showDialog({
                      title: 'Delete User',
                      description: `Are you sure you want to delete ${user.name}? This action cannot be undone.`,
                      confirmText: 'Delete',
                      cancelText: 'Cancel',
                      variant: 'destructive',
                      onConfirm: () => onDelete(user.id)
                    })
                  }
                  className="rounded-md px-3 py-2.5 text-sm hover:bg-destructive/20 hover:text-destructive cursor-pointer transition-colors text-destructive w-full"
                >
                  Delete user
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        );
      }
    }
  ];

  return { columns, DialogComponent };
}
