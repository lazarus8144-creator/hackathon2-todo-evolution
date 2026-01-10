// T036, T034, T069 - Header component with mobile-first responsive design

'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { signOut } from '@/lib/auth-client';
import { toast } from 'sonner';
import { ThemeToggle } from '@/components/shared/ThemeToggle';

export default function Header() {
  const router = useRouter();

  // T034 - Logout functionality
  const handleLogout = async () => {
    try {
      await signOut();
      toast.success('Logged out successfully');
      router.push('/login');
      router.refresh();
    } catch {
      toast.error('Failed to log out');
    }
  };

  return (
    <header className="border-b bg-background sticky top-0 z-10">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* T069 - Mobile-first responsive layout */}
        <nav className="flex h-14 sm:h-16 items-center justify-between gap-2">
          <Link
            href="/tasks"
            className="text-lg sm:text-xl font-bold truncate"
          >
            Todo App
          </Link>

          {/* T069 - Touch-friendly buttons with minimum 44px touch target */}
          <div className="flex items-center gap-2 sm:gap-4">
            <ThemeToggle />
            <Link href="/tasks/new">
              <Button
                size="sm"
                className="h-9 px-3 sm:px-4 min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-0"
              >
                <span className="hidden sm:inline">Add Task</span>
                <span className="sm:hidden">+</span>
              </Button>
            </Link>
            <Button
              variant="outline"
              size="sm"
              onClick={handleLogout}
              className="h-9 px-3 sm:px-4 min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-0"
            >
              <span className="hidden sm:inline">Log Out</span>
              <span className="sm:hidden">Exit</span>
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
