import StatCard from '../components/StatCard';
import { studentsData, attendanceData, eventsData, scheduleData } from '../../data/dashboardData';

export default function TeacherOverview() {
  const myStudents = studentsData.filter(s => s.class === 'KG-A' || s.class === 'KG-B');
  const todayPresent = attendanceData.filter(a => a.date === '2026-03-18' && a.status === 'present').length;
  const todaySchedule = scheduleData[0]; // Monday

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="My Students" value={myStudents.length} icon="👧" color="bg-emerald-50" />
        <StatCard title="Present Today" value={todayPresent} icon="✅" color="bg-blue-50" />
        <StatCard title="Classes" value="KG-A, KG-B" icon="📚" color="bg-purple-50" />
        <StatCard title="Upcoming Events" value={eventsData.length} icon="📅" color="bg-amber-50" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Today's Schedule */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-bold text-gray-800 mb-4">Today's Schedule (Monday)</h3>
          <div className="space-y-2">
            {todaySchedule.slots.map((slot, i) => (
              <div key={i} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                <span className="text-xs font-mono text-emerald-600 font-semibold w-24 shrink-0">{slot.time}</span>
                <span className="text-sm text-gray-800 font-medium">{slot.activity}</span>
                <span className="ml-auto text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full">{slot.class}</span>
              </div>
            ))}
          </div>
        </div>

        {/* My Students Quick View */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-bold text-gray-800 mb-4">My Students</h3>
          <div className="space-y-2">
            {myStudents.map((s) => {
              const todayAttendance = attendanceData.find(a => a.studentId === s.id && a.date === '2026-03-18');
              return (
                <div key={s.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center text-lg">{s.avatar}</span>
                    <div>
                      <p className="font-semibold text-sm text-gray-800">{s.name}</p>
                      <p className="text-xs text-gray-500">{s.class} | Age {s.age}</p>
                    </div>
                  </div>
                  <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                    todayAttendance?.status === 'present' ? 'bg-green-100 text-green-700' :
                    todayAttendance?.status === 'absent' ? 'bg-red-100 text-red-700' :
                    todayAttendance?.status === 'late' ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-500'
                  }`}>
                    {todayAttendance?.status || 'N/A'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
