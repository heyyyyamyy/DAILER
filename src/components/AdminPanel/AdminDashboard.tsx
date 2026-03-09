import { LiveMetrics } from './LiveMetrics';
import { AgentStatusTable } from './AgentStatusTable';
import { CampaignManagement } from './CampaignManagement';
import { 
  AgentMonitoring, UserManagement, TeamsGroups, Departments, DIDs, 
  IVRRouting, TimeManagement, LeadLists, PauseCodes, CallLogs, 
  Analytics, SettingsModule 
} from './AdminModules';
import { motion } from 'motion/react';
import { Users, PhoneCall, Clock, AlertCircle } from 'lucide-react';

interface AdminDashboardProps {
  activeTab: string;
}

export function AdminDashboard({ activeTab }: AdminDashboardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="h-full flex flex-col"
    >
      {activeTab === 'dashboard' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Live Dashboard</h1>
              <p className="text-slate-500 mt-1">Real-time overview of call center operations.</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 text-sm text-slate-600 bg-white border border-slate-200 px-3 py-1.5 rounded-lg shadow-sm">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                Live Updates
              </div>
              <select className="text-sm bg-white border border-slate-200 rounded-lg px-3 py-1.5 outline-none focus:ring-2 focus:ring-indigo-500/20 shadow-sm font-medium text-slate-700">
                <option>All Campaigns</option>
                <option>Sales Outbound</option>
                <option>Support Inbound</option>
              </select>
            </div>
          </div>

          {/* Top KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <KpiCard title="Active Calls" value="42" icon={PhoneCall} color="blue" trend="+5 from last hour" />
            <KpiCard title="Agents Online" value="18/25" icon={Users} color="emerald" trend="3 on break" />
            <KpiCard title="Avg Wait Time" value="01:15" icon={Clock} color="amber" trend="-10s from avg" />
            <KpiCard title="Abandon Rate" value="4.2%" icon={AlertCircle} color="rose" trend="+0.5% today" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <LiveMetrics />
            </div>
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 h-full">
                <h3 className="text-lg font-semibold text-slate-800 mb-4">Queue Status</h3>
                <div className="space-y-4">
                  <QueueItem name="Sales Tier 1" waiting={12} longestWait="04:20" agents={8} />
                  <QueueItem name="Support Gen" waiting={5} longestWait="01:10" agents={6} />
                  <QueueItem name="Billing" waiting={0} longestWait="00:00" agents={2} />
                  <QueueItem name="Escalations" waiting={2} longestWait="08:45" agents={2} alert />
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Agent Status</h3>
            <AgentStatusTable />
          </div>
        </div>
      )}

      {activeTab === 'campaigns' && <CampaignManagement />}
      {activeTab === 'agents' && <AgentMonitoring />}
      {activeTab === 'users' && <UserManagement />}
      {activeTab === 'teams' && <TeamsGroups />}
      {activeTab === 'departments' && <Departments />}
      {activeTab === 'dids' && <DIDs />}
      {activeTab === 'ivr' && <IVRRouting />}
      {activeTab === 'time' && <TimeManagement />}
      {activeTab === 'leads' && <LeadLists />}
      {activeTab === 'pause_codes' && <PauseCodes />}
      {activeTab === 'logs' && <CallLogs />}
      {activeTab === 'reports' && <Analytics />}
      {activeTab === 'settings' && <SettingsModule />}
    </motion.div>
  );
}

function KpiCard({ title, value, icon: Icon, color, trend }: any) {
  const colorMap: Record<string, string> = {
    blue: 'bg-blue-50 text-blue-600',
    emerald: 'bg-emerald-50 text-emerald-600',
    amber: 'bg-amber-50 text-amber-600',
    rose: 'bg-rose-50 text-rose-600',
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
      <div className="flex items-center justify-between mb-2">
        <h4 className="text-slate-500 text-sm font-medium">{title}</h4>
        <div className={`p-2 rounded-lg ${colorMap[color]}`}>
          <Icon size={18} />
        </div>
      </div>
      <div className="mt-2">
        <span className="text-3xl font-bold text-slate-900">{value}</span>
        <p className="text-xs text-slate-500 mt-1">{trend}</p>
      </div>
    </div>
  );
}

function QueueItem({ name, waiting, longestWait, agents, alert }: any) {
  return (
    <div className={`p-4 rounded-xl border ${alert ? 'border-rose-200 bg-rose-50/50' : 'border-slate-100 bg-slate-50'}`}>
      <div className="flex justify-between items-center mb-2">
        <span className="font-semibold text-slate-800">{name}</span>
        <span className={`text-xs font-bold px-2 py-1 rounded-full ${alert ? 'bg-rose-100 text-rose-700' : 'bg-slate-200 text-slate-700'}`}>
          {waiting} waiting
        </span>
      </div>
      <div className="flex justify-between text-sm text-slate-600">
        <div className="flex items-center gap-1">
          <Clock size={14} className="text-slate-400" />
          <span>Max: {longestWait}</span>
        </div>
        <div className="flex items-center gap-1">
          <Users size={14} className="text-slate-400" />
          <span>{agents} agents</span>
        </div>
      </div>
    </div>
  );
}
