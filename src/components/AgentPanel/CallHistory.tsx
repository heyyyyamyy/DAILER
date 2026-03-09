import { PhoneIncoming, PhoneOutgoing, PhoneMissed, Clock, Play } from 'lucide-react';

interface CallHistoryProps {
  limit?: number;
}

export function CallHistory({ limit }: CallHistoryProps) {
  const calls = [
    { id: 1, name: 'Acme Corp', number: '+1 (555) 123-4567', type: 'incoming', duration: '05:23', time: '10:42 AM', date: 'Today', status: 'completed' },
    { id: 2, name: 'Unknown', number: '+1 (555) 987-6543', type: 'missed', duration: '00:00', time: '09:15 AM', date: 'Today', status: 'missed' },
    { id: 3, name: 'Sarah Jenkins', number: '+1 (555) 456-7890', type: 'outgoing', duration: '12:45', time: '04:30 PM', date: 'Yesterday', status: 'completed' },
    { id: 4, name: 'Tech Support', number: '+1 (800) 555-0199', type: 'outgoing', duration: '02:10', time: '02:15 PM', date: 'Yesterday', status: 'completed' },
    { id: 5, name: 'Global Logistics', number: '+44 20 7123 4567', type: 'incoming', duration: '08:30', time: '11:00 AM', date: 'Yesterday', status: 'completed' },
    { id: 6, name: 'Michael Chen', number: '+1 (555) 222-3333', type: 'missed', duration: '00:00', time: '09:00 AM', date: 'Mon, Oct 12', status: 'missed' },
    { id: 7, name: 'Billing Dept', number: '+1 (555) 444-5555', type: 'outgoing', duration: '15:20', time: '03:45 PM', date: 'Mon, Oct 12', status: 'completed' },
  ];

  const displayCalls = limit ? calls.slice(0, limit) : calls;

  const getIcon = (type: string) => {
    switch (type) {
      case 'incoming': return <PhoneIncoming size={16} className="text-blue-500" />;
      case 'outgoing': return <PhoneOutgoing size={16} className="text-emerald-500" />;
      case 'missed': return <PhoneMissed size={16} className="text-rose-500" />;
      default: return <PhoneIncoming size={16} />;
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-full">
      {!limit && (
        <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/50">
          <div className="flex gap-2">
            <button className="px-3 py-1.5 text-sm font-medium bg-white border border-slate-200 rounded-lg shadow-sm text-slate-700">All Calls</button>
            <button className="px-3 py-1.5 text-sm font-medium text-slate-500 hover:bg-slate-100 rounded-lg transition-colors">Missed</button>
            <button className="px-3 py-1.5 text-sm font-medium text-slate-500 hover:bg-slate-100 rounded-lg transition-colors">Voicemails</button>
          </div>
        </div>
      )}
      
      {limit && (
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-800">Recent Calls</h3>
          <button className="text-sm font-medium text-indigo-600 hover:text-indigo-700">View All</button>
        </div>
      )}

      <div className="overflow-x-auto flex-1">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500 bg-slate-50/50">
              <th className="px-6 py-3 font-semibold">Contact</th>
              <th className="px-6 py-3 font-semibold">Type</th>
              <th className="px-6 py-3 font-semibold">Date & Time</th>
              <th className="px-6 py-3 font-semibold">Duration</th>
              <th className="px-6 py-3 font-semibold text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {displayCalls.map((call) => (
              <tr key={call.id} className="hover:bg-slate-50/80 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-medium shrink-0">
                      {call.name !== 'Unknown' ? call.name.charAt(0) : '?'}
                    </div>
                    <div>
                      <div className="font-medium text-slate-900">{call.name}</div>
                      <div className="text-sm text-slate-500 font-mono">{call.number}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className={`p-1.5 rounded-md ${
                      call.type === 'incoming' ? 'bg-blue-50' : 
                      call.type === 'outgoing' ? 'bg-emerald-50' : 'bg-rose-50'
                    }`}>
                      {getIcon(call.type)}
                    </div>
                    <span className="text-sm text-slate-600 capitalize">{call.type}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-slate-900">{call.date}</div>
                  <div className="text-xs text-slate-500">{call.time}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-1.5 text-sm text-slate-600">
                    <Clock size={14} className="text-slate-400" />
                    {call.duration}
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    {call.status === 'completed' && (
                      <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors" title="Play Recording">
                        <Play size={18} />
                      </button>
                    )}
                    <button className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors" title="Call Back">
                      <PhoneOutgoing size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
