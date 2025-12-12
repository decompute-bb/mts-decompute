import { ReactNode } from 'react';
import ScopeBadge from './ScopeBadge';

interface PageHeaderProps {
  title: string;
  description?: string;
  actions?: ReactNode;
  showScope?: boolean;
}

export default function PageHeader({ title, description, actions, showScope = true }: PageHeaderProps) {
  return (
    <div className="mb-6 flex items-start justify-between">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{title}</h1>
        {description && <p className="text-gray-600 mb-2">{description}</p>}
        {showScope && <ScopeBadge />}
      </div>
      {actions && <div className="flex gap-2">{actions}</div>}
    </div>
  );
}
