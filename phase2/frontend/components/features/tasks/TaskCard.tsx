// T041, T048, T049, T050, T051, T061, T070, T071 - TaskCard component with mobile-first responsive design
// T061 - Integrates TaskActions component for edit/delete functionality

'use client';

import { useState } from 'react';
import { Task } from '@/lib/types/task';
import { apiClient } from '@/lib/api-client';
import { Checkbox } from '@/components/ui/checkbox';
import { toast } from 'sonner';
import TaskActions from './TaskActions';

interface TaskCardProps {
  task: Task;
  onUpdate: (task: Task) => void;
  onDelete: (taskId: number) => void;
}

export default function TaskCard({ task, onUpdate, onDelete }: TaskCardProps) {
  // T048, T049 - Optimistic UI for completion toggle
  const [isCompleted, setIsCompleted] = useState(task.completed);

  const handleToggle = async () => {
    const previousState = isCompleted;
    const newState = !isCompleted;
    setIsCompleted(newState); // Optimistic update

    try {
      const updatedTask = await apiClient.tasks.update(task.id, { completed: newState });
      onUpdate(updatedTask);
    } catch {
      // T051 - Revert on error
      setIsCompleted(previousState);
      toast.error('Failed to update task', {
        description: 'Please try again',
      });
    }
  };

  return (
    <li className="border rounded-lg hover:bg-accent/50 transition-colors">
      {/* T070 - Mobile: stacked layout, Desktop: row layout */}
      <div className="flex items-start gap-3 p-3 sm:p-4">
        {/* T071 - Touch-friendly checkbox (44x44 touch target) */}
        <div className="flex items-center justify-center w-6 h-6 min-w-[44px] min-h-[44px] -m-2.5 sm:w-5 sm:h-5 sm:min-w-0 sm:min-h-0 sm:m-0 sm:mt-0.5">
          <Checkbox
            checked={isCompleted}
            onCheckedChange={handleToggle}
            aria-label={`Mark "${task.title}" as ${isCompleted ? 'incomplete' : 'complete'}`}
          />
        </div>

        <div className="flex-1 min-w-0">
          {/* T050 - Strikethrough for completed tasks */}
          <h3
            className={`font-medium text-sm sm:text-base break-words ${
              isCompleted ? 'line-through text-muted-foreground' : ''
            }`}
          >
            {task.title}
          </h3>
          {task.description && (
            <p className="text-xs sm:text-sm text-muted-foreground mt-1 line-clamp-2 break-words">
              {task.description}
            </p>
          )}
          <p className="text-xs text-muted-foreground mt-2">
            {new Date(task.created_at).toLocaleDateString()}
          </p>
        </div>

        {/* T061 - Desktop actions via TaskActions component */}
        <TaskActions task={task} onDelete={onDelete} variant="desktop" />
      </div>

      {/* T061 - Mobile actions via TaskActions component */}
      <TaskActions task={task} onDelete={onDelete} variant="mobile" />
    </li>
  );
}
