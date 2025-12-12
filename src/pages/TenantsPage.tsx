import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import DataTable, { Column } from '../components/DataTable';
import StatusBadge from '../components/StatusBadge';
import { useImpersonation } from '../context/ImpersonationContext';
import { useScope } from '../context/ScopeContext';
import { mockTenants } from '../mockData';
import { Tenant } from '../types';
import { Plus, Search, Filter, Eye } from 'lucide-react';

export default function TenantsPage() {
  const navigate = useNavigate();
  const { startImpersonation } = useImpersonation();
  const { setCurrentTenantId } = useScope();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTenants = mockTenants.filter(t =>
    t.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleImpersonate = (tenant: Tenant, e: React.MouseEvent) => {
    e.stopPropagation();
    startImpersonation(tenant);
    setCurrentTenantId(tenant.id);
    navigate('/');
  };

  const columns: Column<Tenant>[] = [
    {
      key: 'name',
      label: 'Name',
      sortable: true,
      render: (tenant) => (
        <div>
          <div className="font-medium text-blue-600">{tenant.name}</div>
          <div className="text-xs text-gray-500">{tenant.id}</div>
        </div>
      )
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (tenant) => <StatusBadge status={tenant.status} />
    },
    {
      key: 'region',
      label: 'Region',
      sortable: true,
      render: (tenant) => (
        <div>
          <div className="text-sm text-gray-900">{tenant.region}</div>
          <div className="text-xs text-gray-500">{tenant.dataResidency}</div>
        </div>
      )
    },
    {
      key: 'userCount',
      label: 'Users',
      sortable: true
    },
    {
      key: 'agentCount',
      label: 'Agents',
      sortable: true
    },
    {
      key: 'monthlySpend',
      label: 'Monthly Spend',
      sortable: true,
      render: (tenant) => `$${tenant.monthlySpend.toLocaleString()}`
    },
    {
      key: 'lastActivity',
      label: 'Last Activity',
      sortable: true,
      render: (tenant) => new Date(tenant.lastActivity).toLocaleDateString()
    },
    {
      key: 'id',
      label: 'Actions',
      render: (tenant) => (
        <button
          onClick={(e) => handleImpersonate(tenant, e)}
          className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800 font-medium"
        >
          <Eye className="w-4 h-4" />
          View as Admin
        </button>
      )
    }
  ];

  return (
    <div className="p-8">
      <PageHeader
        title="Tenants"
        description="Manage tenant organizations"
        actions={
          <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            <Plus className="w-5 h-5" />
            Add Tenant
          </button>
        }
      />

      <div className="mb-6 flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search tenants..."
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
        data={filteredTenants}
        onRowClick={(tenant) => navigate(`/tenants/${tenant.id}`)}
      />
    </div>
  );
}
