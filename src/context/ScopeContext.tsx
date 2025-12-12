import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Environment, Tenant } from '../types';
import { mockTenants } from '../mockData';

interface ScopeContextType {
  currentTenantId: string | 'all';
  currentEnvironment: Environment;
  currentTenant: Tenant | null;
  isAllTenants: boolean;
  setCurrentTenantId: (tenantId: string | 'all') => void;
  setCurrentEnvironment: (env: Environment) => void;
}

const ScopeContext = createContext<ScopeContextType | undefined>(undefined);

export function ScopeProvider({ children }: { children: ReactNode }) {
  const [currentTenantId, setCurrentTenantId] = useState<string | 'all'>('all');
  const [currentEnvironment, setCurrentEnvironment] = useState<Environment>('prod');

  const currentTenant = currentTenantId === 'all'
    ? null
    : mockTenants.find(t => t.id === currentTenantId) ?? null;

  const isAllTenants = currentTenantId === 'all';

  return (
    <ScopeContext.Provider
      value={{
        currentTenantId,
        currentEnvironment,
        currentTenant,
        isAllTenants,
        setCurrentTenantId,
        setCurrentEnvironment
      }}
    >
      {children}
    </ScopeContext.Provider>
  );
}

export function useScope() {
  const context = useContext(ScopeContext);
  if (context === undefined) {
    throw new Error('useScope must be used within a ScopeProvider');
  }
  return context;
}
