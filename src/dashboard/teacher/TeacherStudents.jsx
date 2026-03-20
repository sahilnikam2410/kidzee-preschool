import DataTable from '../components/DataTable';
import { studentsData } from '../../data/dashboardData';

export default function TeacherStudents() {
  const myStudents = studentsData.filter(s => s.class === 'KG-A' || s.class === 'KG-B');

  const columns = [
    { header: 'Student', accessor: 'name', render: (row) => (
      <div className="flex items-center gap-3">
        <span className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center text-lg">{row.avatar}</span>
        <div><p className="font-semibold text-gray-800">{row.name}</p><p className="text-xs text-gray-500">Age: {row.age}</p></div>
      </div>
    )},
    { header: 'Class', accessor: 'class' },
    { header: 'Program', accessor: 'program' },
    { header: 'Parent', accessor: 'parentName', render: (row) => (
      <div><p className="text-gray-800 text-sm">{row.parentName}</p><p className="text-xs text-gray-500">{row.parentPhone}</p></div>
    )},
    { header: 'Join Date', accessor: 'joinDate' },
  ];

  return (
    <div className="space-y-6">
      <p className="text-gray-500 text-sm">{myStudents.length} students in your classes</p>
      <DataTable columns={columns} data={myStudents} searchPlaceholder="Search students..." />
    </div>
  );
}
