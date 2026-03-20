import { useState } from 'react';
import DataTable from '../components/DataTable';
import { studentsData } from '../../data/dashboardData';
import { FaPlus } from 'react-icons/fa';

export default function AdminStudents() {
  const [showModal, setShowModal] = useState(false);
  const [students, setStudents] = useState(studentsData);

  const columns = [
    { header: 'Student', accessor: 'name', render: (row) => (
      <div className="flex items-center gap-3">
        <span className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center text-lg">{row.avatar}</span>
        <div><p className="font-semibold text-gray-800">{row.name}</p><p className="text-xs text-gray-500">Age: {row.age}</p></div>
      </div>
    )},
    { header: 'Program', accessor: 'program', render: (row) => (
      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
        row.program === 'Kindergarten' ? 'bg-green-100 text-green-700' :
        row.program === 'Nursery' ? 'bg-purple-100 text-purple-700' :
        row.program === 'Playgroup' ? 'bg-orange-100 text-orange-700' : 'bg-pink-100 text-pink-700'
      }`}>{row.program}</span>
    )},
    { header: 'Class', accessor: 'class' },
    { header: 'Parent', accessor: 'parentName' },
    { header: 'Centre', accessor: 'centre', render: (row) => <span className="text-gray-600 text-xs">{row.centre}</span> },
    { header: 'Status', accessor: 'status', render: (row) => (
      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${row.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
        {row.status}
      </span>
    )},
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-500 text-sm">{students.length} students enrolled</p>
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-lg text-sm font-semibold transition-all cursor-pointer">
          <FaPlus size={12} /> Add Student
        </button>
      </div>

      <DataTable columns={columns} data={students} searchPlaceholder="Search students..." />

      {/* Add Student Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-8 max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-bold text-gray-800 mb-6" style={{ fontFamily: 'Fredoka One' }}>Add New Student</h3>
            <form onSubmit={(e) => { e.preventDefault(); setShowModal(false); }} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Student Name</label>
                  <input type="text" required className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-200" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Age</label>
                  <input type="number" required className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-200" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Program</label>
                  <select className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-200">
                    <option>Playgroup</option><option>Nursery</option><option>Kindergarten</option><option>Daycare</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Class</label>
                  <input type="text" required className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-200" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Parent Name</label>
                <input type="text" required className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-200" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Parent Email</label>
                  <input type="email" required className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-200" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Parent Phone</label>
                  <input type="tel" required className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-200" />
                </div>
              </div>
              <div className="flex gap-3 pt-4">
                <button type="submit" className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 rounded-lg font-semibold text-sm cursor-pointer">Save Student</button>
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-2.5 rounded-lg font-semibold text-sm cursor-pointer">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
