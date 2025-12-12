import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Tenant } from '../types';

interface ImpersonationContextType {
  isImpersonating: boolean;
  impersonatedTenant: Tenant | null;
  startImpersonation: (tenant: Tenant) => void;
  stopImpersonation: () => void;
}

const ImpersonationContext = createContext<ImpersonationContextType | undefined>(undefined);

export function ImpersonationProvider({ children }: { children: ReactNode }) {
  const [isImpersonating, setIsImpersonating] = useState(false);
  const [impersonatedTenant, setImpersonatedTenant] = useState<Tenant | null>(null);

  const startImpersonation = (tenant: Tenant) => {
    setIsImpersonating(true);
    setImpersonatedTenant(tenant);
  };

  const stopImpersonation = () => {
    setIsImpersonating(false);
    setImpersonatedTenant(null);
  };

  return (
    <ImpersonationContext.Provider
      value={{
        isImpersonating,
        impersonatedTenant,
        startImpersonation,
        stopImpersonation
      }}
    >
      {children}
    </ImpersonationContext.Provider>
  );
}

export function useImpersonation() {
  const context = useContext(ImpersonationContext);
  if (context === undefined) {
    throw new Error('useImpersonation must be used within an ImpersonationProvider');
  }
  return context;
}
