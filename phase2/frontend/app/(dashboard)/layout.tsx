// T035 - Dashboard route group layout (with Header, navigation, user menu)

'use client';

import Header from '@/components/shared/Header';
import { AuthGuard } from '@/components/shared/AuthGuard';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 container mx-auto px-4 py-6 max-w-4xl">
          {children}
        </main>
      </div>
    </AuthGuard>
  );
}
