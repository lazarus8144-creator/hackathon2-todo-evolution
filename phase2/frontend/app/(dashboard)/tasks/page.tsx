// T037 - Tasks page (Client Component fetching tasks via API client)

'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import TaskList from '@/components/features/tasks/TaskList';
import { Task } from '@/lib/types/task';
import { getToken } from '@/lib/auth-client';

export default function TasksPage() {
  const searchParams = useSearchParams();
  const filter = searchParams.get('filter') || 'all';

  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchTasks() {
      try {
        const token = getToken();
        if (!token) {
          setError('Not authenticated');
          setLoading(false);
          return;
        }

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000/api/v1'}/tasks`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          if (response.status === 401) {
            setError('Session expired. Please log in again.');
          } else {
            setError('Failed to fetch tasks');
          }
          setLoading(false);
          return;
        }

        const data = await response.json();
        // API returns { tasks: Task[], pagination: {...} } - extract the tasks array
        setTasks(Array.isArray(data) ? data : data.tasks || []);
      } catch {
        setError('Failed to fetch tasks');
      } finally {
        setLoading(false);
      }
    }

    fetchTasks();
  }, []);

  if (loading) {
    return (
      <section>
        <h1 className="text-3xl font-bold mb-6">My Tasks</h1>
        <div className="flex items-center justify-center py-12">
          <div className="animate-pulse text-muted-foreground">Loading tasks...</div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section>
        <h1 className="text-3xl font-bold mb-6">My Tasks</h1>
        <div className="text-center py-12">
          <p className="text-destructive mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="text-primary hover:underline"
          >
            Try again
          </button>
        </div>
      </section>
    );
  }

  return (
    <section>
      <h1 className="text-3xl font-bold mb-6">My Tasks</h1>
      <TaskList initialTasks={tasks} initialFilter={filter} />
    </section>
  );
}
