import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import DataTable, { Column } from '../components/DataTable';
import StatusBadge from '../components/StatusBadge';
import { mockUsers } from '../mockData';
import { User } from '../types';
import { Plus, Search, Filter } from 'lucide-react';

export default function UsersAccessPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredUsers = mockUsers.filter(u =>
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const columns: Column<User>[] = [
    {
      key: 'name',
      label: 'Name',
      sortable: true,
      render: (user) => (
        <div>
          <div className="font-medium text-gray-900">{user.name}</div>
          <div className="text-xs text-gray-500">{user.email}</div>
        </div>
      )
    },
    {
      key: 'roles',
      label: 'Roles',
      render: (user) => (
        <div className="flex gap-1 flex-wrap">
          {user.roles.map(role => (
            <span key={role} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
              {role}
            </span>
          ))}
        </div>
      )
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (user) => <StatusBadge status={user.status} />
    },
    {
      key: 'lastLogin',
      label: 'Last Login',
      sortable: true,
      render: (user) => user.lastLogin ? new Date(user.lastLogin).toLocaleString() : 'Never'
    },
    {
      key: 'id',
      label: 'Actions',
      render: () => (
        <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
          Edit
        </button>
      )
    }
  ];

  return (
    <div className="p-8">
      <PageHeader
        title="Users & Access"
        description="Manage users and permissions"
        actions={
          <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            <Plus className="w-5 h-5" />
            Invite User
          </button>
        }
      />

      <div className="mb-6 flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search users..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <button className="flex items-center gap-2 border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
          <Filter className="w-5 h-5" />
          Filters
        </button>
      </div>

      <DataTable columns={columns} data={filteredUsers} />
    </div>
  );
}
