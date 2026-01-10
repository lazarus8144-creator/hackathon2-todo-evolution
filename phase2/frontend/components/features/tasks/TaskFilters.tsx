// T063, T072, T073 - TaskFilters component with mobile-first responsive design

'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';

type FilterType = 'all' | 'active' | 'completed';

interface TaskFiltersProps {
  currentFilter: string;
  counts: {
    all: number;
    active: number;
    completed: number;
  };
}

export default function TaskFilters({ currentFilter, counts }: TaskFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  // T066 - Persist filter selection to URL query params
  const handleFilterChange = (filter: FilterType) => {
    const params = new URLSearchParams(searchParams.toString());
    if (filter === 'all') {
      params.delete('filter');
    } else {
      params.set('filter', filter);
    }
    router.push(`/tasks?${params.toString()}`);
  };

  const filters: { key: FilterType; label: string; shortLabel: string }[] = [
    { key: 'all', label: 'All', shortLabel: 'All' },
    { key: 'active', label: 'Active', shortLabel: 'Active' },
    { key: 'completed', label: 'Completed', shortLabel: 'Done' },
  ];

  return (
    // T072 - Full-width filter bar on mobile, inline on desktop
    <div
      className="flex gap-2 mb-4 overflow-x-auto pb-2 sm:pb-0"
      role="group"
      aria-label="Filter tasks"
    >
      {filters.map(({ key, label, shortLabel }) => (
        <Button
          key={key}
          variant={currentFilter === key ? 'default' : 'outline'}
          size="sm"
          onClick={() => handleFilterChange(key)}
          aria-pressed={currentFilter === key}
          // T073 - Touch-friendly filter buttons (44px minimum height)
          className="flex-shrink-0 min-h-[44px] sm:min-h-0"
        >
          {/* T072 - Abbreviated labels on mobile */}
          <span className="sm:hidden">{shortLabel}</span>
          <span className="hidden sm:inline">{label}</span>
          <span className="ml-1.5 px-1.5 py-0.5 text-xs rounded-full bg-muted text-muted-foreground">
            {counts[key]}
          </span>
        </Button>
      ))}
    </div>
  );
}
