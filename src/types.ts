export type Role = 'super_admin' | 'tenant_admin' | 'security' | 'ops' | 'developer' | 'analyst' | 'support';
export type Environment = 'prod' | 'staging' | 'dev';
export type Status = 'active' | 'inactive' | 'suspended' | 'pending';

export interface Tenant {
  id: string;
  name: string;
  status: Status;
  region: string;
  dataResidency: string;
  userCount: number;
  agentCount: number;
  monthlySpend: number;
  lastActivity: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  tenantId: string;
  roles: Role[];
  status: Status;
  lastLogin?: string;
}

export interface Agent {
  id: string;
  name: string;
  tenantId: string;
  environment: Environment;
  status: Status;
  version: string;
  trafficLast24h: number;
  errorRate: number;
  lastUpdated: string;
  labels: string[];
}

export interface Policy {
  id: string;
  name: string;
  type: 'content' | 'rate_limit' | 'data_privacy' | 'compliance';
  tenantId: string;
  environment: Environment;
  status: Status;
  enforcementMode: 'block' | 'warn' | 'monitor';
  appliedToAgents: number;
  lastModified: string;
  description?: string;
  priority?: number;
  rules?: PolicyRule[];
}

export interface PolicyRule {
  id: string;
  condition: string;
  action: 'block' | 'redact' | 'log' | 'allow';
  description?: string;
}

export interface Incident {
  id: string;
  title: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  status: 'open' | 'investigating' | 'resolved' | 'closed';
  tenantId: string;
  environment: Environment;
  agentId?: string;
  policyId?: string;
  createdAt: string;
  resolvedAt?: string;
  assignedTo?: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  userId: string;
  userName: string;
  action: string;
  resource: string;
  tenantId: string;
  environment: Environment;
  ipAddress: string;
  status: 'success' | 'failure';
}
