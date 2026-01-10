// T012 - TypeScript type definitions for User entity

export interface User {
  id: number;
  email: string;
  created_at: string; // ISO 8601 timestamp
  updated_at: string; // ISO 8601 timestamp
}

export interface UserSession {
  user: User;
  session: {
    token: string; // JWT token (httpOnly cookie, not directly accessible)
    expiresAt: string; // ISO 8601 timestamp
  };
}
