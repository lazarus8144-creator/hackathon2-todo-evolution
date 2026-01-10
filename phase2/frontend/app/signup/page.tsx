// Signup page with integrated auth layout

import Link from 'next/link';
import SignupForm from '@/components/features/auth/SignupForm';
import { ThemeToggle } from '@/components/shared/ThemeToggle';

export default function SignupPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background relative">
      {/* Theme toggle in top right corner */}
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold">Create Account</h1>
          <p className="text-muted-foreground mt-2">
            Sign up to start managing your tasks
          </p>
        </div>

        <SignupForm />

        <p className="text-center text-sm text-muted-foreground">
          Already have an account?{' '}
          <Link href="/login" className="text-primary hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
