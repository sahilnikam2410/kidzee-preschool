import { useState } from 'react';
import { scheduleData } from '../../data/dashboardData';

export default function TeacherSchedule() {
  const [activeDay, setActiveDay] = useState('Monday');
  const daySchedule = scheduleData.find(d => d.day === activeDay);

  return (
    <div className="space-y-6">
      {/* Day tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {scheduleData.map(d => (
          <button
            key={d.day}
            onClick={() => setActiveDay(d.day)}
            className={`px-5 py-2.5 rounded-lg text-sm font-semibold whitespace-nowrap cursor-pointer transition-all ${
              activeDay === d.day ? 'bg-emerald-600 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            {d.day}
          </button>
        ))}
      </div>

      {/* Schedule */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="divide-y divide-gray-100">
          {daySchedule?.slots.map((slot, i) => {
            const isBreak = slot.activity.includes('Snack') || slot.activity.includes('Free Play');
            return (
              <div key={i} className={`flex items-center gap-6 p-4 ${isBreak ? 'bg-amber-50' : 'hover:bg-gray-50'}`}>
                <div className="w-28 shrink-0">
                  <span className="text-sm font-mono font-semibold text-emerald-600">{slot.time}</span>
                </div>
                <div className="flex-1">
                  <p className={`font-semibold ${isBreak ? 'text-amber-700' : 'text-gray-800'}`}>{slot.activity}</p>
                </div>
                <span className={`text-xs px-3 py-1 rounded-full font-semibold ${
                  slot.class === 'All' ? 'bg-gray-100 text-gray-600' :
                  slot.class === 'KG-A' ? 'bg-emerald-100 text-emerald-700' :
                  slot.class === 'KG-B' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'
                }`}>
                  {slot.class}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
