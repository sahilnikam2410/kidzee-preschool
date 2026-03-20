import DataTable from '../components/DataTable';
import { teachersData } from '../../data/dashboardData';

export default function AdminTeachers() {
  const columns = [
    { header: 'Teacher', accessor: 'name', render: (row) => (
      <div className="flex items-center gap-3">
        <span className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center text-lg">{row.avatar}</span>
        <div><p className="font-semibold text-gray-800">{row.name}</p><p className="text-xs text-gray-500">{row.email}</p></div>
      </div>
    )},
    { header: 'Qualification', accessor: 'qualification', render: (row) => <span className="text-xs text-gray-600">{row.qualification}</span> },
    { header: 'Experience', accessor: 'experience' },
    { header: 'Centre', accessor: 'centre', render: (row) => <span className="text-xs text-gray-600">{row.centre}</span> },
    { header: 'Classes', accessor: (row) => row.classes.join(', '), render: (row) => (
      <div className="flex flex-wrap gap-1">
        {row.classes.map(c => <span key={c} className="text-xs bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full">{c}</span>)}
      </div>
    )},
    { header: 'Status', accessor: 'status', render: (row) => (
      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${row.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
        {row.status}
      </span>
    )},
  ];

  return (
    <div className="space-y-6">
      <p className="text-gray-500 text-sm">{teachersData.length} teachers on staff</p>
      <DataTable columns={columns} data={teachersData} searchPlaceholder="Search teachers..." />
    </div>
  );
}
