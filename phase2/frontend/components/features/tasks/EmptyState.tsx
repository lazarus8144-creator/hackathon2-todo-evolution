// T042, T067 - EmptyState component (Server Component with "No tasks yet" message and "Add Task" button)
// T067 - Context-aware messages for different filters

import Link from 'next/link';
import { Button } from '@/components/ui/button';

interface EmptyStateProps {
  filter?: string;
}

export default function EmptyState({ filter = 'all' }: EmptyStateProps) {
  const getMessage = () => {
    switch (filter) {
      case 'active':
        return 'No active tasks. Great work!';
      case 'completed':
        return 'No completed tasks yet.';
      default:
        return 'No tasks yet. Create your first task to get started!';
    }
  };

  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <p className="text-lg text-muted-foreground mb-4">{getMessage()}</p>
      {filter === 'all' && (
        <Link href="/tasks/new">
          <Button>Add Your First Task</Button>
        </Link>
      )}
    </div>
  );
}
