import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import SeverityBadge from '../components/SeverityBadge';
import StatusBadge from '../components/StatusBadge';
import { mockIncidents, mockUsers, mockAgents, mockPolicies } from '../mockData';
import { ArrowLeft, Send, ExternalLink } from 'lucide-react';

export default function IncidentDetailPage() {
  const { incidentId } = useParams();
  const navigate = useNavigate();
  const incident = mockIncidents.find(i => i.id === incidentId);

  const [status, setStatus] = useState(incident?.status || 'open');
  const [assignedTo, setAssignedTo] = useState(incident?.assignedTo || '');
  const [comments, setComments] = useState<Array<{ text: string; author: string; timestamp: Date }>>([
    { text: 'Initial incident report created', author: 'System', timestamp: new Date(incident?.createdAt || Date.now()) }
  ]);
  const [newComment, setNewComment] = useState('');
  const [rootCause, setRootCause] = useState('');

  if (!incident) {
    return <div className="p-8">Incident not found</div>;
  }

  const securityUsers = mockUsers.filter(u => u.roles.includes('security') || u.roles.includes('ops'));
  const relatedAgent = incident.agentId ? mockAgents.find(a => a.id === incident.agentId) : null;
  const relatedPolicy = incident.policyId ? mockPolicies.find(p => p.id === incident.policyId) : null;

  const handleAddComment = () => {
    if (!newComment.trim()) return;
    setComments([...comments, {
      text: newComment,
      author: 'Current User',
      timestamp: new Date()
    }]);
    setNewComment('');
  };

  const handleStatusChange = (newStatus: string) => {
    setStatus(newStatus);
    setComments([...comments, {
      text: `Status changed to ${newStatus}`,
      author: 'Current User',
      timestamp: new Date()
    }]);
  };

  const handleAssigneeChange = (userId: string) => {
    setAssignedTo(userId);
    const user = securityUsers.find(u => u.id === userId);
    if (user) {
      setComments([...comments, {
        text: `Assigned to ${user.name}`,
        author: 'Current User',
        timestamp: new Date()
      }]);
    }
  };

  const rootCauses = [
    'Policy gap',
    'User abuse',
    'Model error',
    'Tool bug',
    'Configuration issue',
    'External service failure'
  ];

  return (
    <div className="p-8">
      <Link to="/incidents" className="flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-4">
        <ArrowLeft className="w-4 h-4" />
        Back to Incidents
      </Link>

      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{incident.title}</h1>
        <div className="text-sm text-gray-500">{incident.id}</div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow p-4">
          <h3 className="text-sm text-gray-500 mb-2">Severity</h3>
          <SeverityBadge severity={incident.severity} size="md" />
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <h3 className="text-sm text-gray-500 mb-2">Status</h3>
          <select
            value={status}
            onChange={(e) => handleStatusChange(e.target.value)}
            className="w-full border border-gray-300 rounded px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="open">Open</option>
            <option value="investigating">Investigating</option>
            <option value="resolved">Resolved</option>
            <option value="closed">Closed</option>
          </select>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <h3 className="text-sm text-gray-500 mb-2">Assigned To</h3>
          <select
            value={assignedTo}
            onChange={(e) => handleAssigneeChange(e.target.value)}
            className="w-full border border-gray-300 rounded px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Unassigned</option>
            {securityUsers.map(user => (
              <option key={user.id} value={user.id}>{user.name}</option>
            ))}
          </select>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <h3 className="text-sm text-gray-500 mb-2">Root Cause</h3>
          <select
            value={rootCause}
            onChange={(e) => setRootCause(e.target.value)}
            className="w-full border border-gray-300 rounded px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select...</option>
            {rootCauses.map(cause => (
              <option key={cause} value={cause}>{cause}</option>
            ))}
          </select>
        </div>
      </div>

      {(relatedAgent || relatedPolicy) && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <h3 className="font-semibold text-blue-900 mb-2">Related Resources</h3>
          <div className="flex gap-4">
            {relatedAgent && (
              <button
                onClick={() => navigate(`/agents/${relatedAgent.id}`)}
                className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-800"
              >
                <ExternalLink className="w-4 h-4" />
                View Agent: {relatedAgent.name}
              </button>
            )}
            {relatedPolicy && (
              <button
                onClick={() => navigate(`/policies/${relatedPolicy.id}`)}
                className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-800"
              >
                <ExternalLink className="w-4 h-4" />
                View Policy: {relatedPolicy.name}
              </button>
            )}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Timeline & Comments</h2>
          <div className="space-y-4 mb-4 max-h-96 overflow-y-auto">
            {comments.map((comment, idx) => (
              <div key={idx} className="border-l-2 border-blue-500 pl-4 py-2">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-sm font-medium text-gray-900">{comment.author}</div>
                    <div className="text-sm text-gray-600 mt-1">{comment.text}</div>
                  </div>
                  <div className="text-xs text-gray-500">
                    {comment.timestamp.toLocaleTimeString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAddComment()}
              placeholder="Add a comment..."
              className="flex-1 border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={handleAddComment}
              className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Send className="w-4 h-4" />
              Send
            </button>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Incident Details</h2>
          <dl className="space-y-3">
            <div className="flex justify-between py-2 border-b border-gray-100">
              <dt className="text-gray-600">Environment</dt>
              <dd className="font-medium">
                <StatusBadge status={incident.environment} />
              </dd>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <dt className="text-gray-600">Tenant</dt>
              <dd className="font-medium text-gray-900">{incident.tenantId}</dd>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <dt className="text-gray-600">Created</dt>
              <dd className="font-medium text-gray-900">
                {new Date(incident.createdAt).toLocaleString()}
              </dd>
            </div>
            {incident.resolvedAt && (
              <div className="flex justify-between py-2 border-b border-gray-100">
                <dt className="text-gray-600">Resolved</dt>
                <dd className="font-medium text-gray-900">
                  {new Date(incident.resolvedAt).toLocaleString()}
                </dd>
              </div>
            )}
            {rootCause && (
              <div className="flex justify-between py-2 border-b border-gray-100">
                <dt className="text-gray-600">Root Cause</dt>
                <dd className="font-medium text-gray-900">{rootCause}</dd>
              </div>
            )}
          </dl>
        </div>
      </div>
    </div>
  );
}
