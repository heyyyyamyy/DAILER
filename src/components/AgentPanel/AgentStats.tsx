import { PhoneCall, Clock, CheckCircle2, TrendingUp } from 'lucide-react';

export function AgentStats() {
  const stats = [
    {
      label: 'Total Calls',
      value: '124',
      change: '+12%',
      trend: 'up',
      icon: PhoneCall,
      color: 'blue'
    },
    {
      label: 'Talk Time',
      value: '4h 23m',
      change: '+5%',
      trend: 'up',
      icon: Clock,
      color: 'emerald'
    },
    {
      label: 'Success Rate',
      value: '68%',
      change: '-2%',
      trend: 'down',
      icon: CheckCircle2,
      color: 'indigo'
    },
    {
      label: 'Avg Handle Time',
      value: '2m 45s',
      change: '-15s',
      trend: 'up', // lower is better usually, so green
      icon: TrendingUp,
      color: 'amber'
    }
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'blue': return 'bg-blue-50 text-blue-600 border-blue-100';
      case 'emerald': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
      case 'indigo': return 'bg-indigo-50 text-indigo-600 border-indigo-100';
      case 'amber': return 'bg-amber-50 text-amber-600 border-amber-100';
      default: return 'bg-slate-50 text-slate-600 border-slate-100';
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, idx) => {
        const Icon = stat.icon;
        return (
          <div key={idx} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${getColorClasses(stat.color)}`}>
                <Icon size={20} />
              </div>
              <div className={`text-xs font-medium px-2 py-1 rounded-full ${
                stat.trend === 'up' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
              }`}>
                {stat.change}
              </div>
            </div>
            <div>
              <h4 className="text-slate-500 text-sm font-medium">{stat.label}</h4>
              <p className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
