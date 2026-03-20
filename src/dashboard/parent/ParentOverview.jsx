import { Link } from 'react-router-dom';
import StatCard from '../components/StatCard';
import { studentsData, attendanceData, feesData, eventsData, messagesData } from '../../data/dashboardData';

export default function ParentOverview() {
  const child = studentsData[0]; // Aarav - linked to parent
  const childAttendance = attendanceData.filter(a => a.studentId === child.id);
  const presentDays = childAttendance.filter(a => a.status === 'present').length;
  const totalDays = childAttendance.length;
  const pendingFees = feesData.filter(f => f.studentId === child.id && f.status === 'pending');
  const unreadMessages = messagesData.filter(m => (m.toRole === 'parent' || m.to === 'Rajesh Kumar') && !m.read);

  return (
    <div className="space-y-6">
      {/* Child banner */}
      <div className="bg-gradient-to-r from-sky-500 to-blue-600 rounded-xl p-6 text-white flex items-center gap-6">
        <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-3xl">{child.avatar}</div>
        <div>
          <h2 className="text-xl font-bold" style={{ fontFamily: 'Fredoka One' }}>{child.name}</h2>
          <p className="text-white/80 text-sm">{child.program} | {child.class} | Age {child.age} | {child.centre}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Attendance Rate" value={totalDays > 0 ? `${Math.round(presentDays / totalDays * 100)}%` : 'N/A'} icon="✅" color="bg-green-50" />
        <StatCard title="Pending Fees" value={pendingFees.length > 0 ? `₹${pendingFees[0].amount.toLocaleString()}` : 'None'} icon="💳" color="bg-amber-50" />
        <StatCard title="Unread Messages" value={unreadMessages.length} icon="📩" color="bg-blue-50" />
        <StatCard title="Next Event" value="Mar 28" icon="🎉" color="bg-purple-50" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-bold text-gray-800 mb-4">Recent Attendance</h3>
          <div className="space-y-2">
            {childAttendance.slice(0, 5).map((a, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-sm text-gray-700">{a.date}</span>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${
                  a.status === 'present' ? 'bg-green-100 text-green-700' :
                  a.status === 'absent' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                }`}>{a.status}</span>
              </div>
            ))}
          </div>
          <Link to="/dashboard/parent/attendance" className="text-sky-600 text-sm font-semibold mt-3 inline-block hover:underline">View All →</Link>
        </div>

        {/* Upcoming Events */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-bold text-gray-800 mb-4">Upcoming Events</h3>
          <div className="space-y-2">
            {eventsData.map((ev) => (
              <div key={ev.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-lg shrink-0 ${
                  ev.type === 'event' ? 'bg-purple-100' : ev.type === 'meeting' ? 'bg-blue-100' :
                  ev.type === 'holiday' ? 'bg-red-100' : 'bg-amber-100'
                }`}>
                  {ev.type === 'event' ? '🎉' : ev.type === 'meeting' ? '🤝' : ev.type === 'holiday' ? '🏖️' : '📢'}
                </div>
                <div>
                  <p className="font-semibold text-sm text-gray-800">{ev.title}</p>
                  <p className="text-xs text-gray-500">{ev.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
