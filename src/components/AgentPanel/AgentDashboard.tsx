import { Dialpad } from './Dialpad';
import { CallHistory } from './CallHistory';
import { AgentStats } from './AgentStats';
import { AgentWorkspace } from './AgentWorkspace';
import { Contacts, VoicemailModule } from './AgentModules';
import { motion } from 'motion/react';

interface AgentDashboardProps {
  activeTab: string;
}

export function AgentDashboard({ activeTab }: AgentDashboardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="h-full flex flex-col"
    >
      {activeTab === 'dashboard' && (
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Good morning, John</h1>
            <p className="text-slate-500 mt-1">Here's your performance overview for today.</p>
          </div>
          <AgentStats />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <CallHistory limit={5} />
            </div>
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col items-center justify-center h-full min-h-[400px]">
                <h3 className="text-lg font-semibold text-slate-800 mb-6 w-full text-left">Quick Dial</h3>
                <Dialpad compact />
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'dialer' && (
        <div className="flex-1 flex items-center justify-center h-full">
          <AgentWorkspace />
        </div>
      )}

      {activeTab === 'history' && (
        <div className="h-full flex flex-col">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-slate-900">Call History</h1>
            <p className="text-slate-500 mt-1">View and filter your past calls.</p>
          </div>
          <div className="flex-1 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <CallHistory />
          </div>
        </div>
      )}

      {activeTab === 'contacts' && <Contacts />}
      {activeTab === 'voicemail' && <VoicemailModule />}
    </motion.div>
  );
}
