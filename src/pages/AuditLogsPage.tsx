import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import DataTable, { Column } from '../components/DataTable';
import StatusBadge from '../components/StatusBadge';
import { mockAuditLogs } from '../mockData';
import { AuditLog } from '../types';
import { Search, Filter, Download } from 'lucide-react';

export default function AuditLogsPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredLogs = mockAuditLogs.filter(log =>
    log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.userName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const columns: Column<AuditLog>[] = [
    {
      key: 'timestamp',
      label: 'Timestamp',
      sortable: true,
      render: (log) => new Date(log.timestamp).toLocaleString()
    },
    {
      key: 'userName',
      label: 'User',
      sortable: true,
      render: (log) => (
        <div>
          <div className="font-medium text-gray-900">{log.userName}</div>
          <div className="text-xs text-gray-500">{log.ipAddress}</div>
        </div>
      )
    },
    { key: 'action', label: 'Action', sortable: true },
    {
      key: 'resource',
      label: 'Resource',
      render: (log) => <code className="text-xs bg-gray-100 px-2 py-1 rounded">{log.resource}</code>
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (log) => <StatusBadge status={log.status} />
    }
  ];

  return (
    <div className="p-8">
      <PageHeader
        title="Audit & Logs"
        description="Platform activity and access logs"
        actions={
          <button className="flex items-center gap-2 border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
            <Download className="w-5 h-5" />
            Export
          </button>
        }
      />

      <div className="mb-6 flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search logs..."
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

      <DataTable columns={columns} data={filteredLogs} />
    </div>
  );
}
