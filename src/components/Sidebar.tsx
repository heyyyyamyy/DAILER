import { 
  LayoutDashboard, 
  Phone, 
  History, 
  Users, 
  Settings, 
  BarChart3, 
  Headset, 
  Voicemail,
  Menu,
  ChevronLeft,
  PhoneCall,
  Clock,
  Mic,
  List,
  FileText,
  ShieldAlert,
  Building2,
  Network
} from 'lucide-react';
import { Role } from '../App';
import { motion } from 'motion/react';

interface SidebarProps {
  role: Role;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export function Sidebar({ role, activeTab, setActiveTab, isOpen, setIsOpen }: SidebarProps) {
  const agentLinks = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'dialer', label: 'Dialpad', icon: Phone },
    { id: 'history', label: 'Call History', icon: History },
    { id: 'contacts', label: 'Contacts', icon: Users },
    { id: 'voicemail', label: 'Voicemail', icon: Voicemail },
  ];

  const adminGroups = [
    {
      title: 'Monitoring',
      links: [
        { id: 'dashboard', label: 'Live Dashboard', icon: BarChart3 },
        { id: 'agents', label: 'Agent Monitoring', icon: Headset },
      ]
    },
    {
      title: 'Users & Teams',
      links: [
        { id: 'users', label: 'User Management', icon: Users },
        { id: 'teams', label: 'Teams & Groups', icon: Building2 },
        { id: 'departments', label: 'Departments', icon: Network },
      ]
    },
    {
      title: 'Services',
      links: [
        { id: 'dids', label: 'My Numbers (DIDs)', icon: PhoneCall },
        { id: 'ivr', label: 'IVR & Routing', icon: Mic },
        { id: 'time', label: 'Time Management', icon: Clock },
      ]
    },
    {
      title: 'Outbound & Dialer',
      links: [
        { id: 'campaigns', label: 'Campaigns', icon: Phone },
        { id: 'leads', label: 'Lead Lists', icon: List },
        { id: 'pause_codes', label: 'Pause Codes', icon: ShieldAlert },
      ]
    },
    {
      title: 'Reports & Logs',
      links: [
        { id: 'logs', label: 'Call Logs (CDR)', icon: History },
        { id: 'reports', label: 'Analytics', icon: FileText },
      ]
    },
    {
      title: 'System',
      links: [
        { id: 'settings', label: 'Settings', icon: Settings },
      ]
    }
  ];

  return (
    <motion.aside 
      initial={false}
      animate={{ width: isOpen ? 260 : 80 }}
      className="bg-slate-900 text-slate-300 flex flex-col h-full border-r border-slate-800 z-20 shrink-0 relative"
    >
      <div className="h-16 flex items-center justify-between px-4 border-b border-slate-800">
        {isOpen && (
          <div className="flex items-center gap-2 text-white font-semibold text-lg overflow-hidden whitespace-nowrap">
            <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center text-white">
              <Phone size={18} />
            </div>
            WorkHolo Dailer
          </div>
        )}
        {!isOpen && (
          <div className="w-full flex justify-center">
            <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center text-white">
              <Phone size={18} />
            </div>
          </div>
        )}
      </div>

      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="absolute -right-3 top-20 w-6 h-6 bg-slate-800 rounded-full flex items-center justify-center text-slate-400 hover:text-white border border-slate-700 z-30"
      >
        {isOpen ? <ChevronLeft size={14} /> : <Menu size={14} />}
      </button>

      <div className="flex-1 py-4 overflow-y-auto overflow-x-hidden custom-scrollbar">
        {role === 'agent' ? (
          <nav className="space-y-1 px-3">
            {agentLinks.map((link) => {
              const Icon = link.icon;
              const isActive = activeTab === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => setActiveTab(link.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                    isActive 
                      ? 'bg-indigo-500/10 text-indigo-400' 
                      : 'hover:bg-slate-800 hover:text-white'
                  }`}
                  title={!isOpen ? link.label : undefined}
                >
                  <Icon size={20} className={isActive ? 'text-indigo-400' : 'text-slate-400'} />
                  {isOpen && <span className="font-medium whitespace-nowrap">{link.label}</span>}
                </button>
              );
            })}
          </nav>
        ) : (
          <div className="space-y-6">
            {adminGroups.map((group, idx) => (
              <div key={idx}>
                {isOpen && <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 px-6">{group.title}</p>}
                <nav className="space-y-1 px-3">
                  {group.links.map((link) => {
                    const Icon = link.icon;
                    const isActive = activeTab === link.id;
                    return (
                      <button
                        key={link.id}
                        onClick={() => setActiveTab(link.id)}
                        className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                          isActive 
                            ? 'bg-indigo-500/10 text-indigo-400' 
                            : 'hover:bg-slate-800 hover:text-white'
                        }`}
                        title={!isOpen ? link.label : undefined}
                      >
                        <Icon size={18} className={isActive ? 'text-indigo-400' : 'text-slate-400'} />
                        {isOpen && <span className="font-medium text-sm whitespace-nowrap">{link.label}</span>}
                      </button>
                    );
                  })}
                </nav>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="p-4 border-t border-slate-800">
        <div className={`flex items-center gap-3 ${!isOpen && 'justify-center'}`}>
          <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center shrink-0">
            <span className="text-sm font-medium text-white">
              {role === 'agent' ? 'JD' : 'AD'}
            </span>
          </div>
          {isOpen && (
            <div className="overflow-hidden">
              <p className="text-sm font-medium text-white truncate">
                {role === 'agent' ? 'John Doe' : 'Admin User'}
              </p>
              <p className="text-xs text-slate-500 truncate capitalize">{role}</p>
            </div>
          )}
        </div>
      </div>
    </motion.aside>
  );
}
