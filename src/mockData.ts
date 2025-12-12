import { Tenant, User, Agent, Policy, Incident, AuditLog } from './types';

export const mockTenants: Tenant[] = [
  {
    id: 'tenant-1',
    name: 'Acme Corp',
    status: 'active',
    region: 'us-east-1',
    dataResidency: 'US',
    userCount: 245,
    agentCount: 12,
    monthlySpend: 45000,
    lastActivity: '2025-12-11T10:30:00Z'
  },
  {
    id: 'tenant-2',
    name: 'TechStart Inc',
    status: 'active',
    region: 'eu-west-1',
    dataResidency: 'EU',
    userCount: 89,
    agentCount: 5,
    monthlySpend: 12000,
    lastActivity: '2025-12-11T09:15:00Z'
  },
  {
    id: 'tenant-3',
    name: 'Global Industries',
    status: 'active',
    region: 'ap-southeast-1',
    dataResidency: 'APAC',
    userCount: 512,
    agentCount: 28,
    monthlySpend: 89000,
    lastActivity: '2025-12-11T11:45:00Z'
  },
  {
    id: 'tenant-4',
    name: 'HealthCare Plus',
    status: 'active',
    region: 'us-west-2',
    dataResidency: 'US',
    userCount: 156,
    agentCount: 8,
    monthlySpend: 23000,
    lastActivity: '2025-12-10T18:20:00Z'
  },
  {
    id: 'tenant-5',
    name: 'FinTech Solutions',
    status: 'suspended',
    region: 'us-east-1',
    dataResidency: 'US',
    userCount: 67,
    agentCount: 3,
    monthlySpend: 8500,
    lastActivity: '2025-12-08T14:20:00Z'
  }
];

export const mockUsers: User[] = [
  {
    id: 'user-1',
    name: 'Admin User',
    email: 'admin@platform.com',
    tenantId: 'tenant-1',
    roles: ['super_admin'],
    status: 'active',
    lastLogin: '2025-12-11T08:00:00Z'
  },
  {
    id: 'user-2',
    name: 'John Tenant',
    email: 'john@acmecorp.com',
    tenantId: 'tenant-1',
    roles: ['tenant_admin'],
    status: 'active',
    lastLogin: '2025-12-11T07:30:00Z'
  },
  {
    id: 'user-3',
    name: 'Sarah Security',
    email: 'sarah@acmecorp.com',
    tenantId: 'tenant-1',
    roles: ['security'],
    status: 'active',
    lastLogin: '2025-12-11T06:45:00Z'
  },
  {
    id: 'user-4',
    name: 'Mike Operations',
    email: 'mike@acmecorp.com',
    tenantId: 'tenant-1',
    roles: ['ops'],
    status: 'active',
    lastLogin: '2025-12-10T22:15:00Z'
  },
  {
    id: 'user-5',
    name: 'Lisa Developer',
    email: 'lisa@techstart.io',
    tenantId: 'tenant-2',
    roles: ['developer', 'tenant_admin'],
    status: 'active',
    lastLogin: '2025-12-11T05:30:00Z'
  },
  {
    id: 'user-6',
    name: 'David Analyst',
    email: 'david@global.com',
    tenantId: 'tenant-3',
    roles: ['analyst'],
    status: 'active',
    lastLogin: '2025-12-11T11:00:00Z'
  },
  {
    id: 'user-7',
    name: 'Emma Support',
    email: 'emma@healthcare.com',
    tenantId: 'tenant-4',
    roles: ['support'],
    status: 'inactive',
    lastLogin: '2025-12-05T16:20:00Z'
  }
];

export const mockAgents: Agent[] = [
  {
    id: 'agent-1',
    name: 'Customer Support Bot',
    tenantId: 'tenant-1',
    environment: 'prod',
    status: 'active',
    version: 'v2.3.1',
    trafficLast24h: 45230,
    errorRate: 0.12,
    lastUpdated: '2025-12-10T15:30:00Z',
    labels: ['support', 'customer-facing']
  },
  {
    id: 'agent-2',
    name: 'Data Analysis Agent',
    tenantId: 'tenant-1',
    environment: 'prod',
    status: 'active',
    version: 'v1.8.0',
    trafficLast24h: 12450,
    errorRate: 0.05,
    lastUpdated: '2025-12-09T12:00:00Z',
    labels: ['analytics', 'internal']
  },
  {
    id: 'agent-3',
    name: 'Content Moderator',
    tenantId: 'tenant-2',
    environment: 'prod',
    status: 'active',
    version: 'v3.1.0',
    trafficLast24h: 28900,
    errorRate: 0.08,
    lastUpdated: '2025-12-11T09:00:00Z',
    labels: ['moderation', 'safety']
  },
  {
    id: 'agent-4',
    name: 'Sales Assistant',
    tenantId: 'tenant-1',
    environment: 'prod',
    status: 'active',
    version: 'v1.5.2',
    trafficLast24h: 34120,
    errorRate: 0.03,
    lastUpdated: '2025-12-11T08:15:00Z',
    labels: ['sales', 'customer-facing']
  },
  {
    id: 'agent-5',
    name: 'HR Onboarding Bot',
    tenantId: 'tenant-3',
    environment: 'prod',
    status: 'active',
    version: 'v2.0.1',
    trafficLast24h: 8750,
    errorRate: 0.02,
    lastUpdated: '2025-12-09T14:30:00Z',
    labels: ['hr', 'internal']
  },
  {
    id: 'agent-6',
    name: 'Medical Records Assistant',
    tenantId: 'tenant-4',
    environment: 'prod',
    status: 'active',
    version: 'v4.2.0',
    trafficLast24h: 19200,
    errorRate: 0.01,
    lastUpdated: '2025-12-10T11:45:00Z',
    labels: ['healthcare', 'compliance']
  },
  {
    id: 'agent-7',
    name: 'Beta Testing Agent',
    tenantId: 'tenant-1',
    environment: 'staging',
    status: 'active',
    version: 'v3.0.0-beta',
    trafficLast24h: 2340,
    errorRate: 0.25,
    lastUpdated: '2025-12-11T10:00:00Z',
    labels: ['experimental', 'testing']
  },
  {
    id: 'agent-8',
    name: 'Code Review Assistant',
    tenantId: 'tenant-2',
    environment: 'prod',
    status: 'active',
    version: 'v1.2.5',
    trafficLast24h: 15670,
    errorRate: 0.06,
    lastUpdated: '2025-12-10T16:20:00Z',
    labels: ['development', 'internal']
  }
];

export const mockPolicies: Policy[] = [
  {
    id: 'policy-1',
    name: 'PII Detection',
    type: 'data_privacy',
    tenantId: 'tenant-1',
    environment: 'prod',
    status: 'active',
    enforcementMode: 'block',
    appliedToAgents: 8,
    lastModified: '2025-12-01T10:00:00Z',
    description: 'Detects and blocks personally identifiable information from being shared in responses',
    priority: 1,
    rules: [
      { id: 'rule-1-1', condition: 'email', action: 'redact', description: 'Redact email addresses' },
      { id: 'rule-1-2', condition: 'ssn|social security', action: 'block', description: 'Block SSN patterns' },
      { id: 'rule-1-3', condition: 'credit card|card number', action: 'block', description: 'Block credit card numbers' },
      { id: 'rule-1-4', condition: 'phone|telephone', action: 'redact', description: 'Redact phone numbers' }
    ]
  },
  {
    id: 'policy-2',
    name: 'Rate Limiting - 1000/min',
    type: 'rate_limit',
    tenantId: 'tenant-1',
    environment: 'prod',
    status: 'active',
    enforcementMode: 'block',
    appliedToAgents: 12,
    lastModified: '2025-11-28T14:30:00Z',
    description: 'Limits the number of requests to 1000 per minute per user',
    priority: 2,
    rules: [
      { id: 'rule-2-1', condition: 'rate > 1000/min', action: 'block', description: 'Block when rate exceeds limit' }
    ]
  },
  {
    id: 'policy-3',
    name: 'HIPAA Compliance Check',
    type: 'compliance',
    tenantId: 'tenant-4',
    environment: 'prod',
    status: 'active',
    enforcementMode: 'block',
    appliedToAgents: 3,
    lastModified: '2025-11-15T09:00:00Z',
    description: 'Ensures compliance with HIPAA regulations for protected health information',
    priority: 1,
    rules: [
      { id: 'rule-3-1', condition: 'medical record|patient|diagnosis', action: 'block', description: 'Block PHI exposure' },
      { id: 'rule-3-2', condition: 'health insurance', action: 'redact', description: 'Redact insurance details' }
    ]
  },
  {
    id: 'policy-4',
    name: 'Content Safety Filter',
    type: 'content',
    tenantId: 'tenant-2',
    environment: 'prod',
    status: 'active',
    enforcementMode: 'warn',
    appliedToAgents: 5,
    lastModified: '2025-12-05T13:45:00Z',
    description: 'Filters harmful, offensive, or inappropriate content',
    priority: 3,
    rules: [
      { id: 'rule-4-1', condition: 'violence|weapon|bomb', action: 'block', description: 'Block violent content' },
      { id: 'rule-4-2', condition: 'hate|racist|discriminat', action: 'block', description: 'Block hate speech' },
      { id: 'rule-4-3', condition: 'profanity', action: 'redact', description: 'Redact profanity' }
    ]
  },
  {
    id: 'policy-5',
    name: 'Global PII Protection',
    type: 'data_privacy',
    tenantId: 'all',
    environment: 'prod',
    status: 'active',
    enforcementMode: 'block',
    appliedToAgents: 25,
    lastModified: '2025-11-20T10:30:00Z',
    description: 'Platform-wide protection against all forms of PII leakage',
    priority: 1,
    rules: [
      { id: 'rule-5-1', condition: 'email', action: 'redact', description: 'Redact all email addresses' },
      { id: 'rule-5-2', condition: 'ssn|passport|driver license', action: 'block', description: 'Block government IDs' },
      { id: 'rule-5-3', condition: 'address|street|zip code', action: 'redact', description: 'Redact physical addresses' }
    ]
  },
  {
    id: 'policy-6',
    name: 'Experimental Toxicity Filter',
    type: 'content',
    tenantId: 'tenant-1',
    environment: 'staging',
    status: 'active',
    enforcementMode: 'monitor',
    appliedToAgents: 2,
    lastModified: '2025-12-08T15:20:00Z',
    description: 'Experimental filter for detecting toxic language patterns',
    priority: 4,
    rules: [
      { id: 'rule-6-1', condition: 'toxic|abusive|insulting', action: 'log', description: 'Log toxic patterns for analysis' }
    ]
  }
];

export const mockIncidents: Incident[] = [
  {
    id: 'inc-1',
    title: 'High error rate on Customer Support Bot',
    severity: 'high',
    status: 'investigating',
    tenantId: 'tenant-1',
    environment: 'prod',
    agentId: 'agent-1',
    createdAt: '2025-12-11T09:15:00Z',
    assignedTo: 'user-3'
  },
  {
    id: 'inc-2',
    title: 'Policy violation detected',
    severity: 'medium',
    status: 'open',
    tenantId: 'tenant-2',
    environment: 'prod',
    policyId: 'policy-1',
    createdAt: '2025-12-11T08:30:00Z'
  },
  {
    id: 'inc-3',
    title: 'Unusual spike in API requests',
    severity: 'high',
    status: 'resolved',
    tenantId: 'tenant-3',
    environment: 'prod',
    agentId: 'agent-5',
    createdAt: '2025-12-10T14:20:00Z',
    resolvedAt: '2025-12-10T16:45:00Z',
    assignedTo: 'user-4'
  },
  {
    id: 'inc-4',
    title: 'PII exposure attempt blocked',
    severity: 'critical',
    status: 'investigating',
    tenantId: 'tenant-4',
    environment: 'prod',
    agentId: 'agent-6',
    policyId: 'policy-3',
    createdAt: '2025-12-11T11:05:00Z',
    assignedTo: 'user-3'
  },
  {
    id: 'inc-5',
    title: 'Agent response latency exceeded threshold',
    severity: 'low',
    status: 'closed',
    tenantId: 'tenant-1',
    environment: 'prod',
    agentId: 'agent-4',
    createdAt: '2025-12-09T10:30:00Z',
    resolvedAt: '2025-12-09T12:15:00Z',
    assignedTo: 'user-4'
  },
  {
    id: 'inc-6',
    title: 'Content filter triggered multiple times',
    severity: 'medium',
    status: 'open',
    tenantId: 'tenant-2',
    environment: 'prod',
    agentId: 'agent-3',
    policyId: 'policy-4',
    createdAt: '2025-12-11T07:50:00Z'
  }
];

export const mockAuditLogs: AuditLog[] = [
  {
    id: 'log-1',
    timestamp: '2025-12-11T10:30:45Z',
    userId: 'user-1',
    userName: 'Admin User',
    action: 'Updated agent configuration',
    resource: 'agent-1',
    tenantId: 'tenant-1',
    environment: 'prod',
    ipAddress: '203.0.113.45',
    status: 'success'
  },
  {
    id: 'log-2',
    timestamp: '2025-12-11T10:25:12Z',
    userId: 'user-2',
    userName: 'John Tenant',
    action: 'Created policy',
    resource: 'policy-6',
    tenantId: 'tenant-1',
    environment: 'staging',
    ipAddress: '203.0.113.67',
    status: 'success'
  },
  {
    id: 'log-3',
    timestamp: '2025-12-11T10:15:33Z',
    userId: 'user-3',
    userName: 'Sarah Security',
    action: 'Attempted to delete agent',
    resource: 'agent-2',
    tenantId: 'tenant-1',
    environment: 'prod',
    ipAddress: '203.0.113.45',
    status: 'failure'
  },
  {
    id: 'log-4',
    timestamp: '2025-12-11T09:45:20Z',
    userId: 'user-5',
    userName: 'Lisa Developer',
    action: 'Deployed new agent version',
    resource: 'agent-8',
    tenantId: 'tenant-2',
    environment: 'prod',
    ipAddress: '198.51.100.23',
    status: 'success'
  },
  {
    id: 'log-5',
    timestamp: '2025-12-11T09:30:15Z',
    userId: 'user-4',
    userName: 'Mike Operations',
    action: 'Updated policy enforcement mode',
    resource: 'policy-2',
    tenantId: 'tenant-1',
    environment: 'prod',
    ipAddress: '203.0.113.45',
    status: 'success'
  },
  {
    id: 'log-6',
    timestamp: '2025-12-11T08:55:42Z',
    userId: 'user-2',
    userName: 'John Tenant',
    action: 'Added user to tenant',
    resource: 'user-4',
    tenantId: 'tenant-1',
    environment: 'prod',
    ipAddress: '203.0.113.67',
    status: 'success'
  },
  {
    id: 'log-7',
    timestamp: '2025-12-11T08:20:10Z',
    userId: 'user-1',
    userName: 'Admin User',
    action: 'Suspended tenant',
    resource: 'tenant-5',
    tenantId: 'tenant-5',
    environment: 'prod',
    ipAddress: '203.0.113.45',
    status: 'success'
  }
];

export const mockIntegrations = [
  { id: 'int-1', name: 'Slack', provider: 'slack', status: 'connected', enabled: true },
  { id: 'int-2', name: 'Datadog', provider: 'datadog', status: 'connected', enabled: true },
  { id: 'int-3', name: 'PagerDuty', provider: 'pagerduty', status: 'disconnected', enabled: false },
  { id: 'int-4', name: 'Jira', provider: 'jira', status: 'disconnected', enabled: false },
  { id: 'int-5', name: 'Microsoft Teams', provider: 'teams', status: 'connected', enabled: true },
  { id: 'int-6', name: 'Splunk', provider: 'splunk', status: 'connected', enabled: false }
];

export const mockChartData = {
  requestsOverTime: [
    { time: '00:00', requests: 8200, errors: 65 },
    { time: '04:00', requests: 5400, errors: 42 },
    { time: '08:00', requests: 12300, errors: 98 },
    { time: '12:00', requests: 18500, errors: 145 },
    { time: '16:00', requests: 15200, errors: 112 },
    { time: '20:00', requests: 11800, errors: 89 }
  ],
  incidentTrend: [
    { date: '12-05', incidents: 3 },
    { date: '12-06', incidents: 5 },
    { date: '12-07', incidents: 2 },
    { date: '12-08', incidents: 7 },
    { date: '12-09', incidents: 4 },
    { date: '12-10', incidents: 6 },
    { date: '12-11', incidents: 5 }
  ],
  latencyStats: [
    { percentile: 'P50', value: 145 },
    { percentile: 'P75', value: 235 },
    { percentile: 'P90', value: 420 },
    { percentile: 'P95', value: 580 },
    { percentile: 'P99', value: 1200 }
  ]
};
