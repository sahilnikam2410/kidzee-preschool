import StatCard from '../components/StatCard';
import { studentsData, teachersData, enquiriesData, eventsData } from '../../data/dashboardData';

export default function AdminOverview() {
  const activeStudents = studentsData.filter(s => s.status === 'active').length;
  const newEnquiries = enquiriesData.filter(e => e.status === 'new').length;

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Students" value={activeStudents} icon="👧" color="bg-indigo-50" change={12} />
        <StatCard title="Teachers" value={teachersData.length} icon="👩‍🏫" color="bg-emerald-50" change={5} />
        <StatCard title="New Enquiries" value={newEnquiries} icon="📩" color="bg-amber-50" change={18} />
        <StatCard title="Revenue (Mar)" value="₹4.2L" icon="💰" color="bg-pink-50" change={8} />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Enquiries */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-bold text-gray-800 mb-4">Recent Enquiries</h3>
          <div className="space-y-3">
            {enquiriesData.slice(0, 4).map((e) => (
              <div key={e.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-semibold text-sm text-gray-800">{e.parentName}</p>
                  <p className="text-xs text-gray-500">Child: {e.childName} | {e.program} | {e.city}</p>
                </div>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                  e.status === 'new' ? 'bg-blue-100 text-blue-700' :
                  e.status === 'contacted' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-green-100 text-green-700'
                }`}>{e.status}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Events */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-bold text-gray-800 mb-4">Upcoming Events</h3>
          <div className="space-y-3">
            {eventsData.map((ev) => (
              <div key={ev.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-lg shrink-0 ${
                  ev.type === 'event' ? 'bg-purple-100' :
                  ev.type === 'meeting' ? 'bg-blue-100' :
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

      {/* Program Distribution */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="font-bold text-gray-800 mb-4">Students by Program</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {['Playgroup', 'Nursery', 'Kindergarten', 'Daycare'].map((program, i) => {
            const count = studentsData.filter(s => s.program === program).length;
            const colors = ['bg-orange-100 text-orange-700', 'bg-purple-100 text-purple-700', 'bg-green-100 text-green-700', 'bg-pink-100 text-pink-700'];
            const icons = ['🧸', '📚', '🎓', '🏠'];
            return (
              <div key={program} className={`${colors[i]} rounded-xl p-4 text-center`}>
                <span className="text-3xl block mb-2">{icons[i]}</span>
                <p className="text-2xl font-bold">{count}</p>
                <p className="text-sm font-medium">{program}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
