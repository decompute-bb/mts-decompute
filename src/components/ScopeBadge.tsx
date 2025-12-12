import { useScope } from '../context/ScopeContext';

export default function ScopeBadge() {
  const { currentTenant, isAllTenants, currentEnvironment } = useScope();

  const envColors = {
    prod: 'bg-red-100 text-red-800',
    staging: 'bg-yellow-100 text-yellow-800',
    dev: 'bg-green-100 text-green-800'
  };

  return (
    <div className="flex items-center gap-2 text-sm">
      <span className="text-gray-600">Scope:</span>
      <span className="font-medium">
        {isAllTenants ? 'All tenants' : currentTenant?.name || 'Unknown'}
      </span>
      <span className="text-gray-400">•</span>
      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${envColors[currentEnvironment]}`}>
        {currentEnvironment.toUpperCase()}
      </span>
    </div>
  );
}
