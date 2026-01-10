// T014 - TypeScript type definitions for API responses

import { Task } from './task';
import { User } from './user';

// Auth responses
export interface LoginResponse {
  user: User;
  token: string; // JWT token
}

export interface RegisterResponse {
  user: User;
  token: string; // JWT token
}

// Task responses
export interface TaskListResponse {
  tasks: Task[];
  total: number;
}

export interface TaskResponse {
  task: Task;
}

export interface TaskDeleteResponse {
  success: boolean;
  message: string;
}

// Error responses
export interface APIErrorResponse {
  detail: string; // Error message
  code?: string; // Error code (e.g., "VALIDATION_ERROR")
  field?: string; // Field name for validation errors
  statusCode?: number; // HTTP status code
}

export interface ValidationError extends APIErrorResponse {
  code: 'VALIDATION_ERROR';
  field: string;
  detail: string;
}

export interface AuthenticationError extends APIErrorResponse {
  code: 'AUTHENTICATION_ERROR';
  detail: string;
  statusCode: 401;
}

export interface AuthorizationError extends APIErrorResponse {
  code: 'AUTHORIZATION_ERROR';
  detail: string;
  statusCode: 403;
}

export interface NotFoundError extends APIErrorResponse {
  code: 'NOT_FOUND';
  detail: string;
  statusCode: 404;
}

export interface ServerError extends APIErrorResponse {
  code: 'SERVER_ERROR';
  detail: string;
  statusCode: 500;
}
