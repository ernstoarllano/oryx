import { CheckCircle, Circle, Edit, Trash2, User } from 'lucide-react';
import { useState } from 'react';

import type { Todo } from '@/types/api';

import { Button } from '@/ui/button';

import { useDeleteTodo, useUpdateTodo } from '@/hooks/use-todos';

interface TodoItemProps {
  todo: Todo;
}

export function TodoItem({ todo }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);

  const { mutate: updateTodo, isPending: isUpdating } = useUpdateTodo();
  const { mutate: deleteTodo, isPending: isDeleting } = useDeleteTodo();

  const handleToggleComplete = () => {
    updateTodo({
      id: todo.id,
      userId: todo.userId,
      title: todo.title,
      completed: !todo.completed
    });
  };

  const handleEdit = () => {
    if (isEditing && editTitle.trim() !== todo.title) {
      updateTodo({
        id: todo.id,
        userId: todo.userId,
        title: editTitle.trim(),
        completed: todo.completed
      });
    }
    setIsEditing(!isEditing);
  };

  const handleDelete = () => {
    deleteTodo(todo.id);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleEdit();
    } else if (e.key === 'Escape') {
      setEditTitle(todo.title);
      setIsEditing(false);
    }
  };

  return (
    <div className="flex items-center gap-3 p-4 hover:bg-muted/50 transition-colors group">
      <div className="flex-shrink-0">
        <Button onClick={handleToggleComplete} disabled={isUpdating} variant="ghost">
          {todo.completed ? (
            <CheckCircle className="h-5 w-5 text-green-500" />
          ) : (
            <Circle className="h-5 w-5 text-muted-foreground" />
          )}
        </Button>
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <User className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">User {todo.userId}</span>
        </div>

        {isEditing ? (
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onKeyDown={handleKeyPress}
            onBlur={handleEdit}
            className="w-full text-sm border rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        ) : (
          <p className={`text-sm ${todo.completed ? 'line-through text-muted-foreground' : ''}`}>
            {todo.title}
          </p>
        )}
      </div>

      <div className="flex items-center gap-2 flex-shrink-0">
        <span
          className={`text-xs px-2 py-1 rounded-full ${
            todo.completed
              ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
              : 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200'
          }`}
        >
          {todo.completed ? 'Completed' : 'Pending'}
        </span>

        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            onClick={handleEdit}
            disabled={isUpdating}
            className="p-1 hover:bg-muted rounded transition-colors"
            title="Edit todo"
            variant="ghost"
          >
            <Edit className="h-4 w-4 text-muted-foreground" />
          </Button>
          <Button
            onClick={handleDelete}
            disabled={isDeleting}
            className="p-1 hover:bg-destructive/10 rounded transition-colors"
            title="Delete todo"
            variant="ghost"
          >
            <Trash2 className="h-4 w-4 text-destructive" />
          </Button>
        </div>
      </div>
    </div>
  );
}
