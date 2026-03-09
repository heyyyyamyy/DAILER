import { Headphones, Eye, Mic } from 'lucide-react';

export function AgentStatusTable() {
  const agents = [
    { id: 1, name: 'Sarah Jenkins', status: 'On Call', duration: '05:23', queue: 'Sales Tier 1', callsToday: 45 },
    { id: 2, name: 'Michael Chen', status: 'Available', duration: '12:45', queue: 'Support Gen', callsToday: 32 },
    { id: 3, name: 'Emily Davis', status: 'Wrap Up', duration: '01:15', queue: 'Sales Tier 1', callsToday: 48 },
    { id: 4, name: 'James Wilson', status: 'On Break', duration: '15:00', queue: 'Billing', callsToday: 22 },
    { id: 5, name: 'Robert Fox', status: 'On Call', duration: '18:42', queue: 'Escalations', callsToday: 15, alert: true },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'On Call': return 'bg-rose-100 text-rose-700 border-rose-200';
      case 'Available': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'Wrap Up': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'On Break': return 'bg-slate-100 text-slate-700 border-slate-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500 bg-slate-50/50">
              <th className="px-6 py-4 font-semibold">Agent Name</th>
              <th className="px-6 py-4 font-semibold">Status</th>
              <th className="px-6 py-4 font-semibold">Time in Status</th>
              <th className="px-6 py-4 font-semibold">Queue</th>
              <th className="px-6 py-4 font-semibold">Calls Today</th>
              <th className="px-6 py-4 font-semibold text-right">Live Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {agents.map((agent) => (
              <tr key={agent.id} className="hover:bg-slate-50/80 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-semibold text-sm">
                        {agent.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white ${
                        agent.status === 'Available' ? 'bg-emerald-500' : 
                        agent.status === 'On Call' ? 'bg-rose-500' : 
                        agent.status === 'Wrap Up' ? 'bg-amber-500' : 'bg-slate-400'
                      }`}></div>
                    </div>
                    <span className="font-medium text-slate-900">{agent.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${getStatusBadge(agent.status)}`}>
                    {agent.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`text-sm font-mono ${agent.alert ? 'text-rose-600 font-bold' : 'text-slate-600'}`}>
                    {agent.duration}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-slate-600">{agent.queue}</span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm font-medium text-slate-900">{agent.callsToday}</span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2 opacity-50 group-hover:opacity-100 transition-opacity">
                    <button 
                      disabled={agent.status !== 'On Call'}
                      className={`p-2 rounded-lg transition-colors ${
                        agent.status === 'On Call' 
                          ? 'text-slate-500 hover:text-indigo-600 hover:bg-indigo-50' 
                          : 'text-slate-300 cursor-not-allowed'
                      }`} 
                      title="Listen"
                    >
                      <Headphones size={18} />
                    </button>
                    <button 
                      disabled={agent.status !== 'On Call'}
                      className={`p-2 rounded-lg transition-colors ${
                        agent.status === 'On Call' 
                          ? 'text-slate-500 hover:text-amber-600 hover:bg-amber-50' 
                          : 'text-slate-300 cursor-not-allowed'
                      }`} 
                      title="Whisper"
                    >
                      <Mic size={18} />
                    </button>
                    <button 
                      disabled={agent.status !== 'On Call'}
                      className={`p-2 rounded-lg transition-colors ${
                        agent.status === 'On Call' 
                          ? 'text-slate-500 hover:text-rose-600 hover:bg-rose-50' 
                          : 'text-slate-300 cursor-not-allowed'
                      }`} 
                      title="Barge In"
                    >
                      <Eye size={18} />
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
