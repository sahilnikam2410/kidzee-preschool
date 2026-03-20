import { useState } from 'react';
import { messagesData } from '../../data/dashboardData';
import { FaPaperPlane } from 'react-icons/fa';

export default function AdminMessages() {
  const [messages] = useState(messagesData);
  const [selected, setSelected] = useState(null);
  const [compose, setCompose] = useState(false);

  return (
    <div className="grid lg:grid-cols-3 gap-6 min-h-[500px]">
      {/* Message list */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex items-center justify-between">
          <h3 className="font-bold text-gray-800">Inbox</h3>
          <button onClick={() => { setCompose(true); setSelected(null); }} className="text-xs bg-indigo-600 text-white px-3 py-1.5 rounded-lg font-semibold cursor-pointer hover:bg-indigo-700">
            Compose
          </button>
        </div>
        <div className="divide-y divide-gray-100 max-h-[500px] overflow-y-auto">
          {messages.map((msg) => (
            <button
              key={msg.id}
              onClick={() => { setSelected(msg); setCompose(false); }}
              className={`w-full text-left p-4 hover:bg-gray-50 transition-colors cursor-pointer ${selected?.id === msg.id ? 'bg-indigo-50' : ''} ${!msg.read ? 'border-l-3 border-indigo-600' : ''}`}
            >
              <div className="flex items-center justify-between mb-1">
                <p className={`text-sm ${!msg.read ? 'font-bold text-gray-900' : 'font-medium text-gray-700'}`}>{msg.from}</p>
                <span className="text-xs text-gray-400">{msg.date}</span>
              </div>
              <p className="text-sm text-gray-800 truncate">{msg.subject}</p>
              <p className="text-xs text-gray-500 truncate mt-0.5">{msg.body}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Message detail / Compose */}
      <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        {compose ? (
          <div>
            <h3 className="font-bold text-gray-800 mb-4">New Message</h3>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">To</label>
                <select className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm bg-white">
                  <option>All Parents</option><option>All Teachers</option><option>Specific Person</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Subject</label>
                <input type="text" className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-200" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Message</label>
                <textarea rows={6} className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-200 resize-none" />
              </div>
              <div className="flex gap-3">
                <button type="button" onClick={() => setCompose(false)} className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-lg text-sm font-semibold cursor-pointer">
                  <FaPaperPlane size={12} /> Send
                </button>
                <button type="button" onClick={() => setCompose(false)} className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-2.5 rounded-lg text-sm font-semibold cursor-pointer">Cancel</button>
              </div>
            </form>
          </div>
        ) : selected ? (
          <div>
            <div className="mb-6">
              <h3 className="text-lg font-bold text-gray-800">{selected.subject}</h3>
              <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                <span>From: <strong className="text-gray-700">{selected.from}</strong></span>
                <span>To: <strong className="text-gray-700">{selected.to}</strong></span>
                <span>{selected.date}</span>
              </div>
            </div>
            <div className="text-gray-600 leading-relaxed bg-gray-50 rounded-lg p-4">
              {selected.body}
            </div>
            <button className="mt-4 flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-semibold cursor-pointer">
              Reply
            </button>
          </div>
        ) : (
          <div className="flex items-center justify-center h-full text-gray-400">
            <div className="text-center">
              <span className="text-5xl block mb-3">📬</span>
              <p>Select a message to read</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
