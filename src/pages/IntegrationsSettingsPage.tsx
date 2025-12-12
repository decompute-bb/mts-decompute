import ScopeBadge from '../components/ScopeBadge';
import { Plus, ExternalLink } from 'lucide-react';

export default function IntegrationsSettingsPage() {
  const integrations = [
    { name: 'Slack', status: 'connected', icon: '💬' },
    { name: 'Datadog', status: 'connected', icon: '📊' },
    { name: 'PagerDuty', status: 'disconnected', icon: '🚨' },
    { name: 'Jira', status: 'disconnected', icon: '📝' }
  ];

  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Integrations & Settings</h1>
        <ScopeBadge />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Integrations</h2>
          </div>
          <div className="p-6 space-y-4">
            {integrations.map(integration => (
              <div key={integration.name} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{integration.icon}</span>
                  <div>
                    <div className="font-medium text-gray-900">{integration.name}</div>
                    <span className={`text-xs ${
                      integration.status === 'connected' ? 'text-green-600' : 'text-gray-500'
                    }`}>
                      {integration.status}
                    </span>
                  </div>
                </div>
                <button className="flex items-center gap-2 text-blue-600 hover:text-blue-800 text-sm font-medium">
                  {integration.status === 'connected' ? 'Configure' : 'Connect'}
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>
            ))}
            <button className="w-full flex items-center justify-center gap-2 border-2 border-dashed border-gray-300 rounded-lg p-4 text-gray-600 hover:border-gray-400 hover:text-gray-700 transition-colors">
              <Plus className="w-5 h-5" />
              Add Integration
            </button>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">API Keys</h2>
          </div>
          <div className="p-6">
            <div className="h-64 flex items-center justify-center bg-gray-50 rounded border-2 border-dashed border-gray-300">
              <span className="text-gray-500">API keys management placeholder</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Platform Settings</h2>
        </div>
        <div className="p-6">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Default Environment
              </label>
              <select className="w-full max-w-md border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>Production</option>
                <option>Staging</option>
                <option>Development</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Session Timeout (minutes)
              </label>
              <input
                type="number"
                defaultValue={30}
                className="w-full max-w-md border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="notifications"
                defaultChecked
                className="w-4 h-4 text-blue-600 focus:ring-blue-500 rounded"
              />
              <label htmlFor="notifications" className="text-sm text-gray-700">
                Enable email notifications
              </label>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="audit"
                defaultChecked
                className="w-4 h-4 text-blue-600 focus:ring-blue-500 rounded"
              />
              <label htmlFor="audit" className="text-sm text-gray-700">
                Enable detailed audit logging
              </label>
            </div>

            <div className="pt-4">
              <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                Save Settings
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
