import { ReactNode } from 'react';

interface KpiGridProps {
  children: ReactNode;
  columns?: 2 | 3 | 4;
}

export default function KpiGrid({ children, columns = 4 }: KpiGridProps) {
  const gridClass = columns === 2 ? 'md:grid-cols-2' : columns === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2 lg:grid-cols-4';

  return (
    <div className={`grid grid-cols-1 ${gridClass} gap-6`}>
      {children}
    </div>
  );
}
