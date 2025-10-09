import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/users/')({
  component: () => (
    <div className="p-2">
      <h3>Users Page</h3>
      <p>This is the users page</p>
    </div>
  )
});
