import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useImpersonation } from '../context/ImpersonationContext';
import { canCreatePolicies } from '../permissions';
import ScopeBadge from '../components/ScopeBadge';
import ConfirmDialog from '../components/ConfirmDialog';
import { mockPolicies } from '../mockData';
import { PolicyRule } from '../types';
import { ArrowLeft, Edit, Save, X, Plus, Trash2, Play } from 'lucide-react';

export default function PolicyDetailPage() {
  const { policyId } = useParams();
  const { currentUser } = useAuth();
  const { isImpersonating } = useImpersonation();
  const policy = mockPolicies.find(p => p.id === policyId);

  const [isEditMode, setIsEditMode] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [description, setDescription] = useState(policy?.description || '');
  const [priority, setPriority] = useState(policy?.priority || 1);
  const [enforcementMode, setEnforcementMode] = useState(policy?.enforcementMode || 'monitor');
  const [rules, setRules] = useState<PolicyRule[]>(policy?.rules || []);

  const [simulationText, setSimulationText] = useState('');
  const [simulationResults, setSimulationResults] = useState<{
    matchedRules: PolicyRule[];
    finalAction: string;
  } | null>(null);

  if (!policy) {
    return <div className="p-8">Policy not found</div>;
  }

  const isGlobalPolicy = policy.tenantId === 'all';
  const canEdit = currentUser && canCreatePolicies(currentUser.roles[0], isGlobalPolicy) && !isImpersonating;

  const handleEditClick = () => {
    if (isGlobalPolicy) {
      setShowConfirmDialog(true);
    } else {
      setIsEditMode(true);
    }
  };

  const handleConfirmEdit = () => {
    setShowConfirmDialog(false);
    setIsEditMode(true);
  };

  const handleSave = () => {
    setIsEditMode(false);
  };

  const handleCancel = () => {
    setDescription(policy.description || '');
    setPriority(policy.priority || 1);
    setEnforcementMode(policy.enforcementMode);
    setRules(policy.rules || []);
    setIsEditMode(false);
  };

  const handleAddRule = () => {
    setRules([...rules, {
      id: `rule-${Date.now()}`,
      condition: '',
      action: 'log',
      description: ''
    }]);
  };

  const handleRemoveRule = (ruleId: string) => {
    setRules(rules.filter(r => r.id !== ruleId));
  };

  const handleRuleChange = (ruleId: string, field: keyof PolicyRule, value: string) => {
    setRules(rules.map(r => r.id === ruleId ? { ...r, [field]: value } : r));
  };

  const runSimulation = () => {
    const matchedRules: PolicyRule[] = [];
    const text = simulationText.toLowerCase();

    rules.forEach(rule => {
      const conditions = rule.condition.toLowerCase().split('|');
      const matches = conditions.some(cond => text.includes(cond.trim()));
      if (matches) {
        matchedRules.push(rule);
      }
    });

    let finalAction = 'allow';
    if (matchedRules.length > 0) {
      const blockRules = matchedRules.filter(r => r.action === 'block');
      const redactRules = matchedRules.filter(r => r.action === 'redact');

      if (blockRules.length > 0) {
        finalAction = 'block';
      } else if (redactRules.length > 0) {
        finalAction = 'redact';
      } else {
        finalAction = matchedRules[0].action;
      }
    }

    setSimulationResults({ matchedRules, finalAction });
  };

  return (
    <div className="p-8">
      <Link to="/policies" className="flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-4">
        <ArrowLeft className="w-4 h-4" />
        Back to Policies
      </Link>

      {isGlobalPolicy && isEditMode && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
          <div className="flex items-start gap-3">
            <div className="text-red-600 text-sm">
              <span className="font-semibold">Warning:</span> You are editing a global policy that affects all tenants across the platform.
              Changes will impact {policy.appliedToAgents} agents immediately.
            </div>
          </div>
        </div>
      )}

      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{policy.name}</h1>
          <ScopeBadge />
        </div>
        {!isEditMode ? (
          <button
            onClick={handleEditClick}
            disabled={!canEdit}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
              canEdit
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
            title={!canEdit ? "You don't have permission to edit this policy" : ''}
          >
            <Edit className="w-5 h-5" />
            Edit Policy
          </button>
        ) : (
          <div className="flex gap-2">
            <button
              onClick={handleCancel}
              className="flex items-center gap-2 border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <X className="w-5 h-5" />
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Save className="w-5 h-5" />
              Save Changes
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-sm text-gray-500 mb-2">Type</h3>
          <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full font-medium">
            {policy.type}
          </span>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-sm text-gray-500 mb-2">Status</h3>
          <span className="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full font-medium">
            {policy.status}
          </span>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-sm text-gray-500 mb-2">Enforcement Mode</h3>
          {isEditMode ? (
            <select
              value={enforcementMode}
              onChange={(e) => setEnforcementMode(e.target.value as any)}
              className="w-full border border-gray-300 rounded px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="block">Block</option>
              <option value="warn">Warn</option>
              <option value="monitor">Monitor</option>
            </select>
          ) : (
            <span className={`px-3 py-1 text-sm rounded-full font-medium ${
              policy.enforcementMode === 'block' ? 'bg-red-100 text-red-800' :
              policy.enforcementMode === 'warn' ? 'bg-yellow-100 text-yellow-800' :
              'bg-gray-100 text-gray-800'
            }`}>
              {policy.enforcementMode}
            </span>
          )}
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-sm text-gray-500 mb-2">Priority</h3>
          {isEditMode ? (
            <input
              type="number"
              min="1"
              max="10"
              value={priority}
              onChange={(e) => setPriority(parseInt(e.target.value))}
              className="w-full border border-gray-300 rounded px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          ) : (
            <div className="text-2xl font-bold text-gray-900">{priority}</div>
          )}
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Description</h2>
        {isEditMode ? (
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter policy description..."
          />
        ) : (
          <p className="text-gray-700">{description || 'No description provided'}</p>
        )}
      </div>

      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Rules</h2>
          {isEditMode && (
            <button
              onClick={handleAddRule}
              className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-800 font-medium"
            >
              <Plus className="w-4 h-4" />
              Add Rule
            </button>
          )}
        </div>
        <div className="space-y-4">
          {rules.map((rule, index) => (
            <div key={rule.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="text-sm font-medium text-gray-700">Rule {index + 1}</div>
                {isEditMode && (
                  <button
                    onClick={() => handleRemoveRule(rule.id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Condition (keywords separated by |)</label>
                  {isEditMode ? (
                    <input
                      type="text"
                      value={rule.condition}
                      onChange={(e) => handleRuleChange(rule.id, 'condition', e.target.value)}
                      className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g., email|phone|ssn"
                    />
                  ) : (
                    <div className="text-sm text-gray-900 font-mono bg-gray-50 px-3 py-2 rounded">
                      {rule.condition}
                    </div>
                  )}
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Action</label>
                  {isEditMode ? (
                    <select
                      value={rule.action}
                      onChange={(e) => handleRuleChange(rule.id, 'action', e.target.value)}
                      className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="block">Block</option>
                      <option value="redact">Redact</option>
                      <option value="log">Log</option>
                      <option value="allow">Allow</option>
                    </select>
                  ) : (
                    <span className={`inline-block px-3 py-1 text-sm rounded-full font-medium ${
                      rule.action === 'block' ? 'bg-red-100 text-red-800' :
                      rule.action === 'redact' ? 'bg-yellow-100 text-yellow-800' :
                      rule.action === 'log' ? 'bg-blue-100 text-blue-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {rule.action}
                    </span>
                  )}
                </div>
              </div>
              {rule.description && (
                <div className="mt-3 text-sm text-gray-600">{rule.description}</div>
              )}
            </div>
          ))}
          {rules.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              No rules defined. {isEditMode && 'Click "Add Rule" to create one.'}
            </div>
          )}
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Policy Simulation</h2>
        <p className="text-sm text-gray-600 mb-4">
          Test how this policy would behave with sample text. The simulation checks against all defined rules.
        </p>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Sample Text</label>
            <textarea
              value={simulationText}
              onChange={(e) => setSimulationText(e.target.value)}
              rows={4}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter text to test against policy rules (e.g., 'My email is john@example.com and my phone is 555-1234')"
            />
          </div>
          <button
            onClick={runSimulation}
            disabled={!simulationText.trim()}
            className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            <Play className="w-4 h-4" />
            Run Simulation
          </button>

          {simulationResults && (
            <div className="mt-6 border-t pt-6">
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Simulation Results</h3>

              <div className="bg-gray-50 rounded-lg p-4 mb-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Final Action:</span>
                  <span className={`px-3 py-1 text-sm rounded-full font-medium ${
                    simulationResults.finalAction === 'block' ? 'bg-red-100 text-red-800' :
                    simulationResults.finalAction === 'redact' ? 'bg-yellow-100 text-yellow-800' :
                    simulationResults.finalAction === 'log' ? 'bg-blue-100 text-blue-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {simulationResults.finalAction.toUpperCase()}
                  </span>
                </div>
              </div>

              <div>
                <div className="text-sm font-medium text-gray-700 mb-2">
                  Matched Rules ({simulationResults.matchedRules.length})
                </div>
                {simulationResults.matchedRules.length > 0 ? (
                  <div className="space-y-2">
                    {simulationResults.matchedRules.map((rule) => (
                      <div key={rule.id} className="bg-blue-50 border border-blue-200 rounded p-3">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium text-blue-900">{rule.description || rule.condition}</span>
                          <span className={`px-2 py-0.5 text-xs rounded-full font-medium ${
                            rule.action === 'block' ? 'bg-red-100 text-red-800' :
                            rule.action === 'redact' ? 'bg-yellow-100 text-yellow-800' :
                            rule.action === 'log' ? 'bg-blue-100 text-blue-800' :
                            'bg-green-100 text-green-800'
                          }`}>
                            {rule.action}
                          </span>
                        </div>
                        <div className="text-xs text-blue-700 font-mono">
                          Condition: {rule.condition}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-sm text-gray-500 bg-gray-50 rounded p-4 text-center">
                    No rules matched. The text would be allowed through.
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      <ConfirmDialog
        isOpen={showConfirmDialog}
        title="Edit Global Policy?"
        message={`This is a global policy affecting ${policy.appliedToAgents} agents across all tenants. Changes will be applied immediately. Are you sure you want to proceed?`}
        confirmLabel="Yes, Edit Policy"
        isDangerous={true}
        onConfirm={handleConfirmEdit}
        onCancel={() => setShowConfirmDialog(false)}
      />
    </div>
  );
}
