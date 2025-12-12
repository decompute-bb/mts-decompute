import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Tabs, { Tab } from '../components/Tabs';
import StatusBadge from '../components/StatusBadge';
import DataTable, { Column } from '../components/DataTable';
import KpiGrid from '../components/KpiGrid';
import KpiCard from '../components/KpiCard';
import { mockTenants, mockAgents, mockUsers, mockIncidents } from '../mockData';
import { Agent, User, Incident } from '../types';
import { ArrowLeft, Edit, Bot, Users as UsersIcon, AlertTriangle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function TenantDetailPage() {
  const { tenantId } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const tenant = mockTenants.find(t => t.id === tenantId);

  if (!tenant) {
    return <div className="p-8">Tenant not found</div>;
  }

  const tenantAgents = mockAgents.filter(a => a.tenantId === tenantId);
  const tenantUsers = mockUsers.filter(u => u.tenantId === tenantId);
  const tenantIncidents = mockIncidents.filter(i => i.tenantId === tenantId);

  const agentColumns: Column<Agent>[] = [
    { key: 'name', label: 'Name', sortable: true },
    { key: 'status', label: 'Status', render: (a) => <StatusBadge status={a.status} /> },
    { key: 'version', label: 'Version' },
    { key: 'trafficLast24h', label: 'Traffic (24h)', sortable: true, render: (a) => a.trafficLast24h.toLocaleString() },
    { key: 'errorRate', label: 'Error Rate', render: (a) => `${(a.errorRate * 100).toFixed(2)}%` }
  ];

  const userColumns: Column<User>[] = [
    { key: 'name', label: 'Name', sortable: true },
    { key: 'email', label: 'Email' },
    { key: 'roles', label: 'Roles', render: (u) => u.roles.join(', ') },
    { key: 'status', label: 'Status', render: (u) => <StatusBadge status={u.status} /> }
  ];

  const tabs: Tab[] = [
    {
      id: 'overview',
      label: 'Overview',
      content: (
        <div>
          <KpiGrid columns={3}>
            <KpiCard
              title="Active Agents"
              value={tenantAgents.length}
              icon={<Bot className="w-6 h-6 text-blue-600" />}
              iconBgColor="bg-blue-100"
            />
            <KpiCard
              title="Total Users"
              value={tenant.userCount}
              icon={<UsersIcon className="w-6 h-6 text-green-600" />}
              iconBgColor="bg-green-100"
            />
            <KpiCard
              title="Open Incidents"
              value={tenantIncidents.filter(i => i.status === 'open').length}
              icon={<AlertTriangle className="w-6 h-6 text-red-600" />}
              iconBgColor="bg-red-100"
            />
          </KpiGrid>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Monthly Usage</h2>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={[
                  { month: 'Oct', spend: 38000 },
                  { month: 'Nov', spend: 42000 },
                  { month: 'Dec', spend: tenant.monthlySpend }
                ]}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="spend" fill="#3b82f6" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Details</h2>
              <dl className="space-y-3">
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <dt className="text-gray-600">Region</dt>
                  <dd className="font-medium text-gray-900">{tenant.region}</dd>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <dt className="text-gray-600">Data Residency</dt>
                  <dd className="font-medium text-gray-900">{tenant.dataResidency}</dd>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <dt className="text-gray-600">Monthly Spend</dt>
                  <dd className="font-medium text-gray-900">${tenant.monthlySpend.toLocaleString()}</dd>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <dt className="text-gray-600">Last Activity</dt>
                  <dd className="font-medium text-gray-900">{new Date(tenant.lastActivity).toLocaleString()}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'agents',
      label: 'Agents',
      content: <DataTable columns={agentColumns} data={tenantAgents} onRowClick={(a) => navigate(`/agents/${a.id}`)} />
    },
    {
      id: 'users',
      label: 'Users & Roles',
      content: <DataTable columns={userColumns} data={tenantUsers} />
    }
  ];

  return (
    <div className="p-8">
      <Link to="/tenants" className="flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-4">
        <ArrowLeft className="w-4 h-4" />
        Back to Tenants
      </Link>

      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{tenant.name}</h1>
          <div className="flex items-center gap-3">
            <StatusBadge status={tenant.status} size="md" />
            <span className="text-sm text-gray-500">{tenant.id}</span>
          </div>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          <Edit className="w-5 h-5" />
          Edit Tenant
        </button>
      </div>

      <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />
    </div>
  );
}
