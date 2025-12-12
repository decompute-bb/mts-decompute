import { useScope } from '../context/ScopeContext';
import { useAuth } from '../context/AuthContext';
import PageHeader from '../components/PageHeader';
import KpiCard from '../components/KpiCard';
import KpiGrid from '../components/KpiGrid';
import { mockAgents, mockIncidents, mockTenants, mockChartData } from '../mockData';
import { Activity, AlertTriangle, Bot, Users, Plus } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Link } from 'react-router-dom';

export default function OverviewPage() {
  const { currentTenantId, isAllTenants, currentEnvironment } = useScope();
  const { hasRole } = useAuth();

  const filteredAgents = isAllTenants
    ? mockAgents.filter(a => a.environment === currentEnvironment)
    : mockAgents.filter(a => a.tenantId === currentTenantId && a.environment === currentEnvironment);

  const filteredIncidents = isAllTenants
    ? mockIncidents.filter(i => i.environment === currentEnvironment)
    : mockIncidents.filter(i => i.tenantId === currentTenantId && i.environment === currentEnvironment);

  const totalRequests = filteredAgents.reduce((sum, agent) => sum + agent.trafficLast24h, 0);
  const avgErrorRate = filteredAgents.length > 0
    ? filteredAgents.reduce((sum, agent) => sum + agent.errorRate, 0) / filteredAgents.length
    : 0;
  const activeUsers = isAllTenants
    ? mockTenants.reduce((sum, t) => sum + t.userCount, 0)
    : mockTenants.find(t => t.id === currentTenantId)?.userCount || 0;
  const openIncidents = filteredIncidents.filter(i => i.status === 'open' || i.status === 'investigating').length;

  const topAgents = [...filteredAgents]
    .sort((a, b) => b.trafficLast24h - a.trafficLast24h)
    .slice(0, 5);

  return (
    <div className="p-8">
      <PageHeader
        title="Overview Dashboard"
        description="Platform performance and key metrics"
      />

      <KpiGrid>
        <KpiCard
          title="Total Requests (24h)"
          value={totalRequests.toLocaleString()}
          trend={{ value: 12, isPositive: true }}
          icon={<Activity className="w-6 h-6 text-blue-600" />}
          iconBgColor="bg-blue-100"
        />
        <KpiCard
          title="Active Agents"
          value={filteredAgents.length}
          trend={{ value: 8, isPositive: true }}
          icon={<Bot className="w-6 h-6 text-green-600" />}
          iconBgColor="bg-green-100"
        />
        <KpiCard
          title="Open Incidents"
          value={openIncidents}
          trend={{ value: 15, isPositive: false }}
          icon={<AlertTriangle className="w-6 h-6 text-red-600" />}
          iconBgColor="bg-red-100"
        />
        <KpiCard
          title="Active Users"
          value={activeUsers.toLocaleString()}
          trend={{ value: 5, isPositive: true }}
          icon={<Users className="w-6 h-6 text-purple-600" />}
          iconBgColor="bg-purple-100"
        />
      </KpiGrid>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Request Volume (24h)</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={mockChartData.requestsOverTime}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="requests" stroke="#3b82f6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Incident Trend (7 days)</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={mockChartData.incidentTrend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="incidents" fill="#ef4444" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Top Agents by Traffic</h2>
          <div className="space-y-3">
            {topAgents.map(agent => (
              <Link
                key={agent.id}
                to={`/agents/${agent.id}`}
                className="flex items-center justify-between p-3 bg-gray-50 rounded hover:bg-gray-100 transition-colors"
              >
                <div>
                  <div className="font-medium text-gray-900">{agent.name}</div>
                  <div className="text-sm text-gray-500">{agent.version}</div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-gray-900">{agent.trafficLast24h.toLocaleString()}</div>
                  <div className="text-xs text-gray-500">requests</div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Incidents</h2>
          <div className="space-y-3">
            {filteredIncidents.slice(0, 5).map(incident => (
              <Link
                key={incident.id}
                to={`/incidents/${incident.id}`}
                className="flex items-center justify-between p-3 bg-gray-50 rounded hover:bg-gray-100 transition-colors"
              >
                <div className="flex-1">
                  <div className="font-medium text-gray-900">{incident.title}</div>
                  <div className="text-sm text-gray-500">
                    {new Date(incident.createdAt).toLocaleString()}
                  </div>
                </div>
                <span className={`px-2 py-1 text-xs rounded-full ${
                  incident.severity === 'critical' ? 'bg-red-100 text-red-800' :
                  incident.severity === 'high' ? 'bg-orange-100 text-orange-800' :
                  incident.severity === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-blue-100 text-blue-800'
                }`}>
                  {incident.severity}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6 mt-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <button className="flex items-center gap-3 p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors">
            <Plus className="w-5 h-5 text-gray-600" />
            <span className="font-medium text-gray-700">Deploy Agent</span>
          </button>
          <button className="flex items-center gap-3 p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors">
            <Plus className="w-5 h-5 text-gray-600" />
            <span className="font-medium text-gray-700">Create Policy</span>
          </button>
          <button className="flex items-center gap-3 p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors">
            <Plus className="w-5 h-5 text-gray-600" />
            <span className="font-medium text-gray-700">Invite User</span>
          </button>
          <button className="flex items-center gap-3 p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors">
            <Plus className="w-5 h-5 text-gray-600" />
            <span className="font-medium text-gray-700">Add Integration</span>
          </button>
        </div>
      </div>
    </div>
  );
}
