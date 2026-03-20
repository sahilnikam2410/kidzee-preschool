import { useState } from 'react';
import DataTable from '../components/DataTable';
import { enquiriesData } from '../../data/dashboardData';

export default function AdminEnquiries() {
  const [enquiries, setEnquiries] = useState(enquiriesData);
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? enquiries : enquiries.filter(e => e.status === filter);

  const columns = [
    { header: 'Parent', accessor: 'parentName', render: (row) => (
      <div><p className="font-semibold text-gray-800">{row.parentName}</p><p className="text-xs text-gray-500">{row.email}</p></div>
    )},
    { header: 'Child', accessor: 'childName', render: (row) => (
      <div><p className="text-gray-800">{row.childName}</p><p className="text-xs text-gray-500">{row.childAge}</p></div>
    )},
    { header: 'Program', accessor: 'program' },
    { header: 'City', accessor: 'city' },
    { header: 'Date', accessor: 'date' },
    { header: 'Status', accessor: 'status', render: (row) => (
      <select
        value={row.status}
        onChange={(e) => setEnquiries(prev => prev.map(en => en.id === row.id ? { ...en, status: e.target.value } : en))}
        className={`text-xs font-semibold px-2 py-1 rounded-full border-0 cursor-pointer ${
          row.status === 'new' ? 'bg-blue-100 text-blue-700' :
          row.status === 'contacted' ? 'bg-yellow-100 text-yellow-700' :
          'bg-green-100 text-green-700'
        }`}
      >
        <option value="new">New</option>
        <option value="contacted">Contacted</option>
        <option value="converted">Converted</option>
      </select>
    )},
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {['all', 'new', 'contacted', 'converted'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold capitalize cursor-pointer transition-all ${
              filter === f ? 'bg-indigo-600 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            {f} {f !== 'all' && `(${enquiries.filter(e => e.status === f).length})`}
          </button>
        ))}
      </div>
      <DataTable columns={columns} data={filtered} searchPlaceholder="Search enquiries..." />
    </div>
  );
}
