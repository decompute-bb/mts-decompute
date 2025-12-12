import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ScopeProvider } from './context/ScopeContext';
import { ImpersonationProvider } from './context/ImpersonationContext';
import MainLayout from './layouts/MainLayout';
import OverviewPage from './pages/OverviewPage';
import TenantsPage from './pages/TenantsPage';
import TenantDetailPage from './pages/TenantDetailPage';
import AgentsPage from './pages/AgentsPage';
import AgentDetailPage from './pages/AgentDetailPage';
import PoliciesPage from './pages/PoliciesPage';
import PolicyDetailPage from './pages/PolicyDetailPage';
import MonitoringPage from './pages/MonitoringPage';
import IncidentsPage from './pages/IncidentsPage';
import IncidentDetailPage from './pages/IncidentDetailPage';
import UsersAccessPage from './pages/UsersAccessPage';
import AuditLogsPage from './pages/AuditLogsPage';
import IntegrationsSettingsPage from './pages/IntegrationsSettingsPage';

function App() {
  return (
    <AuthProvider>
      <ImpersonationProvider>
        <ScopeProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<MainLayout />}>
                <Route index element={<OverviewPage />} />
                <Route path="tenants" element={<TenantsPage />} />
                <Route path="tenants/:tenantId" element={<TenantDetailPage />} />
                <Route path="agents" element={<AgentsPage />} />
                <Route path="agents/:agentId" element={<AgentDetailPage />} />
                <Route path="policies" element={<PoliciesPage />} />
                <Route path="policies/:policyId" element={<PolicyDetailPage />} />
                <Route path="monitoring" element={<MonitoringPage />} />
                <Route path="incidents" element={<IncidentsPage />} />
                <Route path="incidents/:incidentId" element={<IncidentDetailPage />} />
                <Route path="users" element={<UsersAccessPage />} />
                <Route path="audit" element={<AuditLogsPage />} />
                <Route path="integrations" element={<IntegrationsSettingsPage />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </ScopeProvider>
      </ImpersonationProvider>
    </AuthProvider>
  );
}

export default App;
