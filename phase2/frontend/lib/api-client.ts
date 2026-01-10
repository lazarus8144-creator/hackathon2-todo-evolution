// T020, T021 - Centralized API client with JWT auto-attach and error handling

import { Task, CreateTaskRequest, UpdateTaskRequest } from './types/task';
import { getToken } from './auth-client';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL!;

// T020 - APIError class for consistent error handling
export class APIError extends Error {
  constructor(
    public detail: string,
    public statusCode?: number,
    public code?: string,
    public field?: string
  ) {
    super(detail);
    this.name = 'APIError';
  }
}

// T020 - APIClient class with request method, JWT auto-attach, error handling
class APIClient {
  private async request<T>(
    endpoint: string,
    options?: RequestInit
  ): Promise<T> {
    // Auto-attach JWT token from localStorage
    const token = getToken();
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options?.headers,
    };

    const url = `${API_BASE_URL}${endpoint}`;

    try {
      const response = await fetch(url, {
        ...options,
        headers,
        credentials: 'include', // Include cookies for auth
      });

      // Handle 401: Redirect to login (session expired)
      if (response.status === 401) {
        if (typeof window !== 'undefined') {
          window.location.href = '/login?session=expired';
        }
        throw new APIError('Unauthorized', 401, 'AUTHENTICATION_ERROR');
      }

      // Handle 403: Forbidden
      if (response.status === 403) {
        throw new APIError(
          'You do not have permission to access this resource',
          403,
          'AUTHORIZATION_ERROR'
        );
      }

      // Handle 404: Not Found
      if (response.status === 404) {
        throw new APIError('Resource not found', 404, 'NOT_FOUND');
      }

      // Handle other errors
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({
          detail: 'Request failed',
        }));

        throw new APIError(
          errorData.detail || 'Request failed',
          response.status,
          errorData.code,
          errorData.field
        );
      }

      // Handle 204 No Content (delete responses)
      if (response.status === 204) {
        return {} as T;
      }

      return response.json();
    } catch (error) {
      if (error instanceof APIError) {
        throw error;
      }

      // Network errors
      throw new APIError(
        'Network error. Please check your connection.',
        0,
        'NETWORK_ERROR'
      );
    }
  }

  // Helper to add JWT token to request headers (for server-side requests)
  private async requestWithToken<T>(
    endpoint: string,
    token: string | null,
    options?: RequestInit
  ): Promise<T> {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options?.headers,
    };

    return this.request<T>(endpoint, { ...options, headers });
  }

  // T021 - Tasks API methods
  tasks = {
    // List all tasks for authenticated user
    list: (token?: string | null) =>
      token
        ? this.requestWithToken<Task[]>('/tasks', token)
        : this.request<Task[]>('/tasks'),

    // Get single task by ID
    getById: (id: number, token?: string | null) =>
      token
        ? this.requestWithToken<Task>(`/tasks/${id}`, token)
        : this.request<Task>(`/tasks/${id}`),

    // Create new task
    create: (data: CreateTaskRequest, token?: string | null) =>
      token
        ? this.requestWithToken<Task>('/tasks', token, {
            method: 'POST',
            body: JSON.stringify(data),
          })
        : this.request<Task>('/tasks', {
            method: 'POST',
            body: JSON.stringify(data),
          }),

    // Update existing task
    update: (id: number, data: UpdateTaskRequest, token?: string | null) =>
      token
        ? this.requestWithToken<Task>(`/tasks/${id}`, token, {
            method: 'PATCH',
            body: JSON.stringify(data),
          })
        : this.request<Task>(`/tasks/${id}`, {
            method: 'PATCH',
            body: JSON.stringify(data),
          }),

    // Delete task
    delete: (id: number, token?: string | null) =>
      token
        ? this.requestWithToken<void>(`/tasks/${id}`, token, {
            method: 'DELETE',
          })
        : this.request<void>(`/tasks/${id}`, {
            method: 'DELETE',
          }),
  };
}

export const apiClient = new APIClient();
