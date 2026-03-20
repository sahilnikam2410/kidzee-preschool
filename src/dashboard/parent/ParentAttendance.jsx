import { attendanceData } from '../../data/dashboardData';

export default function ParentAttendance() {
  const childAttendance = attendanceData.filter(a => a.studentId === 1);
  const present = childAttendance.filter(a => a.status === 'present').length;
  const absent = childAttendance.filter(a => a.status === 'absent').length;
  const late = childAttendance.filter(a => a.status === 'late').length;
  const total = childAttendance.length;
  const rate = total > 0 ? Math.round(present / total * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Summary cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 text-center">
          <div className="text-3xl font-bold text-sky-600">{rate}%</div>
          <p className="text-sm text-gray-500 mt-1">Attendance Rate</p>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 text-center">
          <div className="text-3xl font-bold text-green-600">{present}</div>
          <p className="text-sm text-gray-500 mt-1">Days Present</p>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 text-center">
          <div className="text-3xl font-bold text-red-600">{absent}</div>
          <p className="text-sm text-gray-500 mt-1">Days Absent</p>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 text-center">
          <div className="text-3xl font-bold text-yellow-600">{late}</div>
          <p className="text-sm text-gray-500 mt-1">Late Arrivals</p>
        </div>
      </div>

      {/* Attendance bar */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="font-bold text-gray-800 mb-4">Attendance Overview</h3>
        <div className="w-full h-6 bg-gray-100 rounded-full overflow-hidden flex">
          <div className="bg-green-500 h-full" style={{ width: `${(present / total) * 100}%` }} />
          <div className="bg-yellow-500 h-full" style={{ width: `${(late / total) * 100}%` }} />
          <div className="bg-red-500 h-full" style={{ width: `${(absent / total) * 100}%` }} />
        </div>
        <div className="flex gap-6 mt-3 text-sm">
          <span className="flex items-center gap-1"><span className="w-3 h-3 bg-green-500 rounded-full"></span> Present</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 bg-yellow-500 rounded-full"></span> Late</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 bg-red-500 rounded-full"></span> Absent</span>
        </div>
      </div>

      {/* Daily records */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100">
          <h3 className="font-bold text-gray-800">Daily Records</h3>
        </div>
        <div className="divide-y divide-gray-100">
          {childAttendance.map((record, i) => (
            <div key={i} className="flex items-center justify-between p-4 hover:bg-gray-50">
              <div>
                <p className="font-semibold text-gray-800">{record.date}</p>
                <p className="text-xs text-gray-500">{new Date(record.date).toLocaleDateString('en-US', { weekday: 'long' })}</p>
              </div>
              <span className={`text-xs font-semibold px-3 py-1.5 rounded-full capitalize ${
                record.status === 'present' ? 'bg-green-100 text-green-700' :
                record.status === 'absent' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
              }`}>{record.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
