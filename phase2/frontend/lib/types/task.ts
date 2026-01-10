// T013 - TypeScript type definitions for Task entity

export interface Task {
  id: number;
  title: string; // 1-500 characters
  description: string | null; // 0-2000 characters, optional
  completed: boolean;
  user_id: number; // Owner (foreign key)
  created_at: string; // ISO 8601 timestamp
  updated_at: string; // ISO 8601 timestamp
}

export interface TaskListItem {
  id: number;
  title: string;
  completed: boolean;
  created_at: string;
}

export interface CreateTaskRequest {
  title: string; // Required, 1-500 chars
  description?: string; // Optional, 0-2000 chars
}

export interface UpdateTaskRequest {
  title?: string; // Optional, 1-500 chars if provided
  description?: string | null; // Optional, 0-2000 chars if provided, null to clear
  completed?: boolean; // Optional
}
