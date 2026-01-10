// T030, T076 - SignupForm component with mobile-first responsive design

'use client';

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { signupSchema, SignupFormData } from '@/lib/validations/auth';
import { signUp, isAuthenticated } from '@/lib/auth-client';

export default function SignupForm() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
  });

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated()) {
      router.push('/tasks');
    }
  }, [router]);

  const onSubmit = async (data: SignupFormData) => {
    try {
      await signUp.email({
        email: data.email,
        password: data.password,
        name: data.name,
      });

      toast.success('Account created successfully', {
        description: 'Redirecting to your tasks...',
      });

      router.push('/tasks');
      router.refresh();
    } catch (error) {
      toast.error('Signup failed', {
        description: error instanceof Error ? error.message : 'An account with this email may already exist',
      });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 sm:space-y-6">
      <div>
        <label
          htmlFor="name"
          className="block text-sm sm:text-base font-medium mb-1.5 sm:mb-2"
        >
          Name
        </label>
        <Input
          id="name"
          type="text"
          autoComplete="name"
          placeholder="Your name"
          className="h-11 sm:h-10 text-base sm:text-sm"
          {...register('name')}
          aria-invalid={errors.name ? 'true' : 'false'}
          aria-describedby={errors.name ? 'name-error' : undefined}
        />
        {errors.name && (
          <p
            id="name-error"
            className="text-sm text-destructive mt-1.5"
            role="alert"
          >
            {errors.name.message}
          </p>
        )}
      </div>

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
          autoComplete="new-password"
          placeholder="At least 8 characters"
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

      <div>
        <label
          htmlFor="confirmPassword"
          className="block text-sm sm:text-base font-medium mb-1.5 sm:mb-2"
        >
          Confirm Password
        </label>
        <Input
          id="confirmPassword"
          type="password"
          autoComplete="new-password"
          placeholder="Confirm your password"
          className="h-11 sm:h-10 text-base sm:text-sm"
          {...register('confirmPassword')}
          aria-invalid={errors.confirmPassword ? 'true' : 'false'}
          aria-describedby={
            errors.confirmPassword ? 'confirmPassword-error' : undefined
          }
        />
        {errors.confirmPassword && (
          <p
            id="confirmPassword-error"
            className="text-sm text-destructive mt-1.5"
            role="alert"
          >
            {errors.confirmPassword.message}
          </p>
        )}
      </div>

      {/* T076 - Full-width button with touch-friendly sizing */}
      <Button
        type="submit"
        className="w-full min-h-[44px] sm:min-h-0"
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Creating account...' : 'Create Account'}
      </Button>
    </form>
  );
}
