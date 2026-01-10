// Auth client for local backend API authentication
// Uses JWT tokens stored in localStorage

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000/api/v1';

interface AuthResponse {
  access_token: string;
  token_type: string;
  user: {
    id: string;
    email: string;
    name: string | null;
    is_active: boolean;
    created_at: string;
  };
}

interface User {
  id: string;
  email: string;
  name: string | null;
  is_active: boolean;
  created_at: string;
}

// Store token in localStorage
function setToken(token: string): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem('auth_token', token);
  }
}

// Get token from localStorage
export function getToken(): string | null {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('auth_token');
  }
  return null;
}

// Remove token from localStorage
function removeToken(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_user');
  }
}

// Store user in localStorage
function setUser(user: User): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem('auth_user', JSON.stringify(user));
  }
}

// Get user from localStorage
export function getUser(): User | null {
  if (typeof window !== 'undefined') {
    const userStr = localStorage.getItem('auth_user');
    if (userStr) {
      try {
        return JSON.parse(userStr);
      } catch {
        return null;
      }
    }
  }
  return null;
}

// Sign up with email and password
export const signUp = {
  email: async ({ email, password, name }: { email: string; password: string; name?: string }): Promise<AuthResponse> => {
    const response = await fetch(`${API_BASE_URL}/auth/signup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password, name }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error?.message || 'Signup failed');
    }

    const data: AuthResponse = await response.json();
    setToken(data.access_token);
    setUser(data.user);
    return data;
  },
};

// Sign in with email and password
export const signIn = {
  email: async ({ email, password }: { email: string; password: string }): Promise<AuthResponse> => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error?.message || 'Login failed');
    }

    const data: AuthResponse = await response.json();
    setToken(data.access_token);
    setUser(data.user);
    return data;
  },
};

// Sign out
export const signOut = async (): Promise<void> => {
  removeToken();
};

// Check if user is authenticated
export function isAuthenticated(): boolean {
  return getToken() !== null;
}

// useSession hook for React components
export function useSession(): { data: { user: User } | null; isPending: boolean } {
  // This is a simple synchronous implementation
  // In a real app, you might want to validate the token with the server
  const user = getUser();
  const token = getToken();

  if (token && user) {
    return { data: { user }, isPending: false };
  }

  return { data: null, isPending: false };
}

// Auth client object for compatibility
export const authClient = {
  signIn,
  signUp,
  signOut,
  useSession,
  getToken,
  getUser,
  isAuthenticated,
};
