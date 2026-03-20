import { progressData } from '../../data/dashboardData';

const gradeColors = {
  'A+': 'bg-green-100 text-green-700',
  'A': 'bg-emerald-100 text-emerald-700',
  'B+': 'bg-blue-100 text-blue-700',
  'B': 'bg-sky-100 text-sky-700',
  'C+': 'bg-yellow-100 text-yellow-700',
  'C': 'bg-orange-100 text-orange-700',
};

export default function ParentProgress() {
  const reports = progressData.filter(p => p.studentId === 1);

  return (
    <div className="space-y-6">
      <p className="text-gray-500 text-sm">Academic progress reports for Aarav Sharma</p>

      {reports.map((report, ri) => (
        <div key={ri} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="bg-sky-50 px-6 py-4 border-b border-gray-100">
            <h3 className="font-bold text-gray-800">{report.term}</h3>
          </div>
          <div className="divide-y divide-gray-100">
            {report.subjects.map((subject, si) => (
              <div key={si} className="flex items-center justify-between p-4 hover:bg-gray-50">
                <div className="flex-1">
                  <p className="font-semibold text-gray-800">{subject.name}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{subject.remarks}</p>
                </div>
                <span className={`text-sm font-bold px-3 py-1.5 rounded-lg ${gradeColors[subject.grade] || 'bg-gray-100 text-gray-600'}`}>
                  {subject.grade}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
