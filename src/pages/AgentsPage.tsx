import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useScope } from '../context/ScopeContext';
import { useAuth } from '../context/AuthContext';
import { useImpersonation } from '../context/ImpersonationContext';
import PageHeader from '../components/PageHeader';
import DataTable, { Column } from '../components/DataTable';
import StatusBadge from '../components/StatusBadge';
import { canDeployAgents } from '../permissions';
import { mockAgents } from '../mockData';
import { Agent } from '../types';
import { Plus, Search, Filter } from 'lucide-react';

export default function AgentsPage() {
  const navigate = useNavigate();
  const { currentTenantId, isAllTenants, currentEnvironment } = useScope();
  const { currentUser } = useAuth();
  const { isImpersonating } = useImpersonation();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredAgents = mockAgents
    .filter(a => a.environment === currentEnvironment)
    .filter(a => isAllTenants || a.tenantId === currentTenantId)
    .filter(a => a.name.toLowerCase().includes(searchTerm.toLowerCase()));

  const canDeploy = currentUser && canDeployAgents(currentUser.roles[0]) && !isImpersonating;

  const columns: Column<Agent>[] = [
    {
      key: 'name',
      label: 'Name',
      sortable: true,
      render: (agent) => (
        <div>
          <div className="font-medium text-blue-600">{agent.name}</div>
          <div className="flex gap-1 mt-1">
            {agent.labels.map(label => (
              <span key={label} className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded">
                {label}
              </span>
            ))}
          </div>
        </div>
      )
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (agent) => <StatusBadge status={agent.status} />
    },
    { key: 'version', label: 'Version' },
    {
      key: 'trafficLast24h',
      label: 'Traffic (24h)',
      sortable: true,
      render: (agent) => agent.trafficLast24h.toLocaleString()
    },
    {
      key: 'errorRate',
      label: 'Error Rate',
      sortable: true,
      render: (agent) => (
        <span className={agent.errorRate > 0.1 ? 'text-red-600 font-medium' : 'text-green-600 font-medium'}>
          {(agent.errorRate * 100).toFixed(2)}%
        </span>
      )
    },
    {
      key: 'lastUpdated',
      label: 'Last Updated',
      render: (agent) => new Date(agent.lastUpdated).toLocaleDateString()
    }
  ];

  return (
    <div className="p-8">
      <PageHeader
        title="Agents"
        description="Manage LLM agents"
        actions={
          <button
            disabled={!canDeploy}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
              canDeploy
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
            title={!canDeploy ? "You don't have permission to deploy agents" : ''}
          >
            <Plus className="w-5 h-5" />
            Deploy Agent
          </button>
        }
      />

      <div className="mb-6 flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search agents..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <button className="flex items-center gap-2 border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
          <Filter className="w-5 h-5" />
          Filters
        </button>
      </div>

      <DataTable
        columns={columns}
        data={filteredAgents}
        onRowClick={(agent) => navigate(`/agents/${agent.id}`)}
      />
    </div>
  );
}
