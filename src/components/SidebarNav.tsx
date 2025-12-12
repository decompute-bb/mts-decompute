import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Building2,
  Bot,
  Shield,
  Activity,
  AlertTriangle,
  Users,
  FileText,
  Settings
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface NavItem {
  to: string;
  icon: React.ReactNode;
  label: string;
  requiresRole?: string[];
}

export default function SidebarNav() {
  const { hasAnyRole } = useAuth();

  const navItems: NavItem[] = [
    {
      to: '/',
      icon: <LayoutDashboard className="w-5 h-5" />,
      label: 'Overview'
    },
    {
      to: '/tenants',
      icon: <Building2 className="w-5 h-5" />,
      label: 'Tenants',
      requiresRole: ['super_admin']
    },
    {
      to: '/agents',
      icon: <Bot className="w-5 h-5" />,
      label: 'Agents'
    },
    {
      to: '/policies',
      icon: <Shield className="w-5 h-5" />,
      label: 'Policies & Guardrails'
    },
    {
      to: '/monitoring',
      icon: <Activity className="w-5 h-5" />,
      label: 'Monitoring'
    },
    {
      to: '/incidents',
      icon: <AlertTriangle className="w-5 h-5" />,
      label: 'Incidents'
    },
    {
      to: '/users',
      icon: <Users className="w-5 h-5" />,
      label: 'Users & Access'
    },
    {
      to: '/audit',
      icon: <FileText className="w-5 h-5" />,
      label: 'Audit & Logs'
    },
    {
      to: '/integrations',
      icon: <Settings className="w-5 h-5" />,
      label: 'Integrations & Settings'
    }
  ];

  const visibleNavItems = navItems.filter(item => {
    if (!item.requiresRole) return true;
    return hasAnyRole(item.requiresRole as any);
  });

  return (
    <div className="w-64 bg-gray-900 text-gray-100 flex flex-col">
      <nav className="flex-1 px-4 py-6 space-y-1">
        {visibleNavItems.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                isActive
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-300 hover:bg-gray-800 hover:text-white'
              }`
            }
          >
            {item.icon}
            <span className="text-sm font-medium">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="px-4 py-4 border-t border-gray-800">
        <div className="text-xs text-gray-500">
          Platform v2.3.1
        </div>
      </div>
    </div>
  );
}
