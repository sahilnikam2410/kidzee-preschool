import { studentsData, teachersData } from '../../data/dashboardData';

export default function ParentChild() {
  const child = studentsData[0];
  const teacher = teachersData[0];

  return (
    <div className="space-y-6 max-w-3xl">
      {/* Child Profile */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-20 h-20 bg-sky-100 rounded-full flex items-center justify-center text-4xl">{child.avatar}</div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800" style={{ fontFamily: 'Fredoka One' }}>{child.name}</h2>
            <p className="text-gray-500">{child.program} | {child.class}</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {[
            { label: 'Age', value: `${child.age} years` },
            { label: 'Program', value: child.program },
            { label: 'Class', value: child.class },
            { label: 'Centre', value: child.centre },
            { label: 'Join Date', value: child.joinDate },
            { label: 'Status', value: child.status },
          ].map((item, i) => (
            <div key={i} className="bg-gray-50 rounded-lg p-3">
              <p className="text-xs text-gray-500 font-semibold">{item.label}</p>
              <p className="text-sm font-semibold text-gray-800 capitalize">{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Class Teacher */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="font-bold text-gray-800 mb-4">Class Teacher</h3>
        <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
          <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center text-2xl">{teacher.avatar}</div>
          <div>
            <p className="font-bold text-gray-800">{teacher.name}</p>
            <p className="text-sm text-gray-500">{teacher.qualification}</p>
            <p className="text-sm text-gray-500">{teacher.experience} experience</p>
            <p className="text-sm text-sky-600">{teacher.email}</p>
          </div>
        </div>
      </div>

      {/* Parent Info */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="font-bold text-gray-800 mb-4">Parent Information</h3>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { label: 'Parent Name', value: child.parentName },
            { label: 'Email', value: child.parentEmail },
            { label: 'Phone', value: child.parentPhone },
            { label: 'Relation', value: 'Father' },
          ].map((item, i) => (
            <div key={i} className="bg-gray-50 rounded-lg p-3">
              <p className="text-xs text-gray-500 font-semibold">{item.label}</p>
              <p className="text-sm font-semibold text-gray-800">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
