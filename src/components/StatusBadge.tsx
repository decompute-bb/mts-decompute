import { Status } from '../types';

interface StatusBadgeProps {
  status: Status | string;
  size?: 'sm' | 'md';
}

export default function StatusBadge({ status, size = 'sm' }: StatusBadgeProps) {
  const colors = {
    active: 'bg-green-100 text-green-800',
    inactive: 'bg-gray-100 text-gray-800',
    suspended: 'bg-red-100 text-red-800',
    pending: 'bg-yellow-100 text-yellow-800',
    draft: 'bg-gray-100 text-gray-800',
    deployed: 'bg-green-100 text-green-800',
    deprecated: 'bg-red-100 text-red-800',
    connected: 'bg-green-100 text-green-800',
    disconnected: 'bg-gray-100 text-gray-800'
  };

  const sizeClass = size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm';
  const color = colors[status.toLowerCase() as keyof typeof colors] || 'bg-gray-100 text-gray-800';

  return (
    <span className={`inline-block ${sizeClass} rounded-full font-medium ${color}`}>
      {status}
    </span>
  );
}
