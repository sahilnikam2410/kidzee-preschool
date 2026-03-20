import { useState } from 'react';
import { studentsData } from '../../data/dashboardData';

export default function TeacherAttendance() {
  const myStudents = studentsData.filter(s => s.class === 'KG-A' || s.class === 'KG-B');
  const [date] = useState('2026-03-20');
  const [attendance, setAttendance] = useState(() =>
    Object.fromEntries(myStudents.map(s => [s.id, 'present']))
  );
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const statusColors = {
    present: 'bg-green-100 text-green-700 border-green-300',
    absent: 'bg-red-100 text-red-700 border-red-300',
    late: 'bg-yellow-100 text-yellow-700 border-yellow-300',
  };

  return (
    <div className="space-y-6">
      {saved && <div className="bg-green-50 text-green-700 px-4 py-3 rounded-lg text-sm font-semibold">Attendance saved!</div>}

      <div className="flex items-center gap-4">
        <input type="date" defaultValue={date} className="px-3 py-2 rounded-lg border border-gray-200 text-sm" />
        <div className="flex gap-3 text-sm">
          <span className="flex items-center gap-1"><span className="w-3 h-3 bg-green-400 rounded-full"></span> Present: {Object.values(attendance).filter(v => v === 'present').length}</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 bg-red-400 rounded-full"></span> Absent: {Object.values(attendance).filter(v => v === 'absent').length}</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 bg-yellow-400 rounded-full"></span> Late: {Object.values(attendance).filter(v => v === 'late').length}</span>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="divide-y divide-gray-100">
          {myStudents.map((student) => (
            <div key={student.id} className="flex items-center justify-between p-4 hover:bg-gray-50">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center text-xl">{student.avatar}</span>
                <div>
                  <p className="font-semibold text-gray-800">{student.name}</p>
                  <p className="text-xs text-gray-500">{student.class} | {student.program}</p>
                </div>
              </div>
              <div className="flex gap-2">
                {['present', 'absent', 'late'].map(status => (
                  <button
                    key={status}
                    onClick={() => setAttendance(prev => ({ ...prev, [student.id]: status }))}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize border cursor-pointer transition-all ${
                      attendance[student.id] === status ? statusColors[status] : 'bg-gray-50 text-gray-400 border-gray-200'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <button onClick={handleSave} className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-lg font-semibold text-sm cursor-pointer">
        Save Attendance
      </button>
    </div>
  );
}
