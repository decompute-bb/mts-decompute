import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useScope } from '../context/ScopeContext';
import PageHeader from '../components/PageHeader';
import DataTable, { Column } from '../components/DataTable';
import SeverityBadge from '../components/SeverityBadge';
import StatusBadge from '../components/StatusBadge';
import { mockIncidents, mockUsers } from '../mockData';
import { Incident } from '../types';
import { Plus, Search, Filter } from 'lucide-react';

export default function IncidentsPage() {
  const navigate = useNavigate();
  const { currentTenantId, isAllTenants, currentEnvironment } = useScope();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredIncidents = mockIncidents
    .filter(i => i.environment === currentEnvironment)
    .filter(i => isAllTenants || i.tenantId === currentTenantId)
    .filter(i => i.title.toLowerCase().includes(searchTerm.toLowerCase()));

  const columns: Column<Incident>[] = [
    {
      key: 'title',
      label: 'Title',
      sortable: true,
      render: (incident) => (
        <div>
          <div className="font-medium text-blue-600">{incident.title}</div>
          <div className="text-xs text-gray-500">{incident.id}</div>
        </div>
      )
    },
    {
      key: 'severity',
      label: 'Severity',
      sortable: true,
      render: (incident) => <SeverityBadge severity={incident.severity} />
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (incident) => <StatusBadge status={incident.status} />
    },
    {
      key: 'assignedTo',
      label: 'Assigned To',
      render: (incident) => {
        const user = mockUsers.find(u => u.id === incident.assignedTo);
        return user?.name || 'Unassigned';
      }
    },
    {
      key: 'createdAt',
      label: 'Created',
      sortable: true,
      render: (incident) => new Date(incident.createdAt).toLocaleString()
    }
  ];

  return (
    <div className="p-8">
      <PageHeader
        title="Incidents"
        description="Monitor and manage security incidents"
        actions={
          <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            <Plus className="w-5 h-5" />
            Create Incident
          </button>
        }
      />

      <div className="mb-6 flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search incidents..."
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
        data={filteredIncidents}
        onRowClick={(incident) => navigate(`/incidents/${incident.id}`)}
      />
    </div>
  );
}
