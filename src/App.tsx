import { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { AgentDashboard } from './components/AgentPanel/AgentDashboard';
import { AdminDashboard } from './components/AdminPanel/AdminDashboard';
import { CampaignProvider } from './store/CampaignContext';

export type Role = 'agent' | 'admin';

export default function App() {
  const [role, setRole] = useState<Role>('agent');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  useEffect(() => {
    document.title = "WorkHolo Dailer";
    
    // Attempt to override if platform changes it
    const observer = new MutationObserver(() => {
      if (document.title !== "WorkHolo Dailer") {
        document.title = "WorkHolo Dailer";
      }
    });
    
    const titleElement = document.querySelector('title');
    if (titleElement) {
      observer.observe(titleElement, { childList: true });
    }
    
    return () => observer.disconnect();
  }, []);

  return (
    <CampaignProvider>
      <div className="flex h-screen w-full bg-slate-50 text-slate-900 overflow-hidden font-sans">
        <Sidebar 
          role={role} 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          isOpen={isSidebarOpen} 
          setIsOpen={setIsSidebarOpen} 
        />
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          <TopBar role={role} setRole={setRole} toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
          <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
            {role === 'agent' ? (
              <AgentDashboard activeTab={activeTab} />
            ) : (
              <AdminDashboard activeTab={activeTab} />
            )}
          </main>
        </div>
      </div>
    </CampaignProvider>
  );
}
