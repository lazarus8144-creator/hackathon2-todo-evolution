// T029, T076 - LoginForm component with mobile-first responsive design

'use client';

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { loginSchema, LoginFormData } from '@/lib/validations/auth';
import { signIn, isAuthenticated } from '@/lib/auth-client';

export default function LoginForm() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated()) {
      router.push('/tasks');
    }
  }, [router]);

  const onSubmit = async (data: LoginFormData) => {
    try {
      await signIn.email({
        email: data.email,
        password: data.password,
      });

      toast.success('Login successful', {
        description: 'Redirecting to your tasks...',
      });

      router.push('/tasks');
      router.refresh();
    } catch (error) {
      toast.error('Login failed', {
        description: error instanceof Error ? error.message : 'Invalid email or password',
      });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 sm:space-y-6">
      <div>
        <label
          htmlFor="email"
          className="block text-sm sm:text-base font-medium mb-1.5 sm:mb-2"
        >
          Email
        </label>
        {/* T076 - Touch-friendly input sizes on mobile */}
        <Input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          className="h-11 sm:h-10 text-base sm:text-sm"
          {...register('email')}
          aria-invalid={errors.email ? 'true' : 'false'}
          aria-describedby={errors.email ? 'email-error' : undefined}
        />
        {errors.email && (
          <p
            id="email-error"
            className="text-sm text-destructive mt-1.5"
            role="alert"
          >
            {errors.email.message}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="password"
          className="block text-sm sm:text-base font-medium mb-1.5 sm:mb-2"
        >
          Password
        </label>
        <Input
          id="password"
          type="password"
          autoComplete="current-password"
          placeholder="********"
          className="h-11 sm:h-10 text-base sm:text-sm"
          {...register('password')}
          aria-invalid={errors.password ? 'true' : 'false'}
          aria-describedby={errors.password ? 'password-error' : undefined}
        />
        {errors.password && (
          <p
            id="password-error"
            className="text-sm text-destructive mt-1.5"
            role="alert"
          >
            {errors.password.message}
          </p>
        )}
      </div>

      {/* T076 - Full-width button with touch-friendly sizing */}
      <Button
        type="submit"
        className="w-full min-h-[44px] sm:min-h-0"
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Logging in...' : 'Log In'}
      </Button>
    </form>
  );
}
