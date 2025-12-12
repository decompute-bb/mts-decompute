import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Tabs, { Tab } from '../components/Tabs';
import StatusBadge from '../components/StatusBadge';
import KpiGrid from '../components/KpiGrid';
import KpiCard from '../components/KpiCard';
import { mockAgents, mockPolicies, mockChartData } from '../mockData';
import { ArrowLeft, Edit, Pause, Activity, TrendingUp, AlertCircle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

export default function AgentDetailPage() {
  const { agentId } = useParams();
  const [activeTab, setActiveTab] = useState('performance');
  const agent = mockAgents.find(a => a.id === agentId);

  if (!agent) {
    return <div className="p-8">Agent not found</div>;
  }

  const appliedPolicies = mockPolicies.filter(p =>
    p.tenantId === agent.tenantId || p.tenantId === 'all'
  );

  const tabs: Tab[] = [
    {
      id: 'performance',
      label: 'Performance',
      content: (
        <div>
          <KpiGrid columns={4}>
            <KpiCard
              title="Traffic (24h)"
              value={agent.trafficLast24h.toLocaleString()}
              trend={{ value: 12, isPositive: true }}
              icon={<Activity className="w-6 h-6 text-blue-600" />}
              iconBgColor="bg-blue-100"
            />
            <KpiCard
              title="Error Rate"
              value={`${(agent.errorRate * 100).toFixed(2)}%`}
              trend={{ value: -5, isPositive: true }}
              icon={<AlertCircle className="w-6 h-6 text-red-600" />}
              iconBgColor="bg-red-100"
            />
            <KpiCard
              title="Avg Latency"
              value="245ms"
              trend={{ value: -8, isPositive: true }}
              icon={<TrendingUp className="w-6 h-6 text-green-600" />}
              iconBgColor="bg-green-100"
            />
            <KpiCard
              title="Success Rate"
              value="99.88%"
              icon={<Activity className="w-6 h-6 text-green-600" />}
              iconBgColor="bg-green-100"
            />
          </KpiGrid>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Request Volume</h3>
              <ResponsiveContainer width="100%" height={200}>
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
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Response Time (ms)</h3>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={mockChartData.latencyStats}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="percentile" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#10b981" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'configuration',
      label: 'Configuration',
      content: (
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Agent Configuration</h3>
          <dl className="grid grid-cols-2 gap-6">
            <div>
              <dt className="text-sm font-medium text-gray-500">Version</dt>
              <dd className="mt-1 text-sm text-gray-900">{agent.version}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Environment</dt>
              <dd className="mt-1"><StatusBadge status={agent.environment} /></dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Status</dt>
              <dd className="mt-1"><StatusBadge status={agent.status} /></dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Last Updated</dt>
              <dd className="mt-1 text-sm text-gray-900">{new Date(agent.lastUpdated).toLocaleString()}</dd>
            </div>
            <div className="col-span-2">
              <dt className="text-sm font-medium text-gray-500">Labels</dt>
              <dd className="mt-1 flex gap-2">
                {agent.labels.map(label => (
                  <span key={label} className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                    {label}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </div>
      )
    },
    {
      id: 'policies',
      label: 'Policies & Safety',
      content: (
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Applied Policies</h3>
          <div className="space-y-3">
            {appliedPolicies.map(policy => (
              <div key={policy.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div>
                  <div className="font-medium text-gray-900">{policy.name}</div>
                  <div className="text-sm text-gray-500">{policy.type}</div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    policy.enforcementMode === 'block' ? 'bg-red-100 text-red-800' :
                    policy.enforcementMode === 'warn' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {policy.enforcementMode}
                  </span>
                  <StatusBadge status={policy.status} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="p-8">
      <Link to="/agents" className="flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-4">
        <ArrowLeft className="w-4 h-4" />
        Back to Agents
      </Link>

      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{agent.name}</h1>
          <div className="flex items-center gap-3">
            <StatusBadge status={agent.status} size="md" />
            <span className="text-sm text-gray-500">{agent.id}</span>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
            <Pause className="w-5 h-5" />
            Pause
          </button>
          <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            <Edit className="w-5 h-5" />
            Configure
          </button>
        </div>
      </div>

      <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />
    </div>
  );
}
