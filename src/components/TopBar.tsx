import { Search, ChevronDown, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useScope } from '../context/ScopeContext';
import { mockTenants } from '../mockData';
import { Environment } from '../types';

export default function TopBar() {
  const { currentUser, hasRole } = useAuth();
  const { currentTenantId, setCurrentTenantId, currentEnvironment, setCurrentEnvironment } = useScope();

  const environments: Environment[] = ['prod', 'staging', 'dev'];

  const envColors = {
    prod: 'bg-red-500',
    staging: 'bg-yellow-500',
    dev: 'bg-green-500'
  };

  return (
    <div className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
      <div className="flex items-center gap-6">
        <h1 className="text-xl font-bold text-gray-900">LLM Platform Console</h1>

        <div className="relative">
          <select
            value={currentTenantId}
            onChange={(e) => setCurrentTenantId(e.target.value)}
            className="appearance-none bg-gray-50 border border-gray-300 rounded-lg px-4 py-2 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {hasRole('super_admin') && <option value="all">All tenants</option>}
            {mockTenants.map(tenant => (
              <option key={tenant.id} value={tenant.id}>{tenant.name}</option>
            ))}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        </div>

        <div className="flex items-center bg-gray-100 rounded-lg p-1">
          {environments.map(env => (
            <button
              key={env}
              onClick={() => setCurrentEnvironment(env)}
              className={`relative px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                currentEnvironment === env
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {currentEnvironment === env && (
                <span className={`absolute left-2 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full ${envColors[env]}`} />
              )}
              <span className={currentEnvironment === env ? 'ml-3' : ''}>
                {env.charAt(0).toUpperCase() + env.slice(1)}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search agents, policies, incidents..."
            className="w-80 pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="relative group">
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-50">
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
            <div className="text-left">
              <div className="text-sm font-medium text-gray-900">{currentUser?.name}</div>
              <div className="text-xs text-gray-500">{currentUser?.roles[0]}</div>
            </div>
            <ChevronDown className="w-4 h-4 text-gray-400" />
          </button>

          <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
            <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Profile</a>
            <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">API Keys</a>
            <hr className="my-2" />
            <a href="#" className="block px-4 py-2 text-sm text-red-600 hover:bg-gray-50">Sign out</a>
          </div>
        </div>
      </div>
    </div>
  );
}
