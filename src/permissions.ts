import { Role } from './types';

export interface PermissionContext {
  role: Role;
  tenantId?: string;
  isImpersonating?: boolean;
}

export const canViewTenants = (role: Role): boolean => {
  return role === 'super_admin';
};

export const canManageTenants = (role: Role): boolean => {
  return role === 'super_admin';
};

export const canViewAllTenants = (role: Role): boolean => {
  return role === 'super_admin';
};

export const canDeployAgents = (role: Role): boolean => {
  return ['super_admin', 'tenant_admin', 'ops'].includes(role);
};

export const canEditAgents = (role: Role): boolean => {
  return ['super_admin', 'tenant_admin', 'ops'].includes(role);
};

export const canViewAgents = (role: Role): boolean => {
  return true;
};

export const canCreatePolicies = (role: Role, isGlobal: boolean = false): boolean => {
  if (isGlobal) {
    return role === 'super_admin';
  }
  return ['super_admin', 'tenant_admin', 'security'].includes(role);
};

export const canEditPolicies = (role: Role, isGlobal: boolean = false): boolean => {
  if (isGlobal) {
    return role === 'super_admin';
  }
  return ['super_admin', 'tenant_admin', 'security'].includes(role);
};

export const canViewPolicies = (role: Role): boolean => {
  return true;
};

export const canManageIncidents = (role: Role): boolean => {
  return ['super_admin', 'tenant_admin', 'security', 'ops'].includes(role);
};

export const canViewIncidents = (role: Role): boolean => {
  return true;
};

export const canManageUsers = (role: Role): boolean => {
  return ['super_admin', 'tenant_admin'].includes(role);
};

export const canViewUsers = (role: Role): boolean => {
  return ['super_admin', 'tenant_admin', 'security', 'ops'].includes(role);
};

export const canViewAuditLogs = (role: Role): boolean => {
  return ['super_admin', 'security', 'ops', 'analyst'].includes(role);
};

export const canExportAuditLogs = (role: Role): boolean => {
  return ['super_admin', 'security'].includes(role);
};

export const canViewFullLogContent = (role: Role): boolean => {
  return ['super_admin', 'security'].includes(role);
};

export const canManageIntegrations = (role: Role): boolean => {
  return ['super_admin', 'tenant_admin', 'ops'].includes(role);
};

export const canViewMonitoring = (role: Role): boolean => {
  return true;
};

export const canImpersonateTenant = (role: Role): boolean => {
  return role === 'super_admin';
};

export const getPermissionMessage = (action: string): string => {
  const messages: Record<string, string> = {
    deploy_agent: "You don't have permission to deploy agents",
    edit_agent: "You don't have permission to edit agents",
    create_policy: "You don't have permission to create policies",
    edit_policy: "You don't have permission to edit policies",
    manage_users: "You don't have permission to manage users",
    manage_tenants: "You don't have permission to manage tenants",
    view_logs: "You don't have permission to view audit logs",
    export_logs: "You don't have permission to export logs",
    manage_integrations: "You don't have permission to manage integrations"
  };
  return messages[action] || "You don't have permission to perform this action";
};
