import { useState } from 'react';
import { messagesData } from '../../data/dashboardData';
import { FaPaperPlane } from 'react-icons/fa';

export default function ParentMessages() {
  const parentMessages = messagesData.filter(m => m.from === 'Rajesh Kumar' || m.to === 'Rajesh Kumar' || m.toRole === 'parent');
  const [selected, setSelected] = useState(null);

  return (
    <div className="grid lg:grid-cols-3 gap-6 min-h-[500px]">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100">
          <h3 className="font-bold text-gray-800">Messages</h3>
        </div>
        <div className="divide-y divide-gray-100 max-h-[500px] overflow-y-auto">
          {parentMessages.map((msg) => (
            <button
              key={msg.id}
              onClick={() => setSelected(msg)}
              className={`w-full text-left p-4 hover:bg-gray-50 transition-colors cursor-pointer ${selected?.id === msg.id ? 'bg-sky-50' : ''} ${!msg.read ? 'border-l-3 border-sky-600' : ''}`}
            >
              <div className="flex items-center justify-between mb-1">
                <p className={`text-sm ${!msg.read ? 'font-bold text-gray-900' : 'font-medium text-gray-700'}`}>
                  {msg.from === 'Rajesh Kumar' ? `To: ${msg.to}` : `From: ${msg.from}`}
                </p>
                <span className="text-xs text-gray-400">{msg.date}</span>
              </div>
              <p className="text-sm text-gray-800 truncate">{msg.subject}</p>
            </button>
          ))}
        </div>
      </div>

      <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        {selected ? (
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">{selected.subject}</h3>
            <p className="text-sm text-gray-500 mb-4">
              {selected.from} → {selected.to} | {selected.date}
            </p>
            <div className="bg-gray-50 rounded-lg p-4 text-gray-600 leading-relaxed mb-4">{selected.body}</div>
            <div className="flex gap-2">
              <input type="text" placeholder="Type a reply..." className="flex-1 px-4 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-sky-200" />
              <button className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg cursor-pointer">
                <FaPaperPlane size={14} />
              </button>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center h-full text-gray-400">
            <div className="text-center"><span className="text-5xl block mb-3">📬</span><p>Select a message to read</p></div>
          </div>
        )}
      </div>
    </div>
  );
}
